(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function SensorsAnalytics(source) {
        var w = window;
        var GLOBAL_NAME = "sensorsDataAnalytic201505";
        var isObject = function isObject(value) {
            return !!value && typeof value === "object";
        };
        var hasOwn = function hasOwn(obj, key) {
            return Object.prototype.hasOwnProperty.call(obj, key);
        };
        var isPlainObject = function isPlainObject(value) {
            return Object.prototype.toString.call(value) === "[object Object]";
        };
        var DEFAULT_TRACK_ATTRIBUTE = "data-sensors-click";
        var existing = w[GLOBAL_NAME];
        if (isObject(existing)) {
            return;
        }
        var snippetName = typeof existing === "string" && existing !== GLOBAL_NAME ? existing : "";
        var sd = {};
        var METHODS = [ "addReferrerHost", "appendProfile", "bind", "checkLatestProps", "clearAllRegister", "clearPageRegister", "deleteItem", "deleteProfile", "detectMode", "disableLocalLog", "disableSDK", "enableLocalLog", "enableSDK", "getAppStatus", "getCurrentDomain", "getDisabled", "getPresetProperties", "identify", "incrementProfile", "init", "initLatestProps", "initPara", "isNewUser", "log", "login", "loginWithKey", "logout", "on", "quick", "register", "registerFeature", "registerInterceptor", "registerOnce", "registerPage", "registerPropertyPlugin", "registerSession", "registerSessionOnce", "resetAnonymousIdentity", "setInitVar", "setItem", "setOnceProfile", "setProfile", "track", "trackLink", "trackLinks", "trackSignup", "unbind", "unsetProfile", "use" ];
        METHODS.forEach((function(name) {
            sd[name] = noopFunc;
        }));
        var callLater = function callLater(callback) {
            if (typeof callback === "function") {
                w.setTimeout((function() {
                    return runProtected(callback, []);
                }), 0);
            }
        };
        var CALLBACK_INDEXES = {
            track: 2,
            trackSignup: 3,
            login: 1,
            setProfile: 1,
            setOnceProfile: 1,
            appendProfile: 1,
            incrementProfile: 1,
            unsetProfile: 1,
            deleteProfile: 0
        };
        Object.keys(CALLBACK_INDEXES).forEach((function(name) {
            sd[name] = function callbackMethod() {
                callLater(arguments[CALLBACK_INDEXES[name]]);
            };
        }));
        var STATE_TYPE = {
            1: "1-init未开始",
            2: "2-init开始",
            3: "3-store完成"
        };
        var readyState = {
            state: 0,
            stateType: STATE_TYPE,
            historyState: [],
            getState() {
                return this.historyState.join("\n");
            },
            setState(state) {
                if (hasOwn(STATE_TYPE, String(state))) {
                    this.state = Number(state);
                    this.historyState.push(STATE_TYPE[state]);
                }
            }
        };
        sd.readyState = readyState;
        sd.para = {};
        sd.init = function(para) {
            if (readyState.state >= 2) {
                return;
            }
            if (isObject(para)) {
                sd.para = para;
            }
            var {heatmap: heatmap} = sd.para;
            if (isPlainObject(heatmap)) {
                var isName = function isName(attributeName) {
                    return !!attributeName && typeof attributeName === "string";
                };
                var attributes = Array.isArray(heatmap.track_attr) ? heatmap.track_attr.filter(isName) : [];
                attributes.push(DEFAULT_TRACK_ATTRIBUTE);
                heatmap.track_attr = attributes;
            }
            readyState.setState(2);
            readyState.setState(3);
        };
        sd.getAppStatus = noopNull;
        sd.getCurrentDomain = function() {
            return w.location.hostname;
        };
        sd.isNewUser = falseFunc;
        sd.getPresetProperties = function() {
            return {
                identities: {}
            };
        };
        var trackClick = function trackClick(element, tagName, props, callback) {
            var {heatmap: heatmap} = sd.para;
            var isCollected = isPlainObject(heatmap) && typeof heatmap.collect_element === "function" ? heatmap.collect_element(element) : true;
            if (!isCollected) {
                return;
            }
            if (tagName === "a" && heatmap && heatmap.isTrackLink === true) {
                return;
            }
            var clickCallback;
            if (typeof callback === "function") {
                clickCallback = callback;
            } else if (typeof props === "function") {
                clickCallback = props;
            }
            var clickProps = {};
            if (isPlainObject(props)) {
                Object.keys(props).forEach((function(key) {
                    if (props[key] !== undefined) {
                        Object.defineProperty(clickProps, key, {
                            value: props[key],
                            writable: true,
                            enumerable: true,
                            configurable: true
                        });
                    }
                }));
            }
            sd.track("$WebClick", clickProps, clickCallback);
        };
        var hasTrackAttribute = function hasTrackAttribute(element, names) {
            var list = typeof names === "string" ? [ names ] : names;
            if (!Array.isArray(list) || typeof element.hasAttribute !== "function") {
                return false;
            }
            return list.some((function(attributeName) {
                return element.hasAttribute(attributeName);
            }));
        };
        var CLICKABLE_TAGS = [ "button", "a", "input", "textarea" ];
        var loadTime = Date.now();
        var commonWays = {
            autoTrackIsUsed: false,
            isReady: function isReady(callback) {
                return runProtected(callback, []);
            },
            getUtm: noopObject,
            getStayTime: function getStayTime() {
                return (Date.now() - loadTime) / 1e3;
            },
            setProfileLocal: noopFunc,
            setInitReferrer: noopFunc,
            setSessionReferrer: noopFunc,
            setDefaultAttr: noopFunc,
            trackHeatMap: function trackHeatMap(element, props, callback) {
                if (!isObject(element) || !element.tagName) {
                    return;
                }
                var parent = element.parentNode;
                if (!parent || parent.nodeType !== 1) {
                    return;
                }
                var tagName = String(element.tagName).toLowerCase();
                var parentTagName = String(parent.tagName).toLowerCase();
                var {heatmap: heatmap} = sd.para;
                var attributes = heatmap && heatmap.track_attr ? heatmap.track_attr : [ DEFAULT_TRACK_ATTRIBUTE ];
                if (CLICKABLE_TAGS.indexOf(tagName) === -1 && parentTagName !== "a" && parentTagName !== "button" && !hasTrackAttribute(element, attributes)) {
                    trackClick(element, tagName, props, callback);
                }
            },
            trackAllHeatMap: function trackAllHeatMap(element, props, callback) {
                if (isObject(element) && element.tagName) {
                    trackClick(element, String(element.tagName).toLowerCase(), props, callback);
                }
            },
            autoTrack: function autoTrack(para, callback) {
                return callLater(callback);
            },
            autoTrackSinglePage: function autoTrackSinglePage(para, callback) {
                return callLater(callback);
            },
            autoTrackWithoutProfile: function autoTrackWithoutProfile(para, callback) {
                return callLater(callback);
            },
            getAnonymousID: noopStr,
            setPlugin: noopFunc,
            useModulePlugin: noopFunc,
            useAppPlugin: noopFunc
        };
        sd.commonWays = commonWays;
        sd.quick = function quick(command) {
            var args = Array.prototype.slice.call(arguments, 1);
            if (typeof command === "string" && hasOwn(commonWays, command) && typeof commonWays[command] === "function") {
                return commonWays[command].apply(commonWays, args);
            }
            runProtected(command, args, sd);
            return undefined;
        };
        sd.store = {
            getProps: noopObject,
            getSessionProps: noopObject,
            getOriginDistinctId: noopStr,
            getOriginUnionId: function getOriginUnionId() {
                return {
                    anonymous_id: ""
                };
            },
            getIdentities: noopObject,
            getAnonymousId: noopStr,
            getDistinctId: noopStr,
            getUnionId: function getUnionId() {
                return {
                    anonymous_id: ""
                };
            },
            getFirstId: noopStr,
            getCookieName: function getCookieName() {
                return "sensorsdata2015jssdkcross";
            },
            readObjectVal: noopNull,
            initSessionState: noopFunc,
            setOnce: noopFunc,
            set: noopFunc,
            change: noopFunc,
            setSessionProps: noopFunc,
            setSessionPropsOnce: noopFunc,
            setProps: noopFunc,
            setPropsOnce: noopFunc,
            clearAllProps: noopFunc,
            sessionSave: noopFunc,
            save: noopFunc,
            init: noopFunc,
            saveObjectVal: noopFunc
        };
        sd.modules = {};
        sd.lib_version = "1.28.2";
        sd.DEFAULT_SEND_TYPE = "image";
        var isDisabled = false;
        sd.disableSDK = function() {
            isDisabled = true;
        };
        sd.enableSDK = function() {
            isDisabled = false;
        };
        sd.getDisabled = function() {
            return isDisabled;
        };
        var DISABLED_METHODS = [ "appendProfile", "bind", "clearAllRegister", "clearPageRegister", "deleteItem", "deleteProfile", "getAppStatus", "identify", "incrementProfile", "login", "loginWithKey", "logout", "quick", "register", "registerOnce", "registerPage", "resetAnonymousIdentity", "setItem", "setOnceProfile", "setProfile", "track", "trackLink", "trackSignup", "unbind", "unsetProfile" ];
        DISABLED_METHODS.forEach((function(name) {
            var method = sd[name];
            sd[name] = function disabledMethod() {
                if (isDisabled) {
                    return undefined;
                }
                return method.apply(sd, arguments);
            };
        }));
        w[GLOBAL_NAME] = sd;
        if (snippetName) {
            var snippet = w[snippetName];
            if (snippet && isObject(snippet.para)) {
                sd.para = snippet.para;
            }
            var queue = snippet && Array.isArray(snippet._q) ? snippet._q : [];
            w[snippetName] = sd;
            sd.init();
            queue.forEach((function(command) {
                if (!Array.isArray(command) || typeof command[0] !== "string") {
                    return;
                }
                var method = sd[command[0]];
                if (hasOwn(sd, command[0]) && typeof method === "function") {
                    try {
                        method.apply(sd, Array.prototype.slice.call(command[1] || []));
                    } catch (e) {}
                }
            }));
        }
        hit(source);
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
    function noopFunc() {}
    function runProtected(t, n, c) {
        if ("function" == typeof t) {
            var e = arguments.length > 2 ? c : null;
            try {
                t.apply(e, n);
            } catch (t) {}
        }
    }
    function falseFunc() {
        return !1;
    }
    function noopNull() {
        return null;
    }
    function noopObject() {
        return {};
    }
    function noopStr() {
        return "";
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        SensorsAnalytics.apply(this, updatedArgs);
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
    name: "sensors-analytics",
    args: []
}, []);