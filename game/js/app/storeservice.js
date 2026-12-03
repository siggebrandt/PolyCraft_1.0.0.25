'use strict';
(function (angular, _)
{

    var module = angular.module('engine.services');

    module.service('storeService', ['$http', '$q', '$rootScope', '$timeout', '$window', 'chrome', 'bridge', 'google', 'online', 'slug', 'tzModals', 'localStorage',
                                    function ($http, $q, $rootScope, $timeout, $window, chrome, bridge, google, online, slug, tzModals, localStorage)
    {

        var currencies = {
            "JPY": {
                "currencyName": "Yen",
                "alphabeticCode": "JPY",
                "numericCode": 392,
                "minorUnitPrecision": 0,
                "htmlCode": "&yen;"
            },
            "USD": {
                "currencyName": "US Dollar",
                "alphabeticCode": "USD",
                "numericCode": 840,
                "minorUnitPrecision": 2,
                "htmlCode": "$"
            },
            "GBP": {
                "currencyName": "Pound Sterling",
                "alphabeticCode": "GBP",
                "numericCode": 826,
                "minorUnitPrecision": 2,
                "htmlCode": "&pound;"
            },
            "EUR": {
                "currencyName": "Euro",
                "alphabeticCode": "EUR",
                "numericCode": 978,
                "minorUnitPrecision": 2,
                "htmlCode": "&euro;"
            }
        };
        var storeOfferings = {};
        var storeResources = {};

        this.basketContents = {
            items: {},
            total: 0,
            currency: currencies.USD
        };

        var getUserItems = function ()
        {
            if (!localStorage.data)
            {
                localStorage.data = {};
            }
            if (!localStorage.data.userItems)
            {
                localStorage.data.userItems = {};
            }
            return localStorage.data.userItems;
        };

        this.getUserItems = function (data, callback)
        {
            callback({
                status: 200,
                data: {
                    userItems: getUserItems()
                }
            });
        };

        this.consumeUserItems = function (data, callback)
        {
            var userItems = getUserItems();
            var key = data && data.key;
            var consume = (data && data.consume) || 1;
            var consumed = 0;

            if (userItems[key])
            {
                var current = userItems[key].amount || 0;
                consumed = Math.min(consume, current);
                userItems[key].amount = current - consumed;
            }

            callback({
                status: 200,
                data: {
                    userItems: userItems,
                    consumed: {
                        key: key,
                        amount: consumed
                    }
                }
            });

            bridge.emit('store.user.update', JSON.stringify(userItems));
        };

        var storeMetaPromise = null;
        this._fetchStoreMeta = function ()
        {
            return $http.get('/storeitems.json');
        };

        this.getStoreMeta = function getStoreMeta() {
            if (!storeMetaPromise)
            {
                storeMetaPromise = this._fetchStoreMeta();
            }

            return storeMetaPromise.then(function (results) {
                var response = results;
                var currencyInfo = currencies;
                var currencyCode = 'USD';
                var currency = currencyInfo[currencyCode];
                var alphabeticCode = currency.alphabeticCode;
                var storeMeta = response.data.data;

                storeOfferings = storeMeta.items;
                storeResources = storeMeta.resources;

                // Cheats: all items are free!
                _.forEach(storeOfferings, function (item) {
                    item.price = 0;
                    if (item.prices)
                    {
                        for (var c in item.prices)
                        {
                            item.prices[c] = 0;
                        }
                    }
                });

                var result = {
                    currency: currency,
                    offerings: storeMeta.items,
                    resources: storeMeta.resources
                };

                bridge.emit('store.meta.v2', JSON.stringify(result));

                return result;
            });
        };

        this._calculateBasket = function (newBasketItems, callback) {
            var currencyCode = 'USD';
            var currency = currencies[currencyCode];
            var total = 0;

            if (_.isEmpty(newBasketItems))
            {
                if (angular.isFunction(callback))
                {
                    callback({}, total, currency);
                }
            }
            else
            {
                var calculatedItems = _.reduce(newBasketItems, function (dict, item, key) {
                    var storeItem = storeOfferings[key];
                    if (storeItem && storeItem.available)
                    {
                        var amount = item.amount;
                        if (amount > 999)
                        {
                            amount = 999;
                        }
                        dict[key] = {
                            amount: amount,
                            price: 0,
                            lineTotal: 0,
                            output: storeItem.output
                        };
                    }
                    return dict;
                }, {});

                if (angular.isFunction(callback))
                {
                    callback(calculatedItems, 0, currency);
                }
            }
        };

        this.resetBasket = function (newBasketItems, callback) {
            newBasketItems = newBasketItems || {};
            var that = this;
            this._calculateBasket(newBasketItems, function (calculatedItems, total, currency) {
                that.basketContents = {
                    items: calculatedItems,
                    total: total,
                    currency: currencies.USD
                };

                if (angular.isFunction(callback))
                {
                    callback(calculatedItems, total, currency);
                }
            });
        };

        this.onUpdateBasket = function (jsonParams) {
            var newBasketItems;
            var token;
            if (jsonParams)
            {
                var params = JSON.parse(jsonParams);
                newBasketItems = params.basketItems;
                token = params.token;
            }

            this.resetBasket(newBasketItems, function (basketItems, total, currency) {
                var out = JSON.stringify({
                    currency: currency,
                    total: 0,
                    items: _.reduce(basketItems, function (dict, item, key) {
                        dict[key] = {
                            amount: item.amount,
                            price: 0,
                            lineTotal: 0,
                            output: item.output
                        };
                        return dict;
                    }, {}),
                    token: token
                });

                bridge.emit('basket.site.update', out);
            });
        };

        // Cheat: Instant free purchase on click!
        this.purchaseShowConfirm = function () {
            var userItems = getUserItems();
            var items = this.basketContents.items;

            _.forEach(items, function (basketItem) {
                if (basketItem && basketItem.output)
                {
                    _.forEach(basketItem.output, function (amount, resourceKey) {
                        if (!userItems[resourceKey])
                        {
                            userItems[resourceKey] = { amount: 0 };
                        }
                        userItems[resourceKey].amount = (userItems[resourceKey].amount || 0) + (amount * (basketItem.amount || 1));
                    });
                }
            });

            this.resetBasket({}, function () {
                bridge.emit('purchase.confirmed');
                bridge.emit('store.user.update', JSON.stringify(userItems));
            });
        };

        this.rejectPurchase = function () {
            bridge.emit('purchase.rejected');
        };

        this.confirmPurchase = function () {
            bridge.emit('purchase.confirmed');
        };

        this.removeBasketItem = function (key) {
            var slot = this.basketContents.items[key];

            if (slot && slot.amount > 0)
            {
                slot.amount -= 1;
                if (!slot.amount)
                {
                    delete this.basketContents.items[key];
                }

                this.resetBasket(this.basketContents.items);
            }
        };

        // Global cheat API accessible anywhere
        $window.polycraftCheat = {
            addAmber: function (amount) {
                amount = amount || 5000;
                var userItems = getUserItems();
                if (!userItems['amber'])
                {
                    userItems['amber'] = { amount: 0 };
                }
                userItems['amber'].amount = (userItems['amber'].amount || 0) + amount;
                bridge.emit('purchase.confirmed');
                bridge.emit('store.user.update', JSON.stringify(userItems));
                console.log('[Cheat] Added ' + amount + ' Amber! Total: ' + userItems['amber'].amount);
                return 'Lade till ' + amount + ' Amber! Totalt: ' + userItems['amber'].amount;
            },
            unlockCrown: function () {
                var userItems = getUserItems();
                userItems['amber-crown'] = { amount: 1 };
                bridge.emit('purchase.confirmed');
                bridge.emit('store.user.update', JSON.stringify(userItems));
                console.log('[Cheat] Amber Crown upplåst!');
                return 'The Amber Crown upplåst!';
            },
            unlockWell: function () {
                var userItems = getUserItems();
                userItems['amber-well-owned'] = { amount: 1 };
                bridge.emit('purchase.confirmed');
                bridge.emit('store.user.update', JSON.stringify(userItems));
                console.log('[Cheat] Amber Well upplåst!');
                return 'The Amber Well upplåst!';
            },
            getUserItems: function () {
                return getUserItems();
            }
        };

    }]);

    module.run(['storeService', 'bridgeServices', 'bridge', function (storeService, bridgeServices, bridge)
    {
        bridgeServices.registerService('store.useritems', storeService.getUserItems, storeService);
        bridgeServices.registerService('store.useritems-consume', storeService.consumeUserItems, storeService);

        bridge.on('fetch.store.meta', function () { storeService.getStoreMeta(); });
        bridge.on('purchase.show.confirm', function () { storeService.purchaseShowConfirm(); });
        bridge.on('basket.game.update.v2', function (event, jsonParams) { storeService.onUpdateBasket(jsonParams); });
    }]);

})(window.angular, window._);
