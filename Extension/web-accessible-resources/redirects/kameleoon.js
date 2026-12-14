(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function KameleoonEngine(source) {
        var w = window;
        var doc = w.document;
        var existing = w.Kameleoon;
        if (existing && typeof existing === "object" && existing.API && typeof existing.API === "object") {
            return;
        }
        var POLLING_INTERVAL = 200;
        var SHADOW_POLLING_INTERVAL = 150;
        var loadTime = Date.now();
        var getSiteCode = function getSiteCode() {
            try {
                var el = doc.currentScript;
                var src = el && el.src || "";
                if (src === "") {
                    return "";
                }
                var match = /^([a-z0-9]+)\.kameleoon\.(?:io|eu|com)$/i.exec(new URL(src, doc.baseURI).hostname);
                return match ? match[1] : "";
            } catch (e) {
                return "";
            }
        };
        var siteCode = getSiteCode();
        var randomVisitorCode = function randomVisitorCode() {
            var chars = "abcdefghijklmnopqrstuvwxyz0123456789";
            var code = "";
            for (var i = 0; i < 16; i += 1) {
                code += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return code;
        };
        var queryAll = function queryAll(selector, root) {
            return queryKameleoonSelector(selector, root);
        };
        var runWhenConditionTrue = function runWhenConditionTrue(condition, callback, pollingInterval) {
            if (typeof condition !== "function" || typeof callback !== "function") {
                return;
            }
            var check = function check() {
                try {
                    return !!condition();
                } catch (e) {
                    return false;
                }
            };
            if (check()) {
                runProtected(callback, []);
                return;
            }
            var interval = typeof pollingInterval === "number" ? pollingInterval : POLLING_INTERVAL;
            var id = w.setInterval((function() {
                if (check()) {
                    w.clearInterval(id);
                    runProtected(callback, []);
                }
            }), interval);
        };
        var dynamicChecks = [];
        var dynamicObserver = null;
        var observeDynamicElements = function observeDynamicElements() {
            if (dynamicObserver) {
                return;
            }
            var target = doc.body || doc.documentElement || doc;
            var options = {
                childList: true,
                subtree: true
            };
            var observer = new w.MutationObserver((function() {
                observer.disconnect();
                try {
                    dynamicChecks.forEach((function(check) {
                        try {
                            check();
                        } catch (e) {}
                    }));
                } finally {
                    observer.observe(target, options);
                }
            }));
            observer.observe(target, options);
            dynamicObserver = observer;
        };
        var watchElements = function watchElements(find, callback, pollingInterval, isDynamic, initial, isInDocument) {
            var passed = new WeakSet;
            var stop = noopFunc;
            var process = function process(found) {
                var elements = (found || find()).filter((function(element) {
                    return !passed.has(element);
                }));
                if (elements.length === 0) {
                    return false;
                }
                elements.forEach((function(element) {
                    return passed.add(element);
                }));
                runProtected(callback, [ elements ]);
                return !isDynamic;
            };
            var canObserve = typeof w.MutationObserver === "function";
            if (isDynamic && isInDocument && canObserve) {
                var passFirst = function passFirst(found) {
                    observeDynamicElements();
                    process(found);
                    dynamicChecks.push((function() {
                        process();
                    }));
                };
                if (initial && initial.length > 0) {
                    passFirst(initial);
                    return;
                }
                if (typeof pollingInterval === "number") {
                    var id = w.setInterval((function() {
                        var found = find();
                        if (found.length > 0) {
                            w.clearInterval(id);
                            passFirst(found);
                        }
                    }), pollingInterval);
                    return;
                }
                var firstObserver = new w.MutationObserver((function() {
                    var found = find();
                    if (found.length > 0) {
                        firstObserver.disconnect();
                        passFirst(found);
                    }
                }));
                firstObserver.observe(doc.documentElement || doc, {
                    attributes: true,
                    characterData: true,
                    childList: true,
                    subtree: true
                });
                return;
            }
            if (typeof pollingInterval === "number") {
                if (process(initial)) {
                    return;
                }
                var _id = w.setInterval((function() {
                    if (process()) {
                        stop();
                    }
                }), pollingInterval);
                stop = function stop() {
                    return w.clearInterval(_id);
                };
                return;
            }
            if (!canObserve) {
                process(initial);
                return;
            }
            if (process(initial)) {
                return;
            }
            var observer = new w.MutationObserver((function() {
                if (process()) {
                    observer.disconnect();
                }
            }));
            observer.observe(doc.documentElement || doc, {
                attributes: true,
                characterData: true,
                childList: true,
                subtree: true
            });
        };
        var runWhenElementPresent = function runWhenElementPresent(selector, callback, pollingInterval, isDynamicElement) {
            if (typeof callback !== "function") {
                return;
            }
            var hasError = false;
            var initial = queryKameleoonSelector(selector, undefined, (function() {
                hasError = true;
            }));
            if (hasError) {
                return;
            }
            watchElements((function() {
                return queryAll(selector);
            }), callback, pollingInterval, isDynamicElement, initial, true);
        };
        var runWhenShadowRootElementPresent = function runWhenShadowRootElementPresent(parentSelector, shadowRootElementSelector, callback, isDynamicElement) {
            if (typeof callback !== "function") {
                return;
            }
            var hasError = false;
            var initialHosts = queryKameleoonSelector(parentSelector, undefined, (function() {
                hasError = true;
            }));
            if (hasError) {
                return;
            }
            var findIn = function findIn(hosts) {
                var elements = [];
                hosts.forEach((function(host) {
                    if (host.shadowRoot) {
                        elements = elements.concat(queryAll(shadowRootElementSelector, host.shadowRoot));
                    }
                }));
                return elements;
            };
            watchElements((function() {
                return findIn(queryAll(parentSelector));
            }), callback, SHADOW_POLLING_INTERVAL, isDynamicElement, findIn(initialHosts));
        };
        var createHash = function createHash(value) {
            var str = String(value);
            var hash = 0;
            for (var i = 0; i < str.length; i += 1) {
                hash = (hash << 5) - hash + str.charCodeAt(i) | 0;
            }
            return hash;
        };
        var getURLParameters = function getURLParameters() {
            var params = {};
            var hash = w.location.hash.substring(1).replace(/\?/g, "&");
            var search = w.location.search.substring(1);
            var parts = (search ? search.split("&") : []).concat(hash ? hash.split("&") : []);
            parts.forEach((function(part) {
                var pair = part.split("=");
                try {
                    params[decodeURIComponent(pair[0])] = pair[1] ? decodeURIComponent(pair[1]) : null;
                } catch (e) {
                    params[unescape(pair[0])] = pair[1] ? unescape(pair[1]) : null;
                }
            }));
            return params;
        };
        var clickEvent = null;
        var getClickEvent = function getClickEvent() {
            if (clickEvent !== null) {
                return clickEvent;
            }
            var root = doc.documentElement;
            var eventName = "ontouchend" in (root || w) ? "touchend" : "mousedown";
            if (root) {
                clickEvent = eventName;
            }
            return eventName;
        };
        var touchMoved;
        var touchListenersAdded = false;
        var addTouchListeners = function addTouchListeners() {
            if (touchListenersAdded || getClickEvent() !== "touchend") {
                return;
            }
            touchListenersAdded = true;
            doc.addEventListener("touchmove", (function() {
                touchMoved = true;
            }));
            doc.addEventListener("touchstart", (function() {
                touchMoved = false;
            }));
        };
        var currentVisit = {
            acquisitionChannel: "",
            activatedExperiments: [],
            activatedPersonalizations: [],
            activatedSegments: {},
            clicks: 0,
            conversions: {},
            currentProduct: null,
            customData: {},
            device: {
                browser: "",
                browserVersion: "",
                type: ""
            },
            duration: 0,
            geolocation: {
                city: "",
                country: "",
                latitude: null,
                longitude: null,
                postalCode: "",
                region: ""
            },
            index: 0,
            landingPageURL: "",
            lastEventDate: loadTime,
            locale: "",
            pageURLsVisited: {},
            pageViews: 1,
            products: [],
            startDate: loadTime,
            weather: {
                cloudiness: null,
                conditionCode: null,
                conditionDescription: "",
                humidity: null,
                pressure: null,
                sunrise: null,
                sunset: null,
                temperature: null,
                windSpeed: null
            }
        };
        var retrieveDataFromRemoteSource = function retrieveDataFromRemoteSource(key, callback) {
            var call = function call() {
                if (typeof callback !== "function") {
                    return undefined;
                }
                var result;
                runProtected((function() {
                    result = callback({});
                }), []);
                return result;
            };
            if (!Array.isArray(key)) {
                return Promise.resolve().then(call);
            }
            if (key.length === 0) {
                return call();
            }
            Promise.resolve().then(call);
            return undefined;
        };
        var triggered = [];
        var getters = {
            getAll: noopArray,
            getActive: noopArray,
            getActivatedInVisit: noopArray,
            getById: noopNull,
            getByName: noopNull,
            getTriggeredInVisit: noopArray
        };
        var api = {
            Core: {
                disableLegalConsent: noopFunc,
                enableDynamicRefresh: noopFunc,
                enableLegalConsent: noopFunc,
                enableSinglePageSupport: noopFunc,
                getConfiguration: function getConfiguration() {
                    return {
                        generationTime: loadTime,
                        goals: {},
                        singlePageSupport: false,
                        siteCode: siteCode
                    };
                },
                load: noopFunc,
                processRedirect: noopFunc,
                runWhenConditionTrue: runWhenConditionTrue,
                runWhenElementPresent: runWhenElementPresent,
                runWhenShadowRootElementPresent: runWhenShadowRootElementPresent
            },
            CurrentVisit: currentVisit,
            Data: {
                performRemoteSynchronization: noopFunc,
                readLocalData: noopNull,
                resetCustomData: noopFunc,
                retrieveDataFromRemoteSource: retrieveDataFromRemoteSource,
                setCustomData: noopFunc,
                writeLocalData: noopFunc
            },
            Events: {
                trigger: function trigger(name) {
                    triggered.push(name);
                },
                triggered: triggered
            },
            Experiments: {
                assignVariation: noopFunc,
                block: noopFunc,
                getActivatedInVisit: getters.getActivatedInVisit,
                getActive: getters.getActive,
                getAll: getters.getAll,
                getById: getters.getById,
                getByName: getters.getByName,
                getTriggeredInVisit: getters.getTriggeredInVisit,
                trigger: noopFunc,
                triggerExperiment: noopFunc
            },
            Goals: {
                cancelConversion: noopFunc,
                processConversion: noopFunc,
                processConversions: noopFunc
            },
            Personalizations: {
                block: noopFunc,
                disable: noopFunc,
                getActivatedInVisit: getters.getActivatedInVisit,
                getActive: getters.getActive,
                getAll: getters.getAll,
                getById: getters.getById,
                getByName: getters.getByName,
                getTriggeredInVisit: getters.getTriggeredInVisit,
                trigger: noopFunc
            },
            Products: {
                obtainFullSearchProducts: noopFunc,
                obtainInstantSearchProducts: noopFunc,
                obtainProductData: noopFunc,
                obtainProductInteractions: noopFunc,
                obtainRecommendedCollections: noopFunc,
                obtainRecommendedProducts: noopFunc,
                trackAddToCart: noopFunc,
                trackAddToWishList: noopFunc,
                trackCategoryView: noopFunc,
                trackProductView: noopFunc,
                trackSearchQuery: noopFunc,
                trackTransaction: noopFunc
            },
            Segments: {
                getAll: getters.getAll,
                getById: getters.getById,
                getByName: getters.getByName,
                reevaluate: noopFunc,
                trigger: noopFunc
            },
            Tracking: {
                processOmniture: noopFunc
            },
            Triggers: {
                getAll: getters.getAll,
                getById: getters.getById,
                getByName: getters.getByName,
                reevaluate: noopFunc,
                trigger: noopFunc
            },
            Utils: {
                addEventListener: function addEventListener(element, eventName, listener, options) {
                    try {
                        element.addEventListener(eventName, listener, options);
                    } catch (e) {}
                },
                addUniversalClickListener: function addUniversalClickListener(element, listener) {
                    try {
                        var eventName = getClickEvent();
                        element.addEventListener(eventName, (function(event) {
                            if (touchMoved) {
                                return;
                            }
                            var target = event.target;
                            if (eventName === "touchend" && target && typeof target.closest === "function" && target.closest("[disabled]")) {
                                return;
                            }
                            runProtected(listener, [ event ]);
                        }));
                        addTouchListeners();
                    } catch (e) {}
                },
                clearInterval: function clearInterval(id) {
                    return w.clearInterval(id);
                },
                clearTimeout: function clearTimeout(id) {
                    return w.clearTimeout(id);
                },
                createHash: createHash,
                getURLParameters: getURLParameters,
                performRequest: noopFunc,
                querySelectorAll: queryAll,
                setInterval: function setInterval(callback, delay) {
                    return w.setInterval(callback, typeof delay === "number" ? delay : POLLING_INTERVAL);
                },
                setTimeout: function setTimeout(callback, delay) {
                    return w.setTimeout(callback, typeof delay === "number" ? delay : POLLING_INTERVAL);
                }
            },
            Variations: {
                execute: noopFunc
            },
            Visitor: {
                code: randomVisitorCode(),
                currentVisit: currentVisit,
                customData: {},
                experimentLegalConsent: false,
                firstVisitStartDate: loadTime,
                getCustomDataVisitor: noopObject,
                numberOfVisits: 1,
                personalizationLegalConsent: false,
                personalizationsActive: false,
                previousVisit: null,
                productRecommendationLegalConsent: false,
                setVisitorCode: noopFunc,
                timeStartedEldestVisit: loadTime,
                visits: [ currentVisit ]
            }
        };
        Object.defineProperty(api.Utils, "touchMoveEvent", {
            enumerable: true,
            get: function get() {
                return touchMoved;
            }
        });
        Object.defineProperty(api.Utils, "mouseDownEvent", {
            enumerable: true,
            get: getClickEvent
        });
        w.Kameleoon = {
            API: api,
            Analyst: {
                load: noopFunc
            },
            Gatherer: {},
            Internals: {},
            Loader: {},
            Targeting: {},
            Tracking: {},
            Utils: {
                runProtectedScript: noopFunc
            }
        };
        var displayPage = w.kameleoonDisplayPage;
        if (typeof displayPage === "function") {
            if (typeof w.kameleoonDisplayPageTimeOut === "number") {
                w.clearTimeout(w.kameleoonDisplayPageTimeOut);
            }
            runProtected(displayPage, [ true ]);
        } else if (w.kameleoonDisplayPageTimeOut === undefined) {
            w.kameleoonDisplayPageTimeOut = true;
        }
        var loadingStyle = doc.getElementById("kameleoonLoadingStyleSheet");
        if (loadingStyle && loadingStyle.parentNode) {
            loadingStyle.parentNode.removeChild(loadingStyle);
        }
        var runCommand = function runCommand(item) {
            if (typeof item === "function") {
                runProtected(item, []);
                return;
            }
            if (Array.isArray(item)) {
                if (typeof item[0] !== "string") {
                    return;
                }
                var path = item[0].replace(/^Kameleoon\.API\./, "").split(".");
                if (path.length !== 2) {
                    return;
                }
                var namespace = Object.prototype.hasOwnProperty.call(api, path[0]) ? api[path[0]] : undefined;
                var method = namespace && Object.prototype.hasOwnProperty.call(namespace, path[1]) ? namespace[path[1]] : undefined;
                if (typeof method === "function") {
                    try {
                        method.apply(namespace, item.slice(1));
                    } catch (e) {}
                }
                return;
            }
            if (item && typeof item === "object") {
                runProtected(item.command, []);
            }
        };
        var queue = Array.isArray(w.kameleoonQueue) ? w.kameleoonQueue : [];
        var queued = queue.splice(0, queue.length);
        Object.defineProperty(queue, "push", {
            configurable: true,
            writable: true,
            value() {
                for (var _len = arguments.length, items = new Array(_len), _key = 0; _key < _len; _key++) {
                    items[_key] = arguments[_key];
                }
                items.forEach(runCommand);
            }
        });
        w.kameleoonQueue = queue;
        var isImmediate = function isImmediate(item) {
            return !!item && typeof item === "object" && !Array.isArray(item) && item.level === "IMMEDIATE";
        };
        queued.filter(isImmediate).forEach(runCommand);
        queued.filter((function(item) {
            return !isImmediate(item);
        })).forEach(runCommand);
        var endLoadTime = Date.now();
        w.kameleoonEndLoadTime = endLoadTime;
        var startLoadTime = w.kameleoonStartLoadTime;
        var engineLoadTime = typeof startLoadTime === "number" && startLoadTime <= endLoadTime ? endLoadTime - startLoadTime : 0;
        hit(source);
        var dispatchEvents = function dispatchEvents() {
            var time = Date.now();
            try {
                w.dispatchEvent(new CustomEvent("Kameleoon::Loaded", {
                    detail: {
                        timeout: false,
                        loadTime: engineLoadTime,
                        time: time
                    }
                }));
                w.dispatchEvent(new CustomEvent("Kameleoon::Started", {
                    detail: {
                        newVisitorCode: true,
                        time: time
                    }
                }));
            } catch (e) {}
        };
        if (doc.readyState === "loading") {
            doc.addEventListener("DOMContentLoaded", dispatchEvents, {
                once: true
            });
        } else {
            w.setTimeout(dispatchEvents, 0);
        }
    }
    function hit(e) {
        if (e.verbose) {
            try {
                var n = console.trace.bind(console), i = "[AdGuard] ";
                "corelibs" === e.engine ? i += e.ruleText : (e.domainName && (i += `${e.domainName}`), 
                e.args ? i += `#%#//scriptlet('${e.name}', '${e.args.join("', '")}')` : i += `#%#//scriptlet('${e.name}')`), 
                n && n(i);
            } catch (e) {}
            "function" == typeof window.__debug && window.__debug(e);
        }
    }
    function noopArray() {
        return [];
    }
    function noopFunc() {}
    function noopNull() {
        return null;
    }
    function queryKameleoonSelector(e, t, r) {
        var n = window.document, reportError = function() {
            "function" == typeof r && r();
        }, _query = function(e, t) {
            var r = e, l = null == t ? n : t, i = null, f = [], u = [];
            if (/#([0-9]+.*)(?: |$)/.test(r)) {
                var a = r.charAt(1);
                r = r.replace(`#${a}`, `#\\3${a} `);
            }
            if ("" === r) return u;
            if (-1 !== r.indexOf("[") && -1 === r.indexOf("']") && -1 === r.indexOf('"]') && r.split(/(?=\.)|(?=#)|(?=\[)/).forEach((function(e) {
                if ("[" === e.charAt(0) && -1 === e.indexOf("']") && -1 === r.indexOf('"]') && -1 !== r.indexOf("=")) {
                    var t = e.split(/=(.+)?/), n = t[1].substring(0, t[1].length - 1);
                    r = r.replace(e, `${t[0]}='${n}']`);
                }
            })), -1 !== r.indexOf(":contains")) {
                var c = r.match(/:contains\(['"]([\s\S]+)['"]\)/);
                if (!c) return reportError(), u;
                i = c[1], "" === (r = r.replace(c[0], "")) && (r = "*");
            }
            if (l && l.querySelectorAll) if (-1 !== r.indexOf(":eq")) {
                for (var o = r.split(/:eq\([0-9]+\)/g), h = r.match(/(?!:eq\()[0-9]+/g) || [], s = l, g = 0; g < o.length && (o[g] = o[g].trim(), 
                ">" === o[g].charAt(0) && (o[g] = o[g].substring(1).trim()), null != s && "" !== o[g]); g += 1) s = g > h.length - 1 ? s.querySelectorAll(o[g]) : s.querySelectorAll(o[g])[h[g]];
                if (null == s) return u;
                void 0 !== s.length && null !== s.length || (s = [ s ]);
                var d = r.replace(/:eq\([0-9]+\)/g, "");
                if (d === r) return reportError(), u;
                for (var v = _query(d, n), p = [], x = 0; x < v.length; x += 1) for (var q = 0; q < s.length; q += 1) if (v[x] === s[q]) {
                    p.push(s[q]);
                    break;
                }
                f = p;
            } else try {
                f = l.querySelectorAll(r);
            } catch (e) {
                reportError(), f = [];
            }
            for (var y = 0; y < f.length; y += 1) {
                var O = f[y];
                (null === i || O.textContent && -1 !== O.textContent.indexOf(i)) && u.push(O);
            }
            return u;
        };
        if ("string" != typeof e) return reportError(), [];
        try {
            return _query(e, t);
        } catch (e) {
            return reportError(), [];
        }
    }
    function runProtected(t, n, c) {
        if ("function" == typeof t) {
            var e = arguments.length > 2 ? c : null;
            try {
                t.apply(e, n);
            } catch (t) {}
        }
    }
    function noopObject() {
        return {};
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        KameleoonEngine.apply(this, updatedArgs);
        if (source.uniqueId) {
            Object.defineProperty(Window.prototype.toString, uniqueIdentifier, {
                value: flag,
                enumerable: false,
                writable: false,
                configurable: false
            });
        }
    } catch (e) {
        console.log(e);
    }
})({
    name: "kameleoon",
    args: []
}, []);