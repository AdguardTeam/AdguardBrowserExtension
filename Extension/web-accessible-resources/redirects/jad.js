(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Jad(source) {
        var w = window;
        var isObject = function isObject(value) {
            return !!value && typeof value === "object";
        };
        if (isObject(w.jad) && isObject(w.jad.public) && typeof w.jad.public.setConfig === "function") {
            return;
        }
        var jad = isObject(w.jad) ? w.jad : {};
        var NO_ADS = "premium";
        var getValuesByKey = function getValuesByKey(keys, getValue) {
            var values = {};
            for (var i = 0; i < keys.length; i += 1) {
                values[String(keys[i])] = getValue();
            }
            return values;
        };
        var answer = function answer(keys, callback, getValue) {
            runProtected(callback, [ Array.isArray(keys) ? getValuesByKey(keys, getValue) : getValue() ]);
        };
        var getNoAds = function getNoAds() {
            return NO_ADS;
        };
        var getDailymotionCustomConfig = function getDailymotionCustomConfig(keys, callback) {
            answer(keys, callback, getNoAds);
        };
        var getVastUrl = function getVastUrl(keys, callback) {
            answer(keys, callback, noopStr);
        };
        jad.public = {
            addEventListener: noopFunc,
            addTargeting: noopFunc,
            clearTargeting: noopFunc,
            createNewPosition: falseFunc,
            disableAutoRefreshOnPosition: noopFunc,
            displayPositions: noopFunc,
            getAdsFromWebediads: noopFunc,
            getConfig: noopObject,
            getDailymotionAdsParamsForScript: getDailymotionCustomConfig,
            getDailymotionCustomConfig: getDailymotionCustomConfig,
            getDailymotionCustomConfigObject: function getDailymotionCustomConfigObject(keys, callback) {
                if (Array.isArray(keys)) {
                    runProtected(callback, [ getValuesByKey(keys, (function() {
                        return {
                            customParams: NO_ADS
                        };
                    })) ]);
                }
            },
            getDefaultDailymotionAdsParamsForScript: function getDefaultDailymotionAdsParamsForScript(keys) {
                return Array.isArray(keys) ? getValuesByKey(keys, getNoAds) : {};
            },
            getDefaultVideoAdUrl: function getDefaultVideoAdUrl(keys) {
                return Array.isArray(keys) ? getValuesByKey(keys, noopStr) : {};
            },
            getGeoloc: function getGeoloc(callback) {
                return runProtected(callback, [ null ]);
            },
            getNetwork: noopStr,
            getPage: noopStr,
            getSite: noopStr,
            getTargetingOnPosition: noopObject,
            getTrailers: function getTrailers(callback) {
                return runProtected(callback, [ [] ]);
            },
            getVastUrl: getVastUrl,
            getVideoAdUrl: getVastUrl,
            isGdprCompliant: function isGdprCompliant(vendor, callback) {
                return runProtected(callback, [ false ]);
            },
            loadPositions: noopFunc,
            refreshAds: noopFunc,
            removePosition: noopFunc,
            setConfig: noopFunc,
            setHashedId: noopFunc,
            setTargetingOnPosition: noopFunc,
            xplnGetVideoDailymotionPositions: noopArray
        };
        var runCommand = function runCommand(command) {
            if (typeof command !== "function") {
                return;
            }
            try {
                command();
            } catch (e) {}
        };
        var queue = Array.isArray(jad.cmd) ? jad.cmd : [];
        while (queue.length) {
            runCommand(queue.shift());
        }
        Object.defineProperty(queue, "push", {
            configurable: true,
            writable: true,
            value() {
                for (var _len = arguments.length, commands = new Array(_len), _key = 0; _key < _len; _key++) {
                    commands[_key] = arguments[_key];
                }
                commands.forEach(runCommand);
                return queue.length;
            }
        });
        jad.cmd = queue;
        w.jad = jad;
        hit(source);
    }
    function falseFunc() {
        return !1;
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
    function noopObject() {
        return {};
    }
    function noopStr() {
        return "";
    }
    function runProtected(t, n, c) {
        if ("function" == typeof t) {
            var e = arguments.length > 2 ? c : null;
            try {
                t.apply(e, n);
            } catch (t) {}
        }
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Jad.apply(this, updatedArgs);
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
    name: "jad",
    args: []
}, []);