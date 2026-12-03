'use strict';
(function (angular, _)
{
    var module = angular.module('game.host');

    // For local people
    module.service('localStorage', ['$q', '$rootScope', '$timeout', '$window', '$http', 'chrome', function ($q, $rootScope, $timeout, $window, $http, chrome)
    {
        var initialisation;

        this.initialise = function ()
        {
            if (initialisation)
            {
                return initialisation;
            }

            var that = this;
            var initialised = $q.defer();
            initialisation = initialised.promise;

            var restore = function (data)
            {
                $rootScope.safeApply(function ()
                {
                    data = data || {};
                    delete data.initialise;
                    _.extend(that, data);
                    initialised.resolve();

                    var saveTimer;
                    var saveToServer = function ()
                    {
                        try
                        {
                            var payload = JSON.stringify(that);
                            if ($window.electronAPI)
                            {
                                $window.electronAPI.saveData(that);
                            }
                            else
                            {
                                if ($window.fetch)
                                {
                                    $window.fetch('/api/save', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: payload
                                    }).catch(function () {});
                                }
                                $window.localStorage.setItem('polycraft.save', payload);
                            }
                        }
                        catch (ignore) {}
                    };

                    $rootScope.$watch(function ()
                    {
                        return that;
                    }, function ()
                    {
                        if (chrome && chrome.storage && chrome.storage.local && !$window.location.hostname)
                        {
                            chrome.storage.local.set(that);
                        }
                        else
                        {
                            $timeout.cancel(saveTimer);
                            saveTimer = $timeout(saveToServer, 200);
                        }
                    }, true);

                    // Ensure progress is flushed when closing tab
                    $window.addEventListener('beforeunload', function ()
                    {
                        try
                        {
                            var payload = JSON.stringify(that);
                            if ($window.navigator && $window.navigator.sendBeacon)
                            {
                                $window.navigator.sendBeacon('/api/save', payload);
                            }
                            $window.localStorage.setItem('polycraft.save', payload);
                        }
                        catch (ignore) {}
                    });
                });
            };

            if (chrome && chrome.storage && chrome.storage.local && !$window.location.hostname)
            {
                chrome.storage.local.get(null, restore);
            }
            else if ($window.electronAPI)
            {
                $window.electronAPI.loadData().then(restore).catch(function () { restore({}); });
            }
            else
            {
                var savedLocal = {};
                try
                {
                    savedLocal = JSON.parse($window.localStorage.getItem('polycraft.save') || '{}');
                }
                catch (ignore) {}

                // Load from server save file first
                $http.get('/api/save').then(function (response)
                {
                    if (response && response.data && response.data.ok && response.data.data && Object.keys(response.data.data).length > 0)
                    {
                        restore(response.data.data);
                    }
                    else if (savedLocal && Object.keys(savedLocal).length > 0)
                    {
                        restore(savedLocal);
                    }
                    else
                    {
                        restore({});
                    }
                }, function ()
                {
                    restore(savedLocal || {});
                });
            }

            return initialised.promise;
        };
    }]);
})(window.angular, window._);
