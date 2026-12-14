(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Prebid(source) {
        var existing = window.pbjs;
        var isObject = function isObject(value) {
            return value !== null && (typeof value === "object" || typeof value === "function");
        };
        if (isObject(existing) && existing.libLoaded) {
            return;
        }
        var isStarting = true;
        var pushedOnStart = [];
        var pushFunction = function pushFunction(arg) {
            if (isStarting) {
                pushedOnStart.push(arg);
                return;
            }
            runProtected(arg, []);
        };
        var pbjsWrapper = isObject(existing) ? existing : {};
        var que = Array.isArray(pbjsWrapper.que) ? pbjsWrapper.que : [];
        var cmd = Array.isArray(pbjsWrapper.cmd) ? pbjsWrapper.cmd : [];
        var adUnits = Array.isArray(pbjsWrapper.adUnits) ? pbjsWrapper.adUnits : [];
        var api = {
            addAdUnits(units) {
                var list = Array.isArray(units) ? units.slice() : [ units ];
                for (var i = 0; i < list.length; i += 1) {
                    pbjsWrapper.adUnits.push(list[i]);
                }
            },
            adServers: {
                dfp: {
                    buildVideoUrl: noopStr
                }
            },
            adUnits: adUnits,
            aliasBidder() {},
            cmd: cmd,
            enableAnalytics() {},
            getHighestCpmBids: noopArray,
            libLoaded: true,
            que: que,
            requestBids(arg) {
                var options = isObject(arg) ? arg : {};
                var units = options.adUnits || pbjsWrapper.adUnits;
                var list = Array.isArray(units) ? units : [ units ];
                var codes = options.adUnitCodes;
                var codeList = Array.isArray(codes) ? codes : [ codes ];
                if (codes && codeList.length > 0) {
                    list = list.filter((function(unit) {
                        return isObject(unit) && codeList.indexOf(unit.code) !== -1;
                    }));
                }
                var hasAdUnits = list.some(isObject);
                var bids = hasAdUnits ? {} : undefined;
                var timedOut = hasAdUnits ? false : undefined;
                var auctionId;
                if (hasAdUnits) {
                    auctionId = options.auctionId || randomUuid();
                }
                var handler = options.bidsBackHandler;
                return Promise.resolve().then((function() {
                    if (typeof handler === "function") {
                        runProtected((function() {
                            return handler(bids, timedOut, auctionId);
                        }), []);
                    }
                    return {
                        bids: bids,
                        timedOut: timedOut,
                        auctionId: auctionId
                    };
                }));
            },
            removeAdUnit(codes) {
                if (!codes) {
                    pbjsWrapper.adUnits = [];
                    return;
                }
                var codeList = Array.isArray(codes) ? codes : [ codes ];
                var units = pbjsWrapper.adUnits;
                for (var i = units.length - 1; i >= 0; i -= 1) {
                    if (isObject(units[i]) && codeList.indexOf(units[i].code) !== -1) {
                        units.splice(i, 1);
                    }
                }
            },
            setBidderConfig() {},
            setConfig() {},
            setTargetingForGPTAsync() {},
            rp: {
                requestVideoBids(arg) {
                    if (isObject(arg)) {
                        runProtected(arg.callback, []);
                    }
                },
                requestBids: noopFunc,
                onEvent: noopFunc,
                offEvent: noopFunc,
                addAdunitPatterns: noopFunc,
                addSizeMappings: noopFunc,
                setCustomMappingFunction: noopFunc,
                setCustomPbAdSlotFunction: noopFunc
            }
        };
        Object.keys(api).forEach((function(key) {
            pbjsWrapper[key] = api[key];
        }));
        cmd.push = pushFunction;
        que.push = pushFunction;
        window.pbjs = pbjsWrapper;
        var queued = que.slice().concat(cmd.slice());
        for (var i = 0; i < queued.length; i += 1) {
            var command = queued[i];
            if (typeof command === "function" && typeof command.called === "undefined") {
                try {
                    command.call();
                    command.called = true;
                } catch (e) {}
            }
        }
        for (var _i = 0; _i < pushedOnStart.length; _i += 1) {
            runProtected(pushedOnStart[_i], []);
        }
        isStarting = false;
        pushedOnStart.length = 0;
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
    function noopStr() {
        return "";
    }
    function noopArray() {
        return [];
    }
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
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Prebid.apply(this, updatedArgs);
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
    name: "prebid",
    args: []
}, []);