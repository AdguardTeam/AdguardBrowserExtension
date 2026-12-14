(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function AdobeTags(source) {
        var mocks = [ function() {
            return mockAdobeVisitor(true);
        }, mockAdobeAnalytics, mockAdobeTarget, mockAdobeSatellite ];
        var isMocked = false;
        for (var i = 0; i < mocks.length; i += 1) {
            try {
                if (mocks[i]()) {
                    isMocked = true;
                }
            } catch (e) {}
        }
        if (isMocked) {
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
    function mockAdobeTarget() {
        var e = window, t = e.document, n = e.adobe;
        if (n && n.target && "function" == typeof n.target.getOffer) return !1;
        var o = e.Promise, r = [ "at-body-style", "alloy-prehiding" ], c = {
            LIBRARY_LOADED: "at-library-loaded",
            REQUEST_START: "at-request-start",
            REQUEST_SUCCEEDED: "at-request-succeeded",
            REQUEST_FAILED: "at-request-failed",
            CONTENT_RENDERING_START: "at-content-rendering-start",
            CONTENT_RENDERING_SUCCEEDED: "at-content-rendering-succeeded",
            CONTENT_RENDERING_FAILED: "at-content-rendering-failed",
            CONTENT_RENDERING_NO_OFFERS: "at-content-rendering-no-offers",
            CONTENT_RENDERING_REDIRECT: "at-content-rendering-redirect",
            ARTIFACT_DOWNLOAD_SUCCEEDED: "artifactDownloadSucceeded",
            ARTIFACT_DOWNLOAD_FAILED: "artifactDownloadFailed",
            GEO_LOCATION_UPDATED: "geoLocationUpdated"
        }, a = function() {
            for (var e = "", t = 0; t < 32; t += 1) e += Math.floor(16 * Math.random()).toString(16);
            return e;
        }(), removePrehiding = function() {
            r.forEach((function(e) {
                for (var n = t.querySelectorAll(`style#${e}`), o = 0; o < n.length; o += 1) {
                    var r = n[o];
                    r.parentNode && r.parentNode.removeChild(r);
                }
            }));
        }, dispatch = function(e, n) {
            var o = {
                type: e,
                tracking: {
                    sessionId: a
                }
            };
            n && Object.keys(n).forEach((function(e) {
                o[e] = n[e];
            }));
            try {
                t.dispatchEvent(new CustomEvent(e, {
                    detail: o
                }));
            } catch (e) {}
        }, i = !1, f = [], whenStarted = function(e) {
            i ? e() : f.push(e);
        }, dispatchRequestWithoutOffers = function(e) {
            var t = void 0 === e ? {} : {
                mbox: e
            };
            dispatch(c.REQUEST_START, t), dispatch(c.REQUEST_SUCCEEDED, Object.assign({
                redirect: !1
            }, t)), dispatch(c.CONTENT_RENDERING_NO_OFFERS, t);
        }, isSelector = function(e) {
            return "string" == typeof e && "" !== e.trim() || !!e && "object" == typeof e && e.nodeType === Node.ELEMENT_NODE;
        }, getElements = function(e) {
            if (!isSelector(e)) return [];
            if ("string" != typeof e) return [ e ];
            try {
                return Array.prototype.slice.call(t.querySelectorAll(e));
            } catch (e) {
                return [];
            }
        }, callSuccess = function(t) {
            "function" == typeof t && whenStarted((function() {
                return e.setTimeout((function() {
                    return runProtected(t, []);
                }), 0);
            }));
        }, resolveWhenStarted = function(e) {
            return new o((function(t) {
                return whenStarted((function() {
                    return t(e);
                }));
            }));
        }, u = {
            logger: {
                log: noopFunc,
                error: noopFunc
            },
            settings: {
                clientCode: "",
                serverDomain: "",
                timeout: 3e3,
                globalMboxName: "target-global-mbox",
                globalMboxAutoCreate: !1
            }
        }, hasOwn = function(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t);
        }, s = {
            VERSION: "2.11.8",
            event: Object.assign({}, c),
            init: noopFunc,
            getOffer: function(t) {
                var n = t && "object" == typeof t ? t : {}, {mbox: o} = n;
                whenStarted((function() {
                    return e.setTimeout((function() {
                        dispatchRequestWithoutOffers(o), runProtected(n.success, [ [] ]);
                    }), 0);
                }));
            },
            getOffers: function(e) {
                return resolveWhenStarted(function(e) {
                    var t = {}, n = e && "object" == typeof e ? e : {}, toMboxes = function(e) {
                        return Array.isArray(e) ? e.map((function(e) {
                            return {
                                name: e && e.name
                            };
                        })) : [];
                    };
                    if (n.execute && "object" == typeof n.execute) {
                        var o = {};
                        n.execute.pageLoad && (o.pageLoad = {}), n.execute.mboxes && (o.mboxes = toMboxes(n.execute.mboxes)), 
                        t.execute = o;
                    }
                    if (n.prefetch && "object" == typeof n.prefetch) {
                        var r = {};
                        n.prefetch.mboxes && (r.mboxes = toMboxes(n.prefetch.mboxes)), n.prefetch.views && (r.views = []), 
                        t.prefetch = r;
                    }
                    return t.meta = {
                        decisioningMethod: "server-side"
                    }, t;
                }((e && "object" == typeof e ? e : {}).request));
            },
            applyOffer: function(e) {
                var t = e && "object" == typeof e ? e : {};
                getElements(t.selector).forEach((function(e) {
                    e.classList.contains("mboxDefault") && e.classList.remove("mboxDefault");
                }));
                var n = void 0 === t.mbox ? {} : {
                    mbox: t.mbox
                };
                whenStarted((function() {
                    return dispatch(c.CONTENT_RENDERING_NO_OFFERS, n);
                }));
            },
            applyOffers: function() {
                return resolveWhenStarted(void 0);
            },
            triggerView: noopFunc,
            trackEvent: function(e) {
                var t = e && "object" == typeof e ? e : {}, {type: n} = t;
                "string" == typeof n && "" !== n.trim() && isSelector(t.selector) ? getElements(t.selector).forEach((function(e) {
                    e.addEventListener(n, (function(e) {
                        t.preventDefault && (e.preventDefault(), e.stopPropagation()), callSuccess(t.success);
                    }));
                })) : callSuccess(t.success);
            },
            sendNotifications: noopFunc,
            registerExtension: function(e) {
                var t = e && "object" == typeof e ? e : {}, {name: n, register: o} = t;
                if ("string" == typeof n && "function" == typeof o) {
                    var r = n.split(".");
                    if (r.every((function(e) {
                        return /^[a-zA-Z]+$/.test(e);
                    }))) {
                        var c, a = Array.isArray(t.modules) ? t.modules.map((function(e) {
                            return "string" == typeof e && hasOwn(u, e) ? u[e] : void 0;
                        })) : [];
                        try {
                            c = o.apply(null, a);
                        } catch (e) {}
                        var i = s;
                        i.ext && "object" == typeof i.ext || (i.ext = {});
                        for (var f = i.ext, E = 0; E < r.length - 1; E += 1) {
                            var d = r[E], p = hasOwn(f, d) ? f[d] : void 0;
                            (!p || "object" != typeof p && "function" != typeof p) && (f[d] = {}), f = f[d];
                        }
                        f[r[r.length - 1]] = c;
                    }
                }
            }
        }, E = n && "object" == typeof n ? n : {};
        if (E.target = s, e.adobe = E, [ "mboxCreate", "mboxDefine", "mboxUpdate" ].forEach((function(t) {
            void 0 === e[t] && (e[t] = noopFunc);
        })), removePrehiding(), "complete" !== t.readyState && "function" == typeof e.MutationObserver) {
            var d = new e.MutationObserver(removePrehiding);
            d.observe(t, {
                childList: !0,
                subtree: !0
            }), e.addEventListener("load", (function() {
                d.disconnect(), removePrehiding();
            }), {
                once: !0
            });
        }
        var dispatchStartupEvents = function() {
            var t = !0;
            try {
                var n = e.adobe;
                t = !n || n.target !== s;
            } catch (e) {}
            t || (dispatch(c.LIBRARY_LOADED), dispatchRequestWithoutOffers()), i = !0;
            var o = f;
            f = [], o.forEach((function(e) {
                return e();
            }));
        };
        return "loading" === t.readyState ? t.addEventListener("DOMContentLoaded", dispatchStartupEvents, {
            once: !0
        }) : e.setTimeout(dispatchStartupEvents, 0), !0;
    }
    function mockAdobeSatellite() {
        var t = window, e = t._satellite, n = !!e && ("object" == typeof e || "function" == typeof e);
        if (n && "function" == typeof e.track) return !1;
        var o = n ? e : {}, r = {}, i = null, getProperty = function(t, e, n) {
            for (var o = t, r = 0; r < e.length; r += 1) {
                if (null == o) return;
                var i = e[r], c = /^getAttribute\((.+)\)$/.exec(i);
                if (n && "@" === i.charAt(0)) {
                    var u = o.textContent;
                    if ("@text" === i) o = u; else {
                        if ("@cleanText" !== i) return;
                        o = "string" == typeof u ? u.replace(/\s+/g, " ").trim() : u;
                    }
                } else o = "function" == typeof o.getAttribute && c ? o.getAttribute(c[1]) : o[i];
            }
            return o;
        }, getCookie = function(t) {
            var e = {}, n = [];
            try {
                n = window.document.cookie ? window.document.cookie.split("; ") : [];
            } catch (t) {}
            for (var decode = function(t) {
                return t.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent);
            }, o = 0; o < n.length; o += 1) {
                var r = n[o].split("="), i = r.slice(1).join("=");
                '"' === i.charAt(0) && (i = i.slice(1, -1));
                try {
                    var c = decode(r[0]);
                    if (e[c] = decode(i), t === c) break;
                } catch (t) {}
            }
            return t ? e[t] : e;
        };
        return o.track = function(t, e) {}, o.getVar = function(t, e) {
            if ("string" == typeof t) {
                var n = t.split("."), o = n.shift(), i = e;
                if ("this" === o) return i ? getProperty(i.element, n, !0) : void 0;
                if ("event" === o) return i ? getProperty(i, n) : void 0;
                if ("target" === o) return i ? getProperty(i.target, n) : void 0;
                if (Object.prototype.hasOwnProperty.call(r, o)) return getProperty(r[o], n);
            }
        }, o.setVar = function(t, e) {
            "string" == typeof t ? r[t] = e : t && "object" == typeof t && Object.keys(t).forEach((function(e) {
                r[e] = t[e];
            }));
        }, o.getVisitorId = function() {
            for (var e = Array.isArray(t.s_c_il) ? t.s_c_il : [], n = 0; n < e.length; n += 1) {
                var o = e[n];
                if (o && "Visitor" === o._c) return o;
            }
            return i || (i = createAdobeVisitorInstance("")), i;
        }, o.logger = {
            log: noopFunc,
            info: noopFunc,
            debug: noopFunc,
            warn: noopFunc,
            error: noopFunc
        }, o.notify = noopFunc, o.cookie = {
            get: getCookie,
            set: noopFunc,
            remove: noopFunc
        }, o.readCookie = function(t) {
            return getCookie(t);
        }, o.setCookie = noopFunc, o.removeCookie = noopFunc, o.pageBottom = noopFunc, o.setDebug = noopFunc, 
        o.buildInfo = {
            buildDate: "2026-06-04T21:23:22Z",
            minified: !0,
            turbineBuildDate: "2026-06-04T21:23:22Z",
            turbineVersion: "29.0.0"
        }, o.environment = {
            id: "",
            stage: "production"
        }, o.property = {
            id: "",
            name: ""
        }, o.company = {
            orgId: "",
            dynamicCdnEnabled: !1
        }, t._satellite = o, t.__satelliteLoaded = !0, !0;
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
        AdobeTags.apply(this, updatedArgs);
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
    name: "adobe-tags",
    args: []
}, []);