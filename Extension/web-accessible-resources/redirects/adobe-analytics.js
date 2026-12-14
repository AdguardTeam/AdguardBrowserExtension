(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function AdobeAnalytics(source) {
        if (mockAdobeAnalytics()) {
            hit(source);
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
    function appMeasurementUnescape(e) {
        if (!e) return e;
        var n = e.indexOf("+") >= 0 ? e.split("+").join(" ") : e;
        try {
            return decodeURIComponent(n);
        } catch (e) {
            return window.unescape(n);
        }
    }
    function getAppMeasurementQueryParam(n, e, r, i) {
        var t = r ? String(r) : "&";
        if (!n || !e) return "";
        var $ = String(n), g = String(e), s = g.indexOf("?");
        return s < 0 ? "" : (g = `${t}${g.substring(s + 1)}${t}`, i && (g.indexOf(`${t}${$}${t}`) >= 0 || g.indexOf(`${t}${$}=${t}`) >= 0) ? void 0 : ((s = g.indexOf("#")) >= 0 && (g = `${g.substring(0, s)}${t}`), 
        (s = g.indexOf(`${t}${$}=`)) < 0 ? "" : ((s = (g = g.substring(s + t.length + $.length + 1)).indexOf(t)) >= 0 && (g = g.substring(0, s)), 
        g.length > 0 ? appMeasurementUnescape(g) : "")));
    }
    function mockAdobeAnalytics() {
        var n = window, e = window.document, t = !1, o = [ "channel", "events", "eventList", "products", "productList", "purchaseID", "transactionID", "state", "zip", "campaign" ], r = /^(prop|eVar|hier|list)\d+$/, amEscape = function(n) {
            if (!n) return n;
            for (var e = encodeURIComponent(String(n)), t = "+~!*()'", o = 0; o < 7; o += 1) {
                var r = t.charAt(o);
                e = e.split(r).join(`%${r.charCodeAt(0).toString(16).toUpperCase()}`);
            }
            return e;
        }, replace = function(n, e, t) {
            return !n || String(n).indexOf(String(e)) < 0 ? n : String(n).split(String(e)).join(String(t));
        }, cookieRead = function(n) {
            var t = amEscape(n), o = ` ${e.cookie}`, r = o.indexOf(` ${t}=`);
            if (r < 0) return "";
            var c = o.indexOf(";", r), i = appMeasurementUnescape(o.substring(r + 2 + String(t).length, c < 0 ? o.length : c));
            return "[[B]]" !== i ? i : "";
        }, splitAccounts = function(n) {
            return String(n).split(",");
        }, AppMeasurement = function(t) {
            var c = this;
            n.s_c_in || (n.s_c_il = [], n.s_c_in = 0), c._il = n.s_c_il, c._in = n.s_c_in, n.s_c_il[n.s_c_in] = c, 
            n.s_c_in = n.s_c_in + 1, c._c = "s_c", c.version = "2.22.1", c.usePostbacks = 0, 
            c.tagContainerMarker = "", c.ssl = !!n.location && "https:" === n.location.protocol, 
            c.charSet = "UTF-8", c.contextData = {}, c.writeSecureCookies = !1, c.offlineThrottleDelay = 0, 
            c.offlineFilename = "AppMeasurement.offline", c.linkDownloadFileTypes = "exe,zip,wav,mp3,mov,mpg,avi,wmv,pdf,doc,docx,xls,xlsx,ppt,pptx", 
            c.maxDelay = 250, c.useForcedLinkTracking = 1;
            var i = {};
            c.setAccount = function(n) {
                c.account = n;
                var e = Array.isArray(c.allAccounts) ? c.allAccounts.concat(splitAccounts(n)).sort() : splitAccounts(n);
                c.allAccounts = e.filter((function(n, t) {
                    return 0 === t || e[t - 1] !== n;
                }));
            }, c.sa = c.setAccount, c.setTagContainer = noopFunc, c.forceOnline = noopFunc, 
            c.forceOffline = noopFunc, c.bufferRequests = noopFunc, c.delayReady = noopFunc, 
            c.doPostbacks = noopFunc, c.foreachVar = noopFunc, c.log = noopFunc, c.escape = amEscape, 
            c.unescape = appMeasurementUnescape, c.replace = replace, c.cookieRead = cookieRead, 
            c.c_r = cookieRead, c.cookieWrite = falseFunc, c.c_w = c.cookieWrite, c.registerPreTrackCallback = noopFunc, 
            c.registerPostTrackCallback = noopFunc, c.isReadyToTrack = trueFunc, c.callbackWhenReadyToTrack = function(n, e, t) {
                "function" == typeof e && window.setTimeout((function() {
                    return runProtected(e, Array.isArray(t) ? t : [], n);
                }), 0);
            }, c.t = noopFunc, c.track = c.t, c.trackLight = function(n, e, t) {
                c.lightProfileID = n, c.lightStoreForSeconds = e, c.lightIncrementBy = t;
            }, c.tl = function(n, t, o, r, i) {
                c.linkObject = n, c.linkType = t, c.linkName = o, i && window.setTimeout((function() {
                    if ("function" != typeof i) {
                        var t = n && n.href;
                        t && (e.location.href = String(t));
                    } else runProtected(i, []);
                }), 0);
            }, c.trackLink = c.tl, c.clearVars = function() {
                Object.keys(c).forEach((function(n) {
                    (r.test(n) || o.indexOf(n) >= 0) && (c[n] = void 0);
                }));
            }, c.loadModule = function(e, t) {
                var o = String(e), r = i[o];
                if (!r) {
                    r = {};
                    var a = n[`AppMeasurement_Module_${o}`];
                    if ("function" == typeof a) try {
                        r = new a(c);
                    } catch (n) {
                        r = {};
                    }
                    var u, s = r;
                    i[o] = s, c[o] = s;
                    try {
                        Object.defineProperty(s, "onLoad", {
                            configurable: !0,
                            get: function() {
                                return u;
                            },
                            set: function(n) {
                                u = n, "function" == typeof n && runProtected((function() {
                                    return n(c, s);
                                }), []);
                            }
                        });
                    } catch (n) {}
                }
                if ("function" == typeof t) {
                    var f = r;
                    runProtected((function() {
                        return t(c, f);
                    }), []);
                }
            }, c.Util = {
                urlEncode: amEscape,
                urlDecode: appMeasurementUnescape,
                cookieRead: cookieRead,
                cookieWrite: c.cookieWrite,
                getQueryParam: function(e, t, o, r) {
                    var i = t || c.pageURL || n.location;
                    return getAppMeasurementQueryParam(e, i, o, r);
                },
                getIeVersion: function() {
                    return e.documentMode || null;
                }
            }, t && c.setAccount(t), c.loadModule("ActivityMap");
        }, callMethod = function(n, e, t) {
            runProtected((function() {
                return n[e](t);
            }), []);
        }, sGi = function(e) {
            for (var t, o = Array.isArray(n.s_c_il) ? n.s_c_il : [], r = splitAccounts(e), _loop = function() {
                var n = o[c];
                if (n && "s_c" === n._c && (n.account || n.oun)) {
                    var t = !!n.account && n.account === e;
                    if (!t) {
                        var i = Array.isArray(n.allAccounts) ? n.allAccounts : splitAccounts(n.account || n.oun);
                        t = r.some((function(n) {
                            return i.indexOf(n) >= 0;
                        }));
                    }
                    if (t) return callMethod(n, "setAccount", e), {
                        v: n
                    };
                }
            }, c = 0; c < o.length; c += 1) if (t = _loop()) return t.v;
            return new AppMeasurement(e);
        };
        return "function" != typeof n.AppMeasurement && (AppMeasurement.getInstance = sGi, 
        n.AppMeasurement = AppMeasurement, t = !0), "function" != typeof n.s_gi && (n.s_gi = sGi, 
        t = !0), "function" != typeof n.s_pgicq && (n.s_pgicq = function() {
            var e = n.s_giq;
            Array.isArray(e) && e.forEach((function(e) {
                var t = n.s_gi(e && e.oun);
                callMethod(t, "setAccount", e && e.un), callMethod(t, "setTagContainer", e && e.tagContainerName);
            })), n.s_giq = 0;
        }, runProtected(n.s_pgicq, []), t = !0), void 0 === n.s_objectID && (n.s_objectID = 0), 
        "function" != typeof n.AppMeasurement_Module_ActivityMap && (n.AppMeasurement_Module_ActivityMap = function() {}, 
        t = !0), t;
    }
    function falseFunc() {
        return !1;
    }
    function trueFunc() {
        return !0;
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        AdobeAnalytics.apply(this, updatedArgs);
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
    name: "adobe-analytics",
    args: []
}, []);