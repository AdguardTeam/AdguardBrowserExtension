(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Chartbeat(source) {
        var w = window;
        var doc = w.document;
        var isObject = function isObject(value) {
            return !!value && typeof value === "object";
        };
        var HIDER_IDS = [ "chartbeat-flicker-control-style", "chartbeat-flicker-control-style-ht", "chartbeat-flicker-control-style-it", "chartbeat-body-hider" ];
        var HIDDEN_IMAGE_CLASS = "cb-it-hide";
        var removeHiders = function removeHiders() {
            var isRemoved = false;
            HIDER_IDS.forEach((function(id) {
                var hider = doc.getElementById(id);
                if (hider && hider.parentNode) {
                    hider.parentNode.removeChild(hider);
                    isRemoved = true;
                }
            }));
            var hiddenImages = Array.prototype.slice.call(doc.getElementsByClassName(HIDDEN_IMAGE_CLASS));
            hiddenImages.forEach((function(image) {
                image.classList.remove(HIDDEN_IMAGE_CLASS);
                isRemoved = true;
            }));
            return isRemoved;
        };
        var takeOverQueue = function takeOverQueue(name, handle) {
            try {
                var queue = w[name];
                if (queue && typeof queue.length === "number" && typeof queue.shift === "function") {
                    while (queue.length > 0) {
                        handle(queue.shift());
                    }
                }
                w[name] = {
                    push: handle
                };
            } catch (e) {}
        };
        var shouldInstall = !isObject(w.pSUPERFLY);
        if (shouldInstall) {
            w.pSUPERFLY = {
                virtualPage: noopFunc,
                activity: noopFunc,
                endTracking: noopFunc
            };
            if (!isObject(w.pSUPERFLY_mab)) {
                w.pSUPERFLY_mab = {
                    evps: noopFunc,
                    svps: noopFunc
                };
            }
            takeOverQueue("_cba", (function(callback) {
                return runProtected(callback, []);
            }));
            takeOverQueue("_cbq", noopFunc);
        }
        var isHitCalled = false;
        var callHit = function callHit() {
            if (!isHitCalled) {
                isHitCalled = true;
                hit(source);
            }
        };
        var isRemoved = removeHiders();
        if (doc.readyState !== "complete" && typeof w.MutationObserver === "function") {
            var observer = new w.MutationObserver((function() {
                if (removeHiders()) {
                    callHit();
                }
            }));
            observer.observe(doc, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: [ "class" ]
            });
            w.addEventListener("load", (function() {
                observer.disconnect();
                if (removeHiders()) {
                    callHit();
                }
            }), {
                once: true
            });
        }
        if (shouldInstall || isRemoved) {
            callHit();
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
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Chartbeat.apply(this, updatedArgs);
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
    name: "chartbeat",
    args: []
}, []);