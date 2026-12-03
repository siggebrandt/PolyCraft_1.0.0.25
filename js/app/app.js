'use strict';

(function (angular, _)
{
    angular.module('gamesite.services', []);
    angular.module('engine.services', []);

    var app = angular.module('game.host', ['ngRoute', 'gamesite.services', 'engine.services']);

    var baseUrl = "https://ga.me";

    app.value('baseUrl', baseUrl);
    app.value('slug', 'polycraft');
    app.value('gameTitle', 'Polycraft');

    var slug = 'polycraft';
    app.value('baseUrl', baseUrl);
    app.value('slug', slug);
    app.value('gameTitle', 'Polycraft');

    var badgesData = {"data": [{"description": "Played the Alpha", "imageresource": {"border-color": "#00a2a7", "icon": "img/badges/alphatester.png"}, "key": "early-adopter", "points": 20, "predescription": "Play the Alpha", "shape": "diamond", "title": "Early Adopter", "total": null, "visible": false}, {"description": "Won a campaign", "imageresource": {"border-color": "#ff6900", "icon": "img/badges/wincampaign.png"}, "key": "win-a-campaign", "points": 20, "predescription": "Win a campaign", "shape": "circle", "title": "To The Rescue", "total": null, "visible": true}, {"description": "Ranked up to Hero level 5", "imageresource": {"border-color": "#9557e8", "icon": "img/badges/level1.png"}, "key": "hero-level-5", "points": 20, "predescription": "Rank up to Hero level 5", "shape": "circle", "title": "Famous", "total": 5, "visible": true}, {"description": "Ranked up to Hero level 15", "imageresource": {"border-color": "#f846cc", "icon": "img/badges/level2.png"}, "key": "hero-level-15", "points": 20, "predescription": "Rank up to Hero level 15", "shape": "circle", "title": "Heroic", "total": 15, "visible": true}, {"description": "Ranked up to Hero level 30", "imageresource": {"border-color": "#ffaf71", "icon": "img/badges/level3.png"}, "key": "hero-level-30", "points": 20, "predescription": "Rank up to Hero level 30", "shape": "circle", "title": "Legendary", "total": 30, "visible": true}, {"description": "Built 10 walls", "imageresource": {"border-color": "#20d3ff", "icon": "img/badges/walls1.png"}, "key": "walls-built-10", "points": 20, "predescription": "Build 10 walls", "shape": "circle", "title": "Hadrian", "total": 10, "visible": true}, {"description": "Built 100 walls", "imageresource": {"border-color": "#20ffe3", "icon": "img/badges/walls2.png"}, "key": "walls-built-100", "points": 20, "predescription": "Build 100 walls", "shape": "circle", "title": "Troy", "total": 100, "visible": true}, {"description": "10 Trees Chopped", "imageresource": {"border-color": "#00d06b", "icon": "img/badges/trees1.png"}, "key": "10-trees-chopped", "points": 10, "predescription": "Chop 10 Trees", "shape": "circle", "title": "I'm a Lumberjack", "total": 10, "visible": true}, {"description": "100 Trees Chopped", "imageresource": {"border-color": "#75e72e", "icon": "img/badges/trees2.png"}, "key": "100-trees-chopped", "points": 20, "predescription": "Chop 100 Trees", "shape": "circle", "title": "And I'm Okay", "total": 100, "visible": true}, {"description": "1000 Trees Chopped", "imageresource": {"border-color": "#e9fd35", "icon": "img/badges/trees3.png"}, "key": "1000-trees-chopped", "points": 50, "predescription": "Chop 1000 Trees", "shape": "circle", "title": "I Sleep All Night, And I Work All Day", "total": 1000, "visible": true}, {"description": "10 Feral Wildlings Defeated", "imageresource": {"border-color": "#fd0494", "icon": "img/badges/enemies1.png"}, "key": "10-enemies-killed", "points": 10, "predescription": "Defeat 10 Feral Wildlings", "shape": "circle", "title": "Not So Friendly", "total": 10, "visible": true}, {"description": "100 Feral Wildlings Defeated", "imageresource": {"border-color": "#ff3b4a", "icon": "img/badges/enemies2.png"}, "key": "100-enemies-killed", "points": 20, "predescription": "Defeat 100 Feral Wildlings", "shape": "circle", "title": "Off the Christmas List", "total": 100, "visible": true}, {"description": "1000 Feral Wildlings Defeated", "imageresource": {"border-color": "#ffab3b", "icon": "img/badges/enemies3.png"}, "key": "1000-enemies-killed", "points": 50, "predescription": "Defeat 1000 Feral Wildlings", "shape": "circle", "title": "Smelt the Friendship Bracelet", "total": 1000, "visible": true}, {"description": "10 Rocks Destroyed", "imageresource": {"border-color": "#00b1e9", "icon": "img/badges/stone1.png"}, "key": "10-rocks-destroyed", "points": 20, "predescription": "Destroy 10 Rocks", "shape": "circle", "title": "Chip On My Shoulder", "total": 10, "visible": true}, {"description": "100 Rocks Destroyed", "imageresource": {"border-color": "#00dbe9", "icon": "img/badges/stone2.png"}, "key": "100-rocks-destroyed", "points": 20, "predescription": "Destroy 100 Rocks", "shape": "circle", "title": "Chip Off The Old Block", "total": 100, "visible": true}, {"description": "100 Rocks Destroyed", "imageresource": {"border-color": "#10ffe5", "icon": "img/badges/stone3.png"}, "key": "1000-rocks-destroyed", "points": 20, "predescription": "Destroy 1000 Rocks", "shape": "circle", "title": "I Rock", "total": 1000, "visible": true}], "ok": true};
    var leaderboardsData = {"data": [{"images": {"img256": "img/leaderboards/hero_leaderboard.png", "img32": "", "img48": ""}, "index": 0, "key": "hero-level", "sortBy": 1, "title": "Hero Level"}, {"images": {"img256": "img/leaderboards/trees256.png", "img32": "", "img48": ""}, "index": 1, "key": "total-trees-chopped", "sortBy": 1, "title": "Total Trees Chopped"}, {"images": {"img256": "img/leaderboards/rock256.png", "img32": "", "img48": ""}, "index": 2, "key": "total-rocks-destroyed", "sortBy": 1, "title": "Total Rocks Destroyed"}, {"images": {"img256": "img/leaderboards/kills256.png", "img32": "", "img48": ""}, "index": 3, "key": "total-enemies-killed", "sortBy": 1, "title": "Total Enemies Killed"}, {"images": {"img256": "img/leaderboards/time256.png", "img32": "", "img48": ""}, "index": 4, "key": "total-time-played", "sortBy": 1, "title": "Total Time Played"}, {"images": {"img256": "img/leaderboards/amber256.png", "img32": "", "img48": ""}, "index": 5, "key": "soft-currency-found", "sortBy": 1, "title": "Amber Found"}], "ok": true};
    var storeitemsData = {"data": {"items": {"amberCrown": {"available": true, "description": "Doubles all Amber collected from the Chest, Well, Mushrooms, Wildlings, Trees and Quests!", "images": {"img256": "assets/icons/crown.png", "img32": "", "img48": ""}, "index": 1, "output": {"amber-crown": 1}, "prices": {"USD": 99}, "title": "The Amber Crown"}, "amberWell": {"available": true, "description": "Great Investment! A bottomless well that gives 100 Amber every real-world day.", "images": {"img256": "assets/icons/amberwell.png", "img32": "", "img48": ""}, "index": 6, "output": {"amber-well": 1}, "prices": {"USD": 499}, "title": "Bottomless well of Amber (100 Amber / Day)"}, "amberWellOwned": {"available": true, "description": "Great Investment! A unique Well that gives 100 Amber every real-world day.", "images": {"img256": "assets/icons/amberwell.png", "img32": "", "img48": ""}, "index": 0, "output": {"amber-well-owned": 1}, "prices": {"USD": 499}, "title": "The Amber Well (100 Amber / Day)"}, "amberpack1200": {"available": true, "description": "A bulging chest full of shiny Amber.", "images": {"img256": "assets/icons/3.png", "img32": "", "img48": ""}, "index": 9, "output": {"amber": 1200}, "prices": {"USD": 999}, "title": "Chest of Amber (1200 Amber)"}, "amberpack2000Chest": {"available": true, "description": "A chest bulging full of beautiful Amber! Gives 2000 Amber in total.", "images": {"img256": "assets/icons/4.png", "img32": "", "img48": ""}, "index": 3, "output": {"amber": 2000}, "prices": {"USD": 1499}, "title": "Chest of Amber (1500 Amber +500 Free!)"}, "amberpack250": {"available": true, "description": "A simple shard of Amber.", "images": {"img256": "assets/icons/1.png", "img32": "", "img48": ""}, "index": 11, "output": {"amber": 250}, "prices": {"USD": 299}, "title": "Shard of Amber (250 Amber)"}, "amberpack2500": {"available": true, "description": "Crates and crates of beautiful Amber!", "images": {"img256": "assets/icons/4.png", "img32": "", "img48": ""}, "index": 8, "output": {"amber": 2500}, "prices": {"USD": 1999}, "title": "Crates of Amber (2500 Amber)"}, "amberpack500": {"available": true, "description": "A hefty nugget of Amber.", "images": {"img256": "assets/icons/2.png", "img32": "", "img48": ""}, "index": 10, "output": {"amber": 500}, "prices": {"USD": 499}, "title": "Nugget of Amber (500 Amber)"}, "amberpack5000Hoard": {"available": true, "description": "Best value! A rare hoard of precious Amber! Gives 5000 Amber in total.", "images": {"img256": "assets/icons/5.png", "img32": "", "img48": ""}, "index": 4, "output": {"amber": 5000}, "prices": {"USD": 2999}, "title": "Hoard of Amber (3000 Amber +2000 Free!)"}, "amberpack5000Hoarde": {"available": true, "description": "Best value! An rare hoare of precious Amber! Gives 5000 Amber in total.", "images": {"img256": "assets/icons/5.png", "img32": "", "img48": ""}, "index": 5, "output": {"amber": 5000}, "prices": {"USD": 2999}, "title": "Hoarde of Amber (3000 Amber +2000 Free!)"}, "amberpack500Chunk": {"available": true, "description": "A hefty chunk of Amber.", "images": {"img256": "assets/icons/2.png", "img32": "", "img48": ""}, "index": 2, "output": {"amber": 500}, "prices": {"USD": 499}, "title": "Chunk of Amber (500 Amber)"}, "amberpack6500": {"available": true, "description": "Best value! An entire cornucopia of precious Amber!", "images": {"img256": "assets/icons/5.png", "img32": "", "img48": ""}, "index": 7, "output": {"amber": 6500}, "prices": {"USD": 4999}, "title": "Cornucopia of Amber (6500 Amber)"}, "mana-pack-standard": {"available": true, "description": "Gives you 250 amber.", "images": {"img256": "assets/icons/1.png", "img32": "", "img48": ""}, "index": 12, "output": {"mana-pack-standard": 1}, "prices": {"USD": 299}, "title": "250 Amber"}}, "resources": {"amber": {"description": "Shiny amber.", "images": {"img256": "assets/icons/1.png", "img32": "", "img48": ""}, "index": 0, "title": "Amber", "type": "consume"}, "amber-crown": {"description": "A Crown for your Hero that doubles Amber collected from the Chest, Well, Mushrooms, Wildlings, Trees and Quests!", "images": {"img256": "assets/icons/crown.png", "img32": "", "img48": ""}, "index": 4, "title": "The Amber Crown", "type": "own"}, "amber-well": {"description": "Bottomless well of Amber.", "images": {"img256": "assets/icons/1.png", "img32": "", "img48": ""}, "index": 2, "title": "Amber Well", "type": "consume"}, "amber-well-owned": {"description": "A unique Well that gives 100 Amber every real-world day.", "images": {"img256": "assets/icons/amberwell.png", "img32": "", "img48": ""}, "index": 3, "title": "The Amber Well", "type": "own"}, "mana-pack-standard": {"description": "Gives you 250 amber.", "images": {"img256": "assets/icons/1.png", "img32": "", "img48": ""}, "index": 1, "title": "250 Amber", "type": "consume"}}}, "ok": true};
    var gamenotificationsData = {"data": {"keys": {"building-completed": {"key": "building-completed", "title": "Polycraft"}, "defences-completed": {"key": "defences-completed", "title": "Polycraft"}, "not-played-for-a-long-time": {"key": "not-played-for-a-long-time", "title": "Polycraft"}, "not-played-for-a-while": {"key": "not-played-for-a-while", "title": "Polycraft"}, "research-completed": {"key": "research-completed", "title": "Polycraft"}, "resources-full": {"key": "resources-full", "title": "Polycraft"}}}, "ok": true};

    var globalStaticCache = {};
    var addGlobalCache = function (url, data)
    {
        globalStaticCache[("get:" + baseUrl + url).toLowerCase()] = { data: data, status: 200 };
    };

    addGlobalCache('/api/v1/badges/read/' + slug, badgesData);
    addGlobalCache('/api/v1/badges/progress/read/' + slug, {data: [], ok: true});
    addGlobalCache('/api/v1/leaderboards/read/' + slug, leaderboardsData);
    addGlobalCache('/api/v1/leaderboards/aggregates/read/' + slug, {data: [], ok: true});
    addGlobalCache('/api/v1/leaderboards/scores/read/' + slug, {data: [], ok: true});
    addGlobalCache('/api/v1/store/items/read/' + slug, storeitemsData);
    addGlobalCache('/api/v1/game-notifications/keys/read/' + slug, gamenotificationsData);
    addGlobalCache('/api/v1/game-notifications/usersettings/read/' + slug, {
        data: {
            site_setting: 0,
            email_setting: 0,
            game_followed: 0
        },
        ok: true
    });
    addGlobalCache('/api/v1/store/user/items/read/' + slug, {
        data: {userItems: {}},
        ok: true
    });
    addGlobalCache('/api/v1/profiles/user', {
        data: {
            username: "guest-00000",
            displayname: "Unregistered User",
            guest: false,
            language: "en",
            country: "GB",
            anonymous: false
        },
        ok: true
    });
    addGlobalCache('/dynamic/config', {
        data: {
            config: [],
            ok: true
        },
        ok: true
    });
    addGlobalCache('/dynamic/login-status', {
        data: {
            value: false
        },
        ok: true
    });

    app.service('offlineCache', ['$http', 'localStorage', 'baseUrl', 'slug',
                                 function ($http, localStorage, baseUrl, slug)
    {
        var initialisedPromise;

        this.initialise = function ()
        {
            if (initialisedPromise)
            {
                return initialisedPromise;
            }

            localStorage.httpCache = localStorage.httpCache || {};
            _.extend(localStorage.httpCache, globalStaticCache);
            if (angular.isFunction($http.setCacheProvider))
            {
                $http.setCacheProvider(localStorage);
            }

            initialisedPromise = localStorage.initialise();
            return initialisedPromise;
        };
    }]);

        app.config(function ($routeProvider, $httpProvider, $provide)
    {
        $routeProvider.when('/play', {
            controller: 'play',
            templateUrl: '/js/app/game.partial.html'
        });
        $routeProvider.when('/login', {
            controller: 'login',
            templateUrl: '/js/app/login.partial.html'
        });
        $routeProvider.when('/merge', {
            controller: 'merge',
            templateUrl: '/js/app/merge.partial.html'
        });
        $routeProvider.when('/version', {
            templateUrl: '/js/app/version.partial.html'
        });
        // This packaged copy can run without the retired ga.me service. Start
        // straight in the local game instead of sending players to sign-in.
        $routeProvider.otherwise({redirectTo: '/play'});

        // Prepend http requests with turbulenz.com for api and dynamic
        // http endpoints

        var wrapURLPrefix = function ($delegate)
        {
            function wrapURL(url)
            {
                if (/^\/((api\/v1\/)|(dynamic\/))/.test(url))
                {
                    return (baseUrl + url);
                }
                else
                {
                    return url;
                }
            }

            function wrapCall(original)
            {
                return function (url, param1, param2)
                {
                    return $delegate[original](wrapURL(url), param1, param2);
                };
            }

            var wrappedHttp = function (config)
            {
                config.url = wrapURL(config.url);
                return $delegate(config);
            };

            var methods = ["get", "head", "post", "put", "delete", "jsonp"];
            _.forEach(methods, function (methodName)
            {
                wrappedHttp[methodName] = wrapCall(methodName);
            });

            wrappedHttp.setCacheProvider = $delegate.setCacheProvider;

            return wrappedHttp;
        };

        var wrapCachedResponses = function ($delegate, $q, $log, online)
        {
            var cacheProvider = null;

            var getFromCache = function (unsanitisedKey)
            {
                var key = unsanitisedKey.toLowerCase();
                var deferred = $q.defer();
                var cache = cacheProvider && cacheProvider.httpCache;
                if (cache && key in cache)
                {
                    deferred.resolve(cache[key]);
                }
                else if (globalStaticCache && key in globalStaticCache)
                {
                    deferred.resolve(globalStaticCache[key]);
                }
                else
                {
                    var matched = null;
                    if (globalStaticCache)
                    {
                        for (var k in globalStaticCache)
                        {
                            var path = k.replace(/^[a-z]+:https?:\/\/[^\/]+/, "");
                            if (key.indexOf(path) !== -1)
                            {
                                matched = globalStaticCache[k];
                                break;
                            }
                        }
                    }

                    if (matched)
                    {
                        deferred.resolve(matched);
                    }
                    else
                    {
                        deferred.resolve({
                            data: { ok: true, data: {} },
                            status: 200
                        });
                    }
                }
                return deferred.promise;
            };

            function isGaMeUrl(url)
            {
                if (!url) { return false; }
                return url.indexOf("ga.me") !== -1 ||
                       url.indexOf(baseUrl) !== -1 ||
                       /^\/((api\/v1\/)|(dynamic\/))/.test(url);
            }

            function wrapCall(original)
            {
                return function (url, param1, param2)
                {
                    if (isGaMeUrl(url))
                    {
                        return getFromCache(original + ":" + url);
                    }
                    else
                    {
                        return $delegate[original](url, param1, param2);
                    }
                };
            }

            var wrappedHttp = function (config)
            {
                if (config && isGaMeUrl(config.url))
                {
                    return getFromCache(((config.method || "get") + ":" + config.url).toLowerCase());
                }
                else
                {
                    return $delegate(config);
                }
            };

            var methods = ["get", "head", "post", "put", "delete", "jsonp"];
            _.forEach(methods, function (methodName)
            {
                wrappedHttp[methodName] = wrapCall(methodName);
            });

            wrappedHttp.setCacheProvider = function (newCacheProvider)
            {
                cacheProvider = newCacheProvider;
            };

            return wrappedHttp;
        };

        var wrapRetry = function ($delegate)
        {
            return $delegate;
        };

        $provide.decorator("$http", wrapRetry);
        $provide.decorator("$http", wrapCachedResponses);
        $provide.decorator("$http", wrapURLPrefix);


        // Use x-www-form-urlencoded Content-Type
        $httpProvider.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=utf-8';

        // Override $http service's default transformRequest
        $httpProvider.defaults.transformRequest = [function (data)
        {
            /**
             * from http://victorblog.com/2012/12/20/make-angularjs-http-service-behave-like-jquery-ajax/
             *
             * The workhorse; converts an object to x-www-form-urlencoded serialization.
             * @param {Object} obj
             * @return {String}
             */
            var param = function (obj)
            {
                var query = '';
                var name, value, fullSubName, subValue, innerObj, i;

                for (name in obj)
                {
                    value = obj[name];

                    if (value instanceof Array)
                    {
                        for (i = 0; i < value.length; i += 1)
                        {
                            subValue = value[i];
                            fullSubName = name + '[' + i + ']';
                            innerObj = {};
                            innerObj[fullSubName] = subValue;
                            query += param(innerObj) + '&';
                        }
                    }
                    else if (value instanceof Object)
                    {
                        for (var subName in value)
                        {
                            subValue = value[subName];
                            fullSubName = name + '[' + subName + ']';
                            innerObj = {};
                            innerObj[fullSubName] = subValue;
                            query += param(innerObj) + '&';
                        }
                    }
                    else if (value !== undefined && value !== null)
                    {
                        query += encodeURIComponent(name) + '=' + encodeURIComponent(value) + '&';
                    }
                }

                return query.length ? query.substr(0, query.length - 1) : query;
            };

            return angular.isObject(data) && String(data) !== '[object File]' ? param(data) : data;
        }];


        $httpProvider.interceptors.push(['$q', function ($q) {

            return {
                response: function interceptorResponseFn(response) {

                    var data = response.data;
                    if (data && !angular.isUndefined(data.ok) && !data.ok)
                    {
                        if (data.status)
                        {
                            response.status = data.status;
                        }
                        return $q.reject(response);
                    }
                    else
                    {
                        return response;
                    }

                }
            };

        }]);

    });

    app.controller('login', function ($scope, $http, $location, $window, $q, $timeout, online, localStorage, oauth, slug)
    {
        var goOnline = function ()
        {
            // Do we have stored stuff to send?
            // Is stuff on server in sync?
                // Yes - send local data
                // No - discard local data

            // Get latest state from server
            $http.get('/api/v1/profiles/user');
            $http.get('/api/v1/store/user/items/read/' + slug);
        };

        // Handle changes in online state
        online.registerOnlineCallback(goOnline);

        var initialiseCache = function (cache)
        {
            var addToCache = function (url, resource)
            {
                var key = ("get:" + baseUrl + url).toLowerCase();
                if (!cache[key] || cache[key].status !== 200)
                {
                    if (_.isString(resource))
                    {
                        $http.get(resource).then(function (response)
                        {
                            cache[key] = {data: response.data, status: 200};
                        });
                        cache[key] = {data: {}, status: 503};
                    }
                    else
                    {
                        cache[key] = {data: resource, status: 200};
                    }
                }
            };

            addToCache('/api/v1/badges/read/' + slug, '/badges.json');
            addToCache('/api/v1/leaderboards/read/' + slug, '/leaderboards.json');
            addToCache('/api/v1/store/items/read/' + slug, '/storeitems.json');
            addToCache('/api/v1/game-notifications/keys/read/' + slug, '/gamenotifications.json');
            addToCache('/api/v1/game-notifications/usersettings/read/' + slug, {
                data: {
                    site_setting: 0,
                    email_setting: 0,
                    game_followed: 0
                },
                ok: true
            });
            addToCache('/api/v1/store/user/items/read/' + slug, {
                data: {userItems: {}},
                ok: true
            });
            addToCache('/api/v1/profiles/user', {
                data: {
                    username: "guest-00000",
                    displayname: "Unregistered User",
                    guest: false,
                    language: "en",
                    country: "GB",
                    anonymous: false
                },
                ok: true
            });
        };

        var hideConnecting = function ()
        {
            $scope.showConnecting = false;
        };

        var showConnecting = function ()
        {
            $scope.showConnecting = true;
            $scope.dots = '';
            var updateDots = function ()
            {
                if ($scope.dots.length > 8)
                {
                    $scope.dots = '';
                }
                $scope.dots += '.';
                if ($scope.showConnecting)
                {
                    $timeout(updateDots, 500);
                }
            };
            updateDots();
        };


        var playGame = function ()
        {
            hideConnecting();
            if (online.test())
            {
                goOnline();
            }
            $location.path('/play');
        };

        var setupCreateAccount = function (oAuthToken)
        {
            $http.get("https://www.googleapis.com/userinfo/v2/me",
            {
                headers: {
                    'Authorization': "Bearer " + oAuthToken
                }
            }).then(function (response)
            {
                hideConnecting();
                $scope.oAuthToken = oAuthToken;
                $scope.username = /^[^@]*/.exec(response.data.email)[0];
                $scope.email = response.data.email;
                $scope.baseUrl = baseUrl;
                $scope.promptCreate = true;
                angular.element($window).one('focus', function ()
                {
                    $scope.$apply(function ()
                    {
                        login(oAuthToken).then(playGame);
                    });
                });
            }, function ()
            {
                // We probably have a bad auth token - drop it and try the whole thing
                // again
                oauth.signOut();
                $scope.initialise();
            });
        };

        var login = function (oAuthToken)
        {
            return $http.post('/dynamic/login', {
                auth_provider: 'googleplay',
                credentials: oAuthToken,
                rememberme: true
            }).then(angular.noop, function ()
            {
                setupCreateAccount(oAuthToken);
                return $q.reject();
            });
        };


        $scope.initialise = function ()
        {
            localStorage.initialise().then(function ()
            {
                localStorage.httpCache = localStorage.httpCache || {};
                initialiseCache(localStorage.httpCache);
                $http.setCacheProvider(localStorage);

                if (online.test())
                {
                    // try and log in to google play
                    oauth.signIn().then(function (oAuthToken)
                    {
                        document.getElementById('login-webview').src = baseUrl + '/acergames/#' + oAuthToken;

                        showConnecting();
                        if (localStorage.playedBefore)
                        {
                            $http.get('/dynamic/login-status').then(function (response)
                            {
                                if (response.data.value)
                                {
                                    playGame();
                                }
                                else
                                {
                                    login(oAuthToken).then(playGame);
                                }
                            }, $scope.play);
                        }
                        else
                        {
                            localStorage.playedBefore = true;
                            login(oAuthToken).then(playGame);
                        }
                    }, $scope.play);
                }
                else
                {
                    $scope.play();
                }
            });
        };

        $scope.createAccount = function ()
        {
            if (!$scope.disablePlay)
            {
                var username = $scope.username;
                $http.post('/dynamic/registration', {
                    auth_provider: 'googleplay',
                    credentials: $scope.oAuthToken,
                    username: username,
                    agreeterms: "true"
                }).then(function ()
                {
                    $scope.initialise();
                },
                function (response)
                {
                    var data = response.data || {};
                    var incorrect_fields = data.incorrect_fields || {};
                    if (incorrect_fields.username === "This username is not available")
                    {
                        $scope.takenUsernames[username] = true;
                    }
                });
            }
        };

        $scope.takenUsernames = $scope.takenUsernames || {};

        var validateUsername = function (name)
        {
            if (!_.isUndefined(name))
            {
                if (/[^a-zA-Z0-9\-]/.exec(name))
                {
                    $scope.errorMessage = "Username may only contain letters, numbers and hyphens";
                    $scope.disablePlay = true;
                }
                else if (name.length < 3 || name.length > 20)
                {
                    $scope.errorMessage = "Username must be between 3 and 20 characters long";
                    $scope.disablePlay = true;
                }
                else if ($scope.takenUsernames[name])
                {
                    $scope.errorMessage = "Username already in use, please choose something else";
                    $scope.disablePlay = true;
                }
                else
                {
                    $scope.errorMessage = false;
                    $scope.disablePlay = false;
                }
            }
        };

        $scope.$watch('username', validateUsername);
        $scope.$watch('takenUsernames', function () { validateUsername($scope.username); }, true);

        $scope.play = function ()
        {
            online.forceOffline();
            hideConnecting();
            $scope.showLinkInfo = false;
            $scope.showOffline = true;
            $timeout(playGame, 3000);
        };
    });

    app.controller('play', function ($scope, $http, $window, $location, oauth, slug, localStorage, online, sync, socket, offlineCache)
    {
        $scope.hasLocalData = function ()
        {
            return !_.isEmpty(localStorage.httpCache) || !_.isEmpty(localStorage.data.userData);
        };

        $scope.isOnline = online.test;

        if (online.test())
        {
            $scope.hasRemoteData = true;
        }

        var uploadData = function ()
        {
            sync.test().then(angular.noop, function () {
                sync.resolve({keepLocal: true});
            });
        };

        online.registerOnlineCallback(uploadData);

        $scope.$on('$destroy', function ()
        {
            online.removeOnlineCallback(uploadData);
        });

        $scope.play = function ()
        {
            // The original service is no longer available. Keep the game
            // fully local so its bundled engine and save data can still run.
            online.forceOffline();
            offlineCache.initialise().then(function ()
            {
                $scope.game = {
                    slug: slug,
                    playing: true
                };
            });
        };

        $scope.logout = function ()
        {
            oauth.signOut();
            // The dummy parameter forces the request to be formatted correctly
            $http.post('/dynamic/logout', {a: 'a'}).then(function ()
            {
                $location.path('/login');
            },
            function ()
            {
                $location.path('/login');
            });
        };

        $scope.clearLocalData = function ()
        {
            localStorage.httpCache = {};
            localStorage.data = {};
        };

        $scope.clearRemoteData = function ()
        {
            $http.post('/api/v1/games/create-session/' + slug + '/canvas').then(function (response)
            {
                var closeSession = function ()
                {
                    $http.post('/api/v1/games/destroy-session', {
                        gameSessionId: response.data.gameSessionId
                    });
                };
                $http.post('/api/v1/user-data/remove-all', {
                    gameSessionId: response.data.gameSessionId
                }).then(function ()
                {
                    $scope.hasRemoteData = false;
                    closeSession();
                }, closeSession);
            });
        };
    });

    app.controller('merge', function ($scope, $location, sync)
    {
        $scope.local = sync.getLocalSaveInfo();
        $scope.server = sync.getRemoteSaveInfo();

        $scope.keepLocal = function ()
        {
            sync.resolve({keepLocal: true}).then(function ()
            {
                $location.path('/play');
            });
        };

        $scope.keepServer = function ()
        {
            sync.resolve({keepLocal: false}).then(function ()
            {
                $location.path('/play');
            });
        };

    });


    app.directive('externalSrc', function ($http) {

        return {
            restrict: 'A',
            replace: true,
            template: '<img ng-src="{{ src }}" />',
            link: function (scope, el, attrs) {
                attrs.$observe('externalSrc', function (url) {
                    $http.get('/' + url, {responseType: 'blob'}).then(function (response) {
                        scope.src = window.URL.createObjectURL(response.data);
                    });
                });
            }
        };

    });


    app.run(['$rootScope', '$sce', 'offlineCache', 'online', function ($rootScope, $sce, offlineCache, online) {
        online.forceOffline();
        offlineCache.initialise();

        $rootScope.trustAsHtml = $sce.trustAsHtml;

        // Add safe apply for non-deterministically asynchronous updates
        $rootScope.safeApply = function (functionOrExpression)
        {
            if (!this.$$phase)
            {
                this.$apply(functionOrExpression);
            }
            else
            {
                this.$eval(functionOrExpression);
            }
        };
    }]);

})(window.angular, window._);
