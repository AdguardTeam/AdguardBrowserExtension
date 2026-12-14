(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function AdobeTarget(source) {
        if (mockAdobeTarget()) {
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
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        AdobeTarget.apply(this, updatedArgs);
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
    name: "adobe-target",
    args: []
}, []);