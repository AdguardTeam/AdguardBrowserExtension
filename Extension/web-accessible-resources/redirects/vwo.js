(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Vwo(source) {
        var w = window;
        var doc = w.document;
        var existingCode = w._vwo_code;
        if (w.vwo_libExecuted === true || existingCode && existingCode.libExecuted === true) {
            return;
        }
        if (existingCode && typeof existingCode === "object") {
            existingCode.libExecuted = true;
            if (typeof w._vwo_settings_timer === "number") {
                w.clearTimeout(w._vwo_settings_timer);
            }
            if (typeof w._vwo_library_timer === "number") {
                w.clearTimeout(w._vwo_library_timer);
            }
            if (typeof existingCode.finish === "function") {
                runProtected((function() {
                    return existingCode.finish();
                }), []);
            }
        } else {
            w._vwo_code = {
                libExecuted: true,
                addScript: noopFunc,
                finish: noopFunc,
                finished: trueFunc,
                getSettings: noopFunc,
                getVersion: function getVersion() {
                    return 3;
                },
                hideEl: noopStr,
                hide_element: noopStr,
                hide_element_style: noopStr,
                init: noopFunc,
                library_tolerance: noopFunc,
                load: noopFunc,
                settings_tolerance: function settings_tolerance() {
                    return 0;
                },
                use_existing_jquery: falseFunc
            };
        }
        var hidingElement = doc.getElementById("_vis_opt_path_hides");
        if (hidingElement && hidingElement.parentNode) {
            hidingElement.parentNode.removeChild(hidingElement);
        }
        w.vwo_libExecuted = true;
        var LIB_LOADED = [ "onLibLoaded", "onVWOLoaded" ];
        var CAMPAIGNS_LOADED = [ "onCampaignsLoaded", "onVWOCampaignsLoaded" ];
        var isCommand = function isCommand(command, names) {
            return Array.isArray(command) && names.indexOf(command[0]) !== -1;
        };
        var runCommand = function runCommand(command) {
            if (isCommand(command, LIB_LOADED)) {
                runProtected(command[1], [ [ {}, [] ] ]);
            } else if (isCommand(command, CAMPAIGNS_LOADED)) {
                runProtected(command[1], [ {
                    bucketed_campaigns: []
                } ]);
            }
        };
        var getCrossDomainInfo = function getCrossDomainInfo() {
            var queue = w.VWO;
            var internal = queue && queue._;
            var prefix = internal && typeof internal.sKP === "string" && internal.sKP ? internal.sKP : "vwo";
            return {
                q: `${prefix}_q`,
                d: ""
            };
        };
        var setupQueue = function setupQueue(queueName) {
            var existing = w[queueName];
            var queue = Array.isArray(existing) ? existing : [];
            var queued = queue.splice(0, queue.length);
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
            if (typeof queue.event !== "function") {
                queue.event = noopFunc;
            }
            if (typeof queue.visitor !== "function") {
                queue.visitor = noopFunc;
            }
            if (typeof queue.getCrossDomainInfo !== "function") {
                queue.getCrossDomainInfo = getCrossDomainInfo;
            }
            var config = queue.visitorConfig && typeof queue.visitorConfig === "object" ? queue.visitorConfig : {};
            if (typeof config.destroySession !== "function") {
                config.destroySession = noopResolveVoid;
            }
            if (typeof config.getInfo !== "function") {
                config.getInfo = function() {
                    return {
                        loc: {}
                    };
                };
            }
            queue.visitorConfig = config;
            w[queueName] = queue;
            return queued;
        };
        var queuedCommands = setupQueue("VWO").concat(setupQueue("Wingify"));
        var defineGlobal = function defineGlobal(name, value) {
            if (w[name] === undefined) {
                w[name] = value;
            }
        };
        defineGlobal("_vwo_exp", {});
        defineGlobal("_vwo_exp_ids", []);
        defineGlobal("_vis_opt_goal_conversion", noopFunc);
        defineGlobal("_vis_opt_revenue_conversion", noopFunc);
        defineGlobal("_vis_opt_register_conversion", noopFunc);
        defineGlobal("_vis_opt_createCookie", noopFunc);
        defineGlobal("_vis_opt_element_loaded", noopFunc);
        defineGlobal("_vis_opt_readCookie", noopNull);
        var legacyQueue = Array.isArray(w._vis_opt_queue) ? w._vis_opt_queue : [];
        var legacyQueued = legacyQueue.splice(0, legacyQueue.length);
        Object.defineProperty(legacyQueue, "push", {
            configurable: true,
            writable: true,
            value() {
                for (var _len2 = arguments.length, items = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
                    items[_key2] = arguments[_key2];
                }
                items.forEach((function(item) {
                    return runProtected(item, []);
                }));
                return legacyQueue.length;
            }
        });
        w._vis_opt_queue = legacyQueue;
        queuedCommands.filter((function(command) {
            return isCommand(command, LIB_LOADED);
        })).forEach(runCommand);
        queuedCommands.filter((function(command) {
            return isCommand(command, CAMPAIGNS_LOADED);
        })).forEach(runCommand);
        legacyQueued.forEach((function(item) {
            return runProtected(item, []);
        }));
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
    function noopNull() {
        return null;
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
    function noopResolveVoid() {
        return Promise.resolve(void 0);
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Vwo.apply(this, updatedArgs);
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
    name: "vwo",
    args: []
}, []);