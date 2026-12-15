(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function PianoAnalytics(source) {
        var w = window;
        var isObject = function isObject(value) {
            return !!value && typeof value === "object";
        };
        var hasOwn = function hasOwn(obj, key) {
            return Object.prototype.hasOwnProperty.call(obj, key);
        };
        var configuration = {
            globalVarName: "pa",
            queueVarName: "_paq"
        };
        var startConfiguration = {};
        var isEmpty = function isEmpty(value) {
            return value === null || value === undefined || value === "";
        };
        var setConfigurationValue = function setConfigurationValue(name, value) {
            if (typeof name === "string" && !isEmpty(value)) {
                configuration[name] = value;
            }
        };
        var getConfigurationValue = function getConfigurationValue(name) {
            var value = typeof name === "string" ? configuration[name] : undefined;
            if (value !== undefined) {
                return value;
            }
            return name === "privacyDefaultMode" ? "optin" : null;
        };
        var applyConfiguration = function applyConfiguration(values) {
            if (!isObject(values)) {
                return;
            }
            Object.keys(values).forEach((function(name) {
                if (name === "privacy") {
                    return;
                }
                var value = values[name];
                if (!isEmpty(value)) {
                    setConfigurationValue(name, value);
                    startConfiguration[name] = value;
                }
            }));
        };
        try {
            var script = w.document.currentScript;
            if (script && script.dataset && typeof script.dataset.config === "string") {
                applyConfiguration(JSON.parse(script.dataset.config));
            }
        } catch (e) {}
        applyConfiguration(w._pac);
        var globalName = typeof configuration.globalVarName === "string" && configuration.globalVarName ? configuration.globalVarName : "pa";
        var queueName = typeof configuration.queueVarName === "string" && configuration.queueVarName ? configuration.queueVarName : "_paq";
        var isSdk = function isSdk(value) {
            return isObject(value) && typeof value.sendEvent === "function";
        };
        var isRealSdk = function isRealSdk(value) {
            return isSdk(value) && typeof value.PA === "function";
        };
        if (isRealSdk(w[globalName]) || isObject(w.pianoAnalytics) && isRealSdk(w.pianoAnalytics.pianoAnalytics)) {
            return;
        }
        var createInstance = function createInstance() {
            var visitorId = null;
            var returnArgument = function returnArgument(value) {
                return value;
            };
            var pa = {};
            pa.setConfiguration = setConfigurationValue;
            pa.setConfigurations = function(values) {
                if (isObject(values)) {
                    Object.keys(values).forEach((function(name) {
                        setConfigurationValue(name, values[name]);
                    }));
                }
            };
            pa.getConfiguration = getConfigurationValue;
            pa.sendEvent = noopFunc;
            pa.sendEvents = noopFunc;
            pa.setProperty = noopFunc;
            pa.setProperties = noopFunc;
            pa.deleteProperty = noopFunc;
            pa.setContentProperty = noopFunc;
            pa.setContentProperties = noopFunc;
            pa.refresh = noopFunc;
            pa.setUser = noopFunc;
            pa.getUser = function(callback) {
                return runProtected(callback, [ null ]);
            };
            pa.deleteUser = function(callback) {
                return runProtected(callback, []);
            };
            pa.setVisitorId = function(value) {
                visitorId = value;
            };
            pa.getVisitorId = function(callback) {
                runProtected(callback, [ visitorId ]);
                return callback === undefined ? visitorId : undefined;
            };
            var createPrivacyRules = function createPrivacyRules() {
                return {
                    properties: noopFunc,
                    property: noopFunc,
                    storageKeys: noopFunc,
                    storageKey: noopFunc,
                    events: noopFunc,
                    event: noopFunc
                };
            };
            var pdl;
            var requiresConsent = false;
            try {
                pdl = w.pdl;
                requiresConsent = !!pdl && !!pdl.requireConsent;
            } catch (e) {}
            var consentDefaultMode = configuration.consentDefaultMode;
            var isLegacyPrivacy = !requiresConsent && !consentDefaultMode;
            var consentDefault = consentDefaultMode || "opt-in";
            var isConsentPinned = !requiresConsent && !!consentDefaultMode;
            var hasPreset = false;
            var presetMode = null;
            if (requiresConsent) {
                try {
                    var consentOptions = pdl.consent;
                    if (consentOptions) {
                        var preset = consentOptions.defaultPreset;
                        if (preset) {
                            Object.keys(preset).forEach((function(product) {
                                if (product.toLowerCase() === "pa") {
                                    var mode = preset[product];
                                    if (mode === "opt-in" || mode === "essential" || mode === "opt-out") {
                                        presetMode = mode;
                                    }
                                }
                            }));
                            hasPreset = true;
                        }
                    }
                } catch (e) {}
            }
            var createPrivacyMode = function createPrivacyMode(name, consent) {
                return {
                    name: name,
                    properties: {
                        include: {
                            visitor_privacy_consent: consent,
                            visitor_privacy_mode: name
                        }
                    }
                };
            };
            var privacy = {
                currentMode: "",
                modes: {
                    optin: createPrivacyMode("optin", true),
                    optout: createPrivacyMode("optout", false),
                    "no-consent": createPrivacyMode("no-consent", false),
                    "no-storage": createPrivacyMode("no-storage", false),
                    exempt: createPrivacyMode("exempt", false)
                }
            };
            var storedPrivacyMode = null;
            var isPrivacyMode = function isPrivacyMode(mode) {
                try {
                    var modes = privacy.modes;
                    return typeof mode === "string" && hasOwn(modes, mode) && !!modes[mode];
                } catch (e) {
                    return false;
                }
            };
            var setPrivacyMode = function setPrivacyMode(mode) {
                if (mode !== privacy.currentMode && isPrivacyMode(mode)) {
                    privacy.currentMode = mode;
                    if (mode === "no-consent" || mode === "no-storage") {
                        storedPrivacyMode = null;
                    } else {
                        storedPrivacyMode = mode;
                    }
                }
            };
            Object.assign(privacy, {
                include: createPrivacyRules(),
                exclude: createPrivacyRules(),
                init: function init() {
                    if (isLegacyPrivacy) {
                        setPrivacyMode(isPrivacyMode(storedPrivacyMode) ? storedPrivacyMode : getConfigurationValue("privacyDefaultMode"));
                    }
                },
                createMode: function createMode(name, consent) {
                    try {
                        if (typeof name !== "string" || privacy.modes[name]) {
                            return;
                        }
                        privacy.modes[name] = createPrivacyMode(name, consent);
                    } catch (e) {}
                },
                setMode: function setMode(mode) {
                    setPrivacyMode(mode);
                },
                getMode: function getMode() {
                    return privacy.currentMode;
                },
                getModeMetadata: function getModeMetadata() {
                    try {
                        var mode = privacy.currentMode;
                        var include = isPrivacyMode(mode) ? privacy.modes[mode].properties.include : null;
                        return isObject(include) ? include : {};
                    } catch (e) {
                        return {};
                    }
                },
                isEventAllowed: trueFunc,
                isPropAllowed: trueFunc,
                isKeyAllowed: trueFunc,
                filterProps: returnArgument,
                filterEvents: returnArgument,
                filterKeys: noopFunc,
                setItem: function setItem(key, value, expiration, callback) {
                    runProtected(callback, []);
                }
            });
            pa.privacy = privacy;
            if (isLegacyPrivacy) {
                setPrivacyMode(getConfigurationValue("privacyDefaultMode"));
            }
            var consentMode = hasPreset ? presetMode || "opt-in" : null;
            var isConsentEnabled = function isConsentEnabled() {
                if (isConsentPinned) {
                    return true;
                }
                try {
                    var currentPdl = w.pdl;
                    return !!currentPdl && !!currentPdl.requireConsent;
                } catch (e) {
                    return false;
                }
            };
            pa.consent = {
                init: noopFunc,
                initMode: noopFunc,
                setMode: function setMode(mode) {
                    if (!isConsentEnabled()) {
                        consentMode = null;
                    } else if (mode === "opt-in" || mode === "essential" || mode === "opt-out" || mode === "custom") {
                        consentMode = mode;
                    }
                },
                getMode: function getMode() {
                    return consentMode || consentDefault;
                },
                setPresets: noopFunc,
                setCustomModeMetadata: noopFunc,
                setAllPurposes: noopFunc,
                setByPurpose: noopFunc,
                getByPurpose: noopObject,
                getModeMetadata: noopObject,
                getConsentItems: noopObject,
                isPAConsentDisabled: falseFunc,
                isEventAllowed: trueFunc,
                isPropAllowed: trueFunc,
                isKeyAllowed: trueFunc,
                filterProps: returnArgument,
                filterEvents: returnArgument,
                filterKeys: noopFunc,
                setItem: function setItem(key, value, expiration, callback) {
                    runProtected(callback, []);
                }
            };
            var Media = function Media() {};
            var MEDIA_METHODS = [ "set", "setProps", "del", "delProps", "track", "heartbeat", "bufferHeartbeat", "rebufferHeartbeat", "play", "bufferStart", "playbackStart", "playbackResumed", "playbackPaused", "playbackStopped", "playbackKill", "seek", "seekBackward", "seekForward", "seekStart", "adClick", "adSkip", "error", "display", "close", "volume", "subtitleOn", "subtitleOff", "fullscreenOn", "fullscreenOff", "quality", "speed", "share", "setPlaybackSpeed" ];
            MEDIA_METHODS.forEach((function(name) {
                Media.prototype[name] = noopFunc;
            }));
            Media.prototype.get = noopFunc;
            Media.prototype.getProps = noopObject;
            Media.prototype.getSessionID = noopStr;
            pa.avInsights = {
                Media: Media
            };
            return pa;
        };
        var runCommand = function runCommand(instance, command) {
            if (!Array.isArray(command) || typeof command[0] !== "string") {
                return;
            }
            var path = command[0].split(".");
            var owner = instance;
            for (var i = 0; i < path.length - 1; i += 1) {
                if (!isObject(owner) || !hasOwn(owner, path[i])) {
                    return;
                }
                owner = owner[path[i]];
            }
            var name = path[path.length - 1];
            if (isObject(owner) && hasOwn(owner, name) && typeof owner[name] === "function") {
                try {
                    owner[name].apply(owner, command.slice(1));
                } catch (e) {}
            }
        };
        var QUEUE_RECORD_KEY = Symbol.for("adguard.piano-analytics.queue-owner");
        var pageQueue = w[queueName];
        var queue = Array.isArray(pageQueue) ? pageQueue : [];
        var record = hasOwn(queue, QUEUE_RECORD_KEY) ? queue[QUEUE_RECORD_KEY] : null;
        var taken = record ? record.pa : null;
        if (taken) {
            var takenConfiguration = isObject(record.configuration) ? record.configuration : {};
            Object.keys(startConfiguration).forEach((function(name) {
                if (takenConfiguration[name] === undefined) {
                    taken.setConfiguration(name, startConfiguration[name]);
                }
            }));
            if (!w[globalName]) {
                w[globalName] = taken;
                hit(source);
            }
            return;
        }
        var instance = createInstance();
        try {
            Object.defineProperty(queue, QUEUE_RECORD_KEY, {
                value: {
                    pa: instance,
                    configuration: configuration
                }
            });
        } catch (e) {}
        var installPush = function installPush() {
            var replaced = typeof queue.push === "function" ? queue.push : Array.prototype.push;
            var handler = function push() {
                for (var _len = arguments.length, commands = new Array(_len), _key = 0; _key < _len; _key++) {
                    commands[_key] = arguments[_key];
                }
                commands.forEach((function(command) {
                    return runCommand(instance, command);
                }));
                return replaced.apply(queue, commands);
            };
            if (hasOwn(queue, "push")) {
                try {
                    queue.push = handler;
                } catch (e) {}
            }
            if (queue.push !== handler) {
                try {
                    Object.defineProperty(queue, "push", {
                        configurable: true,
                        writable: true,
                        value: handler
                    });
                } catch (e) {}
            }
        };
        for (var i = 0; i < queue.length; i += 1) {
            try {
                runCommand(instance, queue[i]);
            } catch (e) {}
        }
        try {
            installPush();
        } catch (e) {}
        w[queueName] = queue;
        w.pianoAnalytics = {
            pianoAnalytics: instance
        };
        if (!w[globalName]) {
            w[globalName] = instance;
        }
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
    function trueFunc() {
        return !0;
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        PianoAnalytics.apply(this, updatedArgs);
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
    name: "piano-analytics",
    args: []
}, []);