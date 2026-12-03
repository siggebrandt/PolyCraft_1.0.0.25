'use strict';
(function (angular)
{
    var app = angular.module('game.host');

    app.service('online', ['$window', '$rootScope', 'utilities',
                           function ($window, $rootScope, utilities)
    {
        // The original ga.me backend is retired. The game runs 100% locally.
        var that = this;
        this.onlineCallback = utilities.delegate();
        this.offlineCallback = utilities.delegate();

        this.registerOnlineCallback = function (callback)
        {
            this.onlineCallback.add(callback);
        };

        this.removeOnlineCallback = function (callback)
        {
            this.onlineCallback.remove(callback);
        };

        this.registerOfflineCallback = function (callback)
        {
            this.offlineCallback.add(callback);
        };

        this.test = function ()
        {
            return false;
        };

        this.forceOffline = function ()
        {
            return true;
        };

        this.cancelForceOffline = function ()
        {
            return false;
        };
    }]);
})(window.angular);
