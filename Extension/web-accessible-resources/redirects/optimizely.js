(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Optimizely(source) {
        var w = window;
        var doc = w.document;
        var existing = w.optimizely;
        var isLoadedClient = false;
        if (existing && !Array.isArray(existing)) {
            try {
                var client = existing;
                if (typeof client.get === "function") {
                    isLoadedClient = true;
                } else if (typeof client.push === "function" && typeof client.trackEvent === "function") {
                    var {data: _data} = client;
                    isLoadedClient = !!_data && typeof _data === "object";
                }
            } catch (e) {
                isLoadedClient = false;
            }
        }
        if (isLoadedClient) {
            return;
        }
        var CLIENT_NAME = "js";
        var CLIENT_VERSION = "0.261.0";
        var POLL_INTERVAL = 20;
        var hasOwn = function hasOwn(obj, key) {
            return Object.prototype.hasOwnProperty.call(obj, key);
        };
        var identityFromScript = function identityFromScript() {
            var blank = {
                accountId: null,
                projectId: null,
                revision: null
            };
            try {
                var el = doc.currentScript;
                var src = el && el.src || "";
                var direct = /\/(\d{6,})\.js/.exec(src);
                if (direct !== null) {
                    return {
                        accountId: null,
                        projectId: direct[1],
                        revision: null
                    };
                }
                var nested = /\/public\/(\d+)\/(\d+)\/(?:(\d+)_)?/.exec(src);
                if (nested !== null) {
                    return {
                        accountId: nested[1],
                        projectId: nested[2],
                        revision: nested[3] !== undefined ? nested[3] : null
                    };
                }
                return blank;
            } catch (e) {
                return blank;
            }
        };
        var observers = [];
        var mutationObserver = null;
        var releaseObserver = function releaseObserver() {
            if (observers.length !== 0 || mutationObserver === null) {
                return;
            }
            mutationObserver.disconnect();
            mutationObserver = null;
        };
        var drop = function drop(entry) {
            var index = observers.indexOf(entry);
            if (index !== -1) {
                observers.splice(index, 1);
            }
        };
        var isTimedOut = function isTimedOut(entry) {
            var {timeout: timeout} = entry.options;
            if (timeout === undefined || timeout === null) {
                return false;
            }
            if (typeof timeout === "function") {
                try {
                    return !!timeout();
                } catch (e) {
                    return false;
                }
            }
            return Date.now() - entry.start > Number(timeout);
        };
        var stopByTimeout = function stopByTimeout(entry) {
            if (entry.matched === 0 && typeof entry.options.onTimeout === "function") {
                runProtected((function() {
                    return entry.options.onTimeout();
                }), []);
            }
            return false;
        };
        var scanEntry = function scanEntry(entry) {
            if (isTimedOut(entry)) {
                return stopByTimeout(entry);
            }
            var nodes;
            try {
                nodes = doc.querySelectorAll(entry.selector);
            } catch (e) {
                return false;
            }
            var _loop = function _loop() {
                var node = nodes[i];
                if (entry.seen.has(node)) {
                    return 0;
                }
                entry.seen.add(node);
                entry.matched += 1;
                runProtected((function() {
                    return entry.callback(node);
                }), []);
                if (entry.once || observers.indexOf(entry) === -1) {
                    return {
                        v: false
                    };
                }
            }, _ret;
            for (var i = 0; i < nodes.length; i += 1) {
                _ret = _loop();
                if (_ret === 0) continue;
                if (_ret) return _ret.v;
            }
            return true;
        };
        var scanObservers = function scanObservers() {
            var entries = observers.slice();
            for (var i = 0; i < entries.length; i += 1) {
                if (observers.indexOf(entries[i]) !== -1 && scanEntry(entries[i]) === false) {
                    drop(entries[i]);
                }
            }
            releaseObserver();
        };
        var observeSelector = function observeSelector(selector, callback, options) {
            var valid = typeof selector === "string";
            if (valid) {
                try {
                    doc.querySelector(selector);
                } catch (e) {
                    valid = false;
                }
            }
            if (valid === false) {
                throw new Error("observeSelector expects a valid css selector as its first argument");
            }
            if (typeof callback !== "function") {
                throw new Error("observeSelector expects a function as its second argument");
            }
            if (options !== undefined && options !== null) {
                if (typeof options !== "object") {
                    throw new Error("observeSelector expects an object as its third argument");
                }
            }
            var entryOptions = Object.assign({}, options);
            var entry = {
                selector: selector,
                callback: callback,
                once: entryOptions.once === true,
                seen: new WeakSet,
                start: Date.now(),
                options: entryOptions,
                matched: 0
            };
            observers.push(entry);
            if (mutationObserver === null && typeof w.MutationObserver === "function") {
                var root = doc.documentElement || doc;
                var newObserver = new w.MutationObserver(scanObservers);
                mutationObserver = newObserver;
                try {
                    newObserver.observe(root, {
                        attributes: true,
                        childList: true,
                        subtree: true
                    });
                } catch (e) {
                    mutationObserver = null;
                }
            }
            w.setTimeout((function() {
                if (observers.indexOf(entry) !== -1 && scanEntry(entry) === false) {
                    drop(entry);
                    releaseObserver();
                }
            }), 0);
            return function() {
                drop(entry);
                releaseObserver();
            };
        };
        var pollGroups = new Map;
        var poll = function poll(callback, interval) {
            var period = typeof interval === "number" ? interval : POLL_INTERVAL;
            var group = pollGroups.get(period);
            if (group === undefined) {
                var newGroup = {
                    id: 0,
                    callbacks: new Map
                };
                newGroup.id = w.setInterval((function() {
                    var callbacks = Array.from(newGroup.callbacks.values());
                    for (var i = 0; i < callbacks.length; i += 1) {
                        runProtected(callbacks[i], []);
                    }
                }), period);
                pollGroups.set(period, newGroup);
                group = newGroup;
            }
            var currentGroup = group;
            var token = {};
            currentGroup.callbacks.set(token, callback);
            return function() {
                if (currentGroup.callbacks.delete(token) === false) {
                    return;
                }
                if (currentGroup.callbacks.size !== 0) {
                    return;
                }
                w.clearInterval(currentGroup.id);
                pollGroups.delete(period);
            };
        };
        var waitUntil = function waitUntil(condition) {
            return new Promise((function(resolve) {
                if (condition()) {
                    resolve();
                    return;
                }
                var cancel = poll((function() {
                    if (condition()) {
                        cancel();
                        resolve();
                    }
                }));
            }));
        };
        var waitForElement = function waitForElement(selector) {
            return new Promise((function(resolve) {
                observeSelector(selector, resolve, {
                    once: true
                });
            }));
        };
        var urlChangeHandlers = new Map;
        var historyPatch = null;
        var nativePushState = null;
        var nativeReplaceState = null;
        var ownPushState = null;
        var ownReplaceState = null;
        var notifyUrlChange = function notifyUrlChange() {
            var handlers = Array.from(urlChangeHandlers.values());
            var _loop2 = function _loop2() {
                var handler = handlers[i];
                runProtected((function() {
                    return handler(w.location.href);
                }), []);
            };
            for (var i = 0; i < handlers.length; i += 1) {
                _loop2();
            }
        };
        var onUrlChange = function onUrlChange(handler) {
            if (typeof handler !== "function") {
                return noopFunc;
            }
            var token = randomUuid();
            var first = urlChangeHandlers.size === 0;
            urlChangeHandlers.set(token, handler);
            if (first) {
                w.addEventListener("popstate", notifyUrlChange);
                w.addEventListener("hashchange", notifyUrlChange);
                if (historyPatch === null) {
                    var patch = {
                        active: true
                    };
                    var pushState = w.history.pushState;
                    var replaceState = w.history.replaceState;
                    nativePushState = pushState;
                    nativeReplaceState = replaceState;
                    w.history.pushState = function() {
                        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
                            args[_key] = arguments[_key];
                        }
                        pushState.apply(w.history, args);
                        if (patch.active) {
                            notifyUrlChange();
                        }
                    };
                    w.history.replaceState = function() {
                        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
                            args[_key2] = arguments[_key2];
                        }
                        replaceState.apply(w.history, args);
                        if (patch.active) {
                            notifyUrlChange();
                        }
                    };
                    ownPushState = w.history.pushState;
                    ownReplaceState = w.history.replaceState;
                    historyPatch = patch;
                }
            }
            return function() {
                urlChangeHandlers.delete(token);
                if (urlChangeHandlers.size !== 0) {
                    return;
                }
                w.removeEventListener("popstate", notifyUrlChange);
                w.removeEventListener("hashchange", notifyUrlChange);
                if (historyPatch !== null) {
                    historyPatch.active = false;
                    if (w.history.pushState === ownPushState && nativePushState) {
                        w.history.pushState = nativePushState;
                    }
                    if (w.history.replaceState === ownReplaceState && nativeReplaceState) {
                        w.history.replaceState = nativeReplaceState;
                    }
                    ownPushState = null;
                    ownReplaceState = null;
                    historyPatch = null;
                }
            };
        };
        var PLACEMENTS = {
            before: "beforebegin",
            after: "afterend",
            first_child: "afterbegin",
            last_child: "beforeend"
        };
        var persistHtml = function persistHtml(html, selector, placement) {
            if (typeof html !== "string" || html === "") {
                throw new Error("persistHtml: html must be a non-empty string");
            }
            var target;
            try {
                target = doc.querySelector(selector);
            } catch (e) {
                throw new Error(`persistHtml: invalid CSS selector: ${selector}`);
            }
            var position = placement === undefined || placement === null ? "before" : placement;
            if (hasOwn(PLACEMENTS, position) === false) {
                throw new Error(`persistHtml: placement must be one of: ${Object.keys(PLACEMENTS).join(", ")}`);
            }
            if (target === null) {
                throw new Error(`persistHtml: no element found for selector "${selector}"`);
            }
            try {
                target.insertAdjacentHTML(PLACEMENTS[position], html);
            } catch (e) {}
            return noopFunc;
        };
        var LOG_LEVELS = {
            OFF: 0,
            ERROR: 1,
            WARN: 2,
            INFO: 3,
            DEBUG: 4
        };
        var logLevel = null;
        var setLogLevel = function setLogLevel(level) {
            var resolved = typeof level === "string" ? LOG_LEVELS[level.toUpperCase()] : level;
            if (typeof resolved !== "number") {
                try {
                    w.console.error(`Unknown log level: ${level}`);
                } catch (e) {}
                return;
            }
            logLevel = resolved;
        };
        var warn = function warn(message, detail) {
            if (logLevel === null || logLevel < LOG_LEVELS.WARN) {
                return;
            }
            try {
                if (detail === undefined) {
                    w.console.warn(message);
                } else {
                    w.console.warn(message, detail);
                }
            } catch (e) {}
        };
        var identity = identityFromScript();
        var state = {
            getActivationId: noopNull,
            getActiveExperimentIds: noopArray,
            getCampaignStateLists: noopObject,
            getCampaignStates: noopObject,
            getDecisionObject: noopNull,
            getDecisionString: noopNull,
            getExperimentStates: noopObject,
            getPageStates: noopObject,
            getRedirectInfo: noopNull,
            getTrafficExclusionStats: noopObject,
            getVariationMap: noopObject,
            isGlobalHoldback: falseFunc
        };
        var data = {
            accountId: identity.accountId,
            audiences: {},
            campaigns: {},
            clientName: CLIENT_NAME,
            clientVersion: CLIENT_VERSION,
            dcpServiceId: null,
            events: {},
            experiments: {},
            groups: {},
            pages: {},
            projectId: identity.projectId,
            revision: identity.revision,
            snippetId: identity.projectId,
            variations: {}
        };
        var visitor = {
            browserId: "",
            browserVersion: "",
            campaign: null,
            cookies: {},
            custom: {},
            customBehavior: [],
            dcpData: {},
            device: "",
            device_type: "",
            events: [],
            first_session: true,
            IP: "",
            language: "",
            location: {
                city: "",
                continent: "",
                country: "",
                dma: "",
                region: ""
            },
            offset: 0,
            platform: "",
            queryParams: {},
            referrer: "",
            source_type: "direct",
            url: "",
            visitorId: null
        };
        Object.defineProperty(visitor, "currentTimestamp", {
            enumerable: true,
            get: function get() {
                return Date.now();
            }
        });
        var utils = {
            observeSelector: observeSelector,
            onUrlChange: onUrlChange,
            persistHtml: persistHtml,
            poll: poll,
            Promise: w.Promise,
            waitForElement: waitForElement,
            waitUntil: waitUntil
        };
        var RECENCY_FILTERS = [ "most_recent", "least_recent" ];
        var FREQUENCY_FILTERS = [ "most_frequent", "least_frequent" ];
        var descriptorProblems = function descriptorProblems(descriptor, allowed) {
            if (!descriptor) {
                return [ "Descriptor not defined" ];
            }
            var problems = [];
            if (descriptor.count) {
                problems.push('Unexpected "count" clause specified');
            }
            var {pick: pick} = descriptor;
            if (pick && pick.modifier && allowed.indexOf(pick.modifier) === -1) {
                problems.push(`Invalid "pick" modifier "${pick.modifier}"`);
            }
            var filters = descriptor.filters || [];
            for (var i = 0; i < filters.length; i += 1) {
                var filter = filters[i];
                if (filter && filter.modifier !== undefined) {
                    problems.push(`Unexpected "filter" modifier "${filter.modifier}"`);
                }
            }
            return problems.length !== 0 ? problems : undefined;
        };
        var behavior = {
            getEvents: function getEvents(descriptor) {
                if (descriptor === undefined) {
                    return [];
                }
                if (typeof descriptor === "number") {
                    if (descriptor <= 0) {
                        throw new Error(`Count must be a positive integer, got ${descriptor}`);
                    }
                    return [];
                }
                var problems = descriptorProblems(descriptor, RECENCY_FILTERS);
                if (problems !== undefined) {
                    throw new Error(problems.join("\n"));
                }
                return [];
            },
            getByFrequency: function getByFrequency(descriptor) {
                var spec = descriptor !== undefined && descriptor !== null ? descriptor : {};
                if (!spec.pick) {
                    throw new Error('No "pick" clause provided in query descriptor');
                }
                if (!spec.pick.name) {
                    throw new Error('No field name provided in "pick" clause');
                }
                var problems = descriptorProblems(spec, FREQUENCY_FILTERS);
                if (problems !== undefined) {
                    throw new Error(problems.join("\n"));
                }
                return [];
            },
            query: function query(descriptor) {
                var spec = descriptor !== undefined && descriptor !== null ? descriptor : {};
                return spec.reduce ? undefined : [];
            }
        };
        var listeners = [];
        var emittedAtStart = [];
        var createStartupEvent = function createStartupEvent(name) {
            var event = {
                type: "lifecycle",
                name: name
            };
            if (name === "campaignsDecided") {
                event.data = {
                    pageIds: []
                };
            }
            return event;
        };
        var isStarting = true;
        var eventMatches = function eventMatches(filter, event) {
            if (filter === undefined || filter === null) {
                return true;
            }
            if (filter.type !== undefined && filter.type !== event.type) {
                return false;
            }
            if (filter.name !== undefined && filter.name !== event.name) {
                return false;
            }
            return true;
        };
        var callListener = function callListener(entry, event) {
            var handler = entry.handler;
            runProtected((function() {
                return handler.call(entry.hasReceiver ? {} : undefined, event);
            }), []);
        };
        var _emit = function emit(event) {
            var emitted = {
                type: event.type,
                name: event.name
            };
            var entries = listeners.slice();
            for (var i = 0; i < entries.length; i += 1) {
                if (eventMatches(entries[i].filter, emitted)) {
                    callListener(entries[i], event);
                }
            }
        };
        var dropByToken = function dropByToken(token) {
            for (var i = listeners.length - 1; i >= 0; i -= 1) {
                if (listeners[i].token === token) {
                    listeners.splice(i, 1);
                }
            }
        };
        var register = function register(spec, hasReceiver) {
            if (!spec.token) {
                spec.token = randomUuid();
            }
            var entry = {
                filter: spec.filter,
                handler: spec.handler,
                token: spec.token,
                hasReceiver: hasReceiver
            };
            listeners.push(entry);
            return entry;
        };
        var STICKY = [ "initialized", "originsSynced", "activated" ];
        var replayLifecycle = function replayLifecycle(entry) {
            if (isStarting === false) {
                var {filter: filter} = entry;
                var name = filter && filter.type === "lifecycle" ? filter.name : "";
                if (STICKY.indexOf(name) !== -1) {
                    callListener(entry, createStartupEvent(name));
                }
                return;
            }
            var names = emittedAtStart.slice();
            for (var i = 0; i < names.length; i += 1) {
                if (listeners.indexOf(entry) === -1) {
                    return;
                }
                var event = createStartupEvent(names[i]);
                if (eventMatches(entry.filter, event)) {
                    callListener(entry, event);
                }
            }
        };
        var addListener = function addListener(spec) {
            if (spec === null || typeof spec !== "object" || typeof spec.handler !== "function") {
                throw new Error("A handler function must be supplied");
            }
            var entry = register(spec, false);
            replayLifecycle(entry);
            return entry.token;
        };
        var removeListener = function removeListener(spec) {
            if (spec === null || typeof spec !== "object" || !spec.token) {
                throw new Error("Must supply a token to removeListener");
            }
            dropByToken(spec.token);
        };
        var eventEmitter = {
            on: function on(spec) {
                if (spec === null || typeof spec !== "object") {
                    return undefined;
                }
                var entry = register(spec, true);
                replayLifecycle(entry);
                return entry.token;
            },
            off: function off(token) {
                dropByToken(token);
            },
            emit: function emit(event) {
                if (event === null || typeof event !== "object") {
                    return;
                }
                _emit(event);
            }
        };
        var modules = {
            behavior: behavior,
            data: data,
            state: state,
            utils: utils,
            visitor: visitor,
            visitor_id: {
                randomId: randomUuid()
            }
        };
        var get = function get(name) {
            if (name === "jquery") {
                return w.$;
            }
            if (name === "event_emitter") {
                return eventEmitter;
            }
            if (hasOwn(modules, name)) {
                return modules[name];
            }
            warn(`Module "${name}" not found.`);
            return undefined;
        };
        var commandsV0 = {
            activateGeoDelayedExperiments: noopFunc,
            activateSiteCatalyst: noopFunc,
            bucketUser: noopFunc,
            bucketVisitor: noopFunc,
            disable: noopFunc,
            log: function log(enabled) {
                setLogLevel(enabled === undefined || enabled ? "INFO" : "OFF");
            },
            optOut: noopFunc,
            setCookieDomain: noopFunc,
            setCookieExpiration: noopFunc,
            setDimensionValue: noopFunc,
            setGA4UserId: noopFunc,
            setUserId: noopFunc,
            storeThirdPartyData: noopFunc,
            trackEvent: noopFunc
        };
        var commandsV1 = {
            activate: noopFunc,
            addListener: addListener,
            bucketVisitor: noopFunc,
            clientMetadata: noopFunc,
            cookieDomain: noopFunc,
            cookieExpiration: noopFunc,
            dataFromSource: noopFunc,
            disable: noopFunc,
            disableCrossOrigin: noopFunc,
            event: noopFunc,
            extendCookieLifetime: noopFunc,
            ga4User: noopFunc,
            holdEvents: noopFunc,
            initialViewStates: noopFunc,
            integrationSettings: noopFunc,
            load: noopFunc,
            loadEmbeddedEditor: noopFunc,
            log: function log(spec) {
                setLogLevel(spec.level);
            },
            microsnippetError: noopFunc,
            optOut: noopFunc,
            page: noopFunc,
            priorRedirectString: noopFunc,
            registerModule: noopFunc,
            removeListener: removeListener,
            rum: noopFunc,
            sendEvents: noopFunc,
            tags: noopFunc,
            user: noopFunc,
            waitForOriginSync: noopFunc
        };
        var commandTables = [ commandsV0, commandsV1, {} ];
        var HIGH_PRIORITY_COMMANDS = [ "clientMetadata", "cookieDomain", "disable", "load", "optOut", "rum" ];
        var push = function push(command, highPriorityOnly) {
            var version;
            var name;
            var args;
            if (Array.isArray(command)) {
                version = 0;
                name = command[0];
                args = command.slice(1);
            } else if (command !== null && typeof command === "object") {
                var objectCommand = command;
                version = objectCommand.version !== undefined ? objectCommand.version : 1;
                name = objectCommand.type;
                args = [ command ];
            } else if (typeof command === "string") {
                version = 0;
                name = command;
                args = [];
            } else {
                warn("API / Ignoring non-array/object/string argument:", command);
                return false;
            }
            if (highPriorityOnly && HIGH_PRIORITY_COMMANDS.indexOf(name) === -1) {
                return false;
            }
            var table = commandTables[version];
            if (table === undefined || hasOwn(table, name) === false) {
                warn(`API / No function found for "${name}" (v${version}) with arguments:`, args);
                return false;
            }
            try {
                table[name].apply(null, args);
            } catch (e) {}
            return true;
        };
        var classicData = {
            note: "Obsolete, use optimizely.get('data') instead",
            audiences: {},
            customTags: {},
            experiments: {},
            sections: {},
            segments: {},
            thirdParty: {},
            variations: {},
            state: {
                activeExperiments: [],
                enabled: true,
                integrations: {
                    activeOAuthClientIds: []
                },
                redirectExperiment: undefined,
                variationIdsMap: {},
                variationMap: {},
                variationNamesMap: {}
            },
            visitor: {
                audiences: {},
                browser: "",
                browserVersion: "",
                device: "",
                deviceType: "",
                dimensions: {},
                ip: "",
                lists: {},
                location: {},
                matchingRules: {},
                mobile: false,
                mobileId: "",
                os: "",
                params: {},
                platform: {
                    id: "",
                    version: ""
                },
                referrer: "",
                segments: {}
            }
        };
        var CLASSIC_METHODS = [ "activate", "activateGeoDelayedExperiments", "activateSiteCatalyst", "activateUniversalAnalytics", "addOAuthClientId", "addToAudience", "addToSegment", "bindTrackElement", "bucketUser", "bucketVisitor", "clickTalePlayback", "clickTaleRecord", "customTag", "delayDomReadyEval", "delayPageviewTracking", "disable", "googleAnalyticsCustomVariableScope", "integrationPrefix", "log", "optOut", "optOutThirdPartyCookies", "overrideUrl", "removeFromAllAudiences", "removeFromAllSegments", "removeFromAudience", "removeFromReportableAudiences", "removeFromSegment", "sc_activate", "sc_svar", "setDimensionValue", "setUserId", "skipPageTracking", "storeThirdPartyData", "timeout", "trackEvent", "verbose" ];
        var toClassicId = function toClassicId(id) {
            return id === null ? null : Number(id);
        };
        var api = {
            push: push,
            get: get,
            initialized: true,
            data: classicData,
            state: {},
            activeExperiments: [],
            allExperiments: {},
            all_experiments: {},
            allVariations: {},
            getElementsByClassName: function getElementsByClassName(className) {
                return doc.getElementsByClassName(String(className));
            },
            revision: toClassicId(identity.revision),
            variationIdsMap: {},
            variationMap: {},
            variationNamesMap: {},
            variation_map: {},
            getAccountId: function getAccountId() {
                return toClassicId(identity.accountId);
            },
            getProjectId: function getProjectId() {
                return toClassicId(identity.projectId);
            }
        };
        CLASSIC_METHODS.forEach((function(method) {
            api[method] = hasOwn(commandsV0, method) ? commandsV0[method] : noopFunc;
        }));
        try {
            Object.defineProperty(api, "$", {
                configurable: true,
                enumerable: true,
                get: function get() {
                    return w.jQuery !== undefined && w.jQuery !== null ? w.jQuery : w.$;
                }
            });
        } catch (e) {}
        var queued = Array.isArray(existing) ? existing.slice() : [];
        w.optimizely = api;
        for (var i = 0; i < queued.length; i += 1) {
            push(queued[i]);
        }
        hit(source);
        var STARTUP_NAMES = [ "initialized", "originsSynced", "campaignsDecided", "activate", "activated", "activateDeferredDone" ];
        STARTUP_NAMES.forEach((function(lifecycleName) {
            emittedAtStart.push(lifecycleName);
            _emit(createStartupEvent(lifecycleName));
        }));
        var endStarting = function endStarting() {
            isStarting = false;
        };
        if (doc.readyState === "loading") {
            doc.addEventListener("DOMContentLoaded", endStarting, {
                once: true
            });
        } else {
            w.setTimeout(endStarting, 0);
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
    function noopFunc() {}
    function runProtected(t, n, c) {
        if ("function" == typeof t) {
            var e = arguments.length > 2 ? c : null;
            try {
                t.apply(e, n);
            } catch (t) {}
        }
    }
    function randomUuid() {
        try {
            if (window.crypto && "function" == typeof window.crypto.randomUUID) return window.crypto.randomUUID();
        } catch (r) {}
        var r = new Uint8Array(16);
        try {
            window.crypto.getRandomValues(r);
        } catch (t) {
            for (var o = 0; o < r.length; o += 1) r[o] = Math.floor(256 * Math.random());
        }
        r[6] = 15 & r[6] | 64, r[8] = 63 & r[8] | 128;
        for (var t = "", n = 0; n < r.length; n += 1) t += (r[n] + 256).toString(16).slice(1);
        return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
    }
    function falseFunc() {
        return !1;
    }
    function noopArray() {
        return [];
    }
    function noopNull() {
        return null;
    }
    function noopObject() {
        return {};
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Optimizely.apply(this, updatedArgs);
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
    name: "optimizely",
    args: []
}, []);