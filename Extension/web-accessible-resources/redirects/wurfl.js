(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Wurfl(source) {
        var w = window;
        var doc = w.document;
        if (w.WURFL && typeof w.WURFL === "object") {
            return;
        }
        var nav = w.navigator || {};
        var uaData = nav.userAgentData;
        var WURFL = getWurflDevice(nav.userAgent, nav.maxTouchPoints, uaData && typeof uaData === "object" ? uaData.mobile : undefined);
        w.WURFL = WURFL;
        runProtected(w.__wurfljs_das_finalize, [ WURFL ]);
        if (typeof w.Promise === "function") {
            w.WURFLPromises = {
                init: w.Promise.resolve({
                    WURFL: WURFL
                }),
                complete: w.Promise.resolve({
                    WURFL: WURFL
                })
            };
        }
        var dispatchEvents = function dispatchEvents() {
            [ "WurflJSInitComplete", "WurflJSDetectionComplete" ].forEach((function(type) {
                try {
                    doc.dispatchEvent(new w.CustomEvent(type, {
                        bubbles: true,
                        detail: {
                            WURFL: WURFL
                        }
                    }));
                } catch (e) {}
            }));
        };
        if (doc.readyState === "loading") {
            doc.addEventListener("DOMContentLoaded", dispatchEvents, {
                once: true
            });
        } else {
            dispatchEvents();
        }
        hit(source);
    }
    function getWurflDevice(e, t, o) {
        var i = new RegExp([ "smart-?tv", "\\btv\\b.*safari", "hbbtv", "netcast", "web0s", "webos.*tv", "tizen.*tv", "bravia", "aquos[-_ ]?(tv|browser|as\\b|dmp)", "viera", "crkey", "roku", "apple ?tv", "googletv", "android tv" ].join("|"), "i"), r = "string" == typeof e ? e : "", a = "number" == typeof t ? t : 0, m = {
            complete_device_name: "",
            form_factor: "Desktop",
            is_mobile: !1
        };
        if (/bot\b|bot\/|crawl|spider|slurp|mediapartners|headless|lighthouse|pingdom|curl\/|wget\//i.test(r.replace(/\bcubot\b/gi, ""))) return m.form_factor = "Robot", 
        m;
        if (i.test(r) || /\bAFT[A-Z0-9]{1,8}\b/.test(r)) return m.form_factor = "Smart-TV", 
        m;
        var s = /ipad/i.test(r) || /macintosh/i.test(r) && a > 1, p = !s && /ipod/i.test(r), c = /android/i.test(r);
        return p ? (m.form_factor = "Other Mobile", m.is_mobile = !0) : s || /ipad|tablet|kindle|silk\/|playbook|nexus (7|9|10)\b|sm-[tpx]\d/i.test(r) || c && !/mobile/i.test(r) ? (m.form_factor = "Tablet", 
        m.is_mobile = !0) : (/iphone|ipod|windows phone|iemobile|blackberry|bb10|opera mini|mobile|mobi\b/i.test(r) || !0 === o) && (m.form_factor = "Smartphone", 
        m.is_mobile = !0), s ? m.complete_device_name = "Apple iPad" : p ? m.complete_device_name = "Apple iPod Touch" : /iphone/i.test(r) ? m.complete_device_name = "Apple iPhone" : "Desktop" === m.form_factor && (/edg\//i.test(r) ? m.complete_device_name = "Microsoft Edge" : /opr\/|opera/i.test(r) ? m.complete_device_name = "Opera" : /firefox\//i.test(r) ? m.complete_device_name = "Mozilla Firefox" : /chrome\/|chromium\//i.test(r) ? m.complete_device_name = "Google Chrome" : /safari\//i.test(r) && /macintosh/i.test(r) && (m.complete_device_name = "Apple Safari")), 
        m;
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
        Wurfl.apply(this, updatedArgs);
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
    name: "wurfl",
    args: []
}, []);