(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function AdobeVisitor(source) {
        if (mockAdobeVisitor()) {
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
    function createAdobeVisitorInstance(t, e, n) {
        var o = [ "MCMID", "MCOPTOUT", "MCAID", "MCAAMLH", "MCAAMB" ], callLater = function(t, e) {
            if ("function" == typeof t) window.setTimeout((function() {
                return runProtected(t, e);
            }), 0); else if (Array.isArray(t) && "function" == typeof t[1]) {
                var n = t[0], o = t[1];
                window.setTimeout((function() {
                    return runProtected(o, e, n);
                }), 0);
            }
        }, emptyId = function(t) {
            return callLater(t, [ "" ]), "";
        }, readSavedOptOut = function(t, e, n) {
            var read = function(t) {
                return n ? t === e ? window.sessionStorage.getItem(t) : window.localStorage.getItem(t) : function(t) {
                    for (var e = `${encodeURIComponent(t)}=`, n = window.document.cookie.split(";"), o = 0; o < n.length; o += 1) {
                        var i = n[o].trim();
                        if (0 === i.indexOf(e)) return decodeURIComponent(i.slice(e.length));
                    }
                    return null;
                }(t);
            };
            try {
                var o = read(t);
                if (!o) return null;
                var i = o.split("|");
                /^[-0-9]+$/.test(i[0]) && i.shift();
                for (var r = 0; r + 1 < i.length; r += 2) {
                    var a = i[r].split("-");
                    if ("MCOPTOUT" === a[0] && i[r + 1]) {
                        if (a.length > 1) {
                            var u = parseInt(a[1], 10), c = a[1].indexOf("s") > 0;
                            if (Date.now() >= 1e3 * u || c && !read(e)) return null;
                        }
                        return i[r + 1];
                    }
                }
            } catch (t) {}
            return null;
        }, i = n ? Object.create(n) : {};
        i.loadTimeout = 3e4;
        var r = {};
        if (e && "object" == typeof e) {
            var a = Object.create(null);
            Object.keys(e).forEach((function(t) {
                var n = e[t];
                i[t] = n, a[t] = n;
            })), i.configs = a, r = a;
        }
        i._c = "Visitor", i.version = "5.5.0", i.marketingCloudOrgID = t;
        var getCookieName = function(t, e) {
            var n = Object.prototype.hasOwnProperty.call(r, t) ? r[t] : void 0;
            return "string" == typeof n && "" !== n ? n : e;
        }, setCookieName = function(t, e) {
            i[t] = e;
            var n = i[t];
            return "string" == typeof n && "" !== n ? n : e;
        }, u = setCookieName("cookieName", getCookieName("cookieName", `AMCV_${t}`)), c = setCookieName("sessionCookieName", getCookieName("sessionCookieName", `AMCVS_${t}`)), s = i.useLocalStorage;
        if ("function" == typeof s) try {
            s = s();
        } catch (t) {
            s = !1;
        }
        "true" === s ? s = !0 : "false" === s && (s = !1), void 0 !== i.useLocalStorage && (i.useLocalStorage = s);
        var f = !!s, l = "NONE", getSavedOptOut = function() {
            var t = readSavedOptOut(u, c, f);
            if (t && "NONE" !== t && "global" !== l) if ("global" === t || "NONE" === l) l = t; else {
                var e = l.split(",");
                t.split(",").forEach((function(t) {
                    -1 === e.indexOf(t) && e.push(t);
                })), l = e.join(",");
            }
            return l;
        };
        getSavedOptOut();
        var isOptedOutOf = function(t) {
            var e = t ? String(t) : "global", n = getSavedOptOut();
            return "global" === n || n.indexOf(e) >= 0;
        };
        i.FIELDS = {}, o.forEach((function(t) {
            i.FIELDS[t] = t;
        }));
        var d = {};
        return i.getMarketingCloudVisitorID = emptyId, i.getAnalyticsVisitorID = emptyId, 
        i.getAudienceManagerLocationHint = emptyId, i.getAudienceManagerBlob = emptyId, 
        i.getLocationHint = emptyId, i.getOptOut = function(t) {
            var e = getSavedOptOut();
            return callLater(t, [ e ]), e;
        }, i.getSupplementalDataID = noopStr, i.getVisitorValues = function(t, e) {
            var n = {};
            (Array.isArray(e) ? e : o).forEach((function(t) {
                n[String(t)] = "MCOPTOUT" === t ? isOptedOutOf() : "";
            })), callLater(t, [ n ]);
        }, i.isOptedOut = function(t, e) {
            var n = isOptedOutOf(e);
            return callLater(t, [ n ]), n;
        }, i.isAllowed = trueFunc, i.isClientSideMarketingCloudVisitorID = noopNull, i.getCustomerIDs = function() {
            var t = {};
            return Object.keys(d).forEach((function(e) {
                var n = d[e];
                t[e] = {
                    id: n.id,
                    authState: n.authState
                };
            })), t;
        }, i.setCustomerIDs = function(t) {
            t && "object" == typeof t && Object.keys(t).forEach((function(e) {
                var n = t[e];
                if (n && "object" == typeof n) {
                    var {authState: o} = n;
                    d[e] = {
                        id: n.id,
                        authState: void 0 === o ? 0 : o
                    };
                } else null != n && (d[e] = {
                    id: n,
                    authState: 0
                });
            }));
        }, i.appendVisitorIDsTo = function(t) {
            return t;
        }, i.appendSupplementalDataIDTo = function(t) {
            return t;
        }, i.cookieRead = noopStr, i.cookieWrite = falseFunc, [ "init", "resetState", "removeCookie", "idSyncByURL", "idSyncByDataSource", "idSyncGetOnPageSyncInfo", "publishDestinations", "setAsCoopSafe", "setAsCoopUnsafe", "setMarketingCloudVisitorID", "setAnalyticsVisitorID", "syncIdentity", "onReceiveEcid", "MCIDCallTimedOut", "AnalyticsIDCallTimedOut", "AAMIDCallTimedOut" ].forEach((function(t) {
            i[t] = noopFunc;
        })), i;
    }
    function getAdobeOptInCookieDomain(o) {
        var i = `TEST_AMCV_COOKIE_WRITE_${Math.random().toString(36).slice(2, 9)}`, {hostname: n} = window.location, e = o ? String(o) : "";
        if ("" === e) for (var t = n.split("."), a = t.length - 2; a >= 0 && "" === e; a -= 1) {
            var c = t.slice(a).join(".");
            try {
                if (window.document.cookie = `${i}=cookie; path=/; domain=${c};`, -1 !== `; ${window.document.cookie};`.indexOf(`; ${i}=cookie;`)) {
                    window.document.cookie = `${i}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT; domain=${c};`, 
                    e = c;
                }
            } catch (o) {
                return "";
            }
        }
        return e === n ? "" : e;
    }
    function mockAdobeVisitor(n) {
        var e, t = window, r = !1, o = {
            AAM: "aam",
            ADCLOUD: "adcloud",
            ANALYTICS: "aa",
            CAMPAIGN: "campaign",
            ECID: "ecid",
            LIVEFYRE: "livefyre",
            TARGET: "target",
            MEDIA_ANALYTICS: "mediaaa"
        }, i = "adobeujs-optin", readStoredPermissions = function() {
            var n;
            try {
                n = window.document.cookie.split(";");
            } catch (n) {
                return null;
            }
            for (var e = `${i}=`, t = 0; t < n.length; t += 1) {
                var r = n[t].trim();
                if (0 === r.indexOf(e)) try {
                    return decodeURIComponent(r.slice(e.length));
                } catch (n) {
                    return null;
                }
            }
        }, storePermissions = function(n, e) {
            try {
                var t = {}, r = readStoredPermissions();
                if ("string" == typeof r) try {
                    var o = JSON.parse(r);
                    o && "object" == typeof o && !Array.isArray(o) && (t = o);
                } catch (n) {}
                var a = JSON.stringify(Object.assign(t, n)), s = e.expiry || 3419e4;
                if ("NONE" === s) return;
                var c = parseInt(String(s), 10), p = `${encodeURIComponent(i)}=${encodeURIComponent(a)}; path=/;`;
                c && (p += ` expires=${new Date(Date.now() + 1e3 * c).toUTCString()};`);
                var u = e;
                "string" != typeof u.cookieDomain && (u.cookieDomain = getAdobeOptInCookieDomain(u.domain)), 
                u.cookieDomain && (p += ` domain=${u.cookieDomain};`), e.sameSite && (p += `SameSite=${e.sameSite};`), 
                e.secure && (p += "Secure"), window.document.cookie = p;
            } catch (n) {}
        }, createOptIn = function(n) {
            var e, t = Object.values(o), r = [ "videoaa", "iabConsentHash" ], toPermissions = function(n) {
                var e = n;
                if ("string" == typeof e) try {
                    e = JSON.parse(e);
                } catch (n) {
                    return {};
                }
                return null === e || "object" != typeof e || Array.isArray(e) ? {} : e;
            }, isDecision = function(n) {
                var e = Object.keys(n);
                return e.length > 0 && e.every((function(n) {
                    return t.indexOf(n) > -1 || r.indexOf(n) > -1;
                }));
            }, i = !0, a = {}, s = {}, c = !1, p = Object.assign({}, a), u = Object.assign({}, a), f = {}, l = {}, d = [], v = [], O = {
                Categories: o,
                permissions: p,
                doesOptInApply: i
            }, setStatus = function(n) {
                O.status = n, O.isPending = "pending" === n, O.isComplete = "complete" === n;
            };
            setStatus("pending");
            var isAnsweredAtOnce = function() {
                return !i || !!O.isComplete || c;
            }, toList = function(n) {
                return Array.isArray(n) ? n : "string" == typeof n ? [ n ] : [];
            }, areApproved = function(n, e) {
                var t = toList(n);
                if (t.length > 0) return t.every((function(n) {
                    return !!e[n];
                }));
                var r = Object.keys(e);
                return r.length > 0 && r.every((function(n) {
                    return !0 === e[n];
                }));
            }, callWithPermissions = function(n) {
                runProtected((function() {
                    return n(p);
                }), []);
            }, setComplete = function(n) {
                setStatus("complete"), d.slice().forEach((function(n) {
                    "complete" === n.event && runProtected(n.callback, [ p ], n.context);
                })), e && n && storePermissions(p, e);
                var t = v.filter((function(n) {
                    return !n.listener;
                }));
                v = [], t.forEach((function(n) {
                    return callWithPermissions(n.callback);
                }));
            }, complete = function() {
                p = u, O.permissions = p, l = Object.assign({}, f), setComplete(!0);
            }, setPermissions = function(n, e, r) {
                var o = toList(n), i = Array.isArray(n) && 0 === n.length;
                if (!n || i || o.some((function(n) {
                    return t.indexOf(n) < 0;
                }))) throw new Error("[OptIn] Invalid category(-ies). Please use the `OptIn.Categories` enum.");
                return setStatus("changed"), o.forEach((function(n) {
                    u[n] = e, f[n] = e;
                })), r || complete(), O;
            }, configure = function(n) {
                var r = isAnsweredAtOnce();
                "boolean" == typeof n.doesOptInApply && (i = n.doesOptInApply, O.doesOptInApply = i), 
                n.preOptInApprovals && (s = toPermissions(n.preOptInApprovals), c = !0);
                var o = toPermissions(n.previousPermissions), d = toPermissions(n.storedPermissions);
                e = n.storage || e, t.forEach((function(n) {
                    a[n] = !i;
                })), i && Object.assign(a, s, o, d);
                var y = p === u;
                Object.assign(u, a, f), y || Object.assign(p, a);
                var I = isDecision(o) || isDecision(d);
                if ("pending" === O.status && I) setComplete(!1); else {
                    var g = !r && isAnsweredAtOnce(), A = v.filter((function(n) {
                        return g || I && n.wasPending;
                    }));
                    v = v.filter((function(n) {
                        return -1 === A.indexOf(n);
                    })), A.forEach((function(n) {
                        return callWithPermissions(n.callback);
                    }));
                }
                y && e && storePermissions(Object.assign({}, a, l), e);
            };
            configure(n), O.approve = function(n, e) {
                return setPermissions(n, !0, e);
            }, O.deny = function(n, e) {
                return setPermissions(n, !1, e);
            }, O.approveAll = function(n) {
                return setPermissions(t, !0, n);
            }, O.denyAll = function(n) {
                return setPermissions(t, !1, n);
            }, O.complete = function() {
                "changed" === O.status && complete();
            }, O.isApproved = function(n) {
                return areApproved(n, p);
            }, O.isPreApproved = function(n) {
                return areApproved(n, s);
            };
            var addListener = function(n, e, t) {
                if ("function" != typeof e) throw new Error("[ON] Callback should be a function.");
                var r = {
                    event: n,
                    callback: e,
                    context: t
                };
                return d.push(r), r;
            }, removeListeners = function(n) {
                for (var e = d.length - 1; e >= 0; e -= 1) n(d[e]) && d.splice(e, 1);
                v = v.filter((function(n) {
                    return !n.listener || -1 !== d.indexOf(n.listener);
                }));
            };
            return O.on = function(n, e, t) {
                var r = addListener(n, e, t);
                return function() {
                    return removeListeners((function(n) {
                        return n === r;
                    }));
                };
            }, O.off = function(n, e) {
                removeListeners((function(t) {
                    return t.event === n && t.callback === e;
                }));
            }, O.fetchPermissions = function(n, e) {
                var t = e ? addListener("complete", n) : void 0;
                return isAnsweredAtOnce() ? callWithPermissions(n) : v.push({
                    callback: n,
                    listener: t,
                    wasPending: !!O.isPending
                }), t ? function() {
                    return removeListeners((function(n) {
                        return n === t;
                    }));
                } : noopFunc;
            }, O.execute = noopFunc, O.publish = noopFunc, O.registerPlugin = noopFunc, O.memoizeContent = noopFunc, 
            O.getMemoizedContent = noopFunc, {
                service: O,
                configure: configure
            };
        }, getAdobe = function() {
            return t.adobe && "object" == typeof t.adobe || (t.adobe = {}), t.adobe;
        }, a = null, s = null, setDummyIdCookieOfInstance = function(n, e) {
            if (!e.hasFailed) {
                var t = n.marketingCloudOrgID, setCookie = function() {
                    var e = n.cookieLifetime ? String(n.cookieLifetime).toUpperCase() : "";
                    n.useLocalStorage || "NONE" === e || function(n) {
                        var e = `AMCV_${n}`, t = `AMCV_${encodeURIComponent(n)}`;
                        try {
                            window.document.cookie.split(";").some((function(n) {
                                var r = n.split("=")[0].trim();
                                return r === e || r === t;
                            })) || (window.document.cookie = `${e}=MCMID|00000000000000000000000000000000000000; path=/`);
                        } catch (n) {}
                    }(t);
                }, r = getAdobe(), getOptIn = function() {
                    var n = r.optIn;
                    return n && "function" == typeof n.isApproved ? n : null;
                };
                try {
                    var i = getOptIn();
                    if (null === i) return;
                    var s = e.hasDoesOptInApply ? !!e.doesOptInApply : i === a, isEcidApproved = function(e) {
                        return !!e.isApproved(o.ECID) && !function() {
                            if (!s) return !1;
                            try {
                                var e = n.configs;
                                return !!e && !!e.isIabContext;
                            } catch (n) {
                                return !0;
                            }
                        }();
                    };
                    if (isEcidApproved(i)) return void setCookie();
                    if (!s || i.isComplete || "function" != typeof i.on) return;
                    var c = !1, _onComplete = function() {
                        try {
                            var n = getOptIn();
                            if (c || null === n || !n.isComplete) return;
                            c = !0, "function" == typeof i.off && i.off("complete", _onComplete), isEcidApproved(n) && setCookie();
                        } catch (n) {}
                    };
                    i.on("complete", _onComplete);
                } catch (n) {}
            }
        };
        if ("function" != typeof t.Visitor) {
            var Visitor = function() {};
            if (Visitor.getInstance = function(n, r) {
                if (!n) throw new Error("Visitor requires Adobe Marketing Cloud Org ID.");
                for (var o = String(n).indexOf("@") < 0 ? `${n}@AdobeOrg` : String(n), i = Array.isArray(t.s_c_il) ? t.s_c_il : [], c = 0; c < i.length; c += 1) {
                    var p = i[c];
                    if (p && "Visitor" === p._c && p.marketingCloudOrgID === o) return p;
                }
                var u, f = function(n) {
                    var e = {
                        doesOptInApply: !1,
                        hasFailed: !1
                    };
                    if (!n || "object" != typeof n) return e;
                    var normalize = function(n) {
                        return "true" === n || "false" !== n && ("" === n ? void 0 : n);
                    }, getOwn = function(e) {
                        return Object.prototype.propertyIsEnumerable.call(n, e) ? n[e] : void 0;
                    };
                    try {
                        var getBoolean = function(n) {
                            var e = getOwn(n);
                            return normalize("function" == typeof e ? e() : e);
                        }, t = getBoolean("doesOptInApply");
                        e.doesOptInApply = !!t, e.hasDoesOptInApply = void 0 !== t, e.previousPermissions = normalize(getOwn("previousPermissions")), 
                        e.preOptInApprovals = normalize(getOwn("preOptInApprovals")), e.isIabContext = !!getBoolean("isIabContext"), 
                        e.isOptInStorageEnabled = !!getBoolean("isOptInStorageEnabled"), e.hasOptInSettings = e.hasDoesOptInApply || e.isOptInStorageEnabled || void 0 !== e.previousPermissions || void 0 !== e.preOptInApprovals, 
                        e.storage = {
                            domain: normalize(getOwn("optInCookieDomain")) || normalize(getOwn("cookieDomain")),
                            expiry: normalize(getOwn("optInStorageExpiry")),
                            secure: !!getBoolean("secureCookie"),
                            sameSite: normalize(getOwn("sameSiteCookie"))
                        };
                    } catch (n) {
                        e.hasFailed = !0;
                    }
                    return e;
                }(r), l = getAdobe(), d = !l.optIn, v = null;
                l.optIn === a && f.hasOptInSettings && (v = s, s = null);
                try {
                    u = function(n, r) {
                        var o = createAdobeVisitorInstance(n, r, e);
                        return t.s_c_in || (t.s_c_il = [], t.s_c_in = 0), t.s_c_il[t.s_c_in] = o, t.s_c_in = t.s_c_in + 1, 
                        o;
                    }(o, r);
                } catch (n) {
                    throw d && (l.optIn = createOptIn({
                        doesOptInApply: !0
                    }).service), s = s || v, n;
                }
                var O = u.configs;
                O && !f.hasFailed && Object.prototype.hasOwnProperty.call(O, "isIabContext") && (O.isIabContext = f.isIabContext);
                var {previousPermissions: y} = f;
                if ((d || v) && "function" == typeof y && !f.hasFailed) try {
                    y = y();
                } catch (n) {
                    f.hasFailed = !0;
                }
                var I = f.isOptInStorageEnabled && !f.hasFailed ? readStoredPermissions() : void 0;
                null === I && (f.hasFailed = !0);
                var g = {
                    previousPermissions: y,
                    preOptInApprovals: f.preOptInApprovals,
                    storedPermissions: I,
                    storage: f.isOptInStorageEnabled ? f.storage : void 0
                };
                return d ? (g.doesOptInApply = !!f.doesOptInApply, l.optIn = createOptIn(f.hasFailed ? {
                    doesOptInApply: !0
                } : g).service) : v && (f.hasFailed ? s = s || v : (f.hasDoesOptInApply && (g.doesOptInApply = !!f.doesOptInApply), 
                v(g))), setDummyIdCookieOfInstance(u, f), u;
            }, Visitor.AuthState = {
                UNKNOWN: 0,
                AUTHENTICATED: 1,
                LOGGED_OUT: 2
            }, Visitor.OptOut = {
                GLOBAL: "global"
            }, Visitor.version = "5.5.0", Visitor.windowLoaded = !1, Visitor.codeLoadEnd = Date.now(), 
            e = Visitor.prototype, t.Visitor = Visitor, r = !0, n) {
                var c = getAdobe();
                if (!c.optIn) {
                    var p = createOptIn({
                        doesOptInApply: !0
                    });
                    c.optIn = p.service, a = p.service, s = p.configure;
                }
            }
        }
        var u = getAdobe();
        return u.OptInCategories || (u.OptInCategories = o, r = !0), r;
    }
    function falseFunc() {
        return !1;
    }
    function noopNull() {
        return null;
    }
    function noopStr() {
        return "";
    }
    function trueFunc() {
        return !0;
    }
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        AdobeVisitor.apply(this, updatedArgs);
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
    name: "adobe-visitor",
    args: []
}, []);