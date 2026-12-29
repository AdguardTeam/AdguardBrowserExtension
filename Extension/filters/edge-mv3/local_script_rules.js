/**
 * Search for 'JS_RULES_EXECUTION' to find all parts of script execution
 * process in the extension.
 *
 * 1. We collect and bundle all scripts that can be executed on web pages into
 *     the extension package into so-called `localScriptRules`.
 * 2. Rules that control when and where these scripts can be executed are also
 *     bundled within the extension package inside ruleset files.
 * 3. The rules look like: `example.org#%#scripttext`. Whenever the rule is
 *     matched, we check if there's a function for scripttext in
 *     `localScriptRules`, retrieve it from there and execute it.
 *
 * Below is the file with all the registered scripts that can be executed.
 */
export const localScriptRules = {
    '(function(){var a=document.currentScript,b=String.prototype.charCodeAt,c=function(){return true;};Object.defineProperty(String.prototype,"charCodeAt",{get:function(){return document.currentScript===a?b:c},set:function(a){}})})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.a415b8ebbf930b083a9d813bb1a1367a === t) return;
            !function() {
                var t = document.currentScript, e = String.prototype.charCodeAt, r = function() {
                    return !0;
                };
                Object.defineProperty(String.prototype, "charCodeAt", {
                    get: function() {
                        return document.currentScript === t ? e : r;
                    },
                    set: function(t) {}
                });
            }();
            Object.defineProperty(Window.prototype.toString, "a415b8ebbf930b083a9d813bb1a1367a", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "a415b8ebbf930b083a9d813bb1a1367a" due to: ' + t);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{if(typeof $==="function"){var $player=$(".player");$player.html($player.html().replace(/\x3c!--|--\x3e/g,""));}}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e781468d8e503942bd8a2b5d75e820e3 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                if ("function" == typeof $) {
                    var e = $(".player");
                    e.html(e.html().replace(/<!--|-->/g, ""));
                }
            }));
            Object.defineProperty(Window.prototype.toString, "e781468d8e503942bd8a2b5d75e820e3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e781468d8e503942bd8a2b5d75e820e3" due to: ' + e);
        }
    },
    '(()=>{const t=window.Map.prototype.values,a={apply:(a,e,p)=>{try{const a=Array.from(t.call(e))[0];(a?.parentElement?.matches(".supbar")||a?.matches?.(".rotator"))&&(e=new Map)}catch(t){}return Reflect.apply(a,e,p)}};window.Map.prototype.values=new Proxy(window.Map.prototype.values,a)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d64b4dac3a9d8fa9ed65b3d8c658a01f === e) return;
            (() => {
                const e = window.Map.prototype.values, t = {
                    apply: (t, a, r) => {
                        try {
                            const t = Array.from(e.call(a))[0];
                            (t?.parentElement?.matches(".supbar") || t?.matches?.(".rotator")) && (a = new Map);
                        } catch (e) {}
                        return Reflect.apply(t, a, r);
                    }
                };
                window.Map.prototype.values = new Proxy(window.Map.prototype.values, t);
            })();
            Object.defineProperty(Window.prototype.toString, "d64b4dac3a9d8fa9ed65b3d8c658a01f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d64b4dac3a9d8fa9ed65b3d8c658a01f" due to: ' + e);
        }
    },
    "(function(){var A='article.story';function c(a){try{if(a.dataset.authorId==='9'&&a.dataset.textLength==='2')return!0;if(a.querySelector('.story__placeholder,.ya-advert-2,[id^=adfox]'))return!0;if(a.querySelector(':scope > .story__main > header.story__content-wrapper'))return!0;if(!a.querySelector('a[href],img,video,iframe')&&!(a.innerText||'').trim())return!0}catch(e){}return!1}function d(l){var p=l.split('.'),n=p[0],t='',i,v;if(p.length<2)return'';if(n&&(/[^A-Za-z0-9]/.test(n)||!/[A-Za-z]/.test(n.charAt(0))))return'';for(i=1;i<p.length;i++){v=p[i];if(!v||/[^A-Za-z0-9_-]/.test(v))return'';if(!t)t=v;else if(t!==v)return''}if(p.length===2&&n)return'';return t}function g(l){var p=l.split('.'),n=p[0],t='',i,v;if(p.length<3)return'';if(n&&(/[^A-Za-z0-9]/.test(n)||!/[A-Za-z]/.test(n.charAt(0))))return'';for(i=1;i<p.length;i++){v=p[i];if(!v||/[^A-Za-z0-9_-]/.test(v))return'';if(!t)t=v;else if(t!==v)return''}return t}function h(){var a=[],b=[],i,j,r,s,u,l,t,cs;for(i=0;i<document.styleSheets.length;i++){try{r=document.styleSheets[i].cssRules}catch(e){continue}if(!r)continue;for(j=0;j<r.length;j++){s=r[j];u=s.style;l=s.selectorText||'';if(!u||!l)continue;t=d(l);if(!t)continue;cs=s.cssText||'';if(/min-height: *calc[(][0-9]+px[)]/.test(cs))b.push(t);if(/display: *block/.test(cs)&&(/all: *unset/.test(cs)||cs.split('unset').length>20))a.push(t)}}return{a:a,b:b}}var C=null;function u(b){var m=b.querySelectorAll('a[href],img,svg,video,iframe,audio,picture,canvas,object,embed,button,input,select,textarea,form'),i,e;for(i=0;i<m.length;i++){e=m[i];if(e.closest('[hidden]'))continue;if(e.style&&e.style.display==='none')continue;if(e.checkVisibility&&!e.checkVisibility())continue;return!0}var w=document.createTreeWalker(b,4,null,!1),n,p;while((n=w.nextNode())){if((n.nodeValue||'').trim()){p=n.parentNode;if(p&&['SCRIPT','STYLE','NOSCRIPT','TEMPLATE'].indexOf(p.nodeName)<0&&!(p.closest&&p.closest('[hidden]')))return!0}}return!1}function w(){var x=h();if(x.a.length||x.b.length)C=x;var o=C||x;o.b.forEach(function(n){document.querySelectorAll('.'+n).forEach(function(e){e.classList.remove(n)})});o.a.forEach(function(n){document.querySelectorAll('.'+n).forEach(function(e){var t=e.closest(A);if(t&&c(t))t.remove();else e.remove()})});document.querySelectorAll(A).forEach(function(e){if(c(e))e.remove()});document.querySelectorAll('header.story__header').forEach(function(e){if(!e.querySelector('a')){var t=e.closest(A);if(t&&c(t))t.remove();else e.remove()}});var B='header.story__header,div.story,div.story__user,div.story__content,div.story__content-wrapper';['.c-page-story__bf-comments','.page-story__wrapper'].forEach(function(sel){document.querySelectorAll(sel).forEach(function(p){Array.prototype.slice.call(p.children).forEach(function(e){if(!e.matches(B))return;if(e.querySelector('a[href],img,video,iframe'))return;if((e.textContent||'').trim())return;e.remove()})})});document.querySelectorAll('.sidebar__inner > .sidebar-block').forEach(function(e){if(u(e))return;e.remove()});document.querySelectorAll('style').forEach(function(e){var t=e.textContent||'',bad=/a-blink-light|grid-template-areas|all: *unset|min-height: *calc[(][0-9]+px[)]/.test(t),rs,i;if(!bad&&e.sheet){try{rs=e.sheet.cssRules;for(i=0;i<rs.length;i++){if(g(rs[i].selectorText||'')&&/min-height/.test(rs[i].cssText||'')){bad=1;break}}}catch(x){}}if(bad)e.remove()});document.querySelectorAll('.sidebar__inner *').forEach(function(e){if(e.style&&e.style.gridArea)e.style.removeProperty('grid-area')})}var T;function q(){clearTimeout(T);T=setTimeout(w,50)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',q);new MutationObserver(q).observe(document.documentElement,{childList:!0,subtree:!0});q()})()": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3880d65db1eae2bdc89746f6adf8fa3d"] === e) return;
            !function() {
                var e = "article.story";
                function t(e) {
                    try {
                        if ("9" === e.dataset.authorId && "2" === e.dataset.textLength) return !0;
                        if (e.querySelector(".story__placeholder,.ya-advert-2,[id^=adfox]")) return !0;
                        if (e.querySelector(":scope > .story__main > header.story__content-wrapper")) return !0;
                        if (!e.querySelector("a[href],img,video,iframe") && !(e.innerText || "").trim()) return !0;
                    } catch (e) {}
                    return !1;
                }
                function r(e) {
                    var t, r, n = e.split("."), o = n[0], c = "";
                    if (n.length < 2) return "";
                    if (o && (/[^A-Za-z0-9]/.test(o) || !/[A-Za-z]/.test(o.charAt(0)))) return "";
                    for (t = 1; t < n.length; t++) {
                        if (!(r = n[t]) || /[^A-Za-z0-9_-]/.test(r)) return "";
                        if (c) {
                            if (c !== r) return "";
                        } else c = r;
                    }
                    return 2 === n.length && o ? "" : c;
                }
                function n(e) {
                    var t, r, n = e.split("."), o = n[0], c = "";
                    if (n.length < 3) return "";
                    if (o && (/[^A-Za-z0-9]/.test(o) || !/[A-Za-z]/.test(o.charAt(0)))) return "";
                    for (t = 1; t < n.length; t++) {
                        if (!(r = n[t]) || /[^A-Za-z0-9_-]/.test(r)) return "";
                        if (c) {
                            if (c !== r) return "";
                        } else c = r;
                    }
                    return c;
                }
                var o, c = null;
                function a() {
                    var o = function() {
                        var e, t, n, o, c, a, i, l, s = [], u = [];
                        for (e = 0; e < document.styleSheets.length; e++) {
                            try {
                                n = document.styleSheets[e].cssRules;
                            } catch (e) {
                                continue;
                            }
                            if (n) for (t = 0; t < n.length; t++) {
                                c = (o = n[t]).style;
                                a = o.selectorText || "";
                                if (c && a && (i = r(a))) {
                                    l = o.cssText || "";
                                    /min-height: *calc[(][0-9]+px[)]/.test(l) && u.push(i);
                                    /display: *block/.test(l) && (/all: *unset/.test(l) || l.split("unset").length > 20) && s.push(i);
                                }
                            }
                        }
                        return {
                            a: s,
                            b: u
                        };
                    }();
                    (o.a.length || o.b.length) && (c = o);
                    var a = c || o;
                    a.b.forEach((function(e) {
                        document.querySelectorAll("." + e).forEach((function(t) {
                            t.classList.remove(e);
                        }));
                    }));
                    a.a.forEach((function(r) {
                        document.querySelectorAll("." + r).forEach((function(r) {
                            var n = r.closest(e);
                            n && t(n) ? n.remove() : r.remove();
                        }));
                    }));
                    document.querySelectorAll(e).forEach((function(e) {
                        t(e) && e.remove();
                    }));
                    document.querySelectorAll("header.story__header").forEach((function(r) {
                        if (!r.querySelector("a")) {
                            var n = r.closest(e);
                            n && t(n) ? n.remove() : r.remove();
                        }
                    }));
                    [ ".c-page-story__bf-comments", ".page-story__wrapper" ].forEach((function(e) {
                        document.querySelectorAll(e).forEach((function(e) {
                            Array.prototype.slice.call(e.children).forEach((function(e) {
                                e.matches("header.story__header,div.story,div.story__user,div.story__content,div.story__content-wrapper") && (e.querySelector("a[href],img,video,iframe") || (e.textContent || "").trim() || e.remove());
                            }));
                        }));
                    }));
                    document.querySelectorAll(".sidebar__inner > .sidebar-block").forEach((function(e) {
                        (function(e) {
                            var t, r, n = e.querySelectorAll("a[href],img,svg,video,iframe,audio,picture,canvas,object,embed,button,input,select,textarea,form");
                            for (t = 0; t < n.length; t++) if (!(r = n[t]).closest("[hidden]") && (!r.style || "none" !== r.style.display) && (!r.checkVisibility || r.checkVisibility())) return !0;
                            for (var o, c, a = document.createTreeWalker(e, 4, null, !1); o = a.nextNode(); ) if ((o.nodeValue || "").trim() && (c = o.parentNode) && [ "SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE" ].indexOf(c.nodeName) < 0 && (!c.closest || !c.closest("[hidden]"))) return !0;
                            return !1;
                        })(e) || e.remove();
                    }));
                    document.querySelectorAll("style").forEach((function(e) {
                        var t, r, o = e.textContent || "", c = /a-blink-light|grid-template-areas|all: *unset|min-height: *calc[(][0-9]+px[)]/.test(o);
                        if (!c && e.sheet) try {
                            t = e.sheet.cssRules;
                            for (r = 0; r < t.length; r++) if (n(t[r].selectorText || "") && /min-height/.test(t[r].cssText || "")) {
                                c = 1;
                                break;
                            }
                        } catch (e) {}
                        c && e.remove();
                    }));
                    document.querySelectorAll(".sidebar__inner *").forEach((function(e) {
                        e.style && e.style.gridArea && e.style.removeProperty("grid-area");
                    }));
                }
                function i() {
                    clearTimeout(o);
                    o = setTimeout(a, 50);
                }
                "loading" === document.readyState && document.addEventListener("DOMContentLoaded", i);
                new MutationObserver(i).observe(document.documentElement, {
                    childList: !0,
                    subtree: !0
                });
                i();
            }();
            Object.defineProperty(Window.prototype.toString, "3880d65db1eae2bdc89746f6adf8fa3d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3880d65db1eae2bdc89746f6adf8fa3d" due to: ' + e);
        }
    },
    "(function() { var isSet = false; Object.defineProperty(window, 'vas', { get: function() { return isSet ? false : undefined; }, set: function() { isSet = false; } }); })();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d818588d2f70a2feaf95e6d52f17ccbe === e) return;
            !function() {
                var e = !1;
                Object.defineProperty(window, "vas", {
                    get: function() {
                        return !e && void 0;
                    },
                    set: function() {
                        e = !1;
                    }
                });
            }();
            Object.defineProperty(Window.prototype.toString, "d818588d2f70a2feaf95e6d52f17ccbe", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d818588d2f70a2feaf95e6d52f17ccbe" due to: ' + e);
        }
    },
    "window.trckd = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9694a84d652f8dc20c14bac2f5d04885"] === e) return;
            window.trckd = !0;
            Object.defineProperty(Window.prototype.toString, "9694a84d652f8dc20c14bac2f5d04885", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9694a84d652f8dc20c14bac2f5d04885" due to: ' + e);
        }
    },
    "window.ab = false;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4b8a3a3cee481368c865f50cdb63083f"] === e) return;
            window.ab = !1;
            Object.defineProperty(Window.prototype.toString, "4b8a3a3cee481368c865f50cdb63083f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4b8a3a3cee481368c865f50cdb63083f" due to: ' + e);
        }
    },
    "window.aadnet = {};": () => {
        try {
            const d = "done";
            if (Window.prototype.toString["723ed96afa36adad6fac95f60ddc793d"] === d) return;
            window.aadnet = {};
            Object.defineProperty(Window.prototype.toString, "723ed96afa36adad6fac95f60ddc793d", {
                value: d,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (d) {
            console.error('Error executing AG js rule with uniqueId "723ed96afa36adad6fac95f60ddc793d" due to: ' + d);
        }
    },
    "var isadblock=1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0528f2e6eabb867d601e3b5619e18249"] === e) return;
            var isadblock = 1;
            Object.defineProperty(Window.prototype.toString, "0528f2e6eabb867d601e3b5619e18249", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0528f2e6eabb867d601e3b5619e18249" due to: ' + e);
        }
    },
    "function setTimeout() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2fe08ac469bce8e0959ec04f0f994427"] === e) return;
            function setTimeout() {}
            Object.defineProperty(Window.prototype.toString, "2fe08ac469bce8e0959ec04f0f994427", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "2fe08ac469bce8e0959ec04f0f994427" due to: ' + t);
        }
    },
    "var block = false;": () => {
        try {
            const a = "done";
            if (Window.prototype.toString["84381f8c4a4c9c214a07baa32a8b8a38"] === a) return;
            var block = !1;
            Object.defineProperty(Window.prototype.toString, "84381f8c4a4c9c214a07baa32a8b8a38", {
                value: a,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (a) {
            console.error('Error executing AG js rule with uniqueId "84381f8c4a4c9c214a07baa32a8b8a38" due to: ' + a);
        }
    },
    "window.setTimeout=function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["61f2a933309703d6e7d9383e4428a8e6"] === e) return;
            window.setTimeout = function() {};
            Object.defineProperty(Window.prototype.toString, "61f2a933309703d6e7d9383e4428a8e6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "61f2a933309703d6e7d9383e4428a8e6" due to: ' + e);
        }
    },
    "var canRunAds = true;": () => {
        try {
            const c = "done";
            if (Window.prototype.toString["8a68886c66c8ca4dccac563705f5891c"] === c) return;
            var canRunAds = !0;
            Object.defineProperty(Window.prototype.toString, "8a68886c66c8ca4dccac563705f5891c", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "8a68886c66c8ca4dccac563705f5891c" due to: ' + c);
        }
    },
    "Element.prototype.attachShadow = function(){};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["34432d844bc8123e149136a1ccd4dca3"] === e) return;
            Element.prototype.attachShadow = function() {};
            Object.defineProperty(Window.prototype.toString, "34432d844bc8123e149136a1ccd4dca3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "34432d844bc8123e149136a1ccd4dca3" due to: ' + e);
        }
    },
    "window.atob = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1dd67b659846dea638d69419abe06c73"] === e) return;
            window.atob = function() {};
            Object.defineProperty(Window.prototype.toString, "1dd67b659846dea638d69419abe06c73", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1dd67b659846dea638d69419abe06c73" due to: ' + e);
        }
    },
    "(function() { var intervalId = 0; var blockAds = function() { try { if (typeof BeSeedRotator != 'undefined' && BeSeedRotator.Container.player) { clearInterval(intervalId); BeSeedRotator.showDismissButton(); BeSeedRotator.reCache(); } } catch (ex) {}  }; intervalId = setInterval(blockAds, 100); })();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["52c186b38202f876b11210bbe1307dcf"] === e) return;
            !function() {
                var e = 0;
                e = setInterval((function() {
                    try {
                        if ("undefined" != typeof BeSeedRotator && BeSeedRotator.Container.player) {
                            clearInterval(e);
                            BeSeedRotator.showDismissButton();
                            BeSeedRotator.reCache();
                        }
                    } catch (e) {}
                }), 100);
            }();
            Object.defineProperty(Window.prototype.toString, "52c186b38202f876b11210bbe1307dcf", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "52c186b38202f876b11210bbe1307dcf" due to: ' + e);
        }
    },
    '(function(){var getElementsByTagName=document.getElementsByTagName;document.getElementsByTagName=function(tagName){if(tagName=="script")return[];return getElementsByTagName.call(this,tagName)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b1d2d1ecc236da7e56f0c6627c80f309 === e) return;
            !function() {
                var e = document.getElementsByTagName;
                document.getElementsByTagName = function(t) {
                    return "script" == t ? [] : e.call(this, t);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "b1d2d1ecc236da7e56f0c6627c80f309", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b1d2d1ecc236da7e56f0c6627c80f309" due to: ' + e);
        }
    },
    '(function(){var b={};(function(a,c,d){"undefined"!==typeof window[a]?window[a][c]=d:Object.defineProperty(window,a,{get:function(){return b[a]},set:function(e){b[a]=e;e[c]=d}})})("authConfig","adfox",[])})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f08e1e484fb2ed477eff5477b270c3ab === e) return;
            !function() {
                var e, o, t, n = {};
                e = "authConfig", o = "adfox", t = [], void 0 !== window[e] ? window[e][o] = t : Object.defineProperty(window, e, {
                    get: function() {
                        return n[e];
                    },
                    set: function(r) {
                        n[e] = r;
                        r[o] = t;
                    }
                });
            }();
            Object.defineProperty(Window.prototype.toString, "f08e1e484fb2ed477eff5477b270c3ab", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f08e1e484fb2ed477eff5477b270c3ab" due to: ' + e);
        }
    },
    "document.addEventListener('click',function(e){var t=e.target.closest('.click_coupons_code');if(!t)return;e.stopPropagation();e.preventDefault();var u=t.dataset.hrefAlt||null;if(u)try{var v=new URL(u,location.href);if(\"http:\"===v.protocol||\"https:\"===v.protocol)location.href=v.href}catch(a){}},true);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8aa8db3aa27f9cb3e82b1fec679562b6"] === e) return;
            document.addEventListener("click", (function(e) {
                var t = e.target.closest(".click_coupons_code");
                if (t) {
                    e.stopPropagation();
                    e.preventDefault();
                    var o = t.dataset.hrefAlt || null;
                    if (o) try {
                        var r = new URL(o, location.href);
                        "http:" !== r.protocol && "https:" !== r.protocol || (location.href = r.href);
                    } catch (e) {}
                }
            }), !0);
            Object.defineProperty(Window.prototype.toString, "8aa8db3aa27f9cb3e82b1fec679562b6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8aa8db3aa27f9cb3e82b1fec679562b6" due to: ' + e);
        }
    },
    "(function(){var i=setInterval(function(){var f=window.CashbackOpenCouponGlobal;if(f){window.CashbackOpenCouponGlobal=function(a){if(a&&a.IS_CODE){try{Cookies.set('CASHBACK_OPEN_OFFER',a.ID,{expires:new Date(Date.now()+1800000)});Cookies.set('CASHBACK_SCROLL_TOP',window.scrollY,{expires:new Date(Date.now()+1800000)})}catch(e){}var u=new URL(location.href);u.hash='';u.searchParams.delete('ncc');u.searchParams.delete('pr');u.searchParams.set('ncc','1');location.href=u.toString();return}return f(a)};clearInterval(i)}},5)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e80c2ebcba2ebb31126bf54b39c993de === e) return;
            !function() {
                var e = setInterval((function() {
                    var o = window.CashbackOpenCouponGlobal;
                    if (o) {
                        window.CashbackOpenCouponGlobal = function(e) {
                            if (!e || !e.IS_CODE) return o(e);
                            try {
                                Cookies.set("CASHBACK_OPEN_OFFER", e.ID, {
                                    expires: new Date(Date.now() + 18e5)
                                });
                                Cookies.set("CASHBACK_SCROLL_TOP", window.scrollY, {
                                    expires: new Date(Date.now() + 18e5)
                                });
                            } catch (e) {}
                            var r = new URL(location.href);
                            r.hash = "";
                            r.searchParams.delete("ncc");
                            r.searchParams.delete("pr");
                            r.searchParams.set("ncc", "1");
                            location.href = r.toString();
                        };
                        clearInterval(e);
                    }
                }), 5);
            }();
            Object.defineProperty(Window.prototype.toString, "e80c2ebcba2ebb31126bf54b39c993de", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e80c2ebcba2ebb31126bf54b39c993de" due to: ' + e);
        }
    },
    '!function(){const p={apply:(p,e,n)=>{const r=Reflect.apply(p,e,n),s=r?.[0]?.props?.data;return s&&null===s.user&&(r[0].props.data.user="guest"),r}};window.JSON.parse=new Proxy(window.JSON.parse,p)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ff8cf9783100a66d151550ce6ced34a2 === e) return;
            !function() {
                const e = {
                    apply: (e, r, t) => {
                        const o = Reflect.apply(e, r, t), n = o?.[0]?.props?.data;
                        return n && null === n.user && (o[0].props.data.user = "guest"), o;
                    }
                };
                window.JSON.parse = new Proxy(window.JSON.parse, e);
            }();
            Object.defineProperty(Window.prototype.toString, "ff8cf9783100a66d151550ce6ced34a2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ff8cf9783100a66d151550ce6ced34a2" due to: ' + e);
        }
    },
    "(()=>{const a={apply:(a,t,r)=>{try{!0===r[0]?.parameters?.[1]?.autoplay&&(r[0].parameters[1].autoplay=!1)}catch(a){console.trace(a)}return Reflect.apply(a,t,r)}};window.JSON.stringify=new Proxy(window.JSON.stringify,a)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4f79921d4ac95552f4af81dfd58692a0"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            !0 === t[0]?.parameters?.[1]?.autoplay && (t[0].parameters[1].autoplay = !1);
                        } catch (e) {
                            console.trace(e);
                        }
                        return Reflect.apply(e, r, t);
                    }
                };
                window.JSON.stringify = new Proxy(window.JSON.stringify, e);
            })();
            Object.defineProperty(Window.prototype.toString, "4f79921d4ac95552f4af81dfd58692a0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4f79921d4ac95552f4af81dfd58692a0" due to: ' + e);
        }
    },
    '(()=>{const a=(a,b,c)=>{const d=Reflect.apply(a,b,c),e="div[id^=\'atf\']:empty { display: none !important; }";if("adoptedStyleSheets"in document){const a=new CSSStyleSheet;a.replaceSync(e),d.adoptedStyleSheets=[a]}else{const a=document.createElement("style");a.innerText=e,d.appendChild(a)}return d};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,{apply:a})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b8fa834f4adf06d6a85a989a38de37be === e) return;
            window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, {
                apply: (e, t, a) => {
                    const o = Reflect.apply(e, t, a), n = "div[id^='atf']:empty { display: none !important; }";
                    if ("adoptedStyleSheets" in document) {
                        const e = new CSSStyleSheet;
                        e.replaceSync(n), o.adoptedStyleSheets = [ e ];
                    } else {
                        const e = document.createElement("style");
                        e.innerText = n, o.appendChild(e);
                    }
                    return o;
                }
            });
            Object.defineProperty(Window.prototype.toString, "b8fa834f4adf06d6a85a989a38de37be", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b8fa834f4adf06d6a85a989a38de37be" due to: ' + e);
        }
    },
    "window.samDetected = false;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c377d77d43a05809c9a0d8a9ceab3d41 === e) return;
            window.samDetected = !1;
            Object.defineProperty(Window.prototype.toString, "c377d77d43a05809c9a0d8a9ceab3d41", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c377d77d43a05809c9a0d8a9ceab3d41" due to: ' + e);
        }
    },
    "var _amw1 = 1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["18c5b42ee23d66b2e421249a57fa79b6"] === e) return;
            var _amw1 = 1;
            Object.defineProperty(Window.prototype.toString, "18c5b42ee23d66b2e421249a57fa79b6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "18c5b42ee23d66b2e421249a57fa79b6" due to: ' + e);
        }
    },
    "var AdmostClient = 1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["68f39c1ee25950ec0093a17497f1746a"] === e) return;
            var AdmostClient = 1;
            Object.defineProperty(Window.prototype.toString, "68f39c1ee25950ec0093a17497f1746a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "68f39c1ee25950ec0093a17497f1746a" due to: ' + e);
        }
    },
    "var advertisement_not_blocked = 1;": () => {
        try {
            const d = "done";
            if (Window.prototype.toString["7d86fff0df182d87d917f92dd5565564"] === d) return;
            var advertisement_not_blocked = 1;
            Object.defineProperty(Window.prototype.toString, "7d86fff0df182d87d917f92dd5565564", {
                value: d,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (d) {
            console.error('Error executing AG js rule with uniqueId "7d86fff0df182d87d917f92dd5565564" due to: ' + d);
        }
    },
    "var criteo_medyanet_loaded = 1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["36a1a7ba76fefd6b56dea5d5a3260cf4"] === e) return;
            var criteo_medyanet_loaded = 1;
            Object.defineProperty(Window.prototype.toString, "36a1a7ba76fefd6b56dea5d5a3260cf4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "36a1a7ba76fefd6b56dea5d5a3260cf4" due to: ' + e);
        }
    },
    '(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/RTCPeerConnection[\\s\\S]*?new MouseEvent\\("click"/.test(a.toString()))return b(a,c)};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ad3cc2fb594ccbd52529466a1f774118 === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/RTCPeerConnection[\s\S]*?new MouseEvent\("click"/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "ad3cc2fb594ccbd52529466a1f774118", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ad3cc2fb594ccbd52529466a1f774118" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{"function"==typeof load_3rdparties&&load_3rdparties()}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d32c830c0e926685887f2481f9379565 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof load_3rdparties && load_3rdparties();
            }));
            Object.defineProperty(Window.prototype.toString, "d32c830c0e926685887f2481f9379565", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d32c830c0e926685887f2481f9379565" due to: ' + e);
        }
    },
    'document.cookie="modalads=yes; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["48f46432b0c186dccc332dff0c8a87fe"] === e) return;
            document.cookie = "modalads=yes; path=/;";
            Object.defineProperty(Window.prototype.toString, "48f46432b0c186dccc332dff0c8a87fe", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "48f46432b0c186dccc332dff0c8a87fe" due to: ' + e);
        }
    },
    "if(window.sessionStorage) { window.sessionStorage.pageCount = 0; }": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["96c1872f8a0322e86045b358d415f5c4"] === e) return;
            window.sessionStorage && (window.sessionStorage.pageCount = 0);
            Object.defineProperty(Window.prototype.toString, "96c1872f8a0322e86045b358d415f5c4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "96c1872f8a0322e86045b358d415f5c4" due to: ' + e);
        }
    },
    'setTimeout ("HideFloatAdBanner()", 1000);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["56182d371d85af85aa5af8cbd48e5b34"] === e) return;
            setTimeout("HideFloatAdBanner()", 1e3);
            Object.defineProperty(Window.prototype.toString, "56182d371d85af85aa5af8cbd48e5b34", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "56182d371d85af85aa5af8cbd48e5b34" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{"function"==typeof window.ilk_part_getir&&window.ilk_part_getir()}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d65e0c69cbce2c4bc564aa33cdb79434 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof window.ilk_part_getir && window.ilk_part_getir();
            }));
            Object.defineProperty(Window.prototype.toString, "d65e0c69cbce2c4bc564aa33cdb79434", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d65e0c69cbce2c4bc564aa33cdb79434" due to: ' + e);
        }
    },
    '!function(){const e={apply:(e,t,n)=>(n&&n[1]&&"useAdBlockerDetector"===n[1]&&n[2]&&n[2].get&&(n[2].get=function(){return function(){return!1}}),Reflect.apply(e,t,n))};window.Object.defineProperty=new Proxy(window.Object.defineProperty,e)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["121f6100a828e1c169bfff6bafc69bfd"] === e) return;
            !function() {
                const e = {
                    apply: (e, t, r) => (r && r[1] && "useAdBlockerDetector" === r[1] && r[2] && r[2].get && (r[2].get = function() {
                        return function() {
                            return !1;
                        };
                    }), Reflect.apply(e, t, r))
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, e);
            }();
            Object.defineProperty(Window.prototype.toString, "121f6100a828e1c169bfff6bafc69bfd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "121f6100a828e1c169bfff6bafc69bfd" due to: ' + e);
        }
    },
    "window.google_tag_manager = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["62de8ad86c59d0b7297a578a18ec0db3"] === e) return;
            window.google_tag_manager = function() {};
            Object.defineProperty(Window.prototype.toString, "62de8ad86c59d0b7297a578a18ec0db3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "62de8ad86c59d0b7297a578a18ec0db3" due to: ' + e);
        }
    },
    "(()=>{const e=function(){};window.tC={privacy:{getOptinCategories:e,cookieData:[]},addConsentChangeListener:e,removeConsentChangeListener:e,container:{reload:e}},window.tc_events_global=e})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3e6ad3ca98205e8e015d731852c14ada"] === e) return;
            (() => {
                const e = function() {};
                window.tC = {
                    privacy: {
                        getOptinCategories: e,
                        cookieData: []
                    },
                    addConsentChangeListener: e,
                    removeConsentChangeListener: e,
                    container: {
                        reload: e
                    }
                }, window.tc_events_global = e;
            })();
            Object.defineProperty(Window.prototype.toString, "3e6ad3ca98205e8e015d731852c14ada", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3e6ad3ca98205e8e015d731852c14ada" due to: ' + e);
        }
    },
    '(()=>{window.TATM=window.TATM||{},TATM.init=()=>{},TATM.initAdUnits=()=>{},TATM.pageReady=()=>{},TATM.getVast=function(n){return new Promise((n=>{n()}))},TATM.push=function(n){if("function"==typeof n)try{n()}catch(n){console.debug(n)}};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["103de1b5e23e730a477b9b7da10564a4"] === e) return;
            window.TATM = window.TATM || {}, TATM.init = () => {}, TATM.initAdUnits = () => {}, 
            TATM.pageReady = () => {}, TATM.getVast = function(e) {
                return new Promise((e => {
                    e();
                }));
            }, TATM.push = function(e) {
                if ("function" == typeof e) try {
                    e();
                } catch (e) {
                    console.debug(e);
                }
            };
            Object.defineProperty(Window.prototype.toString, "103de1b5e23e730a477b9b7da10564a4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "103de1b5e23e730a477b9b7da10564a4" due to: ' + e);
        }
    },
    '(()=>{document.location.href.includes("/pop_advisor")&&window.addEventListener("load",()=>{const e=new CustomEvent("visibilitychange"),t=t=>{Object.defineProperty(t.view.top.document,"hidden",{value:!0,writable:!0}),t.view.top.document.dispatchEvent(e),setTimeout((()=>{Object.defineProperty(t.view.top.document,"hidden",{value:!1,writable:!0}),t.view.top.document.dispatchEvent(e)}),100)},n=document.querySelector("button.btn-continu");n&&n.addEventListener("click",t)});})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["962185cb0a55f058eae7c7389bbc7327"] === e) return;
            document.location.href.includes("/pop_advisor") && window.addEventListener("load", (() => {
                const e = new CustomEvent("visibilitychange"), t = document.querySelector("button.btn-continu");
                t && t.addEventListener("click", (t => {
                    Object.defineProperty(t.view.top.document, "hidden", {
                        value: !0,
                        writable: !0
                    }), t.view.top.document.dispatchEvent(e), setTimeout((() => {
                        Object.defineProperty(t.view.top.document, "hidden", {
                            value: !1,
                            writable: !0
                        }), t.view.top.document.dispatchEvent(e);
                    }), 100);
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "962185cb0a55f058eae7c7389bbc7327", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "962185cb0a55f058eae7c7389bbc7327" due to: ' + e);
        }
    },
    '(()=>{document.location.href.includes("/iframe_ad")&&window.addEventListener("load",(()=>{const e=new CustomEvent("visibilitychange"),t=()=>{Object.defineProperty(document,"hidden",{value:!0,writable:!0}),document.dispatchEvent(e),setTimeout((()=>{Object.defineProperty(document,"hidden",{value:!1,writable:!0}),document.dispatchEvent(e)}),100)},n=document.querySelector("a.btn-ad-iframe");n&&n.addEventListener("click",t)}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a715b406996eaeeeaf44515461187620 === e) return;
            document.location.href.includes("/iframe_ad") && window.addEventListener("load", (() => {
                const e = new CustomEvent("visibilitychange"), t = document.querySelector("a.btn-ad-iframe");
                t && t.addEventListener("click", (() => {
                    Object.defineProperty(document, "hidden", {
                        value: !0,
                        writable: !0
                    }), document.dispatchEvent(e), setTimeout((() => {
                        Object.defineProperty(document, "hidden", {
                            value: !1,
                            writable: !0
                        }), document.dispatchEvent(e);
                    }), 100);
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "a715b406996eaeeeaf44515461187620", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a715b406996eaeeeaf44515461187620" due to: ' + e);
        }
    },
    '(function(){var a={cmd:[],public:{getVideoAdUrl:function(){},createNewPosition:function(){},refreshAds:function(){},setTargetingOnPosition:function(){},getDailymotionAdsParamsForScript:function(c,a){if("function"==typeof a)try{if(1===a.length){a({})}}catch(a){}}}};a.cmd.push=function(b){let a=function(){try{"function"==typeof b&&b()}catch(a){}};"complete"===document.readyState?a():window.addEventListener("load",()=>{a()})},window.jad=a})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["176456e95ac0c8ff1ac49bbf30461c8b"] === t) return;
            !function() {
                var t = {
                    cmd: [],
                    public: {
                        getVideoAdUrl: function() {},
                        createNewPosition: function() {},
                        refreshAds: function() {},
                        setTargetingOnPosition: function() {},
                        getDailymotionAdsParamsForScript: function(t, e) {
                            if ("function" == typeof e) try {
                                1 === e.length && e({});
                            } catch (e) {}
                        }
                    }
                };
                t.cmd.push = function(t) {
                    let e = function() {
                        try {
                            "function" == typeof t && t();
                        } catch (t) {}
                    };
                    "complete" === document.readyState ? e() : window.addEventListener("load", (() => {
                        e();
                    }));
                }, window.jad = t;
            }();
            Object.defineProperty(Window.prototype.toString, "176456e95ac0c8ff1ac49bbf30461c8b", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "176456e95ac0c8ff1ac49bbf30461c8b" due to: ' + t);
        }
    },
    "var _st = window.setTimeout; window.setTimeout = function(a, b) { if(!/target_url/.test(a)){ _st(a,b);}};": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["315672b76833d426a2a0b83c85c50797"] === t) return;
            var _st = window.setTimeout;
            window.setTimeout = function(t, e) {
                /target_url/.test(t) || _st(t, e);
            };
            Object.defineProperty(Window.prototype.toString, "315672b76833d426a2a0b83c85c50797", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "315672b76833d426a2a0b83c85c50797" due to: ' + t);
        }
    },
    '(function(){let callCounter=0;const nativeJSONParse=JSON.parse;const handler={apply(){callCounter++;const obj=Reflect.apply(...arguments);if(callCounter<=10){if(obj.hasOwnProperty("appName")){if(obj.applaunch?.data?.player?.features?.ad?.enabled){obj.applaunch.data.player.features.ad.enabled=false}if(obj.applaunch?.data?.player?.features?.ad?.dai?.enabled){obj.applaunch.data.player.features.ad.dai.enabled=false}}}else{JSON.parse=nativeJSONParse}return obj}};JSON.parse=new Proxy(JSON.parse,handler)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["03b60dbf8e3b5b8f2423393210afcf06"] === e) return;
            !function() {
                let e = 0;
                const a = JSON.parse, r = {
                    apply() {
                        e++;
                        const r = Reflect.apply(...arguments);
                        if (e <= 10) {
                            if (r.hasOwnProperty("appName")) {
                                r.applaunch?.data?.player?.features?.ad?.enabled && (r.applaunch.data.player.features.ad.enabled = !1);
                                r.applaunch?.data?.player?.features?.ad?.dai?.enabled && (r.applaunch.data.player.features.ad.dai.enabled = !1);
                            }
                        } else JSON.parse = a;
                        return r;
                    }
                };
                JSON.parse = new Proxy(JSON.parse, r);
            }();
            Object.defineProperty(Window.prototype.toString, "03b60dbf8e3b5b8f2423393210afcf06", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "03b60dbf8e3b5b8f2423393210afcf06" due to: ' + e);
        }
    },
    "(function(){let callCounter=0;const nativeJSONParse=JSON.parse;const handler={apply(){callCounter++;const obj=Reflect.apply(...arguments);if(callCounter<=10){if(obj.hasOwnProperty('env')&&obj.env.hasOwnProperty('origin')){if(!obj.hasOwnProperty('ads')){obj.ads={};}obj.ads.enable=false;obj.ads._prerolls=false;obj.ads._midrolls=false;}}else{JSON.parse=nativeJSONParse;}return obj;}};JSON.parse=new Proxy(JSON.parse,handler);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["076ec28f8d5bd40b7dc4be56dc82b841"] === e) return;
            !function() {
                let e = 0;
                const r = JSON.parse, o = {
                    apply() {
                        e++;
                        const o = Reflect.apply(...arguments);
                        if (e <= 10) {
                            if (o.hasOwnProperty("env") && o.env.hasOwnProperty("origin")) {
                                o.hasOwnProperty("ads") || (o.ads = {});
                                o.ads.enable = !1;
                                o.ads._prerolls = !1;
                                o.ads._midrolls = !1;
                            }
                        } else JSON.parse = r;
                        return o;
                    }
                };
                JSON.parse = new Proxy(JSON.parse, o);
            }();
            Object.defineProperty(Window.prototype.toString, "076ec28f8d5bd40b7dc4be56dc82b841", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "076ec28f8d5bd40b7dc4be56dc82b841" due to: ' + e);
        }
    },
    '(()=>{window.patroniteGdprData={google_recaptcha:"allow"}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fc25d8c99ebbbc3be6aedb39d0c00819 === e) return;
            window.patroniteGdprData = {
                google_recaptcha: "allow"
            };
            Object.defineProperty(Window.prototype.toString, "fc25d8c99ebbbc3be6aedb39d0c00819", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fc25d8c99ebbbc3be6aedb39d0c00819" due to: ' + e);
        }
    },
    '(()=>{let t,e=!1;const o=new MutationObserver(((e,o)=>{const c=t?.querySelector(\'cmp-button[variant="primary"]\');c&&(c.click(),o.disconnect())})),c={apply:(c,n,a)=>{const r=Reflect.apply(c,n,a);return!e&&n.matches("cmp-dialog")&&(e=!0,t=r),o.observe(r,{subtree:!0,childList:!0}),r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9318631bdeb75b748ea1cad12107b17a"] === e) return;
            (() => {
                let e, t = !1;
                const o = new MutationObserver(((t, o) => {
                    const r = e?.querySelector('cmp-button[variant="primary"]');
                    r && (r.click(), o.disconnect());
                })), r = {
                    apply: (r, a, n) => {
                        const c = Reflect.apply(r, a, n);
                        return !t && a.matches("cmp-dialog") && (t = !0, e = c), o.observe(c, {
                            subtree: !0,
                            childList: !0
                        }), c;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, r);
            })();
            Object.defineProperty(Window.prototype.toString, "9318631bdeb75b748ea1cad12107b17a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9318631bdeb75b748ea1cad12107b17a" due to: ' + e);
        }
    },
    '(()=>{let t;const e=new MutationObserver(((e,o)=>{const n=t?.querySelector(\'button[data-testid="button-agree"]\');n&&(setTimeout((()=>{n.click()}),500),o.disconnect())})),o={apply:(o,n,c)=>{const a=Reflect.apply(o,n,c);return n.matches(".szn-cmp-dialog-container")&&(t=a),e.observe(a,{subtree:!0,childList:!0}),a}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2bca593aa0d901f23a66e9e0ba973abc"] === e) return;
            (() => {
                let e;
                const t = new MutationObserver(((t, a) => {
                    const o = e?.querySelector('button[data-testid="button-agree"]');
                    o && (setTimeout((() => {
                        o.click();
                    }), 500), a.disconnect());
                })), a = {
                    apply: (a, o, r) => {
                        const n = Reflect.apply(a, o, r);
                        return o.matches(".szn-cmp-dialog-container") && (e = n), t.observe(n, {
                            subtree: !0,
                            childList: !0
                        }), n;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, a);
            })();
            Object.defineProperty(Window.prototype.toString, "2bca593aa0d901f23a66e9e0ba973abc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2bca593aa0d901f23a66e9e0ba973abc" due to: ' + e);
        }
    },
    '(function(){var noopFunc=function(){};var tcData={eventStatus:"tcloaded",gdprApplies:!1,listenerId:noopFunc,vendor:{consents:{967:true}},purpose:{consents:[]}};window.__tcfapi=function(command,version,callback){"function"==typeof callback&&"removeEventListener"!==command&&callback(tcData,!0)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["905285a22b2c90f963ab16245e1f463b"] === e) return;
            !function() {
                var e = {
                    eventStatus: "tcloaded",
                    gdprApplies: !1,
                    listenerId: function() {},
                    vendor: {
                        consents: {
                            967: !0
                        }
                    },
                    purpose: {
                        consents: []
                    }
                };
                window.__tcfapi = function(t, n, o) {
                    "function" == typeof o && "removeEventListener" !== t && o(e, !0);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "905285a22b2c90f963ab16245e1f463b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "905285a22b2c90f963ab16245e1f463b" due to: ' + e);
        }
    },
    'document.cookie="PostAnalytics=inactive; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8dd64e0e5c7cfb7ada0186747714df1b"] === e) return;
            document.cookie = "PostAnalytics=inactive; path=/;";
            Object.defineProperty(Window.prototype.toString, "8dd64e0e5c7cfb7ada0186747714df1b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8dd64e0e5c7cfb7ada0186747714df1b" due to: ' + e);
        }
    },
    "document.cookie='cmplz_consented_services={\"youtube\":true};path=/;';": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8cbd0cd2ffcfd41b8dd501b4861c18e3"] === e) return;
            document.cookie = 'cmplz_consented_services={"youtube":true};path=/;';
            Object.defineProperty(Window.prototype.toString, "8cbd0cd2ffcfd41b8dd501b4861c18e3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8cbd0cd2ffcfd41b8dd501b4861c18e3" due to: ' + e);
        }
    },
    '(function(){if(!document.cookie.includes("CookieInformationConsent=")){var a=encodeURIComponent(\'{"website_uuid":"","timestamp":"","consent_url":"","consent_website":"jysk.nl","consent_domain":"jysk.nl","user_uid":"","consents_approved":["cookie_cat_necessary","cookie_cat_functional","cookie_cat_statistic"],"consents_denied":[],"user_agent":""}\');document.cookie="CookieInformationConsent="+a+"; path=/;"}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4e7a66fe06a58f87f9deb67cb85b8a2c"] === e) return;
            !function() {
                if (!document.cookie.includes("CookieInformationConsent=")) {
                    var e = encodeURIComponent('{"website_uuid":"","timestamp":"","consent_url":"","consent_website":"jysk.nl","consent_domain":"jysk.nl","user_uid":"","consents_approved":["cookie_cat_necessary","cookie_cat_functional","cookie_cat_statistic"],"consents_denied":[],"user_agent":""}');
                    document.cookie = "CookieInformationConsent=" + e + "; path=/;";
                }
            }();
            Object.defineProperty(Window.prototype.toString, "4e7a66fe06a58f87f9deb67cb85b8a2c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4e7a66fe06a58f87f9deb67cb85b8a2c" due to: ' + e);
        }
    },
    'document.cookie=\'cookie_consent_level={"functionality":true,"strictly-necessary":true,"targeting":false,"tracking":false}; path=/;\';': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bee65ec0755ccff706db52148c4173c7 === e) return;
            document.cookie = 'cookie_consent_level={"functionality":true,"strictly-necessary":true,"targeting":false,"tracking":false}; path=/;';
            Object.defineProperty(Window.prototype.toString, "bee65ec0755ccff706db52148c4173c7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bee65ec0755ccff706db52148c4173c7" due to: ' + e);
        }
    },
    '(function(){try{var a=location.pathname.split("/")[1],b="dra_cookie_consent_allowed_"+a,c=new RegExp(/[a-z]+_[a-z]+/);if(!document.cookie.includes(b)&&c.test(a)){var d=encodeURIComponent("v=1&t=1&f=1&s=0&m=0");document.cookie=b+"="+d+"; path=/;"}}catch(e){}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["89284264a9e746e269120c04d8e07578"] === e) return;
            !function() {
                try {
                    var e = location.pathname.split("/")[1], o = "dra_cookie_consent_allowed_" + e, t = new RegExp(/[a-z]+_[a-z]+/);
                    if (!document.cookie.includes(o) && t.test(e)) {
                        var n = encodeURIComponent("v=1&t=1&f=1&s=0&m=0");
                        document.cookie = o + "=" + n + "; path=/;";
                    }
                } catch (e) {}
            }();
            Object.defineProperty(Window.prototype.toString, "89284264a9e746e269120c04d8e07578", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "89284264a9e746e269120c04d8e07578" due to: ' + e);
        }
    },
    'document.cookie="dw_cookies_accepted=D; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["65ddec250513cfa895af9e691c980515"] === e) return;
            document.cookie = "dw_cookies_accepted=D; path=/;";
            Object.defineProperty(Window.prototype.toString, "65ddec250513cfa895af9e691c980515", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "65ddec250513cfa895af9e691c980515" due to: ' + e);
        }
    },
    '(function(){document.cookie.includes("cookies-consents")||(document.cookie=\'cookies-consents={"ad_storage":false,"analytics_storage":false}\')})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ccaa77db2be3c96b3a11b73a501af1f1 === e) return;
            document.cookie.includes("cookies-consents") || (document.cookie = 'cookies-consents={"ad_storage":false,"analytics_storage":false}');
            Object.defineProperty(Window.prototype.toString, "ccaa77db2be3c96b3a11b73a501af1f1", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ccaa77db2be3c96b3a11b73a501af1f1" due to: ' + e);
        }
    },
    'document.cookie="ubCmpSettings=eyJnZW1laW5kZW5fc2VsZWN0ZWRfdmFsdWUiOnRydWUsImdvb2dsZV9hbmFseXRpY3MiOmZhbHNlLCJhZF90cmFja2luZyI6ZmFsc2UsInNvY2lhbF9lbWJlZHMiOnRydWV9;path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["58bc9348bcf4f1f2b6163529b3298384"] === e) return;
            document.cookie = "ubCmpSettings=eyJnZW1laW5kZW5fc2VsZWN0ZWRfdmFsdWUiOnRydWUsImdvb2dsZV9hbmFseXRpY3MiOmZhbHNlLCJhZF90cmFja2luZyI6ZmFsc2UsInNvY2lhbF9lbWJlZHMiOnRydWV9;path=/;";
            Object.defineProperty(Window.prototype.toString, "58bc9348bcf4f1f2b6163529b3298384", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "58bc9348bcf4f1f2b6163529b3298384" due to: ' + e);
        }
    },
    'document.cookie="cookieconsent_status=allow; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["95e24d457a7de10b441b7cbe6b509b42"] === e) return;
            document.cookie = "cookieconsent_status=allow; path=/;";
            Object.defineProperty(Window.prototype.toString, "95e24d457a7de10b441b7cbe6b509b42", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "95e24d457a7de10b441b7cbe6b509b42" due to: ' + e);
        }
    },
    'document.cookie="cookieConsentLevel=functional; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["787f6ec1d270f080d84075658a3154bd"] === e) return;
            document.cookie = "cookieConsentLevel=functional; path=/;";
            Object.defineProperty(Window.prototype.toString, "787f6ec1d270f080d84075658a3154bd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "787f6ec1d270f080d84075658a3154bd" due to: ' + e);
        }
    },
    'document.cookie="cookies_accept=all; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["25fbbc330687fea937e26e0888468fc1"] === e) return;
            document.cookie = "cookies_accept=all; path=/;";
            Object.defineProperty(Window.prototype.toString, "25fbbc330687fea937e26e0888468fc1", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "25fbbc330687fea937e26e0888468fc1" due to: ' + e);
        }
    },
    'document.cookie="waconcookiemanagement=min; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0898665962f7d4da16a3e93e72148415"] === e) return;
            document.cookie = "waconcookiemanagement=min; path=/;";
            Object.defineProperty(Window.prototype.toString, "0898665962f7d4da16a3e93e72148415", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0898665962f7d4da16a3e93e72148415" due to: ' + e);
        }
    },
    'document.cookie="apcAcceptedTrackingCookie3=1111000; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ebce46e2aa13a6690a7be922ea601529 === e) return;
            document.cookie = "apcAcceptedTrackingCookie3=1111000; path=/;";
            Object.defineProperty(Window.prototype.toString, "ebce46e2aa13a6690a7be922ea601529", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ebce46e2aa13a6690a7be922ea601529" due to: ' + e);
        }
    },
    'document.cookie="bbDatenstufe=stufe3; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9d2c1d25c86235dc271dab2c2b2e99b2"] === e) return;
            document.cookie = "bbDatenstufe=stufe3; path=/;";
            Object.defineProperty(Window.prototype.toString, "9d2c1d25c86235dc271dab2c2b2e99b2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9d2c1d25c86235dc271dab2c2b2e99b2" due to: ' + e);
        }
    },
    'document.cookie="newsletter-signup=viewed; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0cee21006fa668615b19188582a82e34"] === e) return;
            document.cookie = "newsletter-signup=viewed; path=/;";
            Object.defineProperty(Window.prototype.toString, "0cee21006fa668615b19188582a82e34", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0cee21006fa668615b19188582a82e34" due to: ' + e);
        }
    },
    'document.cookie="user_cookie_consent=essential; path=/";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["00c1162ebf92fa57d12e33c78f9ab876"] === e) return;
            document.cookie = "user_cookie_consent=essential; path=/";
            Object.defineProperty(Window.prototype.toString, "00c1162ebf92fa57d12e33c78f9ab876", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "00c1162ebf92fa57d12e33c78f9ab876" due to: ' + e);
        }
    },
    'document.cookie="cookiebanner=closed; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["64b6a01f2a020125dffd898bafb19615"] === e) return;
            document.cookie = "cookiebanner=closed; path=/;";
            Object.defineProperty(Window.prototype.toString, "64b6a01f2a020125dffd898bafb19615", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "64b6a01f2a020125dffd898bafb19615" due to: ' + e);
        }
    },
    'document.cookie=\'allow_cookies={"essential":"1","functional":{"all":"1"},"marketing":{"all":"0"}}; path=/;\';': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d61d4bd09c7716fa4e2f0235b892e274 === e) return;
            document.cookie = 'allow_cookies={"essential":"1","functional":{"all":"1"},"marketing":{"all":"0"}}; path=/;';
            Object.defineProperty(Window.prototype.toString, "d61d4bd09c7716fa4e2f0235b892e274", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d61d4bd09c7716fa4e2f0235b892e274" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("GPRD")&&(document.cookie="GPRD=128; path=/;",location.reload())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.dcadc5846fed7b2f033974e6075c5fed === e) return;
            -1 == document.cookie.indexOf("GPRD") && (document.cookie = "GPRD=128; path=/;", 
            location.reload());
            Object.defineProperty(Window.prototype.toString, "dcadc5846fed7b2f033974e6075c5fed", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "dcadc5846fed7b2f033974e6075c5fed" due to: ' + e);
        }
    },
    'document.cookie="acceptRodoSie=hide; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d52e913bca352f639daec5b240f07513 === e) return;
            document.cookie = "acceptRodoSie=hide; path=/;";
            Object.defineProperty(Window.prototype.toString, "d52e913bca352f639daec5b240f07513", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d52e913bca352f639daec5b240f07513" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("cookie-functional")&&(document.cookie="cookie-functional=1; path=/;",document.cookie="popupek=1; path=/;",location.reload())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["23d2c0ec8e7bc0167527c1acc5bb5355"] === e) return;
            -1 == document.cookie.indexOf("cookie-functional") && (document.cookie = "cookie-functional=1; path=/;", 
            document.cookie = "popupek=1; path=/;", location.reload());
            Object.defineProperty(Window.prototype.toString, "23d2c0ec8e7bc0167527c1acc5bb5355", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "23d2c0ec8e7bc0167527c1acc5bb5355" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("ccb")&&(document.cookie="ccb=facebookAccepted=0&googleAnalyticsAccepted=0&commonCookies=1; path=/;",location.reload())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f2aea7e44ba000bb61336ea707125580 === e) return;
            -1 == document.cookie.indexOf("ccb") && (document.cookie = "ccb=facebookAccepted=0&googleAnalyticsAccepted=0&commonCookies=1; path=/;", 
            location.reload());
            Object.defineProperty(Window.prototype.toString, "f2aea7e44ba000bb61336ea707125580", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f2aea7e44ba000bb61336ea707125580" due to: ' + e);
        }
    },
    "(function(){-1===document.cookie.indexOf(\"CookieConsent\")&&(document.cookie='CookieConsent=mandatory|osm; path=/;')})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f7a28a06b7a2a2e94cb072030083586d === e) return;
            -1 === document.cookie.indexOf("CookieConsent") && (document.cookie = "CookieConsent=mandatory|osm; path=/;");
            Object.defineProperty(Window.prototype.toString, "f7a28a06b7a2a2e94cb072030083586d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f7a28a06b7a2a2e94cb072030083586d" due to: ' + e);
        }
    },
    '(function(){-1===document.cookie.indexOf("CookieControl")&&(document.cookie=\'CookieControl={"necessaryCookies":["wordpress_*","wordpress_logged_in_*","CookieControl"],"optionalCookies":{"functional_cookies":"accepted"}}\')})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["06ad4ed929d84e1793e13be6c4a31b38"] === e) return;
            -1 === document.cookie.indexOf("CookieControl") && (document.cookie = 'CookieControl={"necessaryCookies":["wordpress_*","wordpress_logged_in_*","CookieControl"],"optionalCookies":{"functional_cookies":"accepted"}}');
            Object.defineProperty(Window.prototype.toString, "06ad4ed929d84e1793e13be6c4a31b38", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "06ad4ed929d84e1793e13be6c4a31b38" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("CONSENT")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="CONSENT=301212NN; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2f7b46464b7a29f89080a98e454b73a8"] === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("CONSENT")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "CONSENT=301212NN; path=/; expires=" + o.toUTCString(), location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "2f7b46464b7a29f89080a98e454b73a8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2f7b46464b7a29f89080a98e454b73a8" due to: ' + e);
        }
    },
    'document.cookie="dsgvo=basic; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c8f808a7e878f97d64286800484605d0 === e) return;
            document.cookie = "dsgvo=basic; path=/;";
            Object.defineProperty(Window.prototype.toString, "c8f808a7e878f97d64286800484605d0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c8f808a7e878f97d64286800484605d0" due to: ' + e);
        }
    },
    '(function(){if(!document.cookie.includes("CookieInformationConsent=")){var a=encodeURIComponent(\'{"website_uuid":"","timestamp":"","consent_url":"","consent_website":"elkjop.no","consent_domain":"elkjop.no","user_uid":"","consents_approved":["cookie_cat_necessary","cookie_cat_functional","cookie_cat_statistic"],"consents_denied":[],"user_agent":""}\');document.cookie="CookieInformationConsent="+a+"; path=/;"}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6051620f594fcf9636bd68b417cb0e5b"] === e) return;
            !function() {
                if (!document.cookie.includes("CookieInformationConsent=")) {
                    var e = encodeURIComponent('{"website_uuid":"","timestamp":"","consent_url":"","consent_website":"elkjop.no","consent_domain":"elkjop.no","user_uid":"","consents_approved":["cookie_cat_necessary","cookie_cat_functional","cookie_cat_statistic"],"consents_denied":[],"user_agent":""}');
                    document.cookie = "CookieInformationConsent=" + e + "; path=/;";
                }
            }();
            Object.defineProperty(Window.prototype.toString, "6051620f594fcf9636bd68b417cb0e5b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6051620f594fcf9636bd68b417cb0e5b" due to: ' + e);
        }
    },
    '(function(){var a={timestamp:(new Date).getTime(),choice:2,version:"1.0"};document.cookie="mxp="+JSON.stringify(a)+"; path=/"})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4cdd2100913b4096462563fee10f5daa"] === e) return;
            !function() {
                var e = {
                    timestamp: (new Date).getTime(),
                    choice: 2,
                    version: "1.0"
                };
                document.cookie = "mxp=" + JSON.stringify(e) + "; path=/";
            }();
            Object.defineProperty(Window.prototype.toString, "4cdd2100913b4096462563fee10f5daa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4cdd2100913b4096462563fee10f5daa" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("_chorus_privacy_consent")&&document.location.hostname.includes("bavarianfootballworks.com")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="_chorus_privacy_consent="+d+"; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["504f6b7ac8c9c857fc49addc0eb518fd"] === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("_chorus_privacy_consent") && document.location.hostname.includes("bavarianfootballworks.com")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "_chorus_privacy_consent=" + e + "; path=/; expires=" + o.toUTCString(), 
                    location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "504f6b7ac8c9c857fc49addc0eb518fd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "504f6b7ac8c9c857fc49addc0eb518fd" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("_chorus_privacy_consent")&&document.location.hostname.includes("goldenstateofmind.com")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="_chorus_privacy_consent="+d+"; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["62fd4c05daebdd55280e0b23009cc9aa"] === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("_chorus_privacy_consent") && document.location.hostname.includes("goldenstateofmind.com")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "_chorus_privacy_consent=" + e + "; path=/; expires=" + o.toUTCString(), 
                    location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "62fd4c05daebdd55280e0b23009cc9aa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "62fd4c05daebdd55280e0b23009cc9aa" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("_chorus_privacy_consent")&&document.location.hostname.includes("mmafighting.com")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="_chorus_privacy_consent="+d+"; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1a42ed4d4e4e6922f6fda946f00f4816"] === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("_chorus_privacy_consent") && document.location.hostname.includes("mmafighting.com")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "_chorus_privacy_consent=" + e + "; path=/; expires=" + o.toUTCString(), 
                    location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "1a42ed4d4e4e6922f6fda946f00f4816", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1a42ed4d4e4e6922f6fda946f00f4816" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("cms_cookies")&&(document.cookie="cms_cookies=6; path=/;",document.cookie="cms_cookies_saved=true; path=/;",location.reload())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c69eca07b387ee449234ff30bf5ce30e === e) return;
            -1 == document.cookie.indexOf("cms_cookies") && (document.cookie = "cms_cookies=6; path=/;", 
            document.cookie = "cms_cookies_saved=true; path=/;", location.reload());
            Object.defineProperty(Window.prototype.toString, "c69eca07b387ee449234ff30bf5ce30e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c69eca07b387ee449234ff30bf5ce30e" due to: ' + e);
        }
    },
    'document.cookie="erlaubte_cookies=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fa4fb1ef63a96ddb1e25a44e7d9cfcfe === e) return;
            document.cookie = "erlaubte_cookies=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "fa4fb1ef63a96ddb1e25a44e7d9cfcfe", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fa4fb1ef63a96ddb1e25a44e7d9cfcfe" due to: ' + e);
        }
    },
    'document.cookie="klaviano_police=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0625bed2a838c73f77094993c60b81cc"] === e) return;
            document.cookie = "klaviano_police=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "0625bed2a838c73f77094993c60b81cc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0625bed2a838c73f77094993c60b81cc" due to: ' + e);
        }
    },
    'document.cookie=\'cookieConsent={"statistical":0,"personalization":0,"targeting":0}; path=/;\';': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f5b9b753afe5738b6731ee8166dcd891 === e) return;
            document.cookie = 'cookieConsent={"statistical":0,"personalization":0,"targeting":0}; path=/;';
            Object.defineProperty(Window.prototype.toString, "f5b9b753afe5738b6731ee8166dcd891", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f5b9b753afe5738b6731ee8166dcd891" due to: ' + e);
        }
    },
    'document.cookie="allowTracking=false; path=/;"; document.cookie="trackingSettings={%22ads%22:false%2C%22performance%22:false}; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["380715610fe9f7be74ee211b5df06559"] === e) return;
            document.cookie = "allowTracking=false; path=/;";
            document.cookie = "trackingSettings={%22ads%22:false%2C%22performance%22:false}; path=/;";
            Object.defineProperty(Window.prototype.toString, "380715610fe9f7be74ee211b5df06559", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "380715610fe9f7be74ee211b5df06559" due to: ' + e);
        }
    },
    'document.cookie="userConsent=%7B%22marketing%22%3Afalse%2C%22version%22%3A%221%22%7D; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["967efe0b8b7e9d602d9c0ecdf20fc0cf"] === e) return;
            document.cookie = "userConsent=%7B%22marketing%22%3Afalse%2C%22version%22%3A%221%22%7D; path=/;";
            Object.defineProperty(Window.prototype.toString, "967efe0b8b7e9d602d9c0ecdf20fc0cf", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "967efe0b8b7e9d602d9c0ecdf20fc0cf" due to: ' + e);
        }
    },
    'document.cookie="sendgb_cookiewarning=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["190bccd6dfb21f403e2765c76b59110f"] === e) return;
            document.cookie = "sendgb_cookiewarning=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "190bccd6dfb21f403e2765c76b59110f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "190bccd6dfb21f403e2765c76b59110f" due to: ' + e);
        }
    },
    'document.cookie="rodopop=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9ed981f72e0e18755c3a1ffe09bbd2ba"] === e) return;
            document.cookie = "rodopop=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "9ed981f72e0e18755c3a1ffe09bbd2ba", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9ed981f72e0e18755c3a1ffe09bbd2ba" due to: ' + e);
        }
    },
    'document.cookie="gdprAccepted=true; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2c12d864ca83dfdf8bc7e1c395c19fef"] === e) return;
            document.cookie = "gdprAccepted=true; path=/;";
            Object.defineProperty(Window.prototype.toString, "2c12d864ca83dfdf8bc7e1c395c19fef", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2c12d864ca83dfdf8bc7e1c395c19fef" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("BCPermissionLevel")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="BCPermissionLevel=PERSONAL; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["29fd06a58b635f18a26d675807f87ee7"] === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("BCPermissionLevel")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "BCPermissionLevel=PERSONAL; path=/; expires=" + o.toUTCString(), 
                    location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "29fd06a58b635f18a26d675807f87ee7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "29fd06a58b635f18a26d675807f87ee7" due to: ' + e);
        }
    },
    '(function(){if(-1==document.cookie.indexOf("_chorus_privacy_consent")){var c=new Date, d=c.getTime(), date = new Date(d + 365 * 60 * 60 * 1000); document.cookie="_chorus_privacy_consent="+d+"; path=/; expires=" + date.toUTCString(), location.reload()}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e7ea60642fa9501751b42fd2fe95103b === e) return;
            !function() {
                if (-1 == document.cookie.indexOf("_chorus_privacy_consent")) {
                    var e = (new Date).getTime(), o = new Date(e + 1314e6);
                    document.cookie = "_chorus_privacy_consent=" + e + "; path=/; expires=" + o.toUTCString(), 
                    location.reload();
                }
            }();
            Object.defineProperty(Window.prototype.toString, "e7ea60642fa9501751b42fd2fe95103b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e7ea60642fa9501751b42fd2fe95103b" due to: ' + e);
        }
    },
    "!function(a,b,c,f,g,d,e){e=a[c]||a['WebKit'+c]||a['Moz'+c],e&&(d=new e(function(){b[f].contains(g)&&(b[f].remove(g),d.disconnect())}),d.observe(b,{attributes:!0,attributeFilter:['class']}))}(window,document.documentElement,'MutationObserver','classList','layer_cookie__visible');": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["61e6ac2655edf1e9450373c1fd849cd0"] === e) return;
            !function(e, t, o, n, r, c, i) {
                (i = e[o] || e["WebKit" + o] || e["Moz" + o]) && (c = new i((function() {
                    t[n].contains(r) && (t[n].remove(r), c.disconnect());
                }))).observe(t, {
                    attributes: !0,
                    attributeFilter: [ "class" ]
                });
            }(window, document.documentElement, "MutationObserver", "classList", "layer_cookie__visible");
            Object.defineProperty(Window.prototype.toString, "61e6ac2655edf1e9450373c1fd849cd0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "61e6ac2655edf1e9450373c1fd849cd0" due to: ' + e);
        }
    },
    'var cw;Object.defineProperty(window,"cookieWallSettings",{get:function(){return cw},set:function(a){document.cookie="rtlcookieconsent="+a.version.toString()+";";cw=a}});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b32831777a037cfe79fc602cdef09ab7 === e) return;
            var cw;
            Object.defineProperty(window, "cookieWallSettings", {
                get: function() {
                    return cw;
                },
                set: function(e) {
                    document.cookie = "rtlcookieconsent=" + e.version.toString() + ";";
                    cw = e;
                }
            });
            Object.defineProperty(Window.prototype.toString, "b32831777a037cfe79fc602cdef09ab7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b32831777a037cfe79fc602cdef09ab7" due to: ' + e);
        }
    },
    '(()=>{const e=document,t=new MutationObserver((()=>{const e=document.querySelector("#onetrust-accept-btn-handler");e&&(e.click(),t.disconnect())}));t.observe(e,{attributes:!0,childList:!0,subtree:!0}),setTimeout((()=>{t.disconnect()}),1e4)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["47331811da7c3ac0cbfb198884a715c9"] === e) return;
            (() => {
                const e = document, t = new MutationObserver((() => {
                    const e = document.querySelector("#onetrust-accept-btn-handler");
                    e && (e.click(), t.disconnect());
                }));
                t.observe(e, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                }), setTimeout((() => {
                    t.disconnect();
                }), 1e4);
            })();
            Object.defineProperty(Window.prototype.toString, "47331811da7c3ac0cbfb198884a715c9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "47331811da7c3ac0cbfb198884a715c9" due to: ' + e);
        }
    },
    '(()=>{const e=document,t=new MutationObserver((()=>{const e=document.querySelector("#onetrust-reject-all-handler");e&&(e.click(),t.disconnect())}));t.observe(e,{attributes:!0,childList:!0,subtree:!0}),setTimeout((()=>{t.disconnect()}),1e4)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bc95dd84ae7c7899b8fef815cd1b8299 === e) return;
            (() => {
                const e = document, t = new MutationObserver((() => {
                    const e = document.querySelector("#onetrust-reject-all-handler");
                    e && (e.click(), t.disconnect());
                }));
                t.observe(e, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                }), setTimeout((() => {
                    t.disconnect();
                }), 1e4);
            })();
            Object.defineProperty(Window.prototype.toString, "bc95dd84ae7c7899b8fef815cd1b8299", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bc95dd84ae7c7899b8fef815cd1b8299" due to: ' + e);
        }
    },
    "(()=>{const t=document.documentElement,o=new MutationObserver((()=>{const t=document.querySelector('#mms-consent-portal-container button[data-test=\"pwa-consent-layer-deny-all\"]');if(t&&typeof t.click !== 'undefined'){t.click();}}));o.observe(t,{attributes:!0,childList:!0,subtree:!0})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["46276a98537643ca503c6ce94ff988f1"] === e) return;
            (() => {
                const e = document.documentElement, t = new MutationObserver((() => {
                    const e = document.querySelector('#mms-consent-portal-container button[data-test="pwa-consent-layer-deny-all"]');
                    e && void 0 !== e.click && e.click();
                }));
                t.observe(e, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                });
            })();
            Object.defineProperty(Window.prototype.toString, "46276a98537643ca503c6ce94ff988f1", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "46276a98537643ca503c6ce94ff988f1" due to: ' + e);
        }
    },
    '(()=>{if(!location.pathname.includes("/search"))return;const t={attributes:!0,childList:!0,subtree:!0},e=(t,e)=>{for(const n of t){const t=n.target.querySelector(".privacy-statement + .get-started-btn-wrapper > button.inline-explicit");t&&(t.click(),e.disconnect())}},n={apply:(n,o,c)=>{const r=Reflect.apply(n,o,c);if(o&&o.matches("cib-muid-consent")){new MutationObserver(e).observe(r,t)}return r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,n)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["36fc3a243e85a682dd99c26376ad6c57"] === e) return;
            (() => {
                if (!location.pathname.includes("/search")) return;
                const e = {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                }, t = (e, t) => {
                    for (const o of e) {
                        const e = o.target.querySelector(".privacy-statement + .get-started-btn-wrapper > button.inline-explicit");
                        e && (e.click(), t.disconnect());
                    }
                }, o = {
                    apply: (o, r, n) => {
                        const c = Reflect.apply(o, r, n);
                        r && r.matches("cib-muid-consent") && new MutationObserver(t).observe(c, e);
                        return c;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, o);
            })();
            Object.defineProperty(Window.prototype.toString, "36fc3a243e85a682dd99c26376ad6c57", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "36fc3a243e85a682dd99c26376ad6c57" due to: ' + e);
        }
    },
    '(()=>{let t,e=!1;const o=new MutationObserver(((e,o)=>{const c=t?.querySelector("button.uc-deny-button");c&&(c.click(),o.disconnect())})),c={apply:(c,n,p)=>{const r=Reflect.apply(c,n,p);return!e&&n.matches("#usercentrics-cmp-ui")&&(e=!0,t=r),o.observe(r,{subtree:!0,childList:!0}),r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7d2a68c5db67d5c0b987bcc67516ef8e"] === e) return;
            (() => {
                let e, t = !1;
                const c = new MutationObserver(((t, c) => {
                    const o = e?.querySelector("button.uc-deny-button");
                    o && (o.click(), c.disconnect());
                })), o = {
                    apply: (o, r, n) => {
                        const d = Reflect.apply(o, r, n);
                        return !t && r.matches("#usercentrics-cmp-ui") && (t = !0, e = d), c.observe(d, {
                            subtree: !0,
                            childList: !0
                        }), d;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, o);
            })();
            Object.defineProperty(Window.prototype.toString, "7d2a68c5db67d5c0b987bcc67516ef8e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7d2a68c5db67d5c0b987bcc67516ef8e" due to: ' + e);
        }
    },
    '(()=>{let t,e=!1;const o=new MutationObserver(((e,o)=>{const c=t?.querySelector(\'button[data-testid="uc-accept-all-button"]\');c&&(c.click(),o.disconnect())})),c={apply:(c,n,p)=>{const r=Reflect.apply(c,n,p);return!e&&n.matches("#usercentrics-root")&&(e=!0,t=r),o.observe(r,{subtree:!0,childList:!0}),r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c3fa9bec7cb9559b8965f87071a37fc6 === e) return;
            (() => {
                let e, t = !1;
                const c = new MutationObserver(((t, c) => {
                    const o = e?.querySelector('button[data-testid="uc-accept-all-button"]');
                    o && (o.click(), c.disconnect());
                })), o = {
                    apply: (o, r, n) => {
                        const a = Reflect.apply(o, r, n);
                        return !t && r.matches("#usercentrics-root") && (t = !0, e = a), c.observe(a, {
                            subtree: !0,
                            childList: !0
                        }), a;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, o);
            })();
            Object.defineProperty(Window.prototype.toString, "c3fa9bec7cb9559b8965f87071a37fc6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c3fa9bec7cb9559b8965f87071a37fc6" due to: ' + e);
        }
    },
    '(()=>{let t,e=!1;const o=new MutationObserver(((e,o)=>{const c=t?.querySelector(\'button[data-testid="uc-deny-all-button"]\');c&&(c.click(),o.disconnect())})),c={apply:(c,n,p)=>{const r=Reflect.apply(c,n,p);return!e&&n.matches("#usercentrics-root")&&(e=!0,t=r),o.observe(r,{subtree:!0,childList:!0}),r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7924c03c0efcdc958073d4f764522f33"] === e) return;
            (() => {
                let e, t = !1;
                const o = new MutationObserver(((t, o) => {
                    const c = e?.querySelector('button[data-testid="uc-deny-all-button"]');
                    c && (c.click(), o.disconnect());
                })), c = {
                    apply: (c, r, n) => {
                        const d = Reflect.apply(c, r, n);
                        return !t && r.matches("#usercentrics-root") && (t = !0, e = d), o.observe(d, {
                            subtree: !0,
                            childList: !0
                        }), d;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, c);
            })();
            Object.defineProperty(Window.prototype.toString, "7924c03c0efcdc958073d4f764522f33", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7924c03c0efcdc958073d4f764522f33" due to: ' + e);
        }
    },
    '(()=>{let t,e=!1;const o=new MutationObserver(((e,o)=>{const c=t?.querySelector("#cmpbox a.cmptxt_btn_yes");c&&(c.click(),o.disconnect())})),c={apply:(c,n,p)=>{const r=Reflect.apply(c,n,p);return!e&&n.matches("#cmpwrapper")&&(e=!0,t=r),o.observe(r,{subtree:!0,childList:!0}),r}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9c5d8cfc5b5533f486ab90d24d15e42c"] === e) return;
            (() => {
                let e, t = !1;
                const c = new MutationObserver(((t, c) => {
                    const o = e?.querySelector("#cmpbox a.cmptxt_btn_yes");
                    o && (o.click(), c.disconnect());
                })), o = {
                    apply: (o, r, n) => {
                        const d = Reflect.apply(o, r, n);
                        return !t && r.matches("#cmpwrapper") && (t = !0, e = d), c.observe(d, {
                            subtree: !0,
                            childList: !0
                        }), d;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, o);
            })();
            Object.defineProperty(Window.prototype.toString, "9c5d8cfc5b5533f486ab90d24d15e42c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9c5d8cfc5b5533f486ab90d24d15e42c" due to: ' + e);
        }
    },
    '(function(o){function a(a){return{get:function(){return a},set:b}}function b(){}function c(){throw"Adguard: stopped a script execution.";}var d={},e=a(function(a){a(!1)}),f={},g=EventTarget.prototype.addEventListener;o(d,{spid_control_callback:a(b),content_control_callback:a(b),vid_control_callback:a(b)});o(f,{config:a(d),_setSpKey:{get:c,set:c},checkState:e,isAdBlocking:e,getSafeUri:a(function(a){return a}),pageChange:a(b),setupSmartBeacons:a(b)});Object.defineProperty(window,"_sp_",a(f));EventTarget.prototype.addEventListener=function(a){"sp.blocking"!=a&&"sp.not_blocking"!=a&&g.apply(this,arguments)}})(Object.defineProperties);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a1233e00aac3b1e9bd547e64ca938543 === e) return;
            !function(e) {
                function t(e) {
                    return {
                        get: function() {
                            return e;
                        },
                        set: n
                    };
                }
                function n() {}
                function o() {
                    throw "Adguard: stopped a script execution.";
                }
                var r = {}, c = t((function(e) {
                    e(!1);
                })), a = {}, i = EventTarget.prototype.addEventListener;
                e(r, {
                    spid_control_callback: t(n),
                    content_control_callback: t(n),
                    vid_control_callback: t(n)
                });
                e(a, {
                    config: t(r),
                    _setSpKey: {
                        get: o,
                        set: o
                    },
                    checkState: c,
                    isAdBlocking: c,
                    getSafeUri: t((function(e) {
                        return e;
                    })),
                    pageChange: t(n),
                    setupSmartBeacons: t(n)
                });
                Object.defineProperty(window, "_sp_", t(a));
                EventTarget.prototype.addEventListener = function(e) {
                    "sp.blocking" != e && "sp.not_blocking" != e && i.apply(this, arguments);
                };
            }(Object.defineProperties);
            Object.defineProperty(Window.prototype.toString, "a1233e00aac3b1e9bd547e64ca938543", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a1233e00aac3b1e9bd547e64ca938543" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,l)=>{try{const e=(new Error).stack;if(e?.includes?.("initAdBlockDetection")&&4===l[0]?.length)return Promise.resolve()}catch(e){}return Reflect.apply(e,t,l)}};window.Promise.allSettled=new Proxy(window.Promise.allSettled,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c2e008a1d6491e8fa4125943a91eb8b8 === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const e = (new Error).stack;
                            if (e?.includes?.("initAdBlockDetection") && 4 === r[0]?.length) return Promise.resolve();
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.Promise.allSettled = new Proxy(window.Promise.allSettled, e);
            })();
            Object.defineProperty(Window.prototype.toString, "c2e008a1d6491e8fa4125943a91eb8b8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c2e008a1d6491e8fa4125943a91eb8b8" due to: ' + e);
        }
    },
    '(()=>{const d={getUserConsentStatusForVendor:()=>!0};window.didomiOnReady=window.didomiOnReady||[],window.didomiOnReady.push=n=>{"function"==typeof n&&n(d)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4f42a63fdc8f353f50712cbd342cc7be"] === e) return;
            (() => {
                const e = {
                    getUserConsentStatusForVendor: () => !0
                };
                window.didomiOnReady = window.didomiOnReady || [], window.didomiOnReady.push = o => {
                    "function" == typeof o && o(e);
                };
            })();
            Object.defineProperty(Window.prototype.toString, "4f42a63fdc8f353f50712cbd342cc7be", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4f42a63fdc8f353f50712cbd342cc7be" due to: ' + e);
        }
    },
    '(()=>{const e={apply:async(e,t,a)=>{if(a[0]&&a[0]?.match(/adsbygoogle|doubleclick|googlesyndication|static\\.cloudflareinsights\\.com\\/beacon\\.min\\.js/)){const e=(e="{}",t="",a="opaque")=>{const n=new Response(e,{statusText:"OK"}),o=String((s=50800,r=50900,Math.floor(Math.random()*(r-s+1)+s)));var s,r;return n.headers.set("Content-Length",o),Object.defineProperties(n,{type:{value:a},status:{value:0},statusText:{value:""},url:{value:""}}),Promise.resolve(n)};return e("{}",a[0])}return Reflect.apply(e,t,a)}};window.fetch=new Proxy(window.fetch,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9dbd26c8d0d4dcb61410c72cac73374e"] === e) return;
            (() => {
                const e = {
                    apply: async (e, t, o) => {
                        if (o[0] && o[0]?.match(/adsbygoogle|doubleclick|googlesyndication|static\.cloudflareinsights\.com\/beacon\.min\.js/)) {
                            const e = (e = "{}", t = "", o = "opaque") => {
                                const c = new Response(e, {
                                    statusText: "OK"
                                }), n = String(Math.floor(101 * Math.random() + 50800));
                                return c.headers.set("Content-Length", n), Object.defineProperties(c, {
                                    type: {
                                        value: o
                                    },
                                    status: {
                                        value: 0
                                    },
                                    statusText: {
                                        value: ""
                                    },
                                    url: {
                                        value: ""
                                    }
                                }), Promise.resolve(c);
                            };
                            return e("{}", o[0]);
                        }
                        return Reflect.apply(e, t, o);
                    }
                };
                window.fetch = new Proxy(window.fetch, e);
            })();
            Object.defineProperty(Window.prototype.toString, "9dbd26c8d0d4dcb61410c72cac73374e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9dbd26c8d0d4dcb61410c72cac73374e" due to: ' + e);
        }
    },
    "window.ad_allowed = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["049921132ffe411b4692a70bec90d335"] === e) return;
            window.ad_allowed = !0;
            Object.defineProperty(Window.prototype.toString, "049921132ffe411b4692a70bec90d335", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "049921132ffe411b4692a70bec90d335" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/google_ads_frame/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["47f456fa4a14a6df26efb37ac4b35e9a"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/google_ads_frame/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "47f456fa4a14a6df26efb37ac4b35e9a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "47f456fa4a14a6df26efb37ac4b35e9a" due to: ' + e);
        }
    },
    'var _st = window.setTimeout; window.setTimeout = function(a, b) { if(!/var ad = document\\.querySelector\\("ins\\.adsbygoogle"\\);/.test(a)){ _st(a,b);}};': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8468c20094b47b4c6230a90bb0cf2d54"] === e) return;
            var _st = window.setTimeout;
            window.setTimeout = function(e, t) {
                /var ad = document\.querySelector\("ins\.adsbygoogle"\);/.test(e) || _st(e, t);
            };
            Object.defineProperty(Window.prototype.toString, "8468c20094b47b4c6230a90bb0cf2d54", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8468c20094b47b4c6230a90bb0cf2d54" due to: ' + e);
        }
    },
    "document.avp_ready = 1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1cd8368bac9abff3d844c605b628fee9"] === e) return;
            document.avp_ready = 1;
            Object.defineProperty(Window.prototype.toString, "1cd8368bac9abff3d844c605b628fee9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1cd8368bac9abff3d844c605b628fee9" due to: ' + e);
        }
    },
    "window.ADTECH = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e42f31b21c3855d599c00a3f8701ede6 === e) return;
            window.ADTECH = function() {};
            Object.defineProperty(Window.prototype.toString, "e42f31b21c3855d599c00a3f8701ede6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e42f31b21c3855d599c00a3f8701ede6" due to: ' + e);
        }
    },
    "fuckAdBlock = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5c3f48e3f24ff8813da9609a53a72433"] === e) return;
            fuckAdBlock = function() {};
            Object.defineProperty(Window.prototype.toString, "5c3f48e3f24ff8813da9609a53a72433", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5c3f48e3f24ff8813da9609a53a72433" due to: ' + e);
        }
    },
    "window.IM = [1,2,3];": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6e0b841e576ac763f81d5c219813906b"] === e) return;
            window.IM = [ 1, 2, 3 ];
            Object.defineProperty(Window.prototype.toString, "6e0b841e576ac763f81d5c219813906b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6e0b841e576ac763f81d5c219813906b" due to: ' + e);
        }
    },
    "window.google_jobrunner = function() { };": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c155982f45f07c347701b45fce31f5d3 === e) return;
            window.google_jobrunner = function() {};
            Object.defineProperty(Window.prototype.toString, "c155982f45f07c347701b45fce31f5d3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c155982f45f07c347701b45fce31f5d3" due to: ' + e);
        }
    },
    "(function(){var c=window.setTimeout;window.setTimeout=function(f,g){return !Number.isNaN(g)&&/\\$\\('#l'\\+|#linkdiv/.test(f.toString())&&(g*=0.01),c.apply(this,arguments)}.bind(window)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["009922e6198163d89edac4a47ce341c7"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    return !Number.isNaN(o) && /\$\('#l'\+|#linkdiv/.test(t.toString()) && (o *= .01), 
                    e.apply(this, arguments);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "009922e6198163d89edac4a47ce341c7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "009922e6198163d89edac4a47ce341c7" due to: ' + e);
        }
    },
    "window.blockAdBlock = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7b0fe49ca4878b71af2e77dfe4259f5a"] === e) return;
            window.blockAdBlock = function() {};
            Object.defineProperty(Window.prototype.toString, "7b0fe49ca4878b71af2e77dfe4259f5a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7b0fe49ca4878b71af2e77dfe4259f5a" due to: ' + e);
        }
    },
    '(()=>{let t;const e={apply:(e,o,c)=>{try{const r=c[0],l=c[1];let y;try{y=t?.getNitroStateValue()}catch{return Reflect.apply(e,o,c)}if(y&&"object"==typeof r&&null!==r&&1===Object.keys(r).length&&"number"==typeof Object.values(r)[0]&&"object"==typeof l&&null!==l&&(n=l,Object.values(n).some((t=>{if("function"==typeof t&&t.toString().includes("]:!0}"))return!0})))){const[t]=Object.keys(r);void 0!==t&&Reflect.set(r,t,y+1)}}catch(t){}var n;return Reflect.apply(e,o,c)}};window.Object.is=new Proxy(window.Object.is,e);const o={apply:(e,o,c)=>{try{const e=c[0],o=c[1];!t&&e&&o&&"object"==typeof e&&"Module"===e[Symbol.toStringTag]&&"string"==typeof o&&"NitroScript"===o&&(t=e)}catch(t){}return Reflect.apply(e,o,c)}};window.Object.defineProperty=new Proxy(window.Object.defineProperty,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b990af6625716f6d6fe45948d5a5b4fa === e) return;
            (() => {
                let e;
                const t = {
                    apply: (t, o, r) => {
                        try {
                            const c = r[0], f = r[1];
                            let i;
                            try {
                                i = e?.getNitroStateValue();
                            } catch {
                                return Reflect.apply(t, o, r);
                            }
                            if (i && "object" == typeof c && null !== c && 1 === Object.keys(c).length && "number" == typeof Object.values(c)[0] && "object" == typeof f && null !== f && (n = f, 
                            Object.values(n).some((e => {
                                if ("function" == typeof e && e.toString().includes("]:!0}")) return !0;
                            })))) {
                                const [e] = Object.keys(c);
                                void 0 !== e && Reflect.set(c, e, i + 1);
                            }
                        } catch (e) {}
                        var n;
                        return Reflect.apply(t, o, r);
                    }
                };
                window.Object.is = new Proxy(window.Object.is, t);
                const o = {
                    apply: (t, o, r) => {
                        try {
                            const t = r[0], o = r[1];
                            !e && t && o && "object" == typeof t && "Module" === t[Symbol.toStringTag] && "string" == typeof o && "NitroScript" === o && (e = t);
                        } catch (e) {}
                        return Reflect.apply(t, o, r);
                    }
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, o);
            })();
            Object.defineProperty(Window.prototype.toString, "b990af6625716f6d6fe45948d5a5b4fa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b990af6625716f6d6fe45948d5a5b4fa" due to: ' + e);
        }
    },
    '!function(){const e={apply:(e,t,o)=>{const i=o[1];if(!i||"object"!=typeof i.QiyiPlayerProphetData)return Reflect.apply(e,t,o)}};window.Object.defineProperties=new Proxy(window.Object.defineProperties,e)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["545a0289c2a1afd8dd9039c82074c2b7"] === e) return;
            !function() {
                const e = {
                    apply: (e, t, o) => {
                        const r = o[1];
                        if (!r || "object" != typeof r.QiyiPlayerProphetData) return Reflect.apply(e, t, o);
                    }
                };
                window.Object.defineProperties = new Proxy(window.Object.defineProperties, e);
            }();
            Object.defineProperty(Window.prototype.toString, "545a0289c2a1afd8dd9039c82074c2b7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "545a0289c2a1afd8dd9039c82074c2b7" due to: ' + e);
        }
    },
    "!function(){const s={apply:(c,e,n)=>(n[0]?.adSlots&&(n[0].adSlots=[]),n[1]?.success&&(n[1].success=new Proxy(n[1].success,s)),Reflect.apply(c,e,n))};window.Object.assign=new Proxy(window.Object.assign,s)}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7c9eb641391ed7a82e455b87f3672582"] === e) return;
            !function() {
                const e = {
                    apply: (o, t, n) => (n[0]?.adSlots && (n[0].adSlots = []), n[1]?.success && (n[1].success = new Proxy(n[1].success, e)), 
                    Reflect.apply(o, t, n))
                };
                window.Object.assign = new Proxy(window.Object.assign, e);
            }();
            Object.defineProperty(Window.prototype.toString, "7c9eb641391ed7a82e455b87f3672582", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7c9eb641391ed7a82e455b87f3672582" due to: ' + e);
        }
    },
    "\"use strict\"; window.MutationObserver = new Proxy(window.MutationObserver, { construct(Target, Args) { let Stringified = Args[0].toString(); if (Stringified.includes('cs:') && Stringified.includes('gl:') && Stringified.includes('ne:') && Stringified.includes('dg:')) { return Reflect.construct(Target, [() => {}]); } return Reflect.construct(Target, Args); } });": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c287d35369268f7ace0d483cc8ca2199 === e) return;
            window.MutationObserver = new Proxy(window.MutationObserver, {
                construct(e, c) {
                    let t = c[0].toString();
                    return t.includes("cs:") && t.includes("gl:") && t.includes("ne:") && t.includes("dg:") ? Reflect.construct(e, [ () => {} ]) : Reflect.construct(e, c);
                }
            });
            Object.defineProperty(Window.prototype.toString, "c287d35369268f7ace0d483cc8ca2199", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c287d35369268f7ace0d483cc8ca2199" due to: ' + e);
        }
    },
    '(()=>{const e=document.documentElement;new MutationObserver((()=>{const e=document.querySelector(\'body > div[role="dialog"].neon-border-purple > p.text-center + button.neon-button-purple\');e&&e.textContent.includes("I Understand")&&e.click()})).observe(e,{attributes:!0,childList:!0,subtree:!0})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7ff1ec00ee1e83864c8bcaba82126a50"] === e) return;
            (() => {
                const e = document.documentElement;
                new MutationObserver((() => {
                    const e = document.querySelector('body > div[role="dialog"].neon-border-purple > p.text-center + button.neon-button-purple');
                    e && e.textContent.includes("I Understand") && e.click();
                })).observe(e, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                });
            })();
            Object.defineProperty(Window.prototype.toString, "7ff1ec00ee1e83864c8bcaba82126a50", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7ff1ec00ee1e83864c8bcaba82126a50" due to: ' + e);
        }
    },
    'document.cookie="popup=9999999999999; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.dd5fb4eeed8b7505e5767b7045cb23cc === e) return;
            document.cookie = "popup=9999999999999; path=/;";
            Object.defineProperty(Window.prototype.toString, "dd5fb4eeed8b7505e5767b7045cb23cc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "dd5fb4eeed8b7505e5767b7045cb23cc" due to: ' + e);
        }
    },
    'document.cookie="overlay-geschenk=donotshowfor7days; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c244d6b503d07944e92dae676220ac14 === e) return;
            document.cookie = "overlay-geschenk=donotshowfor7days; path=/;";
            Object.defineProperty(Window.prototype.toString, "c244d6b503d07944e92dae676220ac14", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c244d6b503d07944e92dae676220ac14" due to: ' + e);
        }
    },
    'document.cookie="popupSubscription=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["07e3ab9b26da8896b57fb83067364723"] === e) return;
            document.cookie = "popupSubscription=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "07e3ab9b26da8896b57fb83067364723", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "07e3ab9b26da8896b57fb83067364723" due to: ' + e);
        }
    },
    'document.cookie="hide_footer_login_layer=T; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6610b2172699f352e936bdda56179645"] === e) return;
            document.cookie = "hide_footer_login_layer=T; path=/;";
            Object.defineProperty(Window.prototype.toString, "6610b2172699f352e936bdda56179645", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6610b2172699f352e936bdda56179645" due to: ' + e);
        }
    },
    "(()=>{const t=document,e=new MutationObserver((()=>{const t=document.querySelector('fluent-button[data-test-id=\"continue-reading-button\"]');t&&(t.click(),e.disconnect())}));e.observe(t,{attributes:!0,childList:!0,subtree:!0}),setTimeout((()=>{e.disconnect()}),1e4)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b74fcea5833a534a963b7d4a15fb3a8f === e) return;
            (() => {
                const e = document, t = new MutationObserver((() => {
                    const e = document.querySelector('fluent-button[data-test-id="continue-reading-button"]');
                    e && (e.click(), t.disconnect());
                }));
                t.observe(e, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                }), setTimeout((() => {
                    t.disconnect();
                }), 1e4);
            })();
            Object.defineProperty(Window.prototype.toString, "b74fcea5833a534a963b7d4a15fb3a8f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b74fcea5833a534a963b7d4a15fb3a8f" due to: ' + e);
        }
    },
    '!function(){const t={apply:(t,e,n)=>{if(n[0]&&"function"==typeof n[0])try{if(n[0].toString().includes("LOGIN_FORCE_TIME"))return}catch(t){console.trace(t)}return Reflect.apply(t,e,n)}},e=new Proxy(window.setTimeout,t);Object.defineProperty(window,"setTimeout",{set:function(){},get:function(){return e}})}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.af15a185bba3bf6f247f74549465a83e === e) return;
            !function() {
                const e = {
                    apply: (e, t, n) => {
                        if (n[0] && "function" == typeof n[0]) try {
                            if (n[0].toString().includes("LOGIN_FORCE_TIME")) return;
                        } catch (e) {
                            console.trace(e);
                        }
                        return Reflect.apply(e, t, n);
                    }
                }, t = new Proxy(window.setTimeout, e);
                Object.defineProperty(window, "setTimeout", {
                    set: function() {},
                    get: function() {
                        return t;
                    }
                });
            }();
            Object.defineProperty(Window.prototype.toString, "af15a185bba3bf6f247f74549465a83e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "af15a185bba3bf6f247f74549465a83e" due to: ' + e);
        }
    },
    "(function(){window.setTimeout=new Proxy(window.setTimeout,{apply:(a,b,c)=>c&&c[0]&&/SkipMsg\\(\\)/.test(c[0].toString())&&c[1]?(c[1]=1,Reflect.apply(a,b,c)):Reflect.apply(a,b,c)})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ddae51deac37af19fec2771965b890e1 === e) return;
            window.setTimeout = new Proxy(window.setTimeout, {
                apply: (e, t, o) => o && o[0] && /SkipMsg\(\)/.test(o[0].toString()) && o[1] ? (o[1] = 1, 
                Reflect.apply(e, t, o)) : Reflect.apply(e, t, o)
            });
            Object.defineProperty(Window.prototype.toString, "ddae51deac37af19fec2771965b890e1", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ddae51deac37af19fec2771965b890e1" due to: ' + e);
        }
    },
    '(function(){var a=new Date,b=a.getTime();document.cookie="ips4_bacalltoactionpopup="+b})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["21f664952df8e1eaf1fb9a92db8b174e"] === e) return;
            !function() {
                var e = (new Date).getTime();
                document.cookie = "ips4_bacalltoactionpopup=" + e;
            }();
            Object.defineProperty(Window.prototype.toString, "21f664952df8e1eaf1fb9a92db8b174e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "21f664952df8e1eaf1fb9a92db8b174e" due to: ' + e);
        }
    },
    "if (window.PushManager) { window.PushManager.prototype.subscribe = function () { return { then: function (func) { } }; }; }": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f271f5a04b96c738d8491cb877889952 === e) return;
            window.PushManager && (window.PushManager.prototype.subscribe = function() {
                return {
                    then: function(e) {}
                };
            });
            Object.defineProperty(Window.prototype.toString, "f271f5a04b96c738d8491cb877889952", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f271f5a04b96c738d8491cb877889952" due to: ' + e);
        }
    },
    '(()=>{const t={construct:(t,e,n)=>{const r=e[0],o=r?.toString(),c=o?.includes("e[0].intersectionRatio");return c&&(e[0]=()=>{}),Reflect.construct(t,e,n)}};window.IntersectionObserver=new Proxy(window.IntersectionObserver,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c12b1283487b21a0e823718579c18ede === e) return;
            (() => {
                const e = {
                    construct: (e, t, r) => {
                        const n = t[0], o = n?.toString(), c = o?.includes("e[0].intersectionRatio");
                        return c && (t[0] = () => {}), Reflect.construct(e, t, r);
                    }
                };
                window.IntersectionObserver = new Proxy(window.IntersectionObserver, e);
            })();
            Object.defineProperty(Window.prototype.toString, "c12b1283487b21a0e823718579c18ede", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c12b1283487b21a0e823718579c18ede" due to: ' + e);
        }
    },
    '(function(){var b=document.addEventListener;document.addEventListener=function(c,a,d){if(a&&-1==a.toString().indexOf("adsBlocked"))return b(c,a,d)}.bind(window)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["62c4837e2d6ffab7f90fde5590cc73ab"] === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, r) {
                    if (n && -1 == n.toString().indexOf("adsBlocked")) return e(t, n, r);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "62c4837e2d6ffab7f90fde5590cc73ab", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "62c4837e2d6ffab7f90fde5590cc73ab" due to: ' + e);
        }
    },
    '(function(b){Object.defineProperty(Element.prototype,"innerHTML",{get:function(){return b.get.call(this)},set:function(a){/^(?:<([abisuq]) id="[^"]*"><\\/\\1>)*$/.test(a)||b.set.call(this,a)},enumerable:!0,configurable:!0})})(Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML"));': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a45ed61db8e971a6cfde1b21ffc65573 === e) return;
            !function(e) {
                Object.defineProperty(Element.prototype, "innerHTML", {
                    get: function() {
                        return e.get.call(this);
                    },
                    set: function(t) {
                        /^(?:<([abisuq]) id="[^"]*"><\/\1>)*$/.test(t) || e.set.call(this, t);
                    },
                    enumerable: !0,
                    configurable: !0
                });
            }(Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML"));
            Object.defineProperty(Window.prototype.toString, "a45ed61db8e971a6cfde1b21ffc65573", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a45ed61db8e971a6cfde1b21ffc65573" due to: ' + e);
        }
    },
    '(function(a){Object.defineProperty(window,"upManager",{get:function(){return{push:a,register:a,fireNow:a,start:a}},set:function(a){if(!(a instanceof Error))throw Error();}})})(function(){});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e7cde92d3ed85b2159f3eefcc50b7ab6 === e) return;
            !function(e) {
                Object.defineProperty(window, "upManager", {
                    get: function() {
                        return {
                            push: e,
                            register: e,
                            fireNow: e,
                            start: e
                        };
                    },
                    set: function(e) {
                        if (!(e instanceof Error)) throw Error();
                    }
                });
            }((function() {}));
            Object.defineProperty(Window.prototype.toString, "e7cde92d3ed85b2159f3eefcc50b7ab6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e7cde92d3ed85b2159f3eefcc50b7ab6" due to: ' + e);
        }
    },
    '(function(){var b=XMLHttpRequest.prototype.open,c=/[/.@](piguiqproxy\\.com|rcdn\\.pro|amgload\\.net|dsn-fishki\\.ru|v6t39t\\.ru|greencuttlefish\\.com|rgy1wk\\.ru|vt4dlx\\.ru|d38dub\\.ru)[:/]/i;XMLHttpRequest.prototype.open=function(d,a){if("GET"===d&&c.test(a))this.send=function(){return null},this.setRequestHeader=function(){return null},console.log("AG has blocked request: ",a);else return b.apply(this,arguments)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8d3f556a4543374ea8319bc03583025f"] === e) return;
            !function() {
                var e = XMLHttpRequest.prototype.open, t = /[/.@](piguiqproxy\.com|rcdn\.pro|amgload\.net|dsn-fishki\.ru|v6t39t\.ru|greencuttlefish\.com|rgy1wk\.ru|vt4dlx\.ru|d38dub\.ru)[:/]/i;
                XMLHttpRequest.prototype.open = function(r, o) {
                    if ("GET" !== r || !t.test(o)) return e.apply(this, arguments);
                    this.send = function() {
                        return null;
                    }, this.setRequestHeader = function() {
                        return null;
                    }, console.log("AG has blocked request: ", o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "8d3f556a4543374ea8319bc03583025f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8d3f556a4543374ea8319bc03583025f" due to: ' + e);
        }
    },
    '(function(){var b=XMLHttpRequest.prototype.open,c=/[/.@](piguiqproxy\\.com|rcdn\\.pro|amgload\\.net|dsn-fishki\\.ru|v6t39t\\.ru|greencuttlefish\\.com|rgy1wk\\.ru|vt4dlx\\.ru|d38dub\\.ru|csp-oz66pp\\.ru|ok9ydq\\.ru|kingoablc\\.com)[:/]/i;XMLHttpRequest.prototype.open=function(d,a){if("GET"===d&&c.test(a))this.send=function(){return null},this.setRequestHeader=function(){return null},console.log("AG has blocked request: ",a);else return b.apply(this,arguments)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["22514194ad8441cc56e68716b1f75f69"] === e) return;
            !function() {
                var e = XMLHttpRequest.prototype.open, t = /[/.@](piguiqproxy\.com|rcdn\.pro|amgload\.net|dsn-fishki\.ru|v6t39t\.ru|greencuttlefish\.com|rgy1wk\.ru|vt4dlx\.ru|d38dub\.ru|csp-oz66pp\.ru|ok9ydq\.ru|kingoablc\.com)[:/]/i;
                XMLHttpRequest.prototype.open = function(r, o) {
                    if ("GET" !== r || !t.test(o)) return e.apply(this, arguments);
                    this.send = function() {
                        return null;
                    }, this.setRequestHeader = function() {
                        return null;
                    }, console.log("AG has blocked request: ", o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "22514194ad8441cc56e68716b1f75f69", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "22514194ad8441cc56e68716b1f75f69" due to: ' + e);
        }
    },
    "(function(){var f=window.fetch;if(typeof f=='function'){window.fetch=function(i){try{var u=typeof i=='string'?i:(i&&i.url)||'';if(u.indexOf('magsrv.com/ad-provider.js')>-1||u.indexOf('magsrv.com/px.gif')>-1||u.indexOf('pemsrv.com/ad-provider.js')>-1){return Promise.resolve(new Response('',{status:200}))}}catch(e){}return f.apply(this,arguments)}}try{var p=window.AdProvider||(window.AdProvider=[]);if(Object.prototype.toString.call(p)=='[object Array]'){p[Symbol.toStringTag]='Object'}}catch(e){}var a=Node.prototype.appendChild;Node.prototype.appendChild=function(n){try{if(n&&n.nodeType==1&&n.style&&n.style.position=='absolute'&&n.style.left=='-9999px'&&n.style.top=='-9999px'&&typeof n.className=='string'&&n.className&&(n.className.indexOf('ads')>-1||n.className.indexOf('ad-')>-1||n.className.indexOf('banner')>-1)){n.className=''}}catch(e){}return a.apply(this,arguments)}})()": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3ed59cefae3610054952d2a1b2ba64ba"] === e) return;
            !function() {
                var e = window.fetch;
                "function" == typeof e && (window.fetch = function(t) {
                    try {
                        var r = "string" == typeof t ? t : t && t.url || "";
                        if (r.indexOf("magsrv.com/ad-provider.js") > -1 || r.indexOf("magsrv.com/px.gif") > -1 || r.indexOf("pemsrv.com/ad-provider.js") > -1) return Promise.resolve(new Response("", {
                            status: 200
                        }));
                    } catch (e) {}
                    return e.apply(this, arguments);
                });
                try {
                    var t = window.AdProvider || (window.AdProvider = []);
                    "[object Array]" == Object.prototype.toString.call(t) && (t[Symbol.toStringTag] = "Object");
                } catch (e) {}
                var r = Node.prototype.appendChild;
                Node.prototype.appendChild = function(e) {
                    try {
                        e && 1 == e.nodeType && e.style && "absolute" == e.style.position && "-9999px" == e.style.left && "-9999px" == e.style.top && "string" == typeof e.className && e.className && (e.className.indexOf("ads") > -1 || e.className.indexOf("ad-") > -1 || e.className.indexOf("banner") > -1) && (e.className = "");
                    } catch (e) {}
                    return r.apply(this, arguments);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "3ed59cefae3610054952d2a1b2ba64ba", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3ed59cefae3610054952d2a1b2ba64ba" due to: ' + e);
        }
    },
    "(()=>{try{const g=window.googletag=window.googletag||{};g.cmd=g.cmd||[];g.enums=g.enums||{OutOfPageFormat:{REWARDED:'REWARDED'}};g._loaded_=!0;g.pubadsReady=!0}catch(e){}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a6f7ca3b1e376ce3c59eb6bafc932d23 === e) return;
            (() => {
                try {
                    const e = window.googletag = window.googletag || {};
                    e.cmd = e.cmd || [];
                    e.enums = e.enums || {
                        OutOfPageFormat: {
                            REWARDED: "REWARDED"
                        }
                    };
                    e._loaded_ = !0;
                    e.pubadsReady = !0;
                } catch (e) {}
            })();
            Object.defineProperty(Window.prototype.toString, "a6f7ca3b1e376ce3c59eb6bafc932d23", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a6f7ca3b1e376ce3c59eb6bafc932d23" due to: ' + e);
        }
    },
    "(function(){var K=Object.keys,D=Object.defineProperty,S=Symbol.for('sxab2');if(window[S])return;D(window,S,{value:1});function F(k){return k.indexOf('__sxf')===0&&k.length===13&&!/[^0-9a-f]/.test(k.slice(5))}Object.keys=function(o){if(o===window){try{var a=K(window);for(var i=0;i<a.length;i++){if(F(a[i])&&window[a[i]]!==true)D(window,a[i],{value:true,writable:true,enumerable:true,configurable:true})}}catch(e){}}return K(o)};var R=/adsbygoogle|pagead|doubleclick|realsrv|popup[.]js|uldcbkdl/i,H='';function N(){if(H)return H;try{var t=document.querySelector('script[data-spots], script[data-spot]');H=t?new URL(t.src,location.href).host:''}catch(e){}return H}window.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='SCRIPT')return;var s=t.src||'';if(t.hasAttribute('data-spots')||t.hasAttribute('data-spot')||t.hasAttribute('data-ad')||R.test(s)||(N()&&s.indexOf(N())!==-1))e.stopImmediatePropagation()},true);function M(el){if(!el)return;if(el.nodeType===1&&el.tagName==='SCRIPT'&&(el.hasAttribute('data-spots')||el.hasAttribute('data-spot')||el.hasAttribute('data-ad'))){if(el.type!=='text/plain')el.type='text/plain'}if(el.querySelectorAll){var a=el.querySelectorAll('script[data-spots], script[data-spot], script[data-ad]');for(var i=0;i<a.length;i++){if(a[i].type!=='text/plain')a[i].type='text/plain'}}}try{new MutationObserver(function(m){for(var i=0;i<m.length;i++){var n=m[i].addedNodes;for(var j=0;j<n.length;j++)M(n[j])}}).observe(document,{childList:true,subtree:true})}catch(e){}if(window.performance&&performance.getEntriesByType){var G=performance.getEntriesByType.bind(performance);performance.getEntriesByType=function(t){var o=G(t);if(t!=='resource'||!document.querySelectorAll)return o;var r=Array.prototype.slice.call(o||[]),s={},i;for(i=0;i<r.length;i++)s[r[i].name]=1;var a=document.querySelectorAll('script[data-spots], script[data-spot], script[data-ad]');for(i=0;i<a.length;i++){var u=a[i].src;if(u&&!s[u]){s[u]=1;r.push({name:u})}}return r}}function B(){var b='https://uldcbkdl.xyz/';try{var p=document.querySelector('script[data-ad]'),u=p&&p.getAttribute('data-url')||'',i=u.indexOf('/api/');if(i>0){var a=document.createElement('a');a.href=u.slice(0,i)+'/';if(a.href)b=a.href}}catch(e){}return b}function E(){var w=[['rASlPE7','490157'],['9PhUWU7','346733'],['rv2Pngd','346729']],h={},all=document.getElementsByTagName('script'),i,j,s;for(i=0;i<all.length;i++){s=all[i].src||'';for(j=0;j<w.length;j++){if(s.indexOf('/'+w[j][0]+'.js')!==-1)h[w[j][0]]=1}}var r=document.body||document.documentElement;if(!r)return;var b=B();for(j=0;j<w.length;j++){if(h[w[j][0]])continue;var e=document.createElement('script');e.type='text/plain';e.setAttribute('data-spots',w[j][1]);e.src=b+w[j][0]+'.js';r.appendChild(e)}}function L(){E();M(document);var all=document.getElementsByTagName('script'),q=null;for(var k=0;k<all.length;k++){if((all[k].src||'').indexOf('sextb.js')!==-1){q=all[k];break}}var a=document.querySelectorAll('script[data-spots], script[data-spot]');for(var i=0;i<a.length;i++){if(!q||(q.compareDocumentPosition(a[i])&4))a[i].dispatchEvent(new Event('load'))}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',L);else L()})()": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["428768359fd307fb91c7eb7f3c9b73fb"] === t) return;
            !function() {
                var t = Object.keys, e = Object.defineProperty, r = Symbol.for("sxab2");
                if (!window[r]) {
                    e(window, r, {
                        value: 1
                    });
                    Object.keys = function(r) {
                        if (r === window) try {
                            for (var a = t(window), n = 0; n < a.length; n++) 0 !== (o = a[n]).indexOf("__sxf") || 13 !== o.length || /[^0-9a-f]/.test(o.slice(5)) || !0 === window[a[n]] || e(window, a[n], {
                                value: !0,
                                writable: !0,
                                enumerable: !0,
                                configurable: !0
                            });
                        } catch (t) {}
                        var o;
                        return t(r);
                    };
                    var a = /adsbygoogle|pagead|doubleclick|realsrv|popup[.]js|uldcbkdl/i, n = "";
                    window.addEventListener("error", (function(t) {
                        var e = t.target;
                        if (e && "SCRIPT" === e.tagName) {
                            var r = e.src || "";
                            (e.hasAttribute("data-spots") || e.hasAttribute("data-spot") || e.hasAttribute("data-ad") || a.test(r) || i() && -1 !== r.indexOf(i())) && t.stopImmediatePropagation();
                        }
                    }), !0);
                    try {
                        new MutationObserver((function(t) {
                            for (var e = 0; e < t.length; e++) for (var r = t[e].addedNodes, a = 0; a < r.length; a++) c(r[a]);
                        })).observe(document, {
                            childList: !0,
                            subtree: !0
                        });
                    } catch (t) {}
                    if (window.performance && performance.getEntriesByType) {
                        var o = performance.getEntriesByType.bind(performance);
                        performance.getEntriesByType = function(t) {
                            var e = o(t);
                            if ("resource" !== t || !document.querySelectorAll) return e;
                            var r, a = Array.prototype.slice.call(e || []), n = {};
                            for (r = 0; r < a.length; r++) n[a[r].name] = 1;
                            var i = document.querySelectorAll("script[data-spots], script[data-spot], script[data-ad]");
                            for (r = 0; r < i.length; r++) {
                                var c = i[r].src;
                                if (c && !n[c]) {
                                    n[c] = 1;
                                    a.push({
                                        name: c
                                    });
                                }
                            }
                            return a;
                        };
                    }
                    "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", s) : s();
                }
                function i() {
                    if (n) return n;
                    try {
                        var t = document.querySelector("script[data-spots], script[data-spot]");
                        n = t ? new URL(t.src, location.href).host : "";
                    } catch (t) {}
                    return n;
                }
                function c(t) {
                    if (t) {
                        1 === t.nodeType && "SCRIPT" === t.tagName && (t.hasAttribute("data-spots") || t.hasAttribute("data-spot") || t.hasAttribute("data-ad")) && "text/plain" !== t.type && (t.type = "text/plain");
                        if (t.querySelectorAll) for (var e = t.querySelectorAll("script[data-spots], script[data-spot], script[data-ad]"), r = 0; r < e.length; r++) "text/plain" !== e[r].type && (e[r].type = "text/plain");
                    }
                }
                function d() {
                    var t, e, r, a = [ [ "rASlPE7", "490157" ], [ "9PhUWU7", "346733" ], [ "rv2Pngd", "346729" ] ], n = {}, o = document.getElementsByTagName("script");
                    for (t = 0; t < o.length; t++) {
                        r = o[t].src || "";
                        for (e = 0; e < a.length; e++) -1 !== r.indexOf("/" + a[e][0] + ".js") && (n[a[e][0]] = 1);
                    }
                    var i = document.body || document.documentElement;
                    if (i) {
                        var c = function() {
                            var t = "https://uldcbkdl.xyz/";
                            try {
                                var e = document.querySelector("script[data-ad]"), r = e && e.getAttribute("data-url") || "", a = r.indexOf("/api/");
                                if (a > 0) {
                                    var n = document.createElement("a");
                                    n.href = r.slice(0, a) + "/";
                                    n.href && (t = n.href);
                                }
                            } catch (t) {}
                            return t;
                        }();
                        for (e = 0; e < a.length; e++) if (!n[a[e][0]]) {
                            var d = document.createElement("script");
                            d.type = "text/plain";
                            d.setAttribute("data-spots", a[e][1]);
                            d.src = c + a[e][0] + ".js";
                            i.appendChild(d);
                        }
                    }
                }
                function s() {
                    d();
                    c(document);
                    for (var t = document.getElementsByTagName("script"), e = null, r = 0; r < t.length; r++) if (-1 !== (t[r].src || "").indexOf("sextb.js")) {
                        e = t[r];
                        break;
                    }
                    for (var a = document.querySelectorAll("script[data-spots], script[data-spot]"), n = 0; n < a.length; n++) (!e || 4 & e.compareDocumentPosition(a[n])) && a[n].dispatchEvent(new Event("load"));
                }
            }();
            Object.defineProperty(Window.prototype.toString, "428768359fd307fb91c7eb7f3c9b73fb", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "428768359fd307fb91c7eb7f3c9b73fb" due to: ' + t);
        }
    },
    '(()=>{const t=Function.prototype.toString,e=["ad_banner","adsbygoogle","google_ads_iframe","getComputedStyle","offsetHeight","offsetWidth","clientHeight"],o=t=>t(!1);window.Promise=new Proxy(window.Promise,{construct(n,c,i){try{const n=c[0];if("function"==typeof n){const i=Reflect.apply(t,n,[]);e.every((t=>i.includes(t)))&&(c[0]=o)}}catch{}return Reflect.construct(n,c,i)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d55459792623ca17f26424eed846112a === e) return;
            (() => {
                const e = Function.prototype.toString, t = [ "ad_banner", "adsbygoogle", "google_ads_iframe", "getComputedStyle", "offsetHeight", "offsetWidth", "clientHeight" ], o = e => e(!1);
                window.Promise = new Proxy(window.Promise, {
                    construct(r, n, c) {
                        try {
                            const r = n[0];
                            if ("function" == typeof r) {
                                const c = Reflect.apply(e, r, []);
                                t.every((e => c.includes(e))) && (n[0] = o);
                            }
                        } catch {}
                        return Reflect.construct(r, n, c);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "d55459792623ca17f26424eed846112a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d55459792623ca17f26424eed846112a" due to: ' + e);
        }
    },
    'Object.defineProperty(window,Symbol.for("sb.blockcheck"),{value:()=>Promise.resolve("")});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2229903f619cefa56ec5e4a9edf461cb"] === e) return;
            Object.defineProperty(window, Symbol.for("sb.blockcheck"), {
                value: () => Promise.resolve("")
            });
            Object.defineProperty(Window.prototype.toString, "2229903f619cefa56ec5e4a9edf461cb", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2229903f619cefa56ec5e4a9edf461cb" due to: ' + e);
        }
    },
    '(()=>{const o={apply:(o,t,e)=>{const n=e[0];return"boolean"==typeof n&&!0===n&&(e[0]=!1),Reflect.apply(o,t,e)}},t={apply:(t,e,n)=>{try{const t=n[0];"function"==typeof t&&t.toString().includes("blockAdblock")&&(n[0]=new Proxy(n[0],o))}catch(o){}return Reflect.apply(t,e,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4c8eba62b8ceb037ed86696de9d3d264"] === e) return;
            (() => {
                const e = {
                    apply: (e, o, t) => {
                        const r = t[0];
                        return "boolean" == typeof r && !0 === r && (t[0] = !1), Reflect.apply(e, o, t);
                    }
                }, o = {
                    apply: (o, t, r) => {
                        try {
                            const o = r[0];
                            "function" == typeof o && o.toString().includes("blockAdblock") && (r[0] = new Proxy(r[0], e));
                        } catch (e) {}
                        return Reflect.apply(o, t, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, o);
            })();
            Object.defineProperty(Window.prototype.toString, "4c8eba62b8ceb037ed86696de9d3d264", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4c8eba62b8ceb037ed86696de9d3d264" due to: ' + e);
        }
    },
    '(()=>{const e=[\'.text-center > .space-y-3 >button[class*="hover:bg-zinc-200"]\',\'.text-center > .space-y-3 > button[class*="rounded-xl transition-all"]\'],t=()=>!0;let n,c=null,i=!1;const d=()=>{c=null,i=!1,Object.getOwnPropertyDescriptor(document,"hidden")?.get===t&&(n?Object.defineProperty(document,"hidden",n):Reflect.deleteProperty(document,"hidden"),document.hidden||(document.dispatchEvent(new Event("visibilitychange")),window.dispatchEvent(new Event("focus"))))};document.addEventListener("click",o=>{if(!o.isTrusted)return;const r=o.target?.closest?o.target:o.target?.parentElement;e.some(e=>r?.closest(e))&&(()=>{null!==c&&clearTimeout(c);let e=!1;if(!i){if(n=Object.getOwnPropertyDescriptor(document,"hidden"),!Reflect.defineProperty(document,"hidden",{configurable:!0,get:t}))return;i=!0,e=!0}c=setTimeout(d,16e3),e&&queueMicrotask(()=>{Object.getOwnPropertyDescriptor(document,"hidden")?.get===t&&document.dispatchEvent(new Event("visibilitychange"))})})()},!0)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7c9163f3f64075c9fd06dab1efcc47f3"] === e) return;
            (() => {
                const e = [ '.text-center > .space-y-3 >button[class*="hover:bg-zinc-200"]', '.text-center > .space-y-3 > button[class*="rounded-xl transition-all"]' ], t = () => !0;
                let n, c = null, r = !1;
                const o = () => {
                    c = null, r = !1, Object.getOwnPropertyDescriptor(document, "hidden")?.get === t && (n ? Object.defineProperty(document, "hidden", n) : Reflect.deleteProperty(document, "hidden"), 
                    document.hidden || (document.dispatchEvent(new Event("visibilitychange")), window.dispatchEvent(new Event("focus"))));
                };
                document.addEventListener("click", (d => {
                    if (!d.isTrusted) return;
                    const i = d.target?.closest ? d.target : d.target?.parentElement;
                    e.some((e => i?.closest(e))) && (() => {
                        null !== c && clearTimeout(c);
                        let e = !1;
                        if (!r) {
                            if (n = Object.getOwnPropertyDescriptor(document, "hidden"), !Reflect.defineProperty(document, "hidden", {
                                configurable: !0,
                                get: t
                            })) return;
                            r = !0, e = !0;
                        }
                        c = setTimeout(o, 16e3), e && queueMicrotask((() => {
                            Object.getOwnPropertyDescriptor(document, "hidden")?.get === t && document.dispatchEvent(new Event("visibilitychange"));
                        }));
                    })();
                }), !0);
            })();
            Object.defineProperty(Window.prototype.toString, "7c9163f3f64075c9fd06dab1efcc47f3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7c9163f3f64075c9fd06dab1efcc47f3" due to: ' + e);
        }
    },
    '(()=>{try{const re=/__tlm|uaForged|preForged|byp_tamper/,big=function(v){try{return typeof v==="string"&&v.length>20000&&re.test(v)}catch(e){return false}},p=function(proto,key){try{const d=Object.getOwnPropertyDescriptor(proto,key);if(!d||!d.set)return;Object.defineProperty(proto,key,{configurable:!0,get:d.get,set(v){if(big(v))return;d.set.call(this,v)}})}catch(e){}};p(HTMLScriptElement.prototype,"text");p(Node.prototype,"textContent");p(Element.prototype,"innerHTML");const w=document.write;document.write=function(){try{if(Array.prototype.some.call(arguments,big))return}catch(e){}return w.apply(this,arguments)};const ac=Node.prototype.appendChild;Node.prototype.appendChild=function(n){try{if(n&&n.nodeType===3&&this&&this.nodeName==="SCRIPT"&&big(n.nodeValue))return n;if(n&&n.nodeName==="SCRIPT"&&big(n.textContent))return n}catch(e){}return ac.call(this,n)};const ib=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,r){try{if(n&&n.nodeType===3&&this&&this.nodeName==="SCRIPT"&&big(n.nodeValue))return n;if(n&&n.nodeName==="SCRIPT"&&big(n.textContent))return n}catch(e){}return ib.call(this,n,r)}}catch(e){}})()': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["5fc77c10f08ec093d3b08169582db76e"] === t) return;
            (() => {
                try {
                    const t = /__tlm|uaForged|preForged|byp_tamper/, e = function(e) {
                        try {
                            return "string" == typeof e && e.length > 2e4 && t.test(e);
                        } catch (t) {
                            return !1;
                        }
                    }, r = function(t, r) {
                        try {
                            const o = Object.getOwnPropertyDescriptor(t, r);
                            if (!o || !o.set) return;
                            Object.defineProperty(t, r, {
                                configurable: !0,
                                get: o.get,
                                set(t) {
                                    e(t) || o.set.call(this, t);
                                }
                            });
                        } catch (t) {}
                    };
                    r(HTMLScriptElement.prototype, "text");
                    r(Node.prototype, "textContent");
                    r(Element.prototype, "innerHTML");
                    const o = document.write;
                    document.write = function() {
                        try {
                            if (Array.prototype.some.call(arguments, e)) return;
                        } catch (t) {}
                        return o.apply(this, arguments);
                    };
                    const n = Node.prototype.appendChild;
                    Node.prototype.appendChild = function(t) {
                        try {
                            if (t && 3 === t.nodeType && this && "SCRIPT" === this.nodeName && e(t.nodeValue)) return t;
                            if (t && "SCRIPT" === t.nodeName && e(t.textContent)) return t;
                        } catch (t) {}
                        return n.call(this, t);
                    };
                    const c = Node.prototype.insertBefore;
                    Node.prototype.insertBefore = function(t, r) {
                        try {
                            if (t && 3 === t.nodeType && this && "SCRIPT" === this.nodeName && e(t.nodeValue)) return t;
                            if (t && "SCRIPT" === t.nodeName && e(t.textContent)) return t;
                        } catch (t) {}
                        return c.call(this, t, r);
                    };
                } catch (t) {}
            })();
            Object.defineProperty(Window.prototype.toString, "5fc77c10f08ec093d3b08169582db76e", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "5fc77c10f08ec093d3b08169582db76e" due to: ' + t);
        }
    },
    '(()=>{try{const p=/^https?:\\/\\/[^/]+\\/[g-z][0-9a-z_-]{11,12}\\/[0-9a-f]{10}(\\.js)?(\\?|$)/,sa=Element.prototype.setAttribute;Element.prototype.setAttribute=function(n,v){try{if(String(n).toLowerCase()==="href"&&p.test(String(v)))return}catch(e){}return sa.call(this,n,v)};const hd=Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype,"href");if(hd&&hd.set)Object.defineProperty(HTMLAnchorElement.prototype,"href",{configurable:!0,get:hd.get,set(v){try{if(p.test(String(v)))return}catch(e){}return hd.set.call(this,v)}});const pd=Event.prototype.preventDefault;Event.prototype.preventDefault=function(){try{const a=this&&this.isTrusted&&this.target&&this.target.closest&&this.target.closest("a[href]");if(a){const h=(a.getAttribute("href")||"").trim().toLowerCase();if(h&&!/^(javascript:|data:|vbscript:)/.test(h))return}}catch(e){}return pd.call(this)}}catch(e){}})()': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["68076ec10d7e0bc2d54d20ee1fed32ef"] === t) return;
            (() => {
                try {
                    const t = /^https?:\/\/[^/]+\/[g-z][0-9a-z_-]{11,12}\/[0-9a-f]{10}(\.js)?(\?|$)/, e = Element.prototype.setAttribute;
                    Element.prototype.setAttribute = function(r, o) {
                        try {
                            if ("href" === String(r).toLowerCase() && t.test(String(o))) return;
                        } catch (t) {}
                        return e.call(this, r, o);
                    };
                    const r = Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype, "href");
                    r && r.set && Object.defineProperty(HTMLAnchorElement.prototype, "href", {
                        configurable: !0,
                        get: r.get,
                        set(e) {
                            try {
                                if (t.test(String(e))) return;
                            } catch (t) {}
                            return r.set.call(this, e);
                        }
                    });
                    const o = Event.prototype.preventDefault;
                    Event.prototype.preventDefault = function() {
                        try {
                            const t = this && this.isTrusted && this.target && this.target.closest && this.target.closest("a[href]");
                            if (t) {
                                const e = (t.getAttribute("href") || "").trim().toLowerCase();
                                if (e && !/^(javascript:|data:|vbscript:)/.test(e)) return;
                            }
                        } catch (t) {}
                        return o.call(this);
                    };
                } catch (t) {}
            })();
            Object.defineProperty(Window.prototype.toString, "68076ec10d7e0bc2d54d20ee1fed32ef", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "68076ec10d7e0bc2d54d20ee1fed32ef" due to: ' + t);
        }
    },
    '(()=>{const e=()=>({}),r=[{requiredProperties:["reason","verdict","url"],modify:e},{requiredProperties:["baitCount","blocked"],modify:e},{requiredProperties:["blockedCount","results"],modify:e},{requiredProperties:["baits","conclusive"],modify:e},{requiredProperties:["blocked","hosts"],modify:e}],t=e=>{try{const t=r.find(({requiredProperties:r})=>((e,r)=>null!==e&&("object"==typeof e||"function"==typeof e)&&r.length>0&&r.every(r=>Object.hasOwn(e,r)))(e,r));return t?t.modify(e):e}catch(r){return e}},o=e=>e.map(t),i={apply:(e,r,t)=>{let i=!1;try{const e=t[0],r=Array.isArray(e)?e.length:0;i=r>5&&r<10}catch(e){}const n=Reflect.apply(e,r,t);if(!i)return n;try{return n.then(o)}catch(e){return n}}};window.Promise.all=new Proxy(window.Promise.all,i)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4a5c9dda7df3364296d39dfc3dda9ebc"] === e) return;
            (() => {
                const e = () => ({}), r = [ {
                    requiredProperties: [ "reason", "verdict", "url" ],
                    modify: e
                }, {
                    requiredProperties: [ "baitCount", "blocked" ],
                    modify: e
                }, {
                    requiredProperties: [ "blockedCount", "results" ],
                    modify: e
                }, {
                    requiredProperties: [ "baits", "conclusive" ],
                    modify: e
                }, {
                    requiredProperties: [ "blocked", "hosts" ],
                    modify: e
                } ], t = e => {
                    try {
                        const t = r.find((({requiredProperties: r}) => ((e, r) => null !== e && ("object" == typeof e || "function" == typeof e) && r.length > 0 && r.every((r => Object.hasOwn(e, r))))(e, r)));
                        return t ? t.modify(e) : e;
                    } catch (r) {
                        return e;
                    }
                }, o = e => e.map(t), d = {
                    apply: (e, r, t) => {
                        let d = !1;
                        try {
                            const e = t[0], r = Array.isArray(e) ? e.length : 0;
                            d = r > 5 && r < 10;
                        } catch (e) {}
                        const i = Reflect.apply(e, r, t);
                        if (!d) return i;
                        try {
                            return i.then(o);
                        } catch (e) {
                            return i;
                        }
                    }
                };
                window.Promise.all = new Proxy(window.Promise.all, d);
            })();
            Object.defineProperty(Window.prototype.toString, "4a5c9dda7df3364296d39dfc3dda9ebc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4a5c9dda7df3364296d39dfc3dda9ebc" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,n)=>{const o=Reflect.apply(e,t,n);try{o instanceof HTMLIFrameElement&&""===o.src&&o.contentWindow&&(o.contentWindow.fetch=window.fetch,o.contentWindow.getComputedStyle=window.getComputedStyle)}catch(e){}return o}};Node.prototype.appendChild=new Proxy(Node.prototype.appendChild,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["67bc47480648ae9a1b1c43e313bc2166"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const n = Reflect.apply(e, t, o);
                        try {
                            n instanceof HTMLIFrameElement && "" === n.src && n.contentWindow && (n.contentWindow.fetch = window.fetch, 
                            n.contentWindow.getComputedStyle = window.getComputedStyle);
                        } catch (e) {}
                        return n;
                    }
                };
                Node.prototype.appendChild = new Proxy(Node.prototype.appendChild, e);
            })();
            Object.defineProperty(Window.prototype.toString, "67bc47480648ae9a1b1c43e313bc2166", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "67bc47480648ae9a1b1c43e313bc2166" due to: ' + e);
        }
    },
    '(()=>{const e=()=>{},t=function(){return this},n=()=>null,o=()=>[],r=new Map,i=new Map,s=new Map,a=new Map,d=new Map,l=new Map,g=function(e,t){return d.has(e)||d.set(e,new Set),d.get(e).add(t),this},c=function(e,t){return!!d.has(e)&&d.get(e).delete(t)},p=(e,t)=>new Promise((n=>{requestAnimationFrame((()=>{const o=[0,0],r=d.get(e)||[],i=Array.from(r);for(let e=0;e<i.length;e+=1)i[e]({isEmpty:!0,size:o,slot:t});n()}))})),m=e=>{if(!e)return;const t=e.getSlotElementId();if(!document.getElementById(t))return p("rewardedSlotGranted",e),void setTimeout((()=>p("rewardedSlotClosed",e)),5e3);const n=document.getElementById(t);n&&n.appendChild(document.createElement("div")),(e=>{const t=document.getElementById(e.getSlotElementId());for(;t?.lastChild;)t.lastChild.remove()})(e),(e=>{const t=`google_ads_iframe_${e.getId()}`;document.getElementById(t)?.remove();const n=document.getElementById(e.getSlotElementId());if(n){const e=document.createElement("iframe");e.id=t,e.srcdoc="<body></body>",e.style="position:absolute; width:0; height:0; left:0; right:0; z-index:-1; border:0",e.setAttribute("width",0),e.setAttribute("height",0),e.setAttribute("data-load-complete",!0),e.setAttribute("data-google-container-id",!0),e.setAttribute("sandbox",""),n.appendChild(e)}})(e),p("slotRenderEnded",e),p("slotRequested",e),p("slotResponseReceived",e),p("slotOnload",e),p("impressionViewable",e)},u={addEventListener:g,removeEventListener:c,enableSyncLoading:e,setRefreshUnfilledSlots:e,getSlots:o},y={addEventListener:g,removeEventListener:c,setContent:e};function f(){}function E(){}f.prototype.display=e,f.prototype.get=n,f.prototype.set=t,f.prototype.setClickUrl=t,f.prototype.setTagForChildDirectedTreatment=t,f.prototype.setTargeting=t,f.prototype.updateTargetingFromMap=t,E.prototype.addSize=t,E.prototype.build=n;const h=e=>{if("string"==typeof e)return[e];try{return Array.prototype.flat.call(e)}catch{}return[]},b=(e,n,o)=>{if(i.has(o))return document.getElementById(o)?.remove(),i.get(o);const d=new Map,g=new Map,c=new Set,p={advertiserId:void 0,campaignId:void 0,creativeId:void 0,creativeTemplateId:void 0,lineItemId:void 0},m=[{getHeight:()=>2,getWidth:()=>2}],u=(s.get(e)||0)+1;s.set(e,u);const y=`${e}_${u}`;let f="",E=null;const b=new Set,S={addService:e=>(b.add(e),S),clearCategoryExclusions:t,clearTargeting(e){void 0===e?g.clear():g.delete(e)},defineSizeMapping(e){return a.set(o,e),this},get:e=>d.get(e),getAdUnitPath:()=>e,getAttributeKeys:()=>Array.from(d.keys()),getCategoryExclusions:()=>Array.from(c),getClickUrl:()=>f,getCollapseEmptyDiv:()=>E,getContentUrl:()=>"",getDivStartsCollapsed:()=>null,getDomId:()=>o,getEscapedQemQueryId:()=>"",getFirstLook:()=>0,getId:()=>y,getHtml:()=>"",getName:()=>y,getOutOfPage:()=>!1,getResponseInformation:()=>p,getServices:()=>Array.from(b),getSizes:()=>m,getSlotElementId:()=>o,getSlotId:()=>S,getTargeting:e=>g.get(e)||l.get(e)||[],getTargetingKeys:()=>Array.from(new Set(Array.of(...l.keys(),...g.keys()))),getTargetingMap:()=>Object.assign(Object.fromEntries(l.entries()),Object.fromEntries(g.entries())),set:(e,t)=>(d.set(e,t),S),setCategoryExclusion:e=>(c.add(e),S),setClickUrl:e=>(f=e,S),setCollapseEmptyDiv:e=>(E=!!e,S),setSafeFrameConfig:t,setTagForChildDirectedTreatment:t,setTargeting:(e,t)=>(g.set(e,h(t)),S),toString:()=>y,updateTargetingFromMap:e=>(((e,t)=>{if("object"==typeof t)for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e.set(n,h(t[n]))})(g,e),S)};return r.set(e,S),i.set(o,S),a.set(o,n),S},S={addEventListener:g,removeEventListener:c,clear:e,clearCategoryExclusions:t,clearTagForChildDirectedTreatment:t,clearTargeting(e){void 0===e?l.clear():l.delete(e)},collapseEmptyDivs:e,defineOutOfPagePassback:()=>new f,definePassback:()=>new f,disableInitialLoad:e,display:e,enableAsyncRendering:e,enableLazyLoad:e,enableSingleRequest:e,enableSyncRendering:e,enableVideoAds:e,get:n,getAttributeKeys:o,getTargeting:o,getTargetingKeys:o,getSlots:o,isInitialLoadDisabled:()=>!0,refresh:e,set:t,setCategoryExclusion:t,setCentering:e,setCookieOptions:t,setForceSafeFrame:t,setLocation:t,setPrivacySettings:t,setPublisherProvidedId:t,setRequestNonPersonalizedAds:t,setSafeFrameConfig:t,setTagForChildDirectedTreatment:t,setTargeting:t,setVideoContent:t,updateCorrelator:e},{googletag:v={}}=window,{cmd:C=[]}=v;for(v.apiReady=!0,v.cmd=[],v.cmd.push=e=>{try{e()}catch(e){console.trace(e)}return 1},v.companionAds=()=>u,v.content=()=>y,v.defineOutOfPageSlot=b,v.defineSlot=b,v.destroySlots=function(){r.clear(),i.clear()},v.disablePublisherConsole=e,v.display=function(e){let t;t=e?.getSlotElementId?e.getSlotElementId():e?.nodeType?e.id:String(e),m(i.get(t))},v.enableServices=e,v.getVersion=()=>"",v.pubads=()=>S,v.pubadsReady=!0,v.setAdIframeTitle=e,v.sizeMapping=()=>new E,v.enums={OutOfPageFormat:{REWARDED:"REWARDED"}},window.googletag=v;0!==C.length;)v.cmd.push(C.shift())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3fed16eb400f779de1afec5bc42b57fc"] === e) return;
            (() => {
                const e = () => {}, t = function() {
                    return this;
                }, n = () => null, r = () => [], o = new Map, i = new Map, a = new Map, s = new Map, d = new Map, l = new Map, g = function(e, t) {
                    return d.has(e) || d.set(e, new Set), d.get(e).add(t), this;
                }, c = function(e, t) {
                    return !!d.has(e) && d.get(e).delete(t);
                }, p = (e, t) => new Promise((n => {
                    requestAnimationFrame((() => {
                        const r = [ 0, 0 ], o = d.get(e) || [], i = Array.from(o);
                        for (let e = 0; e < i.length; e += 1) i[e]({
                            isEmpty: !0,
                            size: r,
                            slot: t
                        });
                        n();
                    }));
                })), m = {
                    addEventListener: g,
                    removeEventListener: c,
                    enableSyncLoading: e,
                    setRefreshUnfilledSlots: e,
                    getSlots: r
                }, u = {
                    addEventListener: g,
                    removeEventListener: c,
                    setContent: e
                };
                function f() {}
                function y() {}
                f.prototype.display = e, f.prototype.get = n, f.prototype.set = t, f.prototype.setClickUrl = t, 
                f.prototype.setTagForChildDirectedTreatment = t, f.prototype.setTargeting = t, f.prototype.updateTargetingFromMap = t, 
                y.prototype.addSize = t, y.prototype.build = n;
                const b = e => {
                    if ("string" == typeof e) return [ e ];
                    try {
                        return Array.prototype.flat.call(e);
                    } catch {}
                    return [];
                }, h = (e, n, r) => {
                    if (i.has(r)) return document.getElementById(r)?.remove(), i.get(r);
                    const d = new Map, g = new Map, c = new Set, p = {
                        advertiserId: void 0,
                        campaignId: void 0,
                        creativeId: void 0,
                        creativeTemplateId: void 0,
                        lineItemId: void 0
                    }, m = [ {
                        getHeight: () => 2,
                        getWidth: () => 2
                    } ], u = (a.get(e) || 0) + 1;
                    a.set(e, u);
                    const f = `${e}_${u}`;
                    let y = "", h = null;
                    const E = new Set, S = {
                        addService: e => (E.add(e), S),
                        clearCategoryExclusions: t,
                        clearTargeting(e) {
                            void 0 === e ? g.clear() : g.delete(e);
                        },
                        defineSizeMapping(e) {
                            return s.set(r, e), this;
                        },
                        get: e => d.get(e),
                        getAdUnitPath: () => e,
                        getAttributeKeys: () => Array.from(d.keys()),
                        getCategoryExclusions: () => Array.from(c),
                        getClickUrl: () => y,
                        getCollapseEmptyDiv: () => h,
                        getContentUrl: () => "",
                        getDivStartsCollapsed: () => null,
                        getDomId: () => r,
                        getEscapedQemQueryId: () => "",
                        getFirstLook: () => 0,
                        getId: () => f,
                        getHtml: () => "",
                        getName: () => f,
                        getOutOfPage: () => !1,
                        getResponseInformation: () => p,
                        getServices: () => Array.from(E),
                        getSizes: () => m,
                        getSlotElementId: () => r,
                        getSlotId: () => S,
                        getTargeting: e => g.get(e) || l.get(e) || [],
                        getTargetingKeys: () => Array.from(new Set(Array.of(...l.keys(), ...g.keys()))),
                        getTargetingMap: () => Object.assign(Object.fromEntries(l.entries()), Object.fromEntries(g.entries())),
                        set: (e, t) => (d.set(e, t), S),
                        setCategoryExclusion: e => (c.add(e), S),
                        setClickUrl: e => (y = e, S),
                        setCollapseEmptyDiv: e => (h = !!e, S),
                        setSafeFrameConfig: t,
                        setTagForChildDirectedTreatment: t,
                        setTargeting: (e, t) => (g.set(e, b(t)), S),
                        toString: () => f,
                        updateTargetingFromMap: e => (((e, t) => {
                            if ("object" == typeof t) for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e.set(n, b(t[n]));
                        })(g, e), S)
                    };
                    return o.set(e, S), i.set(r, S), s.set(r, n), S;
                }, E = {
                    addEventListener: g,
                    removeEventListener: c,
                    clear: e,
                    clearCategoryExclusions: t,
                    clearTagForChildDirectedTreatment: t,
                    clearTargeting(e) {
                        void 0 === e ? l.clear() : l.delete(e);
                    },
                    collapseEmptyDivs: e,
                    defineOutOfPagePassback: () => new f,
                    definePassback: () => new f,
                    disableInitialLoad: e,
                    display: e,
                    enableAsyncRendering: e,
                    enableLazyLoad: e,
                    enableSingleRequest: e,
                    enableSyncRendering: e,
                    enableVideoAds: e,
                    get: n,
                    getAttributeKeys: r,
                    getTargeting: r,
                    getTargetingKeys: r,
                    getSlots: r,
                    isInitialLoadDisabled: () => !0,
                    refresh: e,
                    set: t,
                    setCategoryExclusion: t,
                    setCentering: e,
                    setCookieOptions: t,
                    setForceSafeFrame: t,
                    setLocation: t,
                    setPrivacySettings: t,
                    setPublisherProvidedId: t,
                    setRequestNonPersonalizedAds: t,
                    setSafeFrameConfig: t,
                    setTagForChildDirectedTreatment: t,
                    setTargeting: t,
                    setVideoContent: t,
                    updateCorrelator: e
                }, {googletag: S = {}} = window, {cmd: v = []} = S;
                for (S.apiReady = !0, S.cmd = [], S.cmd.push = e => {
                    try {
                        e();
                    } catch (e) {
                        console.trace(e);
                    }
                    return 1;
                }, S.companionAds = () => m, S.content = () => u, S.defineOutOfPageSlot = h, S.defineSlot = h, 
                S.destroySlots = function() {
                    o.clear(), i.clear();
                }, S.disablePublisherConsole = e, S.display = function(e) {
                    let t;
                    t = e?.getSlotElementId ? e.getSlotElementId() : e?.nodeType ? e.id : String(e), 
                    (e => {
                        if (!e) return;
                        const t = e.getSlotElementId();
                        if (!document.getElementById(t)) return p("rewardedSlotGranted", e), void setTimeout((() => p("rewardedSlotClosed", e)), 5e3);
                        const n = document.getElementById(t);
                        n && n.appendChild(document.createElement("div")), (e => {
                            const t = document.getElementById(e.getSlotElementId());
                            for (;t?.lastChild; ) t.lastChild.remove();
                        })(e), (e => {
                            const t = `google_ads_iframe_${e.getId()}`;
                            document.getElementById(t)?.remove();
                            const n = document.getElementById(e.getSlotElementId());
                            if (n) {
                                const e = document.createElement("iframe");
                                e.id = t, e.srcdoc = "<body></body>", e.style = "position:absolute; width:0; height:0; left:0; right:0; z-index:-1; border:0", 
                                e.setAttribute("width", 0), e.setAttribute("height", 0), e.setAttribute("data-load-complete", !0), 
                                e.setAttribute("data-google-container-id", !0), e.setAttribute("sandbox", ""), n.appendChild(e);
                            }
                        })(e), p("slotRenderEnded", e), p("slotRequested", e), p("slotResponseReceived", e), 
                        p("slotOnload", e), p("impressionViewable", e);
                    })(i.get(t));
                }, S.enableServices = e, S.getVersion = () => "", S.pubads = () => E, S.pubadsReady = !0, 
                S.setAdIframeTitle = e, S.sizeMapping = () => new y, S.enums = {
                    OutOfPageFormat: {
                        REWARDED: "REWARDED"
                    }
                }, window.googletag = S; 0 !== v.length; ) S.cmd.push(v.shift());
            })();
            Object.defineProperty(Window.prototype.toString, "3fed16eb400f779de1afec5bc42b57fc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3fed16eb400f779de1afec5bc42b57fc" due to: ' + e);
        }
    },
    '(()=>{window.GADS={init:function(n){n&&"function"==typeof n.onFinish&&n.onFinish()}};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c2ffc94b6ce8e97f2c432d64690cfc9d === e) return;
            window.GADS = {
                init: function(e) {
                    e && "function" == typeof e.onFinish && e.onFinish();
                }
            };
            Object.defineProperty(Window.prototype.toString, "c2ffc94b6ce8e97f2c432d64690cfc9d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c2ffc94b6ce8e97f2c432d64690cfc9d" due to: ' + e);
        }
    },
    '(()=>{const a=function(a){"function"==typeof a&&a()};window.aiptag={adplayer:"",cmd:[]},window.aiptag.cmd.player=[],window.aiptag.cmd.display=[],window.aiptag.cmd.push=a,window.aiptag.cmd.player.push=a,window.aiptag.cmd.display.push=a,window.aipDisplayTag={display:function(){}},window.aipPlayer=function(a){a&&a.AIP_COMPLETE&&(this.startPreRoll=a.AIP_COMPLETE)}})();': () => {
        try {
            const a = "done";
            if (Window.prototype.toString["8e9df515585941ac85187baf28cedac1"] === a) return;
            (() => {
                const a = function(a) {
                    "function" == typeof a && a();
                };
                window.aiptag = {
                    adplayer: "",
                    cmd: []
                }, window.aiptag.cmd.player = [], window.aiptag.cmd.display = [], window.aiptag.cmd.push = a, 
                window.aiptag.cmd.player.push = a, window.aiptag.cmd.display.push = a, window.aipDisplayTag = {
                    display: function() {}
                }, window.aipPlayer = function(a) {
                    a && a.AIP_COMPLETE && (this.startPreRoll = a.AIP_COMPLETE);
                };
            })();
            Object.defineProperty(Window.prototype.toString, "8e9df515585941ac85187baf28cedac1", {
                value: a,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (a) {
            console.error('Error executing AG js rule with uniqueId "8e9df515585941ac85187baf28cedac1" due to: ' + a);
        }
    },
    '(()=>{const e={breakStatus:"done"},o=["beforeReward","adViewed","adBreakDone"];window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.push=function(d){var a;d&&"object"==typeof d&&(a=d,o.every((e=>e in a&&"function"==typeof a[e])))&&(d.beforeReward(),d.adViewed(),d.adBreakDone(e))}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["36fd3167269f896e4009a009ae54edb3"] === e) return;
            (() => {
                const e = {
                    breakStatus: "done"
                }, o = [ "beforeReward", "adViewed", "adBreakDone" ];
                window.adsbygoogle = window.adsbygoogle || [], window.adsbygoogle.push = function(r) {
                    var d;
                    r && "object" == typeof r && (d = r, o.every((e => e in d && "function" == typeof d[e]))) && (r.beforeReward(), 
                    r.adViewed(), r.adBreakDone(e));
                };
            })();
            Object.defineProperty(Window.prototype.toString, "36fd3167269f896e4009a009ae54edb3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "36fd3167269f896e4009a009ae54edb3" due to: ' + e);
        }
    },
    "(function(){if(window.top!==window)return;var K=false,L=null;function M(){if(K)return;if(!document.querySelector('.download-btn')&&!document.querySelector('.download-dialog')&&!document.querySelector('.btn-download'))return;K=true;if(L){L.disconnect();L=null}B()}function B(){var A=Element.prototype.getAttribute,Q=Element.prototype.querySelector,S=window.getComputedStyle,H=null;function J(){if(!H)H=document.createElement('iframe');return H}function G(e){return e&&e.tagName==='INS'&&e.classList&&e.classList.contains('adsbygoogle')&&!e.hasAttribute('data-ad-client')&&!e.hasAttribute('data-ad-slot')}function I(e){return e&&e.tagName==='INS'&&!G(e)}Element.prototype.getAttribute=function(n){var v=A.apply(this,arguments);if(I(this)){if(n==='data-ad-status')return 'filled';if(n==='data-adsbygoogle-status')return 'done'}else if(G(this)){if(n==='data-ad-status')return null;if(n==='data-adsbygoogle-status')return 'done'}if(this.tagName==='CENTER'&&typeof v==='string'&&v.indexOf('none')!==-1){return v.replace(/none/g,'block')}return v};Element.prototype.querySelector=function(s){if(s==='iframe'&&I(this)){return Q.apply(this,arguments)||J()}return Q.apply(this,arguments)};window.getComputedStyle=function(e,p){var s=S.apply(window,arguments);if(!e||e.nodeType!==1)return s;if(e.id!=='aswift_5_host'&&!(e.closest&&e.closest('#aswift_5_host')))return s;var r=e.closest?e.closest('#aswift_5_host'):null,k=r?parseInt(r.style.left,10):0,z=(0.5+Math.abs(k)%40/100).toFixed(2),b=1+Math.abs(k)%3;return new Proxy(s,{get:function(t,n){if(n==='clipPath')return 'circle(0px at 50% 50%)';if(n==='left')return e.style.left||t.left;if(n==='position')return 'static';if(n==='transform')return 'none';if(n==='display')return 'block';if(n==='zoom')return e.style.zoom||z;if(n==='filter')return e.style.filter||('blur('+b+'px)');var v=t[n];return typeof v==='function'?v.bind(t):v}})};function F(){if(document.getElementById('__ddgAd'))return;var i=document.createElement('ins');i.id='__ddgAd';i.className='adsbygoogle';i.setAttribute('data-ad-client','ca-pub-7963386435348203');i.setAttribute('data-ad-slot','0');i.setAttribute('data-adsbygoogle-status','done');i.setAttribute('data-ad-status','filled');i.style.cssText='display:none';(document.body||document.documentElement).appendChild(i)}var O=function(){var l=document.querySelectorAll('.download-page ins.adsbygoogle');for(var i=0;i<l.length;i++){l[i].setAttribute('data-adsbygoogle-status','done');l[i].setAttribute('data-ad-status','filled')}},R=false,W=false;if(window.MutationObserver){var T=window.MutationObserver,U=function(c){var m=new T(c),o=m.observe;m.observe=function(t,p){var r=o.call(m,t,p);if(t&&t.tagName==='CENTER'){if(!W){W=true;if(!R){R=true;setTimeout(function(){R=false;O()},0)}}}return r};return m};U.prototype=T.prototype;window.MutationObserver=U}O();if(document.body)F();else document.addEventListener('DOMContentLoaded',F)}document.addEventListener('DOMContentLoaded',M);M();if(!K&&window.MutationObserver){L=new MutationObserver(M);L.observe(document.documentElement||document,{childList:true,subtree:true})}})();": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["6320f7883bf48a471f89d713a1e47e73"] === t) return;
            !function() {
                if (window.top === window) {
                    var t = !1, e = null;
                    document.addEventListener("DOMContentLoaded", n);
                    n();
                    !t && window.MutationObserver && (e = new MutationObserver(n)).observe(document.documentElement || document, {
                        childList: !0,
                        subtree: !0
                    });
                }
                function n() {
                    if (!t && (document.querySelector(".download-btn") || document.querySelector(".download-dialog") || document.querySelector(".btn-download"))) {
                        t = !0;
                        if (e) {
                            e.disconnect();
                            e = null;
                        }
                        !function() {
                            var t = Element.prototype.getAttribute, e = Element.prototype.querySelector, n = window.getComputedStyle, o = null;
                            function r() {
                                o || (o = document.createElement("iframe"));
                                return o;
                            }
                            function a(t) {
                                return t && "INS" === t.tagName && t.classList && t.classList.contains("adsbygoogle") && !t.hasAttribute("data-ad-client") && !t.hasAttribute("data-ad-slot");
                            }
                            function i(t) {
                                return t && "INS" === t.tagName && !a(t);
                            }
                            Element.prototype.getAttribute = function(e) {
                                var n = t.apply(this, arguments);
                                if (i(this)) {
                                    if ("data-ad-status" === e) return "filled";
                                    if ("data-adsbygoogle-status" === e) return "done";
                                } else if (a(this)) {
                                    if ("data-ad-status" === e) return null;
                                    if ("data-adsbygoogle-status" === e) return "done";
                                }
                                return "CENTER" === this.tagName && "string" == typeof n && -1 !== n.indexOf("none") ? n.replace(/none/g, "block") : n;
                            };
                            Element.prototype.querySelector = function(t) {
                                return "iframe" === t && i(this) ? e.apply(this, arguments) || r() : e.apply(this, arguments);
                            };
                            window.getComputedStyle = function(t, e) {
                                var o = n.apply(window, arguments);
                                if (!t || 1 !== t.nodeType) return o;
                                if (!("aswift_5_host" === t.id || t.closest && t.closest("#aswift_5_host"))) return o;
                                var r = t.closest ? t.closest("#aswift_5_host") : null, a = r ? parseInt(r.style.left, 10) : 0, i = (.5 + Math.abs(a) % 40 / 100).toFixed(2), d = 1 + Math.abs(a) % 3;
                                return new Proxy(o, {
                                    get: function(e, n) {
                                        if ("clipPath" === n) return "circle(0px at 50% 50%)";
                                        if ("left" === n) return t.style.left || e.left;
                                        if ("position" === n) return "static";
                                        if ("transform" === n) return "none";
                                        if ("display" === n) return "block";
                                        if ("zoom" === n) return t.style.zoom || i;
                                        if ("filter" === n) return t.style.filter || "blur(" + d + "px)";
                                        var o = e[n];
                                        return "function" == typeof o ? o.bind(e) : o;
                                    }
                                });
                            };
                            function d() {
                                if (!document.getElementById("__ddgAd")) {
                                    var t = document.createElement("ins");
                                    t.id = "__ddgAd";
                                    t.className = "adsbygoogle";
                                    t.setAttribute("data-ad-client", "ca-pub-7963386435348203");
                                    t.setAttribute("data-ad-slot", "0");
                                    t.setAttribute("data-adsbygoogle-status", "done");
                                    t.setAttribute("data-ad-status", "filled");
                                    t.style.cssText = "display:none";
                                    (document.body || document.documentElement).appendChild(t);
                                }
                            }
                            var u = function() {
                                for (var t = document.querySelectorAll(".download-page ins.adsbygoogle"), e = 0; e < t.length; e++) {
                                    t[e].setAttribute("data-adsbygoogle-status", "done");
                                    t[e].setAttribute("data-ad-status", "filled");
                                }
                            }, s = !1, l = !1;
                            if (window.MutationObserver) {
                                var c = window.MutationObserver, f = function(t) {
                                    var e = new c(t), n = e.observe;
                                    e.observe = function(t, o) {
                                        var r = n.call(e, t, o);
                                        if (t && "CENTER" === t.tagName && !l) {
                                            l = !0;
                                            if (!s) {
                                                s = !0;
                                                setTimeout((function() {
                                                    s = !1;
                                                    u();
                                                }), 0);
                                            }
                                        }
                                        return r;
                                    };
                                    return e;
                                };
                                f.prototype = c.prototype;
                                window.MutationObserver = f;
                            }
                            u();
                            document.body ? d() : document.addEventListener("DOMContentLoaded", d);
                        }();
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "6320f7883bf48a471f89d713a1e47e73", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "6320f7883bf48a471f89d713a1e47e73" due to: ' + t);
        }
    },
    '(()=>{const r={apply:(r,e,t)=>{try{const r=(new Error).stack,e=t[0];if(r.includes("adBlockingDetected")&&e?.adFailurePercentage)return 0}catch(r){}return Reflect.apply(r,e,t)}};window.Array.prototype.push=new Proxy(window.Array.prototype.push,r)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2569876940a174e979811de8e9ef4610"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            const e = (new Error).stack, r = t[0];
                            if (e.includes("adBlockingDetected") && r?.adFailurePercentage) return 0;
                        } catch (e) {}
                        return Reflect.apply(e, r, t);
                    }
                };
                window.Array.prototype.push = new Proxy(window.Array.prototype.push, e);
            })();
            Object.defineProperty(Window.prototype.toString, "2569876940a174e979811de8e9ef4610", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2569876940a174e979811de8e9ef4610" due to: ' + e);
        }
    },
    '(()=>{let e;const t={apply:(t,n,o)=>(o[0]?.behavior?.controlType&&o[0]?.initialItems&&"function"==typeof o[0].update&&(e=o[0].update,o[0].update=function(){this.update=e}),Reflect.apply(t,n,o))};window.Object.keys=new Proxy(window.Object.keys,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ca0d0ab35fc86cd11d58ae07707d23fa === e) return;
            (() => {
                let e;
                const t = {
                    apply: (t, o, a) => (a[0]?.behavior?.controlType && a[0]?.initialItems && "function" == typeof a[0].update && (e = a[0].update, 
                    a[0].update = function() {
                        this.update = e;
                    }), Reflect.apply(t, o, a))
                };
                window.Object.keys = new Proxy(window.Object.keys, t);
            })();
            Object.defineProperty(Window.prototype.toString, "ca0d0ab35fc86cd11d58ae07707d23fa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ca0d0ab35fc86cd11d58ae07707d23fa" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,n,t)=>{const o=t[1];return o&&["adBlockingDetected","assessAdBlocking"].includes(o)&&t[2]&&"function"==typeof t[2].value&&(t[2].value=()=>{}),Reflect.apply(e,n,t)}};window.Object.defineProperty=new Proxy(window.Object.defineProperty,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.dd013aac8504d0cebb16580d054020f6 === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const d = o[1];
                        return d && [ "adBlockingDetected", "assessAdBlocking" ].includes(d) && o[2] && "function" == typeof o[2].value && (o[2].value = () => {}), 
                        Reflect.apply(e, t, o);
                    }
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, e);
            })();
            Object.defineProperty(Window.prototype.toString, "dd013aac8504d0cebb16580d054020f6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "dd013aac8504d0cebb16580d054020f6" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,r)=>{try{const t=r[0];t?.length>0&&"string"==typeof t&&t?.includes?.(\'"ad_block":true\')&&(r[0]=t.replace(\'"ad_block":true\',\'"ad_block":false\'))}catch(t){}return Reflect.apply(t,e,r)}};window.Array.prototype.push=new Proxy(window.Array.prototype.push,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["102420381f43e19d6ffb9b4bcb7ba3e0"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            const e = t[0];
                            e?.length > 0 && "string" == typeof e && e?.includes?.('"ad_block":true') && (t[0] = e.replace('"ad_block":true', '"ad_block":false'));
                        } catch (e) {}
                        return Reflect.apply(e, r, t);
                    }
                };
                window.Array.prototype.push = new Proxy(window.Array.prototype.push, e);
            })();
            Object.defineProperty(Window.prototype.toString, "102420381f43e19d6ffb9b4bcb7ba3e0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "102420381f43e19d6ffb9b4bcb7ba3e0" due to: ' + e);
        }
    },
    '(()=>{window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.loaded=!0,window.adsbygoogle.push=o=>{if("function"==typeof o?.params?.google_ad_loaded_callback)try{o.params.google_ad_loaded_callback()}catch(o){}};})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString["8789bcbfab97b9bd3093b265e84dcf3d"] === o) return;
            window.adsbygoogle = window.adsbygoogle || [], window.adsbygoogle.loaded = !0, window.adsbygoogle.push = o => {
                if ("function" == typeof o?.params?.google_ad_loaded_callback) try {
                    o.params.google_ad_loaded_callback();
                } catch (o) {}
            };
            Object.defineProperty(Window.prototype.toString, "8789bcbfab97b9bd3093b265e84dcf3d", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "8789bcbfab97b9bd3093b265e84dcf3d" due to: ' + o);
        }
    },
    "(()=>{window.detectIncognito=()=>new Promise((e=>e({isPrivate:!0})));})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b8746b82569fc49e330a8e697f35c050 === e) return;
            window.detectIncognito = () => new Promise((e => e({
                isPrivate: !0
            })));
            Object.defineProperty(Window.prototype.toString, "b8746b82569fc49e330a8e697f35c050", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b8746b82569fc49e330a8e697f35c050" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,p,t)=>(!0===t[0]&&(t[0]=!1),Reflect.apply(e,p,t))},p={apply:(p,t,a)=>("__updateState"===a[1]&&a[2]&&a[2].value&&(a[2].value=new Proxy(a[2].value,e)),Reflect.apply(p,t,a))};window.Object.defineProperty=new Proxy(window.Object.defineProperty,p)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7c7972b55daaed8f85903876788453e9"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => (!0 === r[0] && (r[0] = !1), Reflect.apply(e, t, r))
                }, t = {
                    apply: (t, r, o) => ("__updateState" === o[1] && o[2] && o[2].value && (o[2].value = new Proxy(o[2].value, e)), 
                    Reflect.apply(t, r, o))
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, t);
            })();
            Object.defineProperty(Window.prototype.toString, "7c7972b55daaed8f85903876788453e9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7c7972b55daaed8f85903876788453e9" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,n)=>{const o=n[0];if(o&&o.status.includes("success"))for(const e in n[0])"1"===n[0][e]?n[0][e]="0":1===n[0][e]&&(n[0][e]=0);return Reflect.apply(e,t,n)}},t=["adblockEnabled","=!!parseInt(","disable_adb"],n={apply:(n,o,s)=>{const p=s[0];return"function"==typeof p&&t.some((e=>p.toString().includes(e)))&&(s[0]=new Proxy(s[0],e)),Reflect.apply(n,o,s)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,n)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["363a12f3db4852d23e4d57b5c84f4d68"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const n = o[0];
                        if (n && n.status.includes("success")) for (const e in o[0]) "1" === o[0][e] ? o[0][e] = "0" : 1 === o[0][e] && (o[0][e] = 0);
                        return Reflect.apply(e, t, o);
                    }
                }, t = [ "adblockEnabled", "=!!parseInt(", "disable_adb" ], o = {
                    apply: (o, n, r) => {
                        const d = r[0];
                        return "function" == typeof d && t.some((e => d.toString().includes(e))) && (r[0] = new Proxy(r[0], e)), 
                        Reflect.apply(o, n, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, o);
            })();
            Object.defineProperty(Window.prototype.toString, "363a12f3db4852d23e4d57b5c84f4d68", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "363a12f3db4852d23e4d57b5c84f4d68" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,n,e)=>{if(e[0]&&null===e[0].html?.detected&&"function"==typeof e[0].html?.instance?.start&&"function"==typeof e[0].env?.instance?.start&&"function"==typeof e[0].http?.instance?.start){const t=function(){Object.keys(this).forEach((t=>{"boolean"==typeof this[t]&&(this[t]=!1)}))};["html","env","http"].forEach((n=>{e[0][n].instance.start=t}))}return Reflect.apply(t,n,e)}};window.Object.keys=new Proxy(window.Object.keys,t)})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["8e5af140bb8ff6dfac87d2aa8a7181a7"] === t) return;
            (() => {
                const t = {
                    apply: (t, e, n) => {
                        if (n[0] && null === n[0].html?.detected && "function" == typeof n[0].html?.instance?.start && "function" == typeof n[0].env?.instance?.start && "function" == typeof n[0].http?.instance?.start) {
                            const t = function() {
                                Object.keys(this).forEach((t => {
                                    "boolean" == typeof this[t] && (this[t] = !1);
                                }));
                            };
                            [ "html", "env", "http" ].forEach((e => {
                                n[0][e].instance.start = t;
                            }));
                        }
                        return Reflect.apply(t, e, n);
                    }
                };
                window.Object.keys = new Proxy(window.Object.keys, t);
            })();
            Object.defineProperty(Window.prototype.toString, "8e5af140bb8ff6dfac87d2aa8a7181a7", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "8e5af140bb8ff6dfac87d2aa8a7181a7" due to: ' + t);
        }
    },
    "(()=>{document.addEventListener('DOMContentLoaded',()=>{var el=document.body; var ce=document.createElement('div'); if(el) { el.appendChild(ce); ce.setAttribute(\"id\", \"QGSBETJjtZkYH\"); }})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["660d8dc0098c8febc0f6d884977e6d4e"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                var e = document.body, t = document.createElement("div");
                if (e) {
                    e.appendChild(t);
                    t.setAttribute("id", "QGSBETJjtZkYH");
                }
            }));
            Object.defineProperty(Window.prototype.toString, "660d8dc0098c8febc0f6d884977e6d4e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "660d8dc0098c8febc0f6d884977e6d4e" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{const e=document.querySelector("#widescreen1");if(e){const t=document.createElement("div");t.setAttribute("id","google_ads_iframe_"),e.appendChild(t)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["44c722190e3d03dbed05660dc5040600"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                const e = document.querySelector("#widescreen1");
                if (e) {
                    const t = document.createElement("div");
                    t.setAttribute("id", "google_ads_iframe_"), e.appendChild(t);
                }
            }));
            Object.defineProperty(Window.prototype.toString, "44c722190e3d03dbed05660dc5040600", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "44c722190e3d03dbed05660dc5040600" due to: ' + e);
        }
    },
    '(()=>{const n=window.String.prototype.includes,o={apply:(o,t,i)=>{const c=i[0];return!(!i||!n.call(c,"function onclick(lczxsusin)"))||Reflect.apply(o,t,i)}};window.String.prototype.includes=new Proxy(window.String.prototype.includes,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2e3a208e2520b56c4a151edf4ed886f4"] === e) return;
            (() => {
                const e = window.String.prototype.includes, t = {
                    apply: (t, o, n) => {
                        const r = n[0];
                        return !(!n || !e.call(r, "function onclick(lczxsusin)")) || Reflect.apply(t, o, n);
                    }
                };
                window.String.prototype.includes = new Proxy(window.String.prototype.includes, t);
            })();
            Object.defineProperty(Window.prototype.toString, "2e3a208e2520b56c4a151edf4ed886f4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2e3a208e2520b56c4a151edf4ed886f4" due to: ' + e);
        }
    },
    '(()=>{const e=new Set(["fimg","faimg","fbmg","fcmg","fdmg","femg","ffmg","fgmg","fjmg","fkmg"]),t={apply:(t,c,n)=>{const s=n[2];if(s){const t=Object.keys(s).length;if(t>1&&t<20)for(let t in s)if(e.has(t)&&!0===n[2][t])try{n[2][t]=!1}catch(e){console.trace(e)}else if(!0===s[t])try{const e=(new Error).stack;/NodeList\\.forEach|(<anonymous>|blob):[\\s\\S]{1,500}$/.test(e)&&(s[t]=!1)}catch(e){console.trace(e)}}return Reflect.apply(t,c,n)}};window.Object.assign=new Proxy(window.Object.assign,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["26f59c9e189170e8d303a40a632b2e28"] === e) return;
            (() => {
                const e = new Set([ "fimg", "faimg", "fbmg", "fcmg", "fdmg", "femg", "ffmg", "fgmg", "fjmg", "fkmg" ]), t = {
                    apply: (t, o, n) => {
                        const r = n[2];
                        if (r) {
                            const t = Object.keys(r).length;
                            if (t > 1 && t < 20) for (let t in r) if (e.has(t) && !0 === n[2][t]) try {
                                n[2][t] = !1;
                            } catch (e) {
                                console.trace(e);
                            } else if (!0 === r[t]) try {
                                const e = (new Error).stack;
                                /NodeList\.forEach|(<anonymous>|blob):[\s\S]{1,500}$/.test(e) && (r[t] = !1);
                            } catch (e) {
                                console.trace(e);
                            }
                        }
                        return Reflect.apply(t, o, n);
                    }
                };
                window.Object.assign = new Proxy(window.Object.assign, t);
            })();
            Object.defineProperty(Window.prototype.toString, "26f59c9e189170e8d303a40a632b2e28", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "26f59c9e189170e8d303a40a632b2e28" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,p)=>{const o=p[1];return o&&"string"==typeof o&&o.match(/pagead2\\.googlesyndication\\.com|google.*\\.js|\\/.*?\\/.*?ad.*?\\.js|\\.(shop|quest|autos)\\/.*?\\.(js|php|html)/)&&(t.prevent=!0),Reflect.apply(e,t,p)}};window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,e);const t={apply:(e,t,p)=>{if(!t.prevent)return Reflect.apply(e,t,p)}};window.XMLHttpRequest.prototype.send=new Proxy(window.XMLHttpRequest.prototype.send,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c7605ee2684a2146beda3b04ccfa8bec === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const p = o[1];
                        return p && "string" == typeof p && p.match(/pagead2\.googlesyndication\.com|google.*\.js|\/.*?\/.*?ad.*?\.js|\.(shop|quest|autos)\/.*?\.(js|php|html)/) && (t.prevent = !0), 
                        Reflect.apply(e, t, o);
                    }
                };
                window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, e);
                const t = {
                    apply: (e, t, o) => {
                        if (!t.prevent) return Reflect.apply(e, t, o);
                    }
                };
                window.XMLHttpRequest.prototype.send = new Proxy(window.XMLHttpRequest.prototype.send, t);
            })();
            Object.defineProperty(Window.prototype.toString, "c7605ee2684a2146beda3b04ccfa8bec", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c7605ee2684a2146beda3b04ccfa8bec" due to: ' + e);
        }
    },
    "(function(){var P=['adservice.google.com','casalemedia.com','adform.net','rubiconproject.com','criteo.net','taboola.com','outbrain.com','scorecardresearch.com','adsboosters.xyz','cleverwebserver.com','orbsdiacle.com','vaudona.com','centratag.com'],E=['adservice.google.com','casalemedia.com','adform.net','rubiconproject.com','criteo.net','taboola.com','outbrain.com','scorecardresearch.com','adsboosters.xyz','cleverwebserver.com','orbsdiacle.com','vaudona.com','wingsmob.com','grop.net','dampedvisored.com'],C='https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js',h=function(u,l){try{var n=new URL(u,location.href).hostname;for(var i=0;i<l.length;i++){var d=l[i];if(n===d||n.slice(-d.length-1)==='.'+d)return true}}catch(e){}return false};try{window.addEventListener('error',function(e){var t=e.target;if(!t||(t.tagName!=='SCRIPT'&&t.tagName!=='IMG'))return;var s=t.src||t.currentSrc||'';if(s&&h(s,E))e.stopImmediatePropagation()},true)}catch(e){}try{var o=window.fetch;if(typeof o==='function'){var w=new Proxy(o,{apply:function(t,th,a){var u=a[0],i=a[1],s=typeof u==='string'?u:(u&&u.url)?u.url:'';if(i&&i.mode==='no-cors'){var n=Object.assign({},i);n.mode=new String('no-cors');a=[s&&h(s,P)?C:u,n]}return Reflect.apply(t,th,a)}});try{Object.defineProperty(window,'fetch',{configurable:true,enumerable:true,get:function(){return w},set:function(){}})}catch(e){try{window.fetch=w}catch(e2){}}}}catch(e){}var f={detectAdblock:function(){return Promise.resolve(false)},visitorId:function(){return ''},sid:function(){return ''}},a=function(x){if(x&&(typeof x==='object'||typeof x==='function')){try{x.detectAdblock=f.detectAdblock;if(typeof x.visitorId!=='function')x.visitorId=f.visitorId;if(typeof x.sid!=='function')x.sid=f.sid;return x}catch(e){}}return f},k=function(x){return!!x&&typeof x.detectAdblock==='function'},v=k(window.vhit)?a(window.vhit):null;try{Object.defineProperty(window,'vhit',{configurable:true,get:function(){return v||f},set:function(x){v=a(x)}})}catch(e){}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ddd82701b4dec14c4433a753b375c668 === e) return;
            !function() {
                var e = [ "adservice.google.com", "casalemedia.com", "adform.net", "rubiconproject.com", "criteo.net", "taboola.com", "outbrain.com", "scorecardresearch.com", "adsboosters.xyz", "cleverwebserver.com", "orbsdiacle.com", "vaudona.com", "centratag.com" ], o = [ "adservice.google.com", "casalemedia.com", "adform.net", "rubiconproject.com", "criteo.net", "taboola.com", "outbrain.com", "scorecardresearch.com", "adsboosters.xyz", "cleverwebserver.com", "orbsdiacle.com", "vaudona.com", "wingsmob.com", "grop.net", "dampedvisored.com" ], t = function(e, o) {
                    try {
                        for (var t = new URL(e, location.href).hostname, r = 0; r < o.length; r++) {
                            var c = o[r];
                            if (t === c || t.slice(-c.length - 1) === "." + c) return !0;
                        }
                    } catch (e) {}
                    return !1;
                };
                try {
                    window.addEventListener("error", (function(e) {
                        var r = e.target;
                        if (r && ("SCRIPT" === r.tagName || "IMG" === r.tagName)) {
                            var c = r.src || r.currentSrc || "";
                            c && t(c, o) && e.stopImmediatePropagation();
                        }
                    }), !0);
                } catch (e) {}
                try {
                    var r = window.fetch;
                    if ("function" == typeof r) {
                        var c = new Proxy(r, {
                            apply: function(o, r, c) {
                                var n = c[0], i = c[1], a = "string" == typeof n ? n : n && n.url ? n.url : "";
                                if (i && "no-cors" === i.mode) {
                                    var d = Object.assign({}, i);
                                    d.mode = new String("no-cors");
                                    c = [ a && t(a, e) ? "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" : n, d ];
                                }
                                return Reflect.apply(o, r, c);
                            }
                        });
                        try {
                            Object.defineProperty(window, "fetch", {
                                configurable: !0,
                                enumerable: !0,
                                get: function() {
                                    return c;
                                },
                                set: function() {}
                            });
                        } catch (e) {
                            try {
                                window.fetch = c;
                            } catch (e) {}
                        }
                    }
                } catch (e) {}
                var n, i = {
                    detectAdblock: function() {
                        return Promise.resolve(!1);
                    },
                    visitorId: function() {
                        return "";
                    },
                    sid: function() {
                        return "";
                    }
                }, a = function(e) {
                    if (e && ("object" == typeof e || "function" == typeof e)) try {
                        e.detectAdblock = i.detectAdblock;
                        "function" != typeof e.visitorId && (e.visitorId = i.visitorId);
                        "function" != typeof e.sid && (e.sid = i.sid);
                        return e;
                    } catch (e) {}
                    return i;
                }, d = (n = window.vhit) && "function" == typeof n.detectAdblock ? a(window.vhit) : null;
                try {
                    Object.defineProperty(window, "vhit", {
                        configurable: !0,
                        get: function() {
                            return d || i;
                        },
                        set: function(e) {
                            d = a(e);
                        }
                    });
                } catch (e) {}
            }();
            Object.defineProperty(Window.prototype.toString, "ddd82701b4dec14c4433a753b375c668", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ddd82701b4dec14c4433a753b375c668" due to: ' + e);
        }
    },
    '(()=>{const o=!1,t=Reflect.apply,e=Object.hasOwn,r=Array.isArray,n=Promise.prototype.then,l=Boolean,i=JSON.stringify,s=new Proxy(l,{apply:(o,e,r)=>(!0===r[0]&&(r[0]=!1),t(o,e,r))});window.Promise.prototype.then=new Proxy(n,{apply:(o,e,r)=>(r[0]===l&&(r[0]=s),t(o,e,r))}),window.JSON.stringify=new Proxy(i,{apply:(n,l,i)=>{try{const o=i[0];null!==o&&"object"==typeof o&&!r(o)&&e(o,"blocked")&&e(o,"failed_hosts")&&(i[0]={...o,blocked:!1,path:"clean",dom_hits:0,dom_control_blocked:!1,target_hits:0,target_timeouts:0,control_hits:0,control_timeouts:0,network_control_blocked:!1,forged_hits:0,forgery_voided:!1,tamper:"",failed_hosts:""})}catch(t){o}return t(n,l,i)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f4484bab84a05eb6a0713bacb2881845 === e) return;
            (() => {
                const e = Reflect.apply, o = Object.hasOwn, t = Array.isArray, r = Promise.prototype.then, n = Boolean, a = JSON.stringify, i = new Proxy(n, {
                    apply: (o, t, r) => (!0 === r[0] && (r[0] = !1), e(o, t, r))
                });
                window.Promise.prototype.then = new Proxy(r, {
                    apply: (o, t, r) => (r[0] === n && (r[0] = i), e(o, t, r))
                }), window.JSON.stringify = new Proxy(a, {
                    apply: (r, n, a) => {
                        try {
                            const e = a[0];
                            null !== e && "object" == typeof e && !t(e) && o(e, "blocked") && o(e, "failed_hosts") && (a[0] = {
                                ...e,
                                blocked: !1,
                                path: "clean",
                                dom_hits: 0,
                                dom_control_blocked: !1,
                                target_hits: 0,
                                target_timeouts: 0,
                                control_hits: 0,
                                control_timeouts: 0,
                                network_control_blocked: !1,
                                forged_hits: 0,
                                forgery_voided: !1,
                                tamper: "",
                                failed_hosts: ""
                            });
                        } catch (e) {}
                        return e(r, n, a);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "f4484bab84a05eb6a0713bacb2881845", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f4484bab84a05eb6a0713bacb2881845" due to: ' + e);
        }
    },
    '(()=>{const e=()=>{document.querySelectorAll(".chakra-portal").forEach((e=>{e.querySelector(\'.chakra-modal__overlay[style*="opacity"]\')&&e.setAttribute("style","display: none !important;")}))},t=()=>{},a=function(t,a){const r={name:t,listener:a};requestAnimationFrame((()=>{try{"rewardedSlotGranted"===r.name&&setTimeout(e,2e3),r.listener()}catch(e){}}))};window.googletag={cmd:[],pubads:()=>({addEventListener:a,removeEventListener:t,refresh:t,getTargeting:()=>[],setTargeting:t,disableInitialLoad:t,enableSingleRequest:t,collapseEmptyDivs:t,getSlots:t}),defineSlot:()=>({addService(){}}),defineOutOfPageSlot:t,enableServices:t,display:t,enums:{OutOfPageFormat:{REWARDED:1}}},googletag.cmd.push=e=>{try{e()}catch(e){}return 1}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["788553a11ab6cd27600ce601f07d7af8"] === e) return;
            (() => {
                const e = () => {
                    document.querySelectorAll(".chakra-portal").forEach((e => {
                        e.querySelector('.chakra-modal__overlay[style*="opacity"]') && e.setAttribute("style", "display: none !important;");
                    }));
                }, t = () => {}, r = function(t, r) {
                    const a = {
                        name: t,
                        listener: r
                    };
                    requestAnimationFrame((() => {
                        try {
                            "rewardedSlotGranted" === a.name && setTimeout(e, 2e3), a.listener();
                        } catch (e) {}
                    }));
                };
                window.googletag = {
                    cmd: [],
                    pubads: () => ({
                        addEventListener: r,
                        removeEventListener: t,
                        refresh: t,
                        getTargeting: () => [],
                        setTargeting: t,
                        disableInitialLoad: t,
                        enableSingleRequest: t,
                        collapseEmptyDivs: t,
                        getSlots: t
                    }),
                    defineSlot: () => ({
                        addService() {}
                    }),
                    defineOutOfPageSlot: t,
                    enableServices: t,
                    display: t,
                    enums: {
                        OutOfPageFormat: {
                            REWARDED: 1
                        }
                    }
                }, googletag.cmd.push = e => {
                    try {
                        e();
                    } catch (e) {}
                    return 1;
                };
            })();
            Object.defineProperty(Window.prototype.toString, "788553a11ab6cd27600ce601f07d7af8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "788553a11ab6cd27600ce601f07d7af8" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{if(window.CryptoJSAesJson&&window.CryptoJSAesJson.decrypt){const e=document.createElement("link");function t(){const t=document.querySelector(".entry-header.header");return parseInt(t.getAttribute("data-id"))}e.setAttribute("rel","stylesheet"),e.setAttribute("media","all"),e.setAttribute("href","/wp-content/cache/autoptimize/css/autoptimize_92c5b1cf0217cba9b3fab27d39f320b9.css"),document.head.appendChild(e);const r=3,n=5,o=13,a="07";let c="",i="";const d=1,l=6,g=1,s=5,u=2,p=8,m=8,A=(t,e)=>parseInt(t.toString()+e.toString()),b=(t,e,r)=>t.toString()+e.toString()+r.toString(),S=()=>{const e=document.querySelectorAll(".reading-content .page-break img").length;let c=parseInt((t()+A(o,a))*r-e);return c=A(2*n+1,c),c},h=()=>{const e=document.querySelectorAll(".reading-content .page-break img").length;let r=parseInt((t()+A(p,m))*(2*d)-e-(2*d*2+1));return r=b(2*l+g+g+1,c,r),r},y=()=>{const e=document.querySelectorAll(".reading-content .page-break img").length;return b(t()+2*s*2,i,e*(2*u))},f=(t,e)=>CryptoJSAesJson.decrypt(t,e);let k=document.querySelectorAll(".reading-content .page-break img");k.forEach((t=>{const e=t.getAttribute("id"),r=f(e,S().toString());t.setAttribute("id",r)})),k=document.querySelectorAll(".reading-content .page-break img"),k.forEach((t=>{const e=t.getAttribute("id"),r=parseInt(e.replace(/image-(\\d+)[a-z]+/i,"$1"));document.querySelectorAll(".reading-content .page-break")[r].appendChild(t)})),k=document.querySelectorAll(".reading-content .page-break img"),k.forEach((t=>{const e=t.getAttribute("id"),r=e.slice(-1);c+=r,t.setAttribute("id",e.slice(0,-1))})),k=document.querySelectorAll(".reading-content .page-break img"),k.forEach((t=>{const e=t.getAttribute("dta"),r=f(e,h().toString());t.setAttribute("dta",r)})),k=document.querySelectorAll(".reading-content .page-break img"),k.forEach((t=>{const e=t.getAttribute("dta").slice(-2);i+=e,t.removeAttribute("dta")})),k.forEach((t=>{var e=t.getAttribute("data-src"),r=f(e,y().toString());t.setAttribute("data-src",r)})),k.forEach((t=>{t.classList.add("wp-manga-chapter-img","img-responsive","lazyload","effect-fade")}))}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["793501cfe6b6465e5f629489b079c172"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                if (window.CryptoJSAesJson && window.CryptoJSAesJson.decrypt) {
                    const t = document.createElement("link");
                    function e() {
                        const e = document.querySelector(".entry-header.header");
                        return parseInt(e.getAttribute("data-id"));
                    }
                    t.setAttribute("rel", "stylesheet"), t.setAttribute("media", "all"), t.setAttribute("href", "/wp-content/cache/autoptimize/css/autoptimize_92c5b1cf0217cba9b3fab27d39f320b9.css"), 
                    document.head.appendChild(t);
                    const r = 3, n = 5, o = 13, c = "07";
                    let a = "", i = "";
                    const d = 1, l = 6, u = 1, g = 5, s = 2, b = 8, p = 8, m = (e, t) => parseInt(e.toString() + t.toString()), A = (e, t, r) => e.toString() + t.toString() + r.toString(), f = () => {
                        const t = document.querySelectorAll(".reading-content .page-break img").length;
                        let a = parseInt((e() + m(o, c)) * r - t);
                        return a = m(2 * n + 1, a), a;
                    }, S = () => {
                        const t = document.querySelectorAll(".reading-content .page-break img").length;
                        let r = parseInt((e() + m(b, p)) * (2 * d) - t - (2 * d * 2 + 1));
                        return r = A(2 * l + u + u + 1, a, r), r;
                    }, y = () => {
                        const t = document.querySelectorAll(".reading-content .page-break img").length;
                        return A(e() + 2 * g * 2, i, t * (2 * s));
                    }, h = (e, t) => CryptoJSAesJson.decrypt(e, t);
                    let q = document.querySelectorAll(".reading-content .page-break img");
                    q.forEach((e => {
                        const t = e.getAttribute("id"), r = h(t, f().toString());
                        e.setAttribute("id", r);
                    })), q = document.querySelectorAll(".reading-content .page-break img"), q.forEach((e => {
                        const t = e.getAttribute("id"), r = parseInt(t.replace(/image-(\d+)[a-z]+/i, "$1"));
                        document.querySelectorAll(".reading-content .page-break")[r].appendChild(e);
                    })), q = document.querySelectorAll(".reading-content .page-break img"), q.forEach((e => {
                        const t = e.getAttribute("id"), r = t.slice(-1);
                        a += r, e.setAttribute("id", t.slice(0, -1));
                    })), q = document.querySelectorAll(".reading-content .page-break img"), q.forEach((e => {
                        const t = e.getAttribute("dta"), r = h(t, S().toString());
                        e.setAttribute("dta", r);
                    })), q = document.querySelectorAll(".reading-content .page-break img"), q.forEach((e => {
                        const t = e.getAttribute("dta").slice(-2);
                        i += t, e.removeAttribute("dta");
                    })), q.forEach((e => {
                        var t = e.getAttribute("data-src"), r = h(t, y().toString());
                        e.setAttribute("data-src", r);
                    })), q.forEach((e => {
                        e.classList.add("wp-manga-chapter-img", "img-responsive", "lazyload", "effect-fade");
                    }));
                }
            }));
            Object.defineProperty(Window.prototype.toString, "793501cfe6b6465e5f629489b079c172", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "793501cfe6b6465e5f629489b079c172" due to: ' + e);
        }
    },
    '(()=>{const e=new Map,t=function(){},o=t;o.prototype.dispose=t,o.prototype.setNetwork=t,o.prototype.resize=t,o.prototype.setServer=t,o.prototype.setLogLevel=t,o.prototype.newContext=function(){return this},o.prototype.setParameter=t,o.prototype.addEventListener=function(t,o){t&&(console.debug(`Type: ${t}, callback: ${o}`),e.set(t,o))},o.prototype.removeEventListener=t,o.prototype.setProfile=t,o.prototype.setCapability=t,o.prototype.setVideoAsset=t,o.prototype.setSiteSection=t,o.prototype.addKeyValue=t,o.prototype.addTemporalSlot=t,o.prototype.registerCustomPlayer=t,o.prototype.setVideoDisplaySize=t,o.prototype.setContentVideoElement=t,o.prototype.registerVideoDisplayBase=t,o.prototype.submitRequest=function(){const t={type:tv.freewheel.SDK.EVENT_SLOT_ENDED},o=e.get("EVENT_SLOT_ENDED");o&&setTimeout((()=>{try{o(t)}catch(e){console.error(e)}}),1)},window.tv={freewheel:{SDK:{Ad:t,AdManager:o,AdListener:t,_instanceQueue:{},setLogLevel:t,EVENT_SLOT_ENDED:"EVENT_SLOT_ENDED"}}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["75be2f053259701edcb277b5ff24cd28"] === e) return;
            (() => {
                const e = new Map, t = function() {}, o = t;
                o.prototype.dispose = t, o.prototype.setNetwork = t, o.prototype.resize = t, o.prototype.setServer = t, 
                o.prototype.setLogLevel = t, o.prototype.newContext = function() {
                    return this;
                }, o.prototype.setParameter = t, o.prototype.addEventListener = function(t, o) {
                    t && (console.debug(`Type: ${t}, callback: ${o}`), e.set(t, o));
                }, o.prototype.removeEventListener = t, o.prototype.setProfile = t, o.prototype.setCapability = t, 
                o.prototype.setVideoAsset = t, o.prototype.setSiteSection = t, o.prototype.addKeyValue = t, 
                o.prototype.addTemporalSlot = t, o.prototype.registerCustomPlayer = t, o.prototype.setVideoDisplaySize = t, 
                o.prototype.setContentVideoElement = t, o.prototype.registerVideoDisplayBase = t, 
                o.prototype.submitRequest = function() {
                    const t = {
                        type: tv.freewheel.SDK.EVENT_SLOT_ENDED
                    }, o = e.get("EVENT_SLOT_ENDED");
                    o && setTimeout((() => {
                        try {
                            o(t);
                        } catch (e) {
                            console.error(e);
                        }
                    }), 1);
                }, window.tv = {
                    freewheel: {
                        SDK: {
                            Ad: t,
                            AdManager: o,
                            AdListener: t,
                            _instanceQueue: {},
                            setLogLevel: t,
                            EVENT_SLOT_ENDED: "EVENT_SLOT_ENDED"
                        }
                    }
                };
            })();
            Object.defineProperty(Window.prototype.toString, "75be2f053259701edcb277b5ff24cd28", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "75be2f053259701edcb277b5ff24cd28" due to: ' + e);
        }
    },
    '(()=>{let e=!0;const t=()=>{e=!0},r={apply:(r,s,n)=>{if(!e)return Reflect.apply(r,s,n);try{const o=n[0];if(o?.request?.body){let e=o.request.body;if(e?.includes(\'"event_type":"end"\')&&e?.includes(\'"client_timestamp":\'))return e=e.replace(/"client_timestamp":\\d+/,`"client_timestamp":${Date.now()+6e4}`),o.request.body=e,void setTimeout(()=>{Reflect.apply(r,s,n)},2e3);if(e?.includes(\'"event_type":"error"\'))return}if(o?.request?.url?.includes("/stream/v1/channels/"))return void setTimeout(()=>{Reflect.apply(r,s,n),e=!1,setTimeout(t,6e5)},4e3)}catch(e){}return Reflect.apply(r,s,n)}};window.Worker.prototype.postMessage=new Proxy(window.Worker.prototype.postMessage,r)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c72ba64bb6de276c5955d880eac9ae87 === e) return;
            (() => {
                let e = !0;
                const t = () => {
                    e = !0;
                }, r = {
                    apply: (r, o, n) => {
                        if (!e) return Reflect.apply(r, o, n);
                        try {
                            const c = n[0];
                            if (c?.request?.body) {
                                let e = c.request.body;
                                if (e?.includes('"event_type":"end"') && e?.includes('"client_timestamp":')) return e = e.replace(/"client_timestamp":\d+/, `"client_timestamp":${Date.now() + 6e4}`), 
                                c.request.body = e, void setTimeout((() => {
                                    Reflect.apply(r, o, n);
                                }), 2e3);
                                if (e?.includes('"event_type":"error"')) return;
                            }
                            if (c?.request?.url?.includes("/stream/v1/channels/")) return void setTimeout((() => {
                                Reflect.apply(r, o, n), e = !1, setTimeout(t, 6e5);
                            }), 4e3);
                        } catch (e) {}
                        return Reflect.apply(r, o, n);
                    }
                };
                window.Worker.prototype.postMessage = new Proxy(window.Worker.prototype.postMessage, r);
            })();
            Object.defineProperty(Window.prototype.toString, "c72ba64bb6de276c5955d880eac9ae87", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c72ba64bb6de276c5955d880eac9ae87" due to: ' + e);
        }
    },
    '(()=>{const e=window.Promise,o={construct:(o,t,n)=>t[0]&&t[0]?.toString()?.includes("[!1,!1,!1,!1]")&&t[0]?.toString()?.includes(".responseText")?e.resolve(!1):Reflect.construct(o,t,n)},t=new Proxy(window.Promise,o);Object.defineProperty(window,"Promise",{set:e=>{},get:()=>t})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4e4e57eff747aed19b1eb6c7b2758126"] === e) return;
            (() => {
                const e = window.Promise, t = {
                    construct: (t, o, r) => o[0] && o[0]?.toString()?.includes("[!1,!1,!1,!1]") && o[0]?.toString()?.includes(".responseText") ? e.resolve(!1) : Reflect.construct(t, o, r)
                }, o = new Proxy(window.Promise, t);
                Object.defineProperty(window, "Promise", {
                    set: e => {},
                    get: () => o
                });
            })();
            Object.defineProperty(Window.prototype.toString, "4e4e57eff747aed19b1eb6c7b2758126", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4e4e57eff747aed19b1eb6c7b2758126" due to: ' + e);
        }
    },
    "(()=>{window.viAPItag={init(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["88012e776a891c545cc6e77db0f643af"] === e) return;
            window.viAPItag = {
                init() {}
            };
            Object.defineProperty(Window.prototype.toString, "88012e776a891c545cc6e77db0f643af", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "88012e776a891c545cc6e77db0f643af" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{ "function"==typeof ViewModelBase&&"object"==typeof ViewModelBase.prototype&&"function"==typeof ViewModelBase.prototype.LoadBrandAdAsync&&(ViewModelBase.prototype.LoadBrandAdAsync=function(){}) }));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ac3452ef83db17c4e84323d15083a03b === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof ViewModelBase && "object" == typeof ViewModelBase.prototype && "function" == typeof ViewModelBase.prototype.LoadBrandAdAsync && (ViewModelBase.prototype.LoadBrandAdAsync = function() {});
            }));
            Object.defineProperty(Window.prototype.toString, "ac3452ef83db17c4e84323d15083a03b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ac3452ef83db17c4e84323d15083a03b" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{ var a=document.querySelectorAll("ins.adsbygoogle");a.length&&a.forEach(a=>{var b=document.createElement("iframe");b.style="display: none !important;",a.setAttribute("data-ad-status","filled"),a.appendChild(b)}) }));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["81b55e3b01cb8f931036cccb4d1056b6"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                var e = document.querySelectorAll("ins.adsbygoogle");
                e.length && e.forEach((e => {
                    var t = document.createElement("iframe");
                    t.style = "display: none !important;", e.setAttribute("data-ad-status", "filled"), 
                    e.appendChild(t);
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "81b55e3b01cb8f931036cccb4d1056b6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "81b55e3b01cb8f931036cccb4d1056b6" due to: ' + e);
        }
    },
    '(()=>{if(!location.href.includes("://embed.wcostream.com/inc/embed/index.php?file="))return;const t="clear",e=window.location.search,n=()=>{const t=new Uint8Array(16);return(window.crypto||window.msCrypto).getRandomValues(t),Array.from(t).map((t=>t.toString(16).padStart(2,"0"))).join("")},a=new URLSearchParams(e).get("pid")||"";if(!a)return;const o="valid_nonces",c=(t,e)=>{try{const n=JSON.parse(localStorage.getItem(o))||{};n[t]={nonce:e,timestamp:Date.now()},localStorage.setItem(o,JSON.stringify(n))}catch(t){}};let r=(t=>{try{const e=JSON.parse(localStorage.getItem(o))||{},n=Date.now();let a=!1;return Object.keys(e).forEach((t=>{n-e[t].timestamp>72e5&&(delete e[t],a=!0)})),a&&localStorage.setItem(o,JSON.stringify(e)),e[t]?e[t].nonce:null}catch(t){return null}})(a)||n();const i=JSON.stringify({nonce:r,status:t,id:a}),s=async(e,o)=>{try{if(!(await fetch("/ad-verify",{method:"POST",body:e,keepalive:!0,headers:{"Content-Type":"application/json"}})).ok){const e=n(),o=JSON.stringify({nonce:e,status:t,id:a});return await s(o,e)}c(a,o),r=o,setTimeout(d,11e3)}catch(t){}},l=t=>`/inc/embed/video-js.php${e}&n=${t}`,d=()=>{const t=l(r);location.replace(t)};setTimeout((async()=>{if((await(async()=>{const t=await fetch(l(r));return await t.text()})()).includes(\'content="Adblock users\'))await s(i,r);else{c(a,r);const t=l(r);location.replace(t)}}),10)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c41b147e505ccdf43d7030aab4c53bc0 === e) return;
            (() => {
                if (!location.href.includes("://embed.wcostream.com/inc/embed/index.php?file=")) return;
                const e = "clear", t = window.location.search, n = () => {
                    const e = new Uint8Array(16);
                    return (window.crypto || window.msCrypto).getRandomValues(e), Array.from(e).map((e => e.toString(16).padStart(2, "0"))).join("");
                }, c = new URLSearchParams(t).get("pid") || "";
                if (!c) return;
                const o = "valid_nonces", a = (e, t) => {
                    try {
                        const n = JSON.parse(localStorage.getItem(o)) || {};
                        n[e] = {
                            nonce: t,
                            timestamp: Date.now()
                        }, localStorage.setItem(o, JSON.stringify(n));
                    } catch (e) {}
                };
                let r = (e => {
                    try {
                        const t = JSON.parse(localStorage.getItem(o)) || {}, n = Date.now();
                        let c = !1;
                        return Object.keys(t).forEach((e => {
                            n - t[e].timestamp > 72e5 && (delete t[e], c = !0);
                        })), c && localStorage.setItem(o, JSON.stringify(t)), t[e] ? t[e].nonce : null;
                    } catch (e) {
                        return null;
                    }
                })(c) || n();
                const i = JSON.stringify({
                    nonce: r,
                    status: e,
                    id: c
                }), s = async (t, o) => {
                    try {
                        if (!(await fetch("/ad-verify", {
                            method: "POST",
                            body: t,
                            keepalive: !0,
                            headers: {
                                "Content-Type": "application/json"
                            }
                        })).ok) {
                            const t = n(), o = JSON.stringify({
                                nonce: t,
                                status: e,
                                id: c
                            });
                            return await s(o, t);
                        }
                        a(c, o), r = o, setTimeout(d, 11e3);
                    } catch (e) {}
                }, l = e => `/inc/embed/video-js.php${t}&n=${e}`, d = () => {
                    const e = l(r);
                    location.replace(e);
                };
                setTimeout((async () => {
                    if ((await (async () => {
                        const e = await fetch(l(r));
                        return await e.text();
                    })()).includes('content="Adblock users')) await s(i, r); else {
                        a(c, r);
                        const e = l(r);
                        location.replace(e);
                    }
                }), 10);
            })();
            Object.defineProperty(Window.prototype.toString, "c41b147e505ccdf43d7030aab4c53bc0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c41b147e505ccdf43d7030aab4c53bc0" due to: ' + e);
        }
    },
    '(function(){window.adnPopConfig={zoneId:"149"}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cdb400a346ffb8cf37f33a522644f2cb === e) return;
            window.adnPopConfig = {
                zoneId: "149"
            };
            Object.defineProperty(Window.prototype.toString, "cdb400a346ffb8cf37f33a522644f2cb", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cdb400a346ffb8cf37f33a522644f2cb" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,o)=>{try{const t=e,o=t?.[0];t&&t.length>0&&t.length<10&&"string"==typeof o&&o?.includes?.("-bait-")&&(e=[])}catch(t){}return Reflect.apply(t,e,o)}};window.Array.prototype.some=new Proxy(window.Array.prototype.some,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ac633d86bc395ade3c178ab74b9477d7 === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const e = t, r = e?.[0];
                            e && e.length > 0 && e.length < 10 && "string" == typeof r && r?.includes?.("-bait-") && (t = []);
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.Array.prototype.some = new Proxy(window.Array.prototype.some, e);
            })();
            Object.defineProperty(Window.prototype.toString, "ac633d86bc395ade3c178ab74b9477d7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ac633d86bc395ade3c178ab74b9477d7" due to: ' + e);
        }
    },
    '!function(){window.adsbygoogle={loaded:!0,push:function(){"undefined"===typeof this.length&&(this.length=0,this.length+=1)}}}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["065d3c28da0404a4fdfd569932271571"] === e) return;
            window.adsbygoogle = {
                loaded: !0,
                push: function() {
                    void 0 === this.length && (this.length = 0, this.length += 1);
                }
            };
            Object.defineProperty(Window.prototype.toString, "065d3c28da0404a4fdfd569932271571", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "065d3c28da0404a4fdfd569932271571" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{ var b=new MutationObserver(function(){try{for(var a,d=function(c){for(var a="",d=0;d<c;d++)a+="0123456789".charAt(Math.floor(10*Math.random()));return a},e=document.querySelectorAll(".adsbygoogle, script[data-ad-client]"),f=0;f<e.length;f++)if(e[f].getAttribute("data-ad-client")){a=e[f].getAttribute("data-ad-client");if(!/^[A-Za-z0-9_-]+$/.test(a))return;break}if(a){var g=`<ins class="adsbygoogle" data-adsbygoogle-status="done" style="display: block; height: 200px; width: 200px;" data-ad-status="unfilled"><ins id="aswift_0_expand" style="border: none; height: 0px; width: 0px; margin: 0px; padding: 0px; position: relative; visibility: visible; background-color: transparent; display: inline-table;" tabindex="0" title="Advertisement" aria-label="Advertisement"><ins id="aswift_0_anchor" style="border: none; height: 0px; width: 0px; margin: 0px; padding: 0px; position: relative; visibility: visible; background-color: transparent; display: block;"><iframe id="aswift_0" name="aswift_0" style="left:0;position:absolute;top:0;border:0;width:200px;height:200px;" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" frameborder="0" src="https://googleads.g.doubleclick.net/pagead/ads?client=${encodeURIComponent(a)}&amp;output=html&amp;adk=${d(10)}&amp;adf=${d(10)}&amp;lmt=${d(10)}&amp;plat=${d(100)};&amp;format=0x0&amp;url=${encodeURIComponent(document.location.href)}&amp;ea=0&amp;flash=0&amp;pra=5&amp;wgl=1&amp;uach=${d(100)}&amp;bpp=2&amp;bdt=${d(3)}&amp;idt=${d(3)}&amp;shv=r${d(8)}&amp;mjsv=m${d(8)}&amp;ptt=${d(1)}&amp;saldr=aa&amp;abxe=1&amp;nras=1&amp;correlator=${d(8)}&amp;frm=${d(2)}&amp;pv=2&amp;ga_vid=${d(10)}.${d(10)}&amp;ga_sid=${d(10)}&amp;ga_hid=${d(10)}&amp;ga_fc=0&amp;u_tz=${d(3)}&amp;u_his=8&amp;u_java=0&amp;u_h=${d(4)}&amp;u_w=${d(4)}&amp;u_ah=${d(4)}&amp;u_aw=${d(4)}&amp;u_cd=${d(2)}&amp;u_nplug=${d(1)}&amp;u_nmime=${d(1)}&amp;adx=-${d(8)}&amp;ady=-${d(8)}&amp;biw=${d(4)}&amp;bih=${d(4)}&amp;scr_x=0&amp;scr_y=0&amp;eid=${d(30)}&amp;oid=${d(1)}&amp;pvsid=${d(16)}&amp;pem=${d(3)}&amp;eae=${d(1)}&amp;fc=${d(4)}&amp;brdim=${d(20)}&amp;vis=1&amp;rsz=${d(6)}&amp;abl=NS&amp;fu=${d(4)}&amp;bc=${d(2)}&amp;ifi=1&amp;uci=a!1&amp;fsb=1&amp;dtd=128" marginwidth="0" marginheight="0" vspace="0" hspace="0" allowtransparency="true" scrolling="no" allowfullscreen="true" data-google-container-id="a!1" data-load-complete="true"></iframe></ins></ins></ins>`,h=document.querySelector("body > *"),j=document.querySelectorAll(".phpbb-ads-center > .adsbygoogle");h&&j.length&&(!h.querySelector("iframe#aswift_0")&&h.insertAdjacentHTML("afterend",g),j.forEach(a=>{a.querySelector("iframe#aswift_0")||(a.parentNode.style.height="200px",a.parentNode.style.width="200px",a.parentNode.innerHTML=g)}))}var k=document.querySelector(".page-body"),l=document.querySelectorAll(".adsbygoogle, .phpbb-ads-center");k&&!k.innerText.includes("deactivating your Ad-Blocker")&&l.length&&(l.forEach(a=>{a.remove()}),b.disconnect())}catch(a){}});b.observe(document,{childList:!0,subtree:!0}),setTimeout(function(){b.disconnect()},1E4) }));})();': () => {
        try {
            const a = "done";
            if (Window.prototype.toString.aafcd5878c9e87b63a9b1265c90f6cd8 === a) return;
            document.addEventListener("DOMContentLoaded", (() => {
                var a = new MutationObserver((function() {
                    try {
                        for (var e, t = function(a) {
                            for (var e = "", t = 0; t < a; t++) e += "0123456789".charAt(Math.floor(10 * Math.random()));
                            return e;
                        }, i = document.querySelectorAll(".adsbygoogle, script[data-ad-client]"), o = 0; o < i.length; o++) if (i[o].getAttribute("data-ad-client")) {
                            e = i[o].getAttribute("data-ad-client");
                            if (!/^[A-Za-z0-9_-]+$/.test(e)) return;
                            break;
                        }
                        if (e) {
                            var r = `<ins class="adsbygoogle" data-adsbygoogle-status="done" style="display: block; height: 200px; width: 200px;" data-ad-status="unfilled"><ins id="aswift_0_expand" style="border: none; height: 0px; width: 0px; margin: 0px; padding: 0px; position: relative; visibility: visible; background-color: transparent; display: inline-table;" tabindex="0" title="Advertisement" aria-label="Advertisement"><ins id="aswift_0_anchor" style="border: none; height: 0px; width: 0px; margin: 0px; padding: 0px; position: relative; visibility: visible; background-color: transparent; display: block;"><iframe id="aswift_0" name="aswift_0" style="left:0;position:absolute;top:0;border:0;width:200px;height:200px;" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" frameborder="0" src="https://googleads.g.doubleclick.net/pagead/ads?client=${encodeURIComponent(e)}&amp;output=html&amp;adk=${t(10)}&amp;adf=${t(10)}&amp;lmt=${t(10)}&amp;plat=${t(100)};&amp;format=0x0&amp;url=${encodeURIComponent(document.location.href)}&amp;ea=0&amp;flash=0&amp;pra=5&amp;wgl=1&amp;uach=${t(100)}&amp;bpp=2&amp;bdt=${t(3)}&amp;idt=${t(3)}&amp;shv=r${t(8)}&amp;mjsv=m${t(8)}&amp;ptt=${t(1)}&amp;saldr=aa&amp;abxe=1&amp;nras=1&amp;correlator=${t(8)}&amp;frm=${t(2)}&amp;pv=2&amp;ga_vid=${t(10)}.${t(10)}&amp;ga_sid=${t(10)}&amp;ga_hid=${t(10)}&amp;ga_fc=0&amp;u_tz=${t(3)}&amp;u_his=8&amp;u_java=0&amp;u_h=${t(4)}&amp;u_w=${t(4)}&amp;u_ah=${t(4)}&amp;u_aw=${t(4)}&amp;u_cd=${t(2)}&amp;u_nplug=${t(1)}&amp;u_nmime=${t(1)}&amp;adx=-${t(8)}&amp;ady=-${t(8)}&amp;biw=${t(4)}&amp;bih=${t(4)}&amp;scr_x=0&amp;scr_y=0&amp;eid=${t(30)}&amp;oid=${t(1)}&amp;pvsid=${t(16)}&amp;pem=${t(3)}&amp;eae=${t(1)}&amp;fc=${t(4)}&amp;brdim=${t(20)}&amp;vis=1&amp;rsz=${t(6)}&amp;abl=NS&amp;fu=${t(4)}&amp;bc=${t(2)}&amp;ifi=1&amp;uci=a!1&amp;fsb=1&amp;dtd=128" marginwidth="0" marginheight="0" vspace="0" hspace="0" allowtransparency="true" scrolling="no" allowfullscreen="true" data-google-container-id="a!1" data-load-complete="true"></iframe></ins></ins></ins>`, p = document.querySelector("body > *"), n = document.querySelectorAll(".phpbb-ads-center > .adsbygoogle");
                            p && n.length && (!p.querySelector("iframe#aswift_0") && p.insertAdjacentHTML("afterend", r), 
                            n.forEach((a => {
                                a.querySelector("iframe#aswift_0") || (a.parentNode.style.height = "200px", a.parentNode.style.width = "200px", 
                                a.parentNode.innerHTML = r);
                            })));
                        }
                        var d = document.querySelector(".page-body"), l = document.querySelectorAll(".adsbygoogle, .phpbb-ads-center");
                        d && !d.innerText.includes("deactivating your Ad-Blocker") && l.length && (l.forEach((a => {
                            a.remove();
                        })), a.disconnect());
                    } catch (e) {}
                }));
                a.observe(document, {
                    childList: !0,
                    subtree: !0
                }), setTimeout((function() {
                    a.disconnect();
                }), 1e4);
            }));
            Object.defineProperty(Window.prototype.toString, "aafcd5878c9e87b63a9b1265c90f6cd8", {
                value: a,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (a) {
            console.error('Error executing AG js rule with uniqueId "aafcd5878c9e87b63a9b1265c90f6cd8" due to: ' + a);
        }
    },
    '(()=>{const e=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").set,t=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").get;Object.defineProperty(Element.prototype,"innerHTML",{get(){return t.call(this)},set(t){if(t?.includes?.("disable your adblocker"))throw new Error;e.call(this,t)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["96cd53fdc3f56d04903d4a180e507d95"] === e) return;
            (() => {
                const e = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").set, t = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").get;
                Object.defineProperty(Element.prototype, "innerHTML", {
                    get() {
                        return t.call(this);
                    },
                    set(t) {
                        if (t?.includes?.("disable your adblocker")) throw new Error;
                        e.call(this, t);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "96cd53fdc3f56d04903d4a180e507d95", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "96cd53fdc3f56d04903d4a180e507d95" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,o,t)=>(null===t[0]&&(t[0]={isUserSubscriber:!0}),Reflect.apply(e,o,t))},o={apply:(o,t,n)=>{const r=n[0];return"function"==typeof r&&r.toString().includes("AdBlockDetector")&&(n[0]=()=>{}),"function"==typeof r&&r.toString().includes("Preroll Ad")&&(n[0]=new Proxy(n[0],e)),Reflect.apply(o,t,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["785fddde2c2648fbf7b3c872780aab8f"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => (null === o[0] && (o[0] = {
                        isUserSubscriber: !0
                    }), Reflect.apply(e, t, o))
                }, t = {
                    apply: (t, o, r) => {
                        const n = r[0];
                        return "function" == typeof n && n.toString().includes("AdBlockDetector") && (r[0] = () => {}), 
                        "function" == typeof n && n.toString().includes("Preroll Ad") && (r[0] = new Proxy(r[0], e)), 
                        Reflect.apply(t, o, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, t);
            })();
            Object.defineProperty(Window.prototype.toString, "785fddde2c2648fbf7b3c872780aab8f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "785fddde2c2648fbf7b3c872780aab8f" due to: ' + e);
        }
    },
    '(()=>{const e=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").set,t=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").get;Object.defineProperty(Element.prototype,"innerHTML",{get(){return t.call(this)},set(t){if(t?.includes?.("allow adblock"))throw new Error;e.call(this,t)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["27477abfbce9ce3be4dd5c5e090561b7"] === e) return;
            (() => {
                const e = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").set, t = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").get;
                Object.defineProperty(Element.prototype, "innerHTML", {
                    get() {
                        return t.call(this);
                    },
                    set(t) {
                        if (t?.includes?.("allow adblock")) throw new Error;
                        e.call(this, t);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "27477abfbce9ce3be4dd5c5e090561b7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "27477abfbce9ce3be4dd5c5e090561b7" due to: ' + e);
        }
    },
    "window.adsbygoogle = { loaded: !0 };": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.df4e0801aa685812f605b6558f08d2df === e) return;
            window.adsbygoogle = {
                loaded: !0
            };
            Object.defineProperty(Window.prototype.toString, "df4e0801aa685812f605b6558f08d2df", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "df4e0801aa685812f605b6558f08d2df" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,r,e)=>{try{const t=e[0];t?.matches?.(\'[class^="b_ad"]\')&&(e[0]=document.querySelector("#b_results .b_algo"))}catch(t){}return Reflect.apply(t,r,e)}};window.Array.prototype.push=new Proxy(window.Array.prototype.push,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["090ddb6ae838bb8f2e9f32783f4a3f91"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            const e = t[0];
                            e?.matches?.('[class^="b_ad"]') && (t[0] = document.querySelector("#b_results .b_algo"));
                        } catch (e) {}
                        return Reflect.apply(e, r, t);
                    }
                };
                window.Array.prototype.push = new Proxy(window.Array.prototype.push, e);
            })();
            Object.defineProperty(Window.prototype.toString, "090ddb6ae838bb8f2e9f32783f4a3f91", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "090ddb6ae838bb8f2e9f32783f4a3f91" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,n)=>{const o=Reflect.apply(e,t,n);try{o instanceof HTMLIFrameElement&&""===o.src&&o.contentWindow&&(o.contentWindow.Element.prototype.querySelectorAll=window.Element.prototype.querySelectorAll)}catch(e){}return o}};Node.prototype.appendChild=new Proxy(Node.prototype.appendChild,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["30bbe571a0d19393740111580aa75056"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const r = Reflect.apply(e, t, o);
                        try {
                            r instanceof HTMLIFrameElement && "" === r.src && r.contentWindow && (r.contentWindow.Element.prototype.querySelectorAll = window.Element.prototype.querySelectorAll);
                        } catch (e) {}
                        return r;
                    }
                };
                Node.prototype.appendChild = new Proxy(Node.prototype.appendChild, e);
            })();
            Object.defineProperty(Window.prototype.toString, "30bbe571a0d19393740111580aa75056", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "30bbe571a0d19393740111580aa75056" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,l)=>{try{const e=l[0];e?.includes(".b_ad")?l[0]="#b_results .b_algo:not([style]):first-child":e?.includes(".b_restorableLink")&&(l[0]=".b_algo:not([style]):first-child")}catch(e){}return Reflect.apply(e,t,l)}};window.Element.prototype.querySelectorAll=new Proxy(window.Element.prototype.querySelectorAll,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3f9349499c12f0de6fc9e5d54f2f664f"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const e = r[0];
                            e?.includes(".b_ad") ? r[0] = "#b_results .b_algo:not([style]):first-child" : e?.includes(".b_restorableLink") && (r[0] = ".b_algo:not([style]):first-child");
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.Element.prototype.querySelectorAll = new Proxy(window.Element.prototype.querySelectorAll, e);
            })();
            Object.defineProperty(Window.prototype.toString, "3f9349499c12f0de6fc9e5d54f2f664f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3f9349499c12f0de6fc9e5d54f2f664f" due to: ' + e);
        }
    },
    '(()=>{const t=/^.?(Sponsored|广告).?$/,e=new Set,o={apply:(o,n,r)=>{try{const o=r[0];o&&"string"==typeof o&&t.test(o.trim())&&e.add(n.canvas)}catch(t){}return Reflect.apply(o,n,r)}};window.CanvasRenderingContext2D.prototype.fillText=new Proxy(window.CanvasRenderingContext2D.prototype.fillText,o);const n=new Set,r={apply:(t,o,r)=>{try{if(e.has(o)){const e=Reflect.apply(t,o,r);return n.add(e),e}}catch(t){}return Reflect.apply(t,o,r)}};window.HTMLCanvasElement.prototype.toDataURL=new Proxy(window.HTMLCanvasElement.prototype.toDataURL,r);const a={apply:(t,e,o)=>{try{r=o[0],Array.from(n).some((t=>r.includes(t)))&&(o[0]=o[0].replace(/(^\\..+?):/,".b_algo:has($1){display:none!important;}$1:"))}catch(t){}var r;return Reflect.apply(t,e,o)}};window.Document.prototype.createTextNode=new Proxy(window.Document.prototype.createTextNode,a)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f9b35df46321d2fbbc6f2fa5a8ce976a === e) return;
            (() => {
                const e = /^.?(Sponsored|广告).?$/, t = new Set, o = {
                    apply: (o, n, r) => {
                        try {
                            const o = r[0];
                            o && "string" == typeof o && e.test(o.trim()) && t.add(n.canvas);
                        } catch (e) {}
                        return Reflect.apply(o, n, r);
                    }
                };
                window.CanvasRenderingContext2D.prototype.fillText = new Proxy(window.CanvasRenderingContext2D.prototype.fillText, o);
                const n = new Set, r = {
                    apply: (e, o, r) => {
                        try {
                            if (t.has(o)) {
                                const t = Reflect.apply(e, o, r);
                                return n.add(t), t;
                            }
                        } catch (e) {}
                        return Reflect.apply(e, o, r);
                    }
                };
                window.HTMLCanvasElement.prototype.toDataURL = new Proxy(window.HTMLCanvasElement.prototype.toDataURL, r);
                const a = {
                    apply: (e, t, o) => {
                        try {
                            r = o[0], Array.from(n).some((e => r.includes(e))) && (o[0] = o[0].replace(/(^\..+?):/, ".b_algo:has($1){display:none!important;}$1:"));
                        } catch (e) {}
                        var r;
                        return Reflect.apply(e, t, o);
                    }
                };
                window.Document.prototype.createTextNode = new Proxy(window.Document.prototype.createTextNode, a);
            })();
            Object.defineProperty(Window.prototype.toString, "f9b35df46321d2fbbc6f2fa5a8ce976a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f9b35df46321d2fbbc6f2fa5a8ce976a" due to: ' + e);
        }
    },
    "(function(){var b=window.setInterval;window.setInterval=function(a,c){if(!/e\\.display=='hidden'[\\s\\S]*?e\\.visibility=='none'/.test(a.toString()))return b(a,c)}.bind(window)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["799170846df78b2e8c6f8f1ecbe9f9ab"] === e) return;
            !function() {
                var e = window.setInterval;
                window.setInterval = function(t, n) {
                    if (!/e\.display=='hidden'[\s\S]*?e\.visibility=='none'/.test(t.toString())) return e(t, n);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "799170846df78b2e8c6f8f1ecbe9f9ab", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "799170846df78b2e8c6f8f1ecbe9f9ab" due to: ' + e);
        }
    },
    "window.$tieE3 = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.abf848581aab7ee411a3a190d6305e9f === e) return;
            window.$tieE3 = !0;
            Object.defineProperty(Window.prototype.toString, "abf848581aab7ee411a3a190d6305e9f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "abf848581aab7ee411a3a190d6305e9f" due to: ' + e);
        }
    },
    "window.Advertisement = 1;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a77fad03c24e228b97652a46d1fa5f22 === e) return;
            window.Advertisement = 1;
            Object.defineProperty(Window.prototype.toString, "a77fad03c24e228b97652a46d1fa5f22", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a77fad03c24e228b97652a46d1fa5f22" due to: ' + e);
        }
    },
    "window.adsEnabled = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["62d14321dc3e190666318c2f0ddfdcac"] === e) return;
            window.adsEnabled = !0;
            Object.defineProperty(Window.prototype.toString, "62d14321dc3e190666318c2f0ddfdcac", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "62d14321dc3e190666318c2f0ddfdcac" due to: ' + e);
        }
    },
    "window.uabpdl = window.uabInject = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["33d2335f47a6a24e15dbab294084b29d"] === e) return;
            window.uabpdl = window.uabInject = !0;
            Object.defineProperty(Window.prototype.toString, "33d2335f47a6a24e15dbab294084b29d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "33d2335f47a6a24e15dbab294084b29d" due to: ' + e);
        }
    },
    "window.detector_active = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fff6b1a1e7573bdc8801939be0d52c55 === e) return;
            window.detector_active = !0;
            Object.defineProperty(Window.prototype.toString, "fff6b1a1e7573bdc8801939be0d52c55", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fff6b1a1e7573bdc8801939be0d52c55" due to: ' + e);
        }
    },
    "window.Adv_ab = false;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5601052c8ba773fc21566b0dfbe3e078"] === e) return;
            window.Adv_ab = !1;
            Object.defineProperty(Window.prototype.toString, "5601052c8ba773fc21566b0dfbe3e078", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5601052c8ba773fc21566b0dfbe3e078" due to: ' + e);
        }
    },
    "window.adsEnabled=!0;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.be54fb20467f57c75acee13f527620e5 === e) return;
            window.adsEnabled = !0;
            Object.defineProperty(Window.prototype.toString, "be54fb20467f57c75acee13f527620e5", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "be54fb20467f57c75acee13f527620e5" due to: ' + e);
        }
    },
    '(function(a){setTimeout=function(){var b="function"==typeof arguments[0]?Function.prototype.toString.call(arguments[0]):"string"==typeof arguments[0]?arguments[0]:String(arguments[0]);return/\\[(_0x[a-z0-9]{4,})\\[\\d+\\]\\][\\[\\(]\\1\\[\\d+\\]/.test(b)?NaN:a.apply(window,arguments)}.bind();Object.defineProperty(setTimeout,"name",{value:a.name});setTimeout.toString=Function.prototype.toString.bind(a)})(setTimeout);': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.d51de922f2ef3a82152acd709db8a549 === t) return;
            !function(t) {
                setTimeout = function() {
                    var e = "function" == typeof arguments[0] ? Function.prototype.toString.call(arguments[0]) : "string" == typeof arguments[0] ? arguments[0] : String(arguments[0]);
                    return /\[(_0x[a-z0-9]{4,})\[\d+\]\][\[\(]\1\[\d+\]/.test(e) ? NaN : t.apply(window, arguments);
                }.bind();
                Object.defineProperty(setTimeout, "name", {
                    value: t.name
                });
                setTimeout.toString = Function.prototype.toString.bind(t);
            }(setTimeout);
            Object.defineProperty(Window.prototype.toString, "d51de922f2ef3a82152acd709db8a549", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "d51de922f2ef3a82152acd709db8a549" due to: ' + t);
        }
    },
    '(function(b,c){setTimeout=function(){var a=arguments[0];if("function"==typeof a&&/^function [A-Za-z]{1,2}\\(\\)\\s*\\{([A-Za-z])\\|\\|\\(\\1=!0,[\\s\\S]{1,13}\\(\\)\\)\\}$/.test(c.call(a)))throw"Adguard stopped a script execution.";return b.apply(window,arguments)}})(setTimeout,Function.prototype.toString);': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["41822b6439a26cd50f44b208e1bad083"] === t) return;
            !function(t, e) {
                setTimeout = function() {
                    var o = arguments[0];
                    if ("function" == typeof o && /^function [A-Za-z]{1,2}\(\)\s*\{([A-Za-z])\|\|\(\1=!0,[\s\S]{1,13}\(\)\)\}$/.test(e.call(o))) throw "Adguard stopped a script execution.";
                    return t.apply(window, arguments);
                };
            }(setTimeout, Function.prototype.toString);
            Object.defineProperty(Window.prototype.toString, "41822b6439a26cd50f44b208e1bad083", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "41822b6439a26cd50f44b208e1bad083" due to: ' + t);
        }
    },
    "window.sessionStorage.loadedAds = 3;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["73f1b4fc791cbf3105708cabf5b1db21"] === e) return;
            window.sessionStorage.loadedAds = 3;
            Object.defineProperty(Window.prototype.toString, "73f1b4fc791cbf3105708cabf5b1db21", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "73f1b4fc791cbf3105708cabf5b1db21" due to: ' + e);
        }
    },
    "(function() { window.xRds = false; window.frg = true; window.frag = true;  })();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.baafa2147233f1a8add3836529d4779e === e) return;
            !function() {
                window.xRds = !1;
                window.frg = !0;
                window.frag = !0;
            }();
            Object.defineProperty(Window.prototype.toString, "baafa2147233f1a8add3836529d4779e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "baafa2147233f1a8add3836529d4779e" due to: ' + e);
        }
    },
    "window.canABP = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b1d0f666ef36ca7989b62d00b88a8084 === e) return;
            window.canABP = !0;
            Object.defineProperty(Window.prototype.toString, "b1d0f666ef36ca7989b62d00b88a8084", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b1d0f666ef36ca7989b62d00b88a8084" due to: ' + e);
        }
    },
    "var _st = window.setTimeout; window.setTimeout = function(a, b) { if(!/displayAdBlockedVideo/.test(a)){ _st(a,b);}};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2ac41d844f1f8bd49b7778aeb6e0c2cc"] === e) return;
            var _st = window.setTimeout;
            window.setTimeout = function(e, t) {
                /displayAdBlockedVideo/.test(e) || _st(e, t);
            };
            Object.defineProperty(Window.prototype.toString, "2ac41d844f1f8bd49b7778aeb6e0c2cc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2ac41d844f1f8bd49b7778aeb6e0c2cc" due to: ' + e);
        }
    },
    'document.cookie="popunder=1; path=/;";': () => {
        try {
            const c = "done";
            if (Window.prototype.toString.cc60c320cd31f7c797cace7d0a8f787a === c) return;
            document.cookie = "popunder=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "cc60c320cd31f7c797cace7d0a8f787a", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "cc60c320cd31f7c797cace7d0a8f787a" due to: ' + c);
        }
    },
    '(()=>{const e={apply:(e,t,c)=>{try{const e=c[1],t=c[2];"redirectToAdblockDetected"===e&&"function"==typeof t?.value&&(c[2].value=()=>{})}catch(e){}return Reflect.apply(e,t,c)}};window.Object.defineProperty=new Proxy(window.Object.defineProperty,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["069a24db4a5d4560bb9968124b35e82a"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const e = r[1], t = r[2];
                            "redirectToAdblockDetected" === e && "function" == typeof t?.value && (r[2].value = () => {});
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, e);
            })();
            Object.defineProperty(Window.prototype.toString, "069a24db4a5d4560bb9968124b35e82a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "069a24db4a5d4560bb9968124b35e82a" due to: ' + e);
        }
    },
    "(()=>{const e={apply:(e,r,t)=>{try{const e=r[0];e?.adTree&&(r.shift(),t=[])}catch(e){console.trace(e)}return Reflect.apply(e,r,t)}};window.Array.prototype.splice=new Proxy(window.Array.prototype.splice,e)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2fa6b0fc3f291729ed8dab8e63b1df26"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            const e = r[0];
                            e?.adTree && (r.shift(), t = []);
                        } catch (e) {
                            console.trace(e);
                        }
                        return Reflect.apply(e, r, t);
                    }
                };
                window.Array.prototype.splice = new Proxy(window.Array.prototype.splice, e);
            })();
            Object.defineProperty(Window.prototype.toString, "2fa6b0fc3f291729ed8dab8e63b1df26", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2fa6b0fc3f291729ed8dab8e63b1df26" due to: ' + e);
        }
    },
    "!function(){if(location.pathname.indexOf(\"/iframe/player\")===-1){Object.defineProperty(Object.prototype, 'kununu_mul', { get: function(){ throw null; }, set: function(){ throw null; }});}}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0024181b43199be4e6f6d4dc8cace28f"] === e) return;
            -1 === location.pathname.indexOf("/iframe/player") && Object.defineProperty(Object.prototype, "kununu_mul", {
                get: function() {
                    throw null;
                },
                set: function() {
                    throw null;
                }
            });
            Object.defineProperty(Window.prototype.toString, "0024181b43199be4e6f6d4dc8cace28f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0024181b43199be4e6f6d4dc8cace28f" due to: ' + e);
        }
    },
    '!function(){const r={apply:(r,o,e)=>(e[0]?.includes?.("{}")&&(e[0]="<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>\\n<vmap:VMAP version=\\"1.0\\" xmlns:vmap=\\"http://www.iab.net/videosuite/vmap\\"><vmap:AdBreak timeOffset=\\"start\\" breakType=\\"linear\\" breakId=\\"4f95e542-9da8-480e-8c2a-7ade1ffdcc3d\\"><vmap:AdSource allowMultipleAds=\\"true\\" followRedirects=\\"true\\"><vmap:VASTAdData></vmap:VASTAdData></vmap:AdSource></vmap:AdBreak></vmap:VMAP>"),Reflect.apply(r,o,e))};window.DOMParser.prototype.parseFromString=new Proxy(window.DOMParser.prototype.parseFromString,r)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["631aed795dd7ba8bffc8ac13694e2216"] === e) return;
            !function() {
                const e = {
                    apply: (e, a, r) => (r[0]?.includes?.("{}") && (r[0] = '<?xml version="1.0" encoding="UTF-8"?>\n<vmap:VMAP version="1.0" xmlns:vmap="http://www.iab.net/videosuite/vmap"><vmap:AdBreak timeOffset="start" breakType="linear" breakId="4f95e542-9da8-480e-8c2a-7ade1ffdcc3d"><vmap:AdSource allowMultipleAds="true" followRedirects="true"><vmap:VASTAdData></vmap:VASTAdData></vmap:AdSource></vmap:AdBreak></vmap:VMAP>'), 
                    Reflect.apply(e, a, r))
                };
                window.DOMParser.prototype.parseFromString = new Proxy(window.DOMParser.prototype.parseFromString, e);
            }();
            Object.defineProperty(Window.prototype.toString, "631aed795dd7ba8bffc8ac13694e2216", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "631aed795dd7ba8bffc8ac13694e2216" due to: ' + e);
        }
    },
    '(()=>{window.googletag={cmd:[],apiReady:!0,getVersion:function(){return"202609010101"}};window.pbjs={getConsentMetadata(){}};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d6d22db8f380b5777ac50c35fa683d54 === e) return;
            (() => {
                window.googletag = {
                    cmd: [],
                    apiReady: !0,
                    getVersion: function() {
                        return "202609010101";
                    }
                };
                window.pbjs = {
                    getConsentMetadata() {}
                };
            })();
            Object.defineProperty(Window.prototype.toString, "d6d22db8f380b5777ac50c35fa683d54", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d6d22db8f380b5777ac50c35fa683d54" due to: ' + e);
        }
    },
    '!function(){const e={apply:(e,t,n)=>{if("prg"!==t?.id)return Reflect.apply(e,t,n);const o=Reflect.apply(e,t,n);return Object.defineProperty(o,"top",{value:500}),o}};window.Element.prototype.getBoundingClientRect=new Proxy(window.Element.prototype.getBoundingClientRect,e)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8de36e4bf3b484248c14b692ab7d0b97"] === e) return;
            !function() {
                const e = {
                    apply: (e, t, n) => {
                        if ("prg" !== t?.id) return Reflect.apply(e, t, n);
                        const o = Reflect.apply(e, t, n);
                        return Object.defineProperty(o, "top", {
                            value: 500
                        }), o;
                    }
                };
                window.Element.prototype.getBoundingClientRect = new Proxy(window.Element.prototype.getBoundingClientRect, e);
            }();
            Object.defineProperty(Window.prototype.toString, "8de36e4bf3b484248c14b692ab7d0b97", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8de36e4bf3b484248c14b692ab7d0b97" due to: ' + e);
        }
    },
    "window.atob = function() { };": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bd6f7fef7248ea934c306654651e8882 === e) return;
            window.atob = function() {};
            Object.defineProperty(Window.prototype.toString, "bd6f7fef7248ea934c306654651e8882", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bd6f7fef7248ea934c306654651e8882" due to: ' + e);
        }
    },
    "window.canABP = window.canRunAds = window.canCheckAds = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7fa951f734c0ba707fc4893dc83b1a38"] === e) return;
            window.canABP = window.canRunAds = window.canCheckAds = !0;
            Object.defineProperty(Window.prototype.toString, "7fa951f734c0ba707fc4893dc83b1a38", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7fa951f734c0ba707fc4893dc83b1a38" due to: ' + e);
        }
    },
    "window.canRun = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cb7e5a7f0c3e95af411eb95c880d423d === e) return;
            window.canRun = !0;
            Object.defineProperty(Window.prototype.toString, "cb7e5a7f0c3e95af411eb95c880d423d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cb7e5a7f0c3e95af411eb95c880d423d" due to: ' + e);
        }
    },
    'window.googleToken = "no";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["14f3ab7c380717fd60634b54e8ee9403"] === e) return;
            window.googleToken = "no";
            Object.defineProperty(Window.prototype.toString, "14f3ab7c380717fd60634b54e8ee9403", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "14f3ab7c380717fd60634b54e8ee9403" due to: ' + e);
        }
    },
    '(()=>{const t={construct:(t,c,n)=>{try{const t=c[0],n=(new Error).stack;t&&"function"==typeof t&&t.toString().includes(")):void")&&n.includes("detectAnyAdblocker")&&(c[0]=()=>{})}catch(t){}return Reflect.construct(t,c,n)}};window.Promise=new Proxy(window.Promise,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3d4252a5af8af68f3194e3ff5d924d65"] === e) return;
            (() => {
                const e = {
                    construct: (e, t, o) => {
                        try {
                            const e = t[0], o = (new Error).stack;
                            e && "function" == typeof e && e.toString().includes(")):void") && o.includes("detectAnyAdblocker") && (t[0] = () => {});
                        } catch (e) {}
                        return Reflect.construct(e, t, o);
                    }
                };
                window.Promise = new Proxy(window.Promise, e);
            })();
            Object.defineProperty(Window.prototype.toString, "3d4252a5af8af68f3194e3ff5d924d65", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3d4252a5af8af68f3194e3ff5d924d65" due to: ' + e);
        }
    },
    "(()=>{window.com_adswizz_synchro_decorateUrl=(a)=>a;})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e98a98ef2962b13e300d81c08a1652e0 === e) return;
            window.com_adswizz_synchro_decorateUrl = e => e;
            Object.defineProperty(Window.prototype.toString, "e98a98ef2962b13e300d81c08a1652e0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e98a98ef2962b13e300d81c08a1652e0" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{var a=document.querySelector("body");document.location.hostname.includes("skmedix.pl")&&a&&a.insertAdjacentHTML("beforeend",\'<ins class="adsbygoogle" data-ad-status="filled"><div id="aswift_" style="position: absolute !important; left: -3000px !important;"><iframe id="aswift_"></iframe></div></ins><iframe src="/aframe"></iframe>\')})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["931980a2c6180f6edbcd6f228a2db536"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                var e = document.querySelector("body");
                document.location.hostname.includes("skmedix.pl") && e && e.insertAdjacentHTML("beforeend", '<ins class="adsbygoogle" data-ad-status="filled"><div id="aswift_" style="position: absolute !important; left: -3000px !important;"><iframe id="aswift_"></iframe></div></ins><iframe src="/aframe"></iframe>');
            }));
            Object.defineProperty(Window.prototype.toString, "931980a2c6180f6edbcd6f228a2db536", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "931980a2c6180f6edbcd6f228a2db536" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{   setTimeout(function() { if(typeof show_game_iframe === "function") { show_game_iframe(); } }, 1000); }));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["66e1a81529963f50c62391d4d9356ef0"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    "function" == typeof show_game_iframe && show_game_iframe();
                }), 1e3);
            }));
            Object.defineProperty(Window.prototype.toString, "66e1a81529963f50c62391d4d9356ef0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "66e1a81529963f50c62391d4d9356ef0" due to: ' + e);
        }
    },
    '(()=>{window.sas_idmnet=window.sas_idmnet||{};Object.assign(sas_idmnet,{releaseVideo:function(a){if("object"==typeof videoInit&&"function"==typeof videoInit.start)try{videoInit.start(a,n)}catch(a){}},release:function(){},placementsList:function(){}});const a=function(a,b){if(a&&a.push)for(a.push=b;a.length;)b(a.shift())},b=function(a){try{a()}catch(a){console.error(a)}};"complete"===document.readyState?a(sas_idmnet.cmd,b):window.addEventListener("load",()=>{a(sas_idmnet.cmd,b)})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["35966fc2cd75edd8c085792a4413cc08"] === e) return;
            (() => {
                window.sas_idmnet = window.sas_idmnet || {};
                Object.assign(sas_idmnet, {
                    releaseVideo: function(e) {
                        if ("object" == typeof videoInit && "function" == typeof videoInit.start) try {
                            videoInit.start(e, n);
                        } catch (e) {}
                    },
                    release: function() {},
                    placementsList: function() {}
                });
                const e = function(e, t) {
                    if (e && e.push) for (e.push = t; e.length; ) t(e.shift());
                }, t = function(e) {
                    try {
                        e();
                    } catch (e) {
                        console.error(e);
                    }
                };
                "complete" === document.readyState ? e(sas_idmnet.cmd, t) : window.addEventListener("load", (() => {
                    e(sas_idmnet.cmd, t);
                }));
            })();
            Object.defineProperty(Window.prototype.toString, "35966fc2cd75edd8c085792a4413cc08", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "35966fc2cd75edd8c085792a4413cc08" due to: ' + e);
        }
    },
    "!function(){window.YLHH={bidder:{startAuction:function(){}}};}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["609bede022cc082da833f6d8f49bff77"] === e) return;
            window.YLHH = {
                bidder: {
                    startAuction: function() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "609bede022cc082da833f6d8f49bff77", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "609bede022cc082da833f6d8f49bff77" due to: ' + e);
        }
    },
    "(function(){var c=window.setTimeout;window.setTimeout=function(f,g){return g===1e3&&/#kam-ban-player/.test(f.toString())&&(g*=0.01),c.apply(this,arguments)}.bind(window)})();": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["4706a9dfd57dc72a9584b54986a27381"] === t) return;
            !function() {
                var t = window.setTimeout;
                window.setTimeout = function(e, o) {
                    return 1e3 === o && /#kam-ban-player/.test(e.toString()) && (o *= .01), t.apply(this, arguments);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "4706a9dfd57dc72a9584b54986a27381", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "4706a9dfd57dc72a9584b54986a27381" due to: ' + t);
        }
    },
    "Object.defineProperty(Object.prototype,'getCreativeId',{value:()=>{}});": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bb1e9134a8b4e3c7a0b399a46c02c14b === e) return;
            Object.defineProperty(Object.prototype, "getCreativeId", {
                value: () => {}
            });
            Object.defineProperty(Window.prototype.toString, "bb1e9134a8b4e3c7a0b399a46c02c14b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bb1e9134a8b4e3c7a0b399a46c02c14b" due to: ' + e);
        }
    },
    '(()=>{const t=Object.getOwnPropertyDescriptor,e={apply:(e,n,r)=>{const o=r[0];if(o?.toString?.()?.includes("EventTarget")){const e=t(o,"addEventListener");e?.set?.toString&&(e.set.toString=function(){}),e?.get?.toString&&(e.get.toString=function(){})}return Reflect.apply(e,n,r)}};window.Object.getOwnPropertyDescriptors=new Proxy(window.Object.getOwnPropertyDescriptors,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f5e04b1e897644b8741f5724e8210233 === e) return;
            (() => {
                const e = Object.getOwnPropertyDescriptor, t = {
                    apply: (t, r, n) => {
                        const o = n[0];
                        if (o?.toString?.()?.includes("EventTarget")) {
                            const t = e(o, "addEventListener");
                            t?.set?.toString && (t.set.toString = function() {}), t?.get?.toString && (t.get.toString = function() {});
                        }
                        return Reflect.apply(t, r, n);
                    }
                };
                window.Object.getOwnPropertyDescriptors = new Proxy(window.Object.getOwnPropertyDescriptors, t);
            })();
            Object.defineProperty(Window.prototype.toString, "f5e04b1e897644b8741f5724e8210233", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f5e04b1e897644b8741f5724e8210233" due to: ' + e);
        }
    },
    "window.uabpInject = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2809f16b065b7f9160467af78eee1331"] === e) return;
            window.uabpInject = function() {};
            Object.defineProperty(Window.prototype.toString, "2809f16b065b7f9160467af78eee1331", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2809f16b065b7f9160467af78eee1331" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/checkAds\\(\\);/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["140cb9c461f230aead2587075c4c3389"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/checkAds\(\);/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "140cb9c461f230aead2587075c4c3389", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "140cb9c461f230aead2587075c4c3389" due to: ' + e);
        }
    },
    "window.adblock = true;": () => {
        try {
            const a = "done";
            if (Window.prototype.toString.a512aca8faf6bfd74f571200978abea9 === a) return;
            window.adblock = !0;
            Object.defineProperty(Window.prototype.toString, "a512aca8faf6bfd74f571200978abea9", {
                value: a,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (a) {
            console.error('Error executing AG js rule with uniqueId "a512aca8faf6bfd74f571200978abea9" due to: ' + a);
        }
    },
    "window.ads_unblocked = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["786bc16fd657931f3a0d027130de4773"] === e) return;
            window.ads_unblocked = !0;
            Object.defineProperty(Window.prototype.toString, "786bc16fd657931f3a0d027130de4773", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "786bc16fd657931f3a0d027130de4773" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,o)=>{try{const t=e;t&&"object"==typeof t&&t.context?.bidRequestId&&(e={})}catch(t){}return Reflect.apply(t,e,o)}};window.Object.prototype.hasOwnProperty=new Proxy(window.Object.prototype.hasOwnProperty,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["34e4fe8cb80172726ed88130c50a490c"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            const e = t;
                            e && "object" == typeof e && e.context?.bidRequestId && (t = {});
                        } catch (e) {}
                        return Reflect.apply(e, t, o);
                    }
                };
                window.Object.prototype.hasOwnProperty = new Proxy(window.Object.prototype.hasOwnProperty, e);
            })();
            Object.defineProperty(Window.prototype.toString, "34e4fe8cb80172726ed88130c50a490c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "34e4fe8cb80172726ed88130c50a490c" due to: ' + e);
        }
    },
    '!function(){const r={apply:(r,o,e)=>(e[0]?.includes?.("</VAST>")&&(e[0]=""),Reflect.apply(r,o,e))};window.DOMParser.prototype.parseFromString=new Proxy(window.DOMParser.prototype.parseFromString,r)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["877dd0aed94e4d29a83c4c3327d544f8"] === e) return;
            !function() {
                const e = {
                    apply: (e, r, o) => (o[0]?.includes?.("</VAST>") && (o[0] = ""), Reflect.apply(e, r, o))
                };
                window.DOMParser.prototype.parseFromString = new Proxy(window.DOMParser.prototype.parseFromString, e);
            }();
            Object.defineProperty(Window.prototype.toString, "877dd0aed94e4d29a83c4c3327d544f8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "877dd0aed94e4d29a83c4c3327d544f8" due to: ' + e);
        }
    },
    "window.adsOk = !0;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["58f079e742093da39c91a591e99389ce"] === e) return;
            window.adsOk = !0;
            Object.defineProperty(Window.prototype.toString, "58f079e742093da39c91a591e99389ce", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "58f079e742093da39c91a591e99389ce" due to: ' + e);
        }
    },
    "window.ads_ok = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6038ece558032e1fa11a8e02beb32499"] === e) return;
            window.ads_ok = !0;
            Object.defineProperty(Window.prototype.toString, "6038ece558032e1fa11a8e02beb32499", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6038ece558032e1fa11a8e02beb32499" due to: ' + e);
        }
    },
    '(()=>{const t={construct:(t,n,o)=>{const e=n[0],s=e?.toString(),c=s?.includes("await this.whenGDPRClosed()");return c&&(n[0]=t=>t(!0)),Reflect.construct(t,n,o)}};window.Promise=new Proxy(window.Promise,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2def40885e045b3521a04fe19856fe24"] === e) return;
            (() => {
                const e = {
                    construct: (e, t, o) => {
                        const r = t[0], n = r?.toString(), i = n?.includes("await this.whenGDPRClosed()");
                        return i && (t[0] = e => e(!0)), Reflect.construct(e, t, o);
                    }
                };
                window.Promise = new Proxy(window.Promise, e);
            })();
            Object.defineProperty(Window.prototype.toString, "2def40885e045b3521a04fe19856fe24", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2def40885e045b3521a04fe19856fe24" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/notDetectedBy/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2eed1ef0d478b67cb9b988fd355d6582"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/notDetectedBy/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "2eed1ef0d478b67cb9b988fd355d6582", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2eed1ef0d478b67cb9b988fd355d6582" due to: ' + e);
        }
    },
    "window.adBlockTest = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ea236b492fa35d17f8aeddec6c38ef4a === e) return;
            window.adBlockTest = !0;
            Object.defineProperty(Window.prototype.toString, "ea236b492fa35d17f8aeddec6c38ef4a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ea236b492fa35d17f8aeddec6c38ef4a" due to: ' + e);
        }
    },
    '(function(){var b=XMLHttpRequest.prototype.open,c=/ib\\.adnxs\\.com/i;XMLHttpRequest.prototype.open=function(d,a){if("POST"===d&&c.test(a))this.send=function(){return null},this.setRequestHeader=function(){return null},console.log("AG has blocked request: ",a);else return b.apply(this,arguments)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["14b2658c5d58ff999b0f841402be6327"] === e) return;
            !function() {
                var e = XMLHttpRequest.prototype.open, t = /ib\.adnxs\.com/i;
                XMLHttpRequest.prototype.open = function(o, n) {
                    if ("POST" !== o || !t.test(n)) return e.apply(this, arguments);
                    this.send = function() {
                        return null;
                    }, this.setRequestHeader = function() {
                        return null;
                    }, console.log("AG has blocked request: ", n);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "14b2658c5d58ff999b0f841402be6327", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "14b2658c5d58ff999b0f841402be6327" due to: ' + e);
        }
    },
    '(()=>{window.addEventListener("load",(()=>{"object"==typeof window.player&&"function"==typeof window.player.trigger&&window.player.trigger("playlistComplete")}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["777ecb0cee36adcb947f146ce7e592d2"] === e) return;
            window.addEventListener("load", (() => {
                "object" == typeof window.player && "function" == typeof window.player.trigger && window.player.trigger("playlistComplete");
            }));
            Object.defineProperty(Window.prototype.toString, "777ecb0cee36adcb947f146ce7e592d2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "777ecb0cee36adcb947f146ce7e592d2" due to: ' + e);
        }
    },
    '!function(){if(location.pathname.includes("/source/playerads")){var b=new MutationObserver(function(){var a=document.querySelector(\'script[type="text/javascript"]\');a&&a.textContent.includes(\'"ads": [\')&&(b.disconnect(),a.textContent=a.textContent.replace(/("ads": \\[\\{)[\\s\\S]*?(\\}\\])/,"$1$2"))});b.observe(document,{childList:!0,subtree:!0})}}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.aae0d51166190a469962b4394ad11852 === e) return;
            !function() {
                if (location.pathname.includes("/source/playerads")) {
                    var e = new MutationObserver((function() {
                        var t = document.querySelector('script[type="text/javascript"]');
                        t && t.textContent.includes('"ads": [') && (e.disconnect(), t.textContent = t.textContent.replace(/("ads": \[\{)[\s\S]*?(\}\])/, "$1$2"));
                    }));
                    e.observe(document, {
                        childList: !0,
                        subtree: !0
                    });
                }
            }();
            Object.defineProperty(Window.prototype.toString, "aae0d51166190a469962b4394ad11852", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "aae0d51166190a469962b4394ad11852" due to: ' + e);
        }
    },
    "clientSide.player.play(true);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a5b3c4cf6ebf6b65e649d4696be29d38 === e) return;
            clientSide.player.play(!0);
            Object.defineProperty(Window.prototype.toString, "a5b3c4cf6ebf6b65e649d4696be29d38", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a5b3c4cf6ebf6b65e649d4696be29d38" due to: ' + e);
        }
    },
    "(function(){Object.defineProperty(window, 'ExoLoader', { get: function() { return; } }); var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"getexoloader\"!=a&&-1==b.toString().indexOf('loader')&&c(a,b,d,e)}.bind(document);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a8d7f5b4e27b5a94d3b0c3528bdccb9c === e) return;
            !function() {
                Object.defineProperty(window, "ExoLoader", {
                    get: function() {}
                });
                var e = document.addEventListener;
                document.addEventListener = function(t, n, o, d) {
                    "getexoloader" != t && -1 == n.toString().indexOf("loader") && e(t, n, o, d);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "a8d7f5b4e27b5a94d3b0c3528bdccb9c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a8d7f5b4e27b5a94d3b0c3528bdccb9c" due to: ' + e);
        }
    },
    '(()=>{let t=!1;const e=window.setTimeout,n={apply:(n,o,c)=>{try{c[0]?.toString?.().includes("thisArg.dispatchEvent")&&(t=!0,e((()=>{t=!1}),50))}catch(t){}return Reflect.apply(n,o,c)}};window.setTimeout=new Proxy(window.setTimeout,n);const o=new Set(["readystatechange","load","loadend"]),c={construct:(e,n,c)=>{try{const e=n[0];if(t&&o.has(e)&&location.href.includes("/video/"))return new ProgressEvent(e)}catch(t){}return Reflect.construct(e,n,c)}};window.Event=new Proxy(window.Event,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d370c894efefb5cb0c8a577175abd0b6 === e) return;
            (() => {
                let e = !1;
                const t = window.setTimeout, n = {
                    apply: (n, o, r) => {
                        try {
                            r[0]?.toString?.().includes("thisArg.dispatchEvent") && (e = !0, t((() => {
                                e = !1;
                            }), 50));
                        } catch (e) {}
                        return Reflect.apply(n, o, r);
                    }
                };
                window.setTimeout = new Proxy(window.setTimeout, n);
                const o = new Set([ "readystatechange", "load", "loadend" ]), r = {
                    construct: (t, n, r) => {
                        try {
                            const t = n[0];
                            if (e && o.has(t) && location.href.includes("/video/")) return new ProgressEvent(t);
                        } catch (e) {}
                        return Reflect.construct(t, n, r);
                    }
                };
                window.Event = new Proxy(window.Event, r);
            })();
            Object.defineProperty(Window.prototype.toString, "d370c894efefb5cb0c8a577175abd0b6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d370c894efefb5cb0c8a577175abd0b6" due to: ' + e);
        }
    },
    '((e,t)=>{const n={apply:(n,o,r)=>{try{const s=r[1];if(!s)return Reflect.apply(n,o,r);const c=typeof s;if("string"===c&&s.includes?.(t)){const t=new URL(s);t.searchParams.delete(e);const n=t.href.replace("%2CCuepointPlaylist","");r[1]=n}else if("object"===c&&s instanceof URL&&s.href?.includes?.(t)){s.searchParams.delete(e);const t=s.href.replace("%2CCuepointPlaylist","");r[1]=t}}catch(e){}return Reflect.apply(n,o,r)}};window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,n)})("deviceAdInsertionTypeOverride","/GetPlaybackResources?");': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5f0cb8ad699e93dee39f5abf0dfec256"] === e) return;
            ((e, t) => {
                const r = {
                    apply: (r, o, n) => {
                        try {
                            const c = n[1];
                            if (!c) return Reflect.apply(r, o, n);
                            const a = typeof c;
                            if ("string" === a && c.includes?.(t)) {
                                const t = new URL(c);
                                t.searchParams.delete(e);
                                const r = t.href.replace("%2CCuepointPlaylist", "");
                                n[1] = r;
                            } else if ("object" === a && c instanceof URL && c.href?.includes?.(t)) {
                                c.searchParams.delete(e);
                                const t = c.href.replace("%2CCuepointPlaylist", "");
                                n[1] = t;
                            }
                        } catch (e) {}
                        return Reflect.apply(r, o, n);
                    }
                };
                window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, r);
            })("deviceAdInsertionTypeOverride", "/GetPlaybackResources?");
            Object.defineProperty(Window.prototype.toString, "5f0cb8ad699e93dee39f5abf0dfec256", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5f0cb8ad699e93dee39f5abf0dfec256" due to: ' + e);
        }
    },
    '(()=>{if(window.self!==window.top)try{if("object"==typeof localStorage)return}catch(a){delete window.localStorage,window.localStorage={setItem(){},getItem(){},removeItem(){},clear(){}}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6c5874d9ea24235e4a8490028ce09e66"] === e) return;
            (() => {
                if (window.self !== window.top) try {
                    if ("object" == typeof localStorage) return;
                } catch (e) {
                    delete window.localStorage, window.localStorage = {
                        setItem() {},
                        getItem() {},
                        removeItem() {},
                        clear() {}
                    };
                }
            })();
            Object.defineProperty(Window.prototype.toString, "6c5874d9ea24235e4a8490028ce09e66", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6c5874d9ea24235e4a8490028ce09e66" due to: ' + e);
        }
    },
    '(()=>{const n={apply:(n,o,t)=>{try{"open"===o?.name&&"_blank"===t?.[2]&&(o=window.open)}catch(n){}return Reflect.apply(n,o,t)}};window.Function.prototype.call=new Proxy(window.Function.prototype.call,n)})();': () => {
        try {
            const c = "done";
            if (Window.prototype.toString.a95df31bcc6b31ccddfc5266597ca48a === c) return;
            (() => {
                const c = {
                    apply: (c, e, o) => {
                        try {
                            "open" === e?.name && "_blank" === o?.[2] && (e = window.open);
                        } catch (c) {}
                        return Reflect.apply(c, e, o);
                    }
                };
                window.Function.prototype.call = new Proxy(window.Function.prototype.call, c);
            })();
            Object.defineProperty(Window.prototype.toString, "a95df31bcc6b31ccddfc5266597ca48a", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "a95df31bcc6b31ccddfc5266597ca48a" due to: ' + c);
        }
    },
    "(()=>{const R=/https:\\/\\/vexfile\\.com\\/download\\/[A-Za-z0-9_-]+\\/[A-Za-z0-9_-]+/,M='You must visit the pre-download page (click) and complete the CAPTCHA to access the download.';let u=null,k=0,b=null,m=null;const g=()=>{const s=document.querySelectorAll('script:not([src])');for(const x of s){const q=x.textContent.match(R);if(q)return q[0]}return null},a=()=>{if(!b)return;if(k&&u){b.href=u;b.classList.remove('dl-locked');b.style.opacity='1';b.style.cursor='pointer';if(m)m.style.display='none'}else{b.removeAttribute('href');b.classList.add('dl-locked');b.style.opacity='.5';b.style.cursor='not-allowed'}},h=()=>{if(!m)return;m.textContent=M;m.style.display='block';m.scrollIntoView({block:'center',behavior:'smooth'})},c=()=>{const t=document.querySelector('.container_theme');if(!t||t.querySelector('.dl-bypass'))return;b=document.createElement('a');b.className='btn-download dl-bypass';b.innerHTML='<span style=\"position:relative;z-index:0\">Download a file</span>';b.style.cssText='margin:0 auto;padding:16px 30px;border-radius:15px;display:table;overflow:hidden;background:linear-gradient(135deg,rgba(165,32,228,1) 0%,rgba(0,224,184,1) 100%);font-size:18px;font-weight:500;font-family:Poppins;color:rgb(255,255,255);position:relative;border:none;transition:.4s linear;-webkit-transition:.4s linear;margin-top:10px;margin-bottom:10px;min-width:270px;text-align:center;';b.addEventListener('click',e=>{if(!k||!u){e.preventDefault();h()}});m=document.createElement('div');m.className='dl-msg';m.style.cssText='display:none;margin:10px auto;padding:10px;border:1px solid rgb(255,107,107);border-radius:8px;color:rgb(255,107,107);background:rgba(255,107,107,.1);font-size:14px;text-align:center;';t.prepend(b);t.insertBefore(m,b.nextSibling);a()},d=()=>{if(k)return;const z=g();if(!z)return;k=1;u=z;a()},f=window.fetch,j=()=>{const z=g();if(z){u=z;document.querySelectorAll('a.offer-link').forEach(e=>{e.href=z})}c()};window.fetch=function(){const p=f.apply(this,arguments);try{const x=typeof arguments[0]==='string'?arguments[0]:(arguments[0]&&arguments[0].url)||'';if(x.indexOf('/verify-cf-captcha')!==-1){p.then(r=>r.clone().json()).then(v=>{if(v&&v.success)d()}).catch(()=>{})}}catch(e){}return p};new MutationObserver(j).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',j);j()})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d4b020e918eba36049c70169861f2374 === e) return;
            (() => {
                const e = /https:\/\/vexfile\.com\/download\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+/;
                let t = null, n = 0, o = null, r = null;
                const i = () => {
                    const t = document.querySelectorAll("script:not([src])");
                    for (const n of t) {
                        const t = n.textContent.match(e);
                        if (t) return t[0];
                    }
                    return null;
                }, l = () => {
                    if (o) if (n && t) {
                        o.href = t;
                        o.classList.remove("dl-locked");
                        o.style.opacity = "1";
                        o.style.cursor = "pointer";
                        r && (r.style.display = "none");
                    } else {
                        o.removeAttribute("href");
                        o.classList.add("dl-locked");
                        o.style.opacity = ".5";
                        o.style.cursor = "not-allowed";
                    }
                }, s = () => {
                    const e = document.querySelector(".container_theme");
                    if (e && !e.querySelector(".dl-bypass")) {
                        o = document.createElement("a");
                        o.className = "btn-download dl-bypass";
                        o.innerHTML = '<span style="position:relative;z-index:0">Download a file</span>';
                        o.style.cssText = "margin:0 auto;padding:16px 30px;border-radius:15px;display:table;overflow:hidden;background:linear-gradient(135deg,rgba(165,32,228,1) 0%,rgba(0,224,184,1) 100%);font-size:18px;font-weight:500;font-family:Poppins;color:rgb(255,255,255);position:relative;border:none;transition:.4s linear;-webkit-transition:.4s linear;margin-top:10px;margin-bottom:10px;min-width:270px;text-align:center;";
                        o.addEventListener("click", (e => {
                            if (!n || !t) {
                                e.preventDefault();
                                (() => {
                                    if (r) {
                                        r.textContent = "You must visit the pre-download page (click) and complete the CAPTCHA to access the download.";
                                        r.style.display = "block";
                                        r.scrollIntoView({
                                            block: "center",
                                            behavior: "smooth"
                                        });
                                    }
                                })();
                            }
                        }));
                        r = document.createElement("div");
                        r.className = "dl-msg";
                        r.style.cssText = "display:none;margin:10px auto;padding:10px;border:1px solid rgb(255,107,107);border-radius:8px;color:rgb(255,107,107);background:rgba(255,107,107,.1);font-size:14px;text-align:center;";
                        e.prepend(o);
                        e.insertBefore(r, o.nextSibling);
                        l();
                    }
                }, a = window.fetch, c = () => {
                    const e = i();
                    if (e) {
                        t = e;
                        document.querySelectorAll("a.offer-link").forEach((t => {
                            t.href = e;
                        }));
                    }
                    s();
                };
                window.fetch = function() {
                    const e = a.apply(this, arguments);
                    try {
                        -1 !== ("string" == typeof arguments[0] ? arguments[0] : arguments[0] && arguments[0].url || "").indexOf("/verify-cf-captcha") && e.then((e => e.clone().json())).then((e => {
                            e && e.success && (() => {
                                if (n) return;
                                const e = i();
                                if (e) {
                                    n = 1;
                                    t = e;
                                    l();
                                }
                            })();
                        })).catch((() => {}));
                    } catch (e) {}
                    return e;
                };
                new MutationObserver(c).observe(document.documentElement, {
                    childList: !0,
                    subtree: !0
                });
                document.addEventListener("DOMContentLoaded", c);
                c();
            })();
            Object.defineProperty(Window.prototype.toString, "d4b020e918eba36049c70169861f2374", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d4b020e918eba36049c70169861f2374" due to: ' + e);
        }
    },
    '(()=>{const e=JSON.parse,t=Response.prototype.json,r=new WeakSet,s=e=>null!==e&&"object"==typeof e,a=e=>{if(!Array.isArray(e))return[];const t=e=>"number"==typeof e||"string"==typeof e&&""!==e.trim()?Number(e):NaN,r=e.filter(s).map(({start:e,end:r})=>({start:t(e),end:t(r)})).filter(({start:e,end:t})=>Number.isFinite(e)&&Number.isFinite(t)&&e>=0&&t>e).sort((e,t)=>e.start-t.start),a=[];for(const e of r){const t=a.at(-1);t&&e.start<=t.end?t.end=Math.max(t.end,e.end):a.push(e)}return a},n=(e,t)=>e.reduce((e,{start:r,end:s})=>e+Math.max(0,Math.min(s,t)-r),0),i=(e,t)=>e.reduce((e,{start:r,end:s})=>s<=t+1e-6?e+s-r:e,0),o=e=>"urn:com:philo:event:ad:regions"===e?.uri||"string"==typeof e?.messageData&&e.messageData.includes(\'"ad_breaks"\'),u=(t,r)=>{if(!Array.isArray(t.periods)||!t.periods.every(s))return!1;const u=[];for(const r of t.periods)if(Array.isArray(r.eventStreams))for(const t of r.eventStreams)if(o(t)&&"string"==typeof t.messageData)try{const r=Reflect.apply(e,JSON,[t.messageData]);u.push(...a(r?.ad_breaks))}catch{}const d=a(u);return!!d.length&&(t.periods=t.periods.filter((e,t)=>!(e=>Array.isArray(e.adaptationSets)&&e.adaptationSets.some(e=>"string"==typeof e?.timeline?.segmentURLTemplate&&e.timeline.segmentURLTemplate.includes("/ad/")))(e)),t.periods.forEach((e,t)=>{if(Number.isFinite(e.startTime)){const t=e.startTime;e.startTime=t-i(d,t)}"index"in e&&(e.index=t),Array.isArray(e.eventStreams)&&(e.eventStreams=e.eventStreams.filter((e,t)=>!o(e)))}),Number.isFinite(t.duration)&&(t.duration-=n(d,t.duration)),!0)},d=(e,t)=>{if(!e||"object"!=typeof e||r.has(e))return e;const o=u(e),d=(e=>{if(!s(e.url_to_thumbs)||Array.isArray(e.url_to_thumbs)||!Array.isArray(e.ad_breaks))return!1;const t=a(e.ad_breaks);if(!t.length)return!1;for(const r of Object.keys(e.url_to_thumbs)){if(r.includes("/ad/")){delete e.url_to_thumbs[r];continue}const s=e.url_to_thumbs[r];if(Array.isArray(s))for(const e of s)if(Number.isFinite(e?.pt)){const r=e.pt;e.pt=r-i(t,r)}}return delete e.ad_breaks,Number.isFinite(e.available_duration_seconds)&&(e.available_duration_seconds-=n(t,e.available_duration_seconds)),!0})(e);return(o||d)&&r.add(e),e},c={apply:(e,t,r)=>{const s=Reflect.apply(e,t,r);try{return d(s)}catch(e){return s}}};JSON.parse=new Proxy(e,c);const p={apply:async(e,t,r)=>{const s=await Reflect.apply(e,t,r);try{return d(s)}catch(e){return s}}};Response.prototype.json=new Proxy(t,p)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cde9bb8af864ebcfcb79d446284c6e7e === e) return;
            (() => {
                const e = JSON.parse, t = Response.prototype.json, r = new WeakSet, a = e => null !== e && "object" == typeof e, s = e => {
                    if (!Array.isArray(e)) return [];
                    const t = e => "number" == typeof e || "string" == typeof e && "" !== e.trim() ? Number(e) : NaN, r = e.filter(a).map((({start: e, end: r}) => ({
                        start: t(e),
                        end: t(r)
                    }))).filter((({start: e, end: t}) => Number.isFinite(e) && Number.isFinite(t) && e >= 0 && t > e)).sort(((e, t) => e.start - t.start)), s = [];
                    for (const e of r) {
                        const t = s.at(-1);
                        t && e.start <= t.end ? t.end = Math.max(t.end, e.end) : s.push(e);
                    }
                    return s;
                }, n = (e, t) => e.reduce(((e, {start: r, end: a}) => e + Math.max(0, Math.min(a, t) - r)), 0), o = (e, t) => e.reduce(((e, {start: r, end: a}) => a <= t + 1e-6 ? e + a - r : e), 0), i = e => "urn:com:philo:event:ad:regions" === e?.uri || "string" == typeof e?.messageData && e.messageData.includes('"ad_breaks"'), c = (t, r) => {
                    if (!Array.isArray(t.periods) || !t.periods.every(a)) return !1;
                    const c = [];
                    for (const r of t.periods) if (Array.isArray(r.eventStreams)) for (const t of r.eventStreams) if (i(t) && "string" == typeof t.messageData) try {
                        const r = Reflect.apply(e, JSON, [ t.messageData ]);
                        c.push(...s(r?.ad_breaks));
                    } catch {}
                    const d = s(c);
                    return !!d.length && (t.periods = t.periods.filter(((e, t) => !(e => Array.isArray(e.adaptationSets) && e.adaptationSets.some((e => "string" == typeof e?.timeline?.segmentURLTemplate && e.timeline.segmentURLTemplate.includes("/ad/"))))(e))), 
                    t.periods.forEach(((e, t) => {
                        if (Number.isFinite(e.startTime)) {
                            const t = e.startTime;
                            e.startTime = t - o(d, t);
                        }
                        "index" in e && (e.index = t), Array.isArray(e.eventStreams) && (e.eventStreams = e.eventStreams.filter(((e, t) => !i(e))));
                    })), Number.isFinite(t.duration) && (t.duration -= n(d, t.duration)), !0);
                }, d = (e, t) => {
                    if (!e || "object" != typeof e || r.has(e)) return e;
                    const i = c(e), d = (e => {
                        if (!a(e.url_to_thumbs) || Array.isArray(e.url_to_thumbs) || !Array.isArray(e.ad_breaks)) return !1;
                        const t = s(e.ad_breaks);
                        if (!t.length) return !1;
                        for (const r of Object.keys(e.url_to_thumbs)) {
                            if (r.includes("/ad/")) {
                                delete e.url_to_thumbs[r];
                                continue;
                            }
                            const a = e.url_to_thumbs[r];
                            if (Array.isArray(a)) for (const e of a) if (Number.isFinite(e?.pt)) {
                                const r = e.pt;
                                e.pt = r - o(t, r);
                            }
                        }
                        return delete e.ad_breaks, Number.isFinite(e.available_duration_seconds) && (e.available_duration_seconds -= n(t, e.available_duration_seconds)), 
                        !0;
                    })(e);
                    return (i || d) && r.add(e), e;
                }, u = {
                    apply: (e, t, r) => {
                        const a = Reflect.apply(e, t, r);
                        try {
                            return d(a);
                        } catch (e) {
                            return a;
                        }
                    }
                };
                JSON.parse = new Proxy(e, u);
                const p = {
                    apply: async (e, t, r) => {
                        const a = await Reflect.apply(e, t, r);
                        try {
                            return d(a);
                        } catch (e) {
                            return a;
                        }
                    }
                };
                Response.prototype.json = new Proxy(t, p);
            })();
            Object.defineProperty(Window.prototype.toString, "cde9bb8af864ebcfcb79d446284c6e7e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cde9bb8af864ebcfcb79d446284c6e7e" due to: ' + e);
        }
    },
    '(()=>{if(window!==window.top)return;const e=[1e3,3e3,5e3,8e3,12e3,16e3,2e4,25e3,3e4,35e3,4e4,45e3],t=e=>new Promise(t=>window.setTimeout(t,e)),n=e=>Array.isArray(e)?e[0]:e,r=e=>{if("string"!=typeof e)return null;const t=e.indexOf("{"),n=e.indexOf("["),r=-1!==t&&-1!==n?Math.min(t,n):Math.max(t,n);if(-1===r)return null;const s=Math.max(e.lastIndexOf("}"),e.lastIndexOf("]"));if(s<r)return null;try{return{prefix:e.slice(0,r),suffix:e.slice(s+1),value:JSON.parse(e.slice(r,s+1))}}catch{return null}},s=e=>e.prefix+JSON.stringify(e.value)+e.suffix,a=(e,t)=>{const n=new URLSearchParams;for(const[e,r]of Object.entries(t))null!=r&&n.set(e,String(r));const r=new URLSearchParams;return r.set("contentType",e||"application/x-vudu-url-note"),r.set("query",n.toString()),r.toString()},o=(e,t)=>e>=200&&e<300&&(!t||"object"!=typeof t||"error"!==n(t._type)),i=e=>e&&"object"==typeof e&&/too soon to stop/i.test(String(n(e.text)||"")),c=window.XMLHttpRequest,l=c.prototype,d=l.open,p=l.send,u=Object.getOwnPropertyDescriptor(l,"responseText");if(!u?.get)return;const f=u.get,y=new WeakSet,h=new WeakMap,S=new WeakMap,g=(e,t,n,s,i)=>new Promise(l=>{const u={_type:s,accountId:i.accountId,advertContentId:i.advertContentId,advertStreamingSessionId:i.advertStreamingSessionId,claimedAppId:n.claimedAppId||"winWeb",contentEncoding:n.contentEncoding||"gzip",format:n.format||"application/json",noCache:n.noCache||"true",sessionKey:n.sessionKey};"advertStreamingSessionStop"===s&&(u.playbackSeconds="0");const h=new c;y.add(h),Reflect.apply(d,h,["POST",e,!0]),h.setRequestHeader("Content-Type","application/x-www-form-urlencoded;charset=UTF-8"),h.onreadystatechange=()=>{if(h.readyState!==c.DONE)return;let e="";try{e=Reflect.apply(f,h,[])}catch{}const t=r(e)?.value??e;l({success:o(h.status,t),response:t})},h.onerror=()=>l({success:!1,response:null}),Reflect.apply(p,h,[a(t,u)])}),m=e=>{Object.prototype.hasOwnProperty.call(e,"midRollSpotSecond")&&(e.midRollSpotSecond=[])},w=async(e,r,s,a)=>{const o={accountId:n(s.accountId)||r.accountId,advertContentId:n(s.advertContentId),advertStreamingSessionId:n(s.advertStreamingSessionId)};if(!(await g(e.url,e.parsedRequest.contentType,r,"advertStreamingSessionStart",o)).success)return!1;const c=performance.now();for(const n of a){const s=n-(performance.now()-c);s>0&&await t(s);const a=await g(e.url,e.parsedRequest.contentType,r,"advertStreamingSessionStop",o);if(a.success)return!0;if(!i(a.response))return!1}return!1},R=async(t,a)=>{const o=(e=>{const t=r(e);if(!t||"advertContentResponse"!==n(t.value?._type))return null;const s=n(t.value.advertContent);if(!s)return null;const a=n(s.advertStreamingSessions);return{parsed:t,advertContent:s,prerolls:(Array.isArray(a?.advertStreamingSession)?a.advertStreamingSession:[]).filter(e=>"preRoll"===n(e.advertType))}})(a);if(!o)return a;const{parsed:i,advertContent:c,prerolls:l}=o,d=t.parsedRequest.query;if(0===l.length||!d.sessionKey)return m(c),s(i);const p=(t=>{const r=new Set(e);for(const e of t){const t=Number(n(n(e.advert)?.lengthSeconds));Number.isFinite(t)&&t>0&&(r.add(Math.max(1e3,1e3*(t-1))),r.add(1e3*t),r.add(1e3*(t+2)))}return[...r].sort((e,t)=>e-t)})(l);for(const e of l)if(!await w(t,d,e,p))return m(c),s(i);return delete c.advertStreamingSessions,m(c),s(i)};l.open=function(e,t,...n){return y.has(this)||h.set(this,{url:t,parsedRequest:null,holding:!1,released:!1}),Reflect.apply(d,this,[e,t,...n])},l.send=function(e){if(y.has(this))return Reflect.apply(p,this,[e]);const t=h.get(this)??{url:"",holding:!1,released:!1},n=(e=>{if("string"!=typeof e)return null;try{const t=new URLSearchParams(e),n=t.get("query");return n?{contentType:t.get("contentType"),query:Object.fromEntries(new URLSearchParams(n))}:null}catch{return null}})(e);if(t.parsedRequest=n,"advertContentRequest"===n?.query?._type){const e=this.onreadystatechange;"function"==typeof e&&(this.onreadystatechange=n=>{if(this.readyState!==c.DONE)return Reflect.apply(e,this,[n]);if(t.released||t.holding)return;let r;t.holding=!0;try{r=Reflect.apply(f,this,[])}catch{return t.released=!0,Reflect.apply(e,this,[n])}R(t,r).then(r=>{S.set(this,r),t.released=!0,t.holding=!1,Reflect.apply(e,this,[n])}).catch(()=>{S.delete(this),t.released=!0,t.holding=!1,Reflect.apply(e,this,[n])})}),h.set(this,t)}return Reflect.apply(p,this,[e])},Object.defineProperty(l,"responseText",{configurable:u.configurable,enumerable:u.enumerable,get(){return y.has(this)?Reflect.apply(f,this,[]):S.has(this)?S.get(this):Reflect.apply(f,this,[])},set:u.set})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a35b1e783e23dee25cbf885980973149 === e) return;
            (() => {
                if (window !== window.top) return;
                const e = [ 1e3, 3e3, 5e3, 8e3, 12e3, 16e3, 2e4, 25e3, 3e4, 35e3, 4e4, 45e3 ], t = e => new Promise((t => window.setTimeout(t, e))), n = e => Array.isArray(e) ? e[0] : e, r = e => {
                    if ("string" != typeof e) return null;
                    const t = e.indexOf("{"), n = e.indexOf("["), r = -1 !== t && -1 !== n ? Math.min(t, n) : Math.max(t, n);
                    if (-1 === r) return null;
                    const s = Math.max(e.lastIndexOf("}"), e.lastIndexOf("]"));
                    if (s < r) return null;
                    try {
                        return {
                            prefix: e.slice(0, r),
                            suffix: e.slice(s + 1),
                            value: JSON.parse(e.slice(r, s + 1))
                        };
                    } catch {
                        return null;
                    }
                }, s = e => e.prefix + JSON.stringify(e.value) + e.suffix, o = (e, t) => {
                    const n = new URLSearchParams;
                    for (const [e, r] of Object.entries(t)) null != r && n.set(e, String(r));
                    const r = new URLSearchParams;
                    return r.set("contentType", e || "application/x-vudu-url-note"), r.set("query", n.toString()), 
                    r.toString();
                }, a = (e, t) => e >= 200 && e < 300 && (!t || "object" != typeof t || "error" !== n(t._type)), i = e => e && "object" == typeof e && /too soon to stop/i.test(String(n(e.text) || "")), c = window.XMLHttpRequest, l = c.prototype, d = l.open, u = l.send, p = Object.getOwnPropertyDescriptor(l, "responseText");
                if (!p?.get) return;
                const f = p.get, y = new WeakSet, h = new WeakMap, S = new WeakMap, g = (e, t, n, s, i) => new Promise((l => {
                    const p = {
                        _type: s,
                        accountId: i.accountId,
                        advertContentId: i.advertContentId,
                        advertStreamingSessionId: i.advertStreamingSessionId,
                        claimedAppId: n.claimedAppId || "winWeb",
                        contentEncoding: n.contentEncoding || "gzip",
                        format: n.format || "application/json",
                        noCache: n.noCache || "true",
                        sessionKey: n.sessionKey
                    };
                    "advertStreamingSessionStop" === s && (p.playbackSeconds = "0");
                    const h = new c;
                    y.add(h), Reflect.apply(d, h, [ "POST", e, !0 ]), h.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=UTF-8"), 
                    h.onreadystatechange = () => {
                        if (h.readyState !== c.DONE) return;
                        let e = "";
                        try {
                            e = Reflect.apply(f, h, []);
                        } catch {}
                        const t = r(e)?.value ?? e;
                        l({
                            success: a(h.status, t),
                            response: t
                        });
                    }, h.onerror = () => l({
                        success: !1,
                        response: null
                    }), Reflect.apply(u, h, [ o(t, p) ]);
                })), m = e => {
                    Object.prototype.hasOwnProperty.call(e, "midRollSpotSecond") && (e.midRollSpotSecond = []);
                }, w = async (e, r, s, o) => {
                    const a = {
                        accountId: n(s.accountId) || r.accountId,
                        advertContentId: n(s.advertContentId),
                        advertStreamingSessionId: n(s.advertStreamingSessionId)
                    };
                    if (!(await g(e.url, e.parsedRequest.contentType, r, "advertStreamingSessionStart", a)).success) return !1;
                    const c = performance.now();
                    for (const n of o) {
                        const s = n - (performance.now() - c);
                        s > 0 && await t(s);
                        const o = await g(e.url, e.parsedRequest.contentType, r, "advertStreamingSessionStop", a);
                        if (o.success) return !0;
                        if (!i(o.response)) return !1;
                    }
                    return !1;
                }, v = async (t, o) => {
                    const a = (e => {
                        const t = r(e);
                        if (!t || "advertContentResponse" !== n(t.value?._type)) return null;
                        const s = n(t.value.advertContent);
                        if (!s) return null;
                        const o = n(s.advertStreamingSessions);
                        return {
                            parsed: t,
                            advertContent: s,
                            prerolls: (Array.isArray(o?.advertStreamingSession) ? o.advertStreamingSession : []).filter((e => "preRoll" === n(e.advertType)))
                        };
                    })(o);
                    if (!a) return o;
                    const {parsed: i, advertContent: c, prerolls: l} = a, d = t.parsedRequest.query;
                    if (0 === l.length || !d.sessionKey) return m(c), s(i);
                    const u = (t => {
                        const r = new Set(e);
                        for (const e of t) {
                            const t = Number(n(n(e.advert)?.lengthSeconds));
                            Number.isFinite(t) && t > 0 && (r.add(Math.max(1e3, 1e3 * (t - 1))), r.add(1e3 * t), 
                            r.add(1e3 * (t + 2)));
                        }
                        return [ ...r ].sort(((e, t) => e - t));
                    })(l);
                    for (const e of l) if (!await w(t, d, e, u)) return m(c), s(i);
                    return delete c.advertStreamingSessions, m(c), s(i);
                };
                l.open = function(e, t, ...n) {
                    return y.has(this) || h.set(this, {
                        url: t,
                        parsedRequest: null,
                        holding: !1,
                        released: !1
                    }), Reflect.apply(d, this, [ e, t, ...n ]);
                }, l.send = function(e) {
                    if (y.has(this)) return Reflect.apply(u, this, [ e ]);
                    const t = h.get(this) ?? {
                        url: "",
                        holding: !1,
                        released: !1
                    }, n = (e => {
                        if ("string" != typeof e) return null;
                        try {
                            const t = new URLSearchParams(e), n = t.get("query");
                            return n ? {
                                contentType: t.get("contentType"),
                                query: Object.fromEntries(new URLSearchParams(n))
                            } : null;
                        } catch {
                            return null;
                        }
                    })(e);
                    if (t.parsedRequest = n, "advertContentRequest" === n?.query?._type) {
                        const e = this.onreadystatechange;
                        "function" == typeof e && (this.onreadystatechange = n => {
                            if (this.readyState !== c.DONE) return Reflect.apply(e, this, [ n ]);
                            if (t.released || t.holding) return;
                            let r;
                            t.holding = !0;
                            try {
                                r = Reflect.apply(f, this, []);
                            } catch {
                                return t.released = !0, Reflect.apply(e, this, [ n ]);
                            }
                            v(t, r).then((r => {
                                S.set(this, r), t.released = !0, t.holding = !1, Reflect.apply(e, this, [ n ]);
                            })).catch((() => {
                                S.delete(this), t.released = !0, t.holding = !1, Reflect.apply(e, this, [ n ]);
                            }));
                        }), h.set(this, t);
                    }
                    return Reflect.apply(u, this, [ e ]);
                }, Object.defineProperty(l, "responseText", {
                    configurable: p.configurable,
                    enumerable: p.enumerable,
                    get() {
                        return y.has(this) ? Reflect.apply(f, this, []) : S.has(this) ? S.get(this) : Reflect.apply(f, this, []);
                    },
                    set: p.set
                });
            })();
            Object.defineProperty(Window.prototype.toString, "a35b1e783e23dee25cbf885980973149", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a35b1e783e23dee25cbf885980973149" due to: ' + e);
        }
    },
    '(()=>{const e={cmpConsentVendors:",s2657,",event:"cmpEvent"},n=()=>{setTimeout((()=>{"function"==typeof window.dataLayer?.push&&window.dataLayer.push(e)}),1e3)};"loading"===document.readyState?window.addEventListener("load",n):n()})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f4e87ab01db8b24094d849d15976f257 === e) return;
            (() => {
                const e = {
                    cmpConsentVendors: ",s2657,",
                    event: "cmpEvent"
                }, t = () => {
                    setTimeout((() => {
                        "function" == typeof window.dataLayer?.push && window.dataLayer.push(e);
                    }), 1e3);
                };
                "loading" === document.readyState ? window.addEventListener("load", t) : t();
            })();
            Object.defineProperty(Window.prototype.toString, "f4e87ab01db8b24094d849d15976f257", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f4e87ab01db8b24094d849d15976f257" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,n)=>{try{const t=n[0];7e3===n[1]&&"function"==typeof t&&t.toString().includes("[native code]")&&(n[1]=0)}catch(t){}return Reflect.apply(t,e,n)}};window.setTimeout=new Proxy(window.setTimeout,t);const e=window.EventTarget.prototype.addEventListener,n={apply:(t,n,o)=>{try{if("DOMContentLoaded"===o[0]){const t=document.querySelector(\'body > iframe[src="javascript:false"]\');t&&(t.contentWindow.setTimeout=window.setTimeout,EventTarget.prototype.addEventListener=e)}}catch(t){}return Reflect.apply(t,n,o)}};window.EventTarget.prototype.addEventListener=new Proxy(window.EventTarget.prototype.addEventListener,n)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b9bcf247e4a2f78b10edbe73e7065dc7 === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            const e = o[0];
                            7e3 === o[1] && "function" == typeof e && e.toString().includes("[native code]") && (o[1] = 0);
                        } catch (e) {}
                        return Reflect.apply(e, t, o);
                    }
                };
                window.setTimeout = new Proxy(window.setTimeout, e);
                const t = window.EventTarget.prototype.addEventListener, o = {
                    apply: (e, o, n) => {
                        try {
                            if ("DOMContentLoaded" === n[0]) {
                                const e = document.querySelector('body > iframe[src="javascript:false"]');
                                e && (e.contentWindow.setTimeout = window.setTimeout, EventTarget.prototype.addEventListener = t);
                            }
                        } catch (e) {}
                        return Reflect.apply(e, o, n);
                    }
                };
                window.EventTarget.prototype.addEventListener = new Proxy(window.EventTarget.prototype.addEventListener, o);
            })();
            Object.defineProperty(Window.prototype.toString, "b9bcf247e4a2f78b10edbe73e7065dc7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b9bcf247e4a2f78b10edbe73e7065dc7" due to: ' + e);
        }
    },
    "(()=>{const r={apply:(r,t,p)=>{try{if(p[0]?.isAffiliate)return}catch(r){}return Reflect.apply(r,t,p)}};window.Array.prototype.push=new Proxy(window.Array.prototype.push,r)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6b25d47adf4d5da91c359dc2fe2f3012"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        try {
                            if (t[0]?.isAffiliate) return;
                        } catch (e) {}
                        return Reflect.apply(e, r, t);
                    }
                };
                window.Array.prototype.push = new Proxy(window.Array.prototype.push, e);
            })();
            Object.defineProperty(Window.prototype.toString, "6b25d47adf4d5da91c359dc2fe2f3012", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6b25d47adf4d5da91c359dc2fe2f3012" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,o)=>{try{const t=o[0];t?.matches?.("azuki-reader")&&!0===t?.showAd&&Object.defineProperty(o[0],"showAd",{value:!1})}catch(t){}return Reflect.apply(t,e,o)}};window.Function.prototype.bind=new Proxy(window.Function.prototype.bind,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d1f854731b5f25e5cd38f2df757a118b === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            const e = o[0];
                            e?.matches?.("azuki-reader") && !0 === e?.showAd && Object.defineProperty(o[0], "showAd", {
                                value: !1
                            });
                        } catch (e) {}
                        return Reflect.apply(e, t, o);
                    }
                };
                window.Function.prototype.bind = new Proxy(window.Function.prototype.bind, e);
            })();
            Object.defineProperty(Window.prototype.toString, "d1f854731b5f25e5cd38f2df757a118b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d1f854731b5f25e5cd38f2df757a118b" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{"function"==typeof showgame&&showgame()}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["60639f622c0aeeaed4d3c6402add6364"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof showgame && showgame();
            }));
            Object.defineProperty(Window.prototype.toString, "60639f622c0aeeaed4d3c6402add6364", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "60639f622c0aeeaed4d3c6402add6364" due to: ' + e);
        }
    },
    '(()=>{const e=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").set,t=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML").get;Object.defineProperty(Element.prototype,"innerHTML",{get(){const e=t.call(this);return e.includes("delete window")?"":e},set(t){e.call(this,t)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e233c6aa26d14c122933ca24bb028498 === e) return;
            (() => {
                const e = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").set, t = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML").get;
                Object.defineProperty(Element.prototype, "innerHTML", {
                    get() {
                        const e = t.call(this);
                        return e.includes("delete window") ? "" : e;
                    },
                    set(t) {
                        e.call(this, t);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "e233c6aa26d14c122933ca24bb028498", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e233c6aa26d14c122933ca24bb028498" due to: ' + e);
        }
    },
    '(()=>{const e=new Event("resize"),t=()=>{const t=document.querySelector(".flexrow.app > div");if(!(()=>{if(!localStorage._ppp)return!1;try{return void 0!==JSON.parse(localStorage._ppp)?.["0_uid"]}catch{return!1}})()&&t)try{const i=Object.getOwnPropertyDescriptor(window,"innerWidth").get,n=Object.getOwnPropertyDescriptor(window,"innerHeight").get,o=i.call(window),r=n.call(window);if(t.clientWidth<o){const e=o-t.clientWidth;Object.defineProperty(window,"innerWidth",{configurable:!0,get:()=>i.call(window)+e})}if(t.clientHeight<r){const e=r-t.clientHeight;Object.defineProperty(window,"innerHeight",{configurable:!0,get:()=>n.call(window)+e})}window.dispatchEvent(e)}catch(e){console.error("Failed to override window size:",e)}};"complete"===document.readyState?t():window.addEventListener("load",t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["984e6130a06bfd3c7292c404aa7a835f"] === e) return;
            (() => {
                const e = new Event("resize"), t = () => {
                    const t = document.querySelector(".flexrow.app > div");
                    if (!(() => {
                        if (!localStorage._ppp) return !1;
                        try {
                            return void 0 !== JSON.parse(localStorage._ppp)?.["0_uid"];
                        } catch {
                            return !1;
                        }
                    })() && t) try {
                        const r = Object.getOwnPropertyDescriptor(window, "innerWidth").get, n = Object.getOwnPropertyDescriptor(window, "innerHeight").get, i = r.call(window), o = n.call(window);
                        if (t.clientWidth < i) {
                            const e = i - t.clientWidth;
                            Object.defineProperty(window, "innerWidth", {
                                configurable: !0,
                                get: () => r.call(window) + e
                            });
                        }
                        if (t.clientHeight < o) {
                            const e = o - t.clientHeight;
                            Object.defineProperty(window, "innerHeight", {
                                configurable: !0,
                                get: () => n.call(window) + e
                            });
                        }
                        window.dispatchEvent(e);
                    } catch (e) {
                        console.error("Failed to override window size:", e);
                    }
                };
                "complete" === document.readyState ? t() : window.addEventListener("load", t);
            })();
            Object.defineProperty(Window.prototype.toString, "984e6130a06bfd3c7292c404aa7a835f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "984e6130a06bfd3c7292c404aa7a835f" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{"function"==typeof getfull&&getfull()}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["45e2ee4fbb5fd647b76cf34c6f5c7222"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof getfull && getfull();
            }));
            Object.defineProperty(Window.prototype.toString, "45e2ee4fbb5fd647b76cf34c6f5c7222", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "45e2ee4fbb5fd647b76cf34c6f5c7222" due to: ' + e);
        }
    },
    '(()=>{let e=!1;const l={apply:async(e,l,o)=>{const r=o[0];return!1===r?.rewardAllowed&&(o[0].rewardAllowed=!0),Reflect.apply(e,l,o)}},o={apply:(o,r,t)=>{const n=t[0]?.pokiAdsCompleted;return!e&&n&&n[0]?.toString()?.includes("rewardAllowed")&&(n[0]=new Proxy(n[0],l),e=!0),Reflect.apply(o,r,t)}};window.Object.keys=new Proxy(window.Object.keys,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["85cbf457d7f9be26230706564eebecbe"] === e) return;
            (() => {
                let e = !1;
                const r = {
                    apply: async (e, r, t) => {
                        const o = t[0];
                        return !1 === o?.rewardAllowed && (t[0].rewardAllowed = !0), Reflect.apply(e, r, t);
                    }
                }, t = {
                    apply: (t, o, n) => {
                        const c = n[0]?.pokiAdsCompleted;
                        return !e && c && c[0]?.toString()?.includes("rewardAllowed") && (c[0] = new Proxy(c[0], r), 
                        e = !0), Reflect.apply(t, o, n);
                    }
                };
                window.Object.keys = new Proxy(window.Object.keys, t);
            })();
            Object.defineProperty(Window.prototype.toString, "85cbf457d7f9be26230706564eebecbe", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "85cbf457d7f9be26230706564eebecbe" due to: ' + e);
        }
    },
    '(()=>{window.Pogo=window.Pogo||{},window.Pogo.cmd=[],window.Pogo.cmd.push=o=>{"function"==typeof o&&o()},window.Pogo.getVideoTag=(o,w)=>{w&&"function"==typeof w&&w()};})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString.f1975fac6cc2feb528947114b7201f11 === o) return;
            window.Pogo = window.Pogo || {}, window.Pogo.cmd = [], window.Pogo.cmd.push = o => {
                "function" == typeof o && o();
            }, window.Pogo.getVideoTag = (o, e) => {
                e && "function" == typeof e && e();
            };
            Object.defineProperty(Window.prototype.toString, "f1975fac6cc2feb528947114b7201f11", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "f1975fac6cc2feb528947114b7201f11" due to: ' + o);
        }
    },
    "(()=>{const n=[];n.push=n=>{try{n()}catch(n){console.error(n)}},window.adsNinja=window.adsNinja||{queue:n}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4893d02be5a2a7c0f59287a47260c7b0"] === e) return;
            (() => {
                const e = [];
                e.push = e => {
                    try {
                        e();
                    } catch (e) {
                        console.error(e);
                    }
                }, window.adsNinja = window.adsNinja || {
                    queue: e
                };
            })();
            Object.defineProperty(Window.prototype.toString, "4893d02be5a2a7c0f59287a47260c7b0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4893d02be5a2a7c0f59287a47260c7b0" due to: ' + e);
        }
    },
    '(()=>{window.Bolt={on:(o,n,i)=>{"precontent_ad_video"===o&&"AD_COMPLETE"===n&&"function"==typeof i&&i()},BOLT_AD_COMPLETE:"AD_COMPLETE",BOLT_AD_ERROR:"AD_ERROR"},window.ramp=window.ramp||{},window.ramp.addUnits=()=>Promise.resolve(),window.ramp.displayUnits=()=>{setTimeout((()=>{"function"==typeof window.ramp.onPlayerReady&&window.ramp.onPlayerReady()}),1)};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["13196ca8ba80be48cb3a530394beced8"] === e) return;
            window.Bolt = {
                on: (e, o, n) => {
                    "precontent_ad_video" === e && "AD_COMPLETE" === o && "function" == typeof n && n();
                },
                BOLT_AD_COMPLETE: "AD_COMPLETE",
                BOLT_AD_ERROR: "AD_ERROR"
            }, window.ramp = window.ramp || {}, window.ramp.addUnits = () => Promise.resolve(), 
            window.ramp.displayUnits = () => {
                setTimeout((() => {
                    "function" == typeof window.ramp.onPlayerReady && window.ramp.onPlayerReady();
                }), 1);
            };
            Object.defineProperty(Window.prototype.toString, "13196ca8ba80be48cb3a530394beced8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "13196ca8ba80be48cb3a530394beced8" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,o)=>(o[0]=!0,Reflect.apply(e,t,o))};let t,o=!1;Object.defineProperty(window,"ig",{get:function(){return"function"!=typeof t?.RetentionRewardedVideo?.prototype?.rewardedVideoResult||o||(t.RetentionRewardedVideo.prototype.rewardedVideoResult=new Proxy(t.RetentionRewardedVideo.prototype.rewardedVideoResult,e),o=!0),t},set:function(e){t=e}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["49064caba0f35708edea647b43d9260f"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => (o[0] = !0, Reflect.apply(e, t, o))
                };
                let t, o = !1;
                Object.defineProperty(window, "ig", {
                    get: function() {
                        return "function" != typeof t?.RetentionRewardedVideo?.prototype?.rewardedVideoResult || o || (t.RetentionRewardedVideo.prototype.rewardedVideoResult = new Proxy(t.RetentionRewardedVideo.prototype.rewardedVideoResult, e), 
                        o = !0), t;
                    },
                    set: function(e) {
                        t = e;
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "49064caba0f35708edea647b43d9260f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "49064caba0f35708edea647b43d9260f" due to: ' + e);
        }
    },
    '(()=>{let e,n=!1;const o=function(){};Object.defineProperty(window,"videojs",{get:function(){return e},set:function(t){e=t,!n&&e&&"function"==typeof e.registerPlugin&&(n=!0,e.registerPlugin("skipIma3Unskippable",o))}}),window.SlotTypeEnum={},window.ANAWeb=function(){},window.ANAWeb.prototype.createVideoSlot=function(){return Promise.resolve()},window.ANAWeb.prototype.createSlot=function(){},window.ANAWeb.VideoPlayerType={},window.ANAWeb.VideoPlacementType={InStream:1},window.ANAWeb.AdPosition={AboveTheFold:1},window.ANAWeb.PlaybackMethod={ClickSoundOn:1},window.addEventListener("load",(function(){document.dispatchEvent(new CustomEvent("ANAReady"))}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3b3aa026a1d7fa6e2ba077f743a7d54d"] === e) return;
            (() => {
                let e, o = !1;
                const n = function() {};
                Object.defineProperty(window, "videojs", {
                    get: function() {
                        return e;
                    },
                    set: function(t) {
                        e = t, !o && e && "function" == typeof e.registerPlugin && (o = !0, e.registerPlugin("skipIma3Unskippable", n));
                    }
                }), window.SlotTypeEnum = {}, window.ANAWeb = function() {}, window.ANAWeb.prototype.createVideoSlot = function() {
                    return Promise.resolve();
                }, window.ANAWeb.prototype.createSlot = function() {}, window.ANAWeb.VideoPlayerType = {}, 
                window.ANAWeb.VideoPlacementType = {
                    InStream: 1
                }, window.ANAWeb.AdPosition = {
                    AboveTheFold: 1
                }, window.ANAWeb.PlaybackMethod = {
                    ClickSoundOn: 1
                }, window.addEventListener("load", (function() {
                    document.dispatchEvent(new CustomEvent("ANAReady"));
                }));
            })();
            Object.defineProperty(Window.prototype.toString, "3b3aa026a1d7fa6e2ba077f743a7d54d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3b3aa026a1d7fa6e2ba077f743a7d54d" due to: ' + e);
        }
    },
    '(()=>{const a=function(){};window.apstag={fetchBids(c,a){"function"==typeof a&&a([])},init:a,setDisplayBids:a,targetingKeys:a}})();': () => {
        try {
            const c = "done";
            if (Window.prototype.toString["11a07f3c1f878acc052df77d287cc2cb"] === c) return;
            (() => {
                const c = function() {};
                window.apstag = {
                    fetchBids(c, t) {
                        "function" == typeof t && t([]);
                    },
                    init: c,
                    setDisplayBids: c,
                    targetingKeys: c
                };
            })();
            Object.defineProperty(Window.prototype.toString, "11a07f3c1f878acc052df77d287cc2cb", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "11a07f3c1f878acc052df77d287cc2cb" due to: ' + c);
        }
    },
    '(()=>{window.JSON.parse=new Proxy(JSON.parse,{apply(r,e,t){const s=Reflect.apply(r,e,t),l=s?.results;try{if(l&&Array.isArray(l))s?.results&&(s.results=s.results.filter((r=>{if(!Object.prototype.hasOwnProperty.call(r,"adTitle"))return r})));else for(let r in s){const e=s[r]?.results;e&&Array.isArray(e)&&(s[r].results=s[r].results.filter((r=>{if(!Object.prototype.hasOwnProperty.call(r,"adTitle"))return r})))}}catch(r){}return s}});})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b91767671ee5e3e933cdcfdac4efc25b === e) return;
            window.JSON.parse = new Proxy(JSON.parse, {
                apply(e, r, t) {
                    const c = Reflect.apply(e, r, t), o = c?.results;
                    try {
                        if (o && Array.isArray(o)) c?.results && (c.results = c.results.filter((e => {
                            if (!Object.prototype.hasOwnProperty.call(e, "adTitle")) return e;
                        }))); else for (let e in c) {
                            const r = c[e]?.results;
                            r && Array.isArray(r) && (c[e].results = c[e].results.filter((e => {
                                if (!Object.prototype.hasOwnProperty.call(e, "adTitle")) return e;
                            })));
                        }
                    } catch (e) {}
                    return c;
                }
            });
            Object.defineProperty(Window.prototype.toString, "b91767671ee5e3e933cdcfdac4efc25b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b91767671ee5e3e933cdcfdac4efc25b" due to: ' + e);
        }
    },
    '(()=>{let e,n=!1;const t=function(){};Object.defineProperty(window,"videojs",{get:function(){return e},set:function(i){e=i,!n&&e&&"function"==typeof e.registerPlugin&&(n=!0,e.registerPlugin("ads",t))}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c14cd51b0bc81e9fb5cd82344ac7da2e === e) return;
            (() => {
                let e, t = !1;
                const c = function() {};
                Object.defineProperty(window, "videojs", {
                    get: function() {
                        return e;
                    },
                    set: function(n) {
                        e = n, !t && e && "function" == typeof e.registerPlugin && (t = !0, e.registerPlugin("ads", c));
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "c14cd51b0bc81e9fb5cd82344ac7da2e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c14cd51b0bc81e9fb5cd82344ac7da2e" due to: ' + e);
        }
    },
    '(()=>{const n=function(n){if("function"==typeof n)try{n.call()}catch(n){}},i={addAdUnits:function(){},adServers:{dfp:{buildVideoUrl:function(){return""}}},adUnits:[],aliasBidder:function(){},cmd:[],enableAnalytics:function(){},getHighestCpmBids:function(){return[]},libLoaded:!0,que:[],requestBids:function(n){if(n instanceof Object&&n.bidsBackHandler)try{n.bidsBackHandler.call()}catch(n){}},removeAdUnit:function(){},setBidderConfig:function(){},setConfig:function(){},setTargetingForGPTAsync:function(){},rp:{requestVideoBids:function(n){if("function"==typeof n?.callback)try{n.callback.call()}catch(n){}}}};i.cmd.push=n,i.que.push=n,window.pbjs=i})();': () => {
        try {
            const n = "done";
            if (Window.prototype.toString.a12991f34fbcdc0cb606380a258fde90 === n) return;
            (() => {
                const n = function(n) {
                    if ("function" == typeof n) try {
                        n.call();
                    } catch (n) {}
                }, t = {
                    addAdUnits: function() {},
                    adServers: {
                        dfp: {
                            buildVideoUrl: function() {
                                return "";
                            }
                        }
                    },
                    adUnits: [],
                    aliasBidder: function() {},
                    cmd: [],
                    enableAnalytics: function() {},
                    getHighestCpmBids: function() {
                        return [];
                    },
                    libLoaded: !0,
                    que: [],
                    requestBids: function(n) {
                        if (n instanceof Object && n.bidsBackHandler) try {
                            n.bidsBackHandler.call();
                        } catch (n) {}
                    },
                    removeAdUnit: function() {},
                    setBidderConfig: function() {},
                    setConfig: function() {},
                    setTargetingForGPTAsync: function() {},
                    rp: {
                        requestVideoBids: function(n) {
                            if ("function" == typeof n?.callback) try {
                                n.callback.call();
                            } catch (n) {}
                        }
                    }
                };
                t.cmd.push = n, t.que.push = n, window.pbjs = t;
            })();
            Object.defineProperty(Window.prototype.toString, "a12991f34fbcdc0cb606380a258fde90", {
                value: n,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (n) {
            console.error('Error executing AG js rule with uniqueId "a12991f34fbcdc0cb606380a258fde90" due to: ' + n);
        }
    },
    '(()=>{const c=function(){[...arguments].forEach((c=>{if("function"==typeof c)try{c(!0)}catch(c){console.debug(c)}}))},n=[];n.push=c,window.PQ={cmd:n,getTargeting:c}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["52a467e415654146fde7899c49035b7f"] === e) return;
            (() => {
                const e = function() {
                    [ ...arguments ].forEach((e => {
                        if ("function" == typeof e) try {
                            e(!0);
                        } catch (e) {
                            console.debug(e);
                        }
                    }));
                }, t = [];
                t.push = e, window.PQ = {
                    cmd: t,
                    getTargeting: e
                };
            })();
            Object.defineProperty(Window.prototype.toString, "52a467e415654146fde7899c49035b7f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "52a467e415654146fde7899c49035b7f" due to: ' + e);
        }
    },
    '(()=>{const n=function(n){if("function"==typeof n)try{n.call()}catch(n){}},i={addAdUnits:function(){},adServers:{dfp:{buildVideoUrl:function(){return""}}},adUnits:[],aliasBidder:function(){},cmd:[],enableAnalytics:function(){},getHighestCpmBids:function(){return[]},libLoaded:!0,que:[],requestBids:function(n){if(n instanceof Object&&n.bidsBackHandler)try{n.bidsBackHandler.call()}catch(n){}},removeAdUnit:function(){},setBidderConfig:function(){},setConfig:function(){},setTargetingForGPTAsync:function(){}};i.cmd.push=n,i.que.push=n,window.pbjs=i})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5eccf85ec7e71ba4deefe939741fb145"] === e) return;
            (() => {
                const e = function(e) {
                    if ("function" == typeof e) try {
                        e.call();
                    } catch (e) {}
                }, n = {
                    addAdUnits: function() {},
                    adServers: {
                        dfp: {
                            buildVideoUrl: function() {
                                return "";
                            }
                        }
                    },
                    adUnits: [],
                    aliasBidder: function() {},
                    cmd: [],
                    enableAnalytics: function() {},
                    getHighestCpmBids: function() {
                        return [];
                    },
                    libLoaded: !0,
                    que: [],
                    requestBids: function(e) {
                        if (e instanceof Object && e.bidsBackHandler) try {
                            e.bidsBackHandler.call();
                        } catch (e) {}
                    },
                    removeAdUnit: function() {},
                    setBidderConfig: function() {},
                    setConfig: function() {},
                    setTargetingForGPTAsync: function() {}
                };
                n.cmd.push = e, n.que.push = e, window.pbjs = n;
            })();
            Object.defineProperty(Window.prototype.toString, "5eccf85ec7e71ba4deefe939741fb145", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5eccf85ec7e71ba4deefe939741fb145" due to: ' + e);
        }
    },
    "(()=>{const e={apply:(e,t,l)=>{if(!t.matches('a[href][target=\"_blank\"]'))return Reflect.apply(e,t,l)}};window.HTMLElement.prototype.click=new Proxy(window.HTMLElement.prototype.click,e)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0a528b39acd15b3dec81e240fde05757"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        if (!t.matches('a[href][target="_blank"]')) return Reflect.apply(e, t, r);
                    }
                };
                window.HTMLElement.prototype.click = new Proxy(window.HTMLElement.prototype.click, e);
            })();
            Object.defineProperty(Window.prototype.toString, "0a528b39acd15b3dec81e240fde05757", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0a528b39acd15b3dec81e240fde05757" due to: ' + e);
        }
    },
    '(()=>{const t=[];t.push=function(t){try{t()}catch(t){}};window.headertag={cmd:t,buildGamMvt:function(t,c){const n={[c]:"https://securepubads.g.doubleclick.net/gampad/ads"};return n||{}},retrieveVideoDemand:function(t,c,n){const e=t[0]?.htSlotName;if("function"==typeof c)try{c(e)}catch(t){}}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4a7e38f499848781627483fb1bb70105"] === e) return;
            (() => {
                const e = [];
                e.push = function(e) {
                    try {
                        e();
                    } catch (e) {}
                };
                window.headertag = {
                    cmd: e,
                    buildGamMvt: function(e, t) {
                        return {
                            [t]: "https://securepubads.g.doubleclick.net/gampad/ads"
                        } || {};
                    },
                    retrieveVideoDemand: function(e, t, o) {
                        const n = e[0]?.htSlotName;
                        if ("function" == typeof t) try {
                            t(n);
                        } catch (e) {}
                    }
                };
            })();
            Object.defineProperty(Window.prototype.toString, "4a7e38f499848781627483fb1bb70105", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4a7e38f499848781627483fb1bb70105" due to: ' + e);
        }
    },
    '(()=>{const e="3.453.0",t=function(){},s={},n=function(e){const t=document.createElement("div");t.style.setProperty("display","none","important"),t.style.setProperty("visibility","collapse","important"),e&&e.appendChild(t)};n.prototype.destroy=t,n.prototype.initialize=t;const i=function(){};i.CompanionBackfillMode={ALWAYS:"always",ON_MASTER_AD:"on_master_ad"},i.VpaidMode={DISABLED:0,ENABLED:1,INSECURE:2},i.prototype={c:!0,f:{},i:!1,l:"",p:"",r:0,t:"",v:"",getCompanionBackfill:t,getDisableCustomPlaybackForIOS10Plus(){return this.i},getDisabledFlashAds:()=>!0,getFeatureFlags(){return this.f},getLocale(){return this.l},getNumRedirects(){return this.r},getPlayerType(){return this.t},getPlayerVersion(){return this.v},getPpid(){return this.p},getVpaidMode(){return this.C},isCookiesEnabled(){return this.c},isVpaidAdapter(){return this.M},setCompanionBackfill:t,setAutoPlayAdBreaks(e){this.K=e},setCookiesEnabled(e){this.c=!!e},setDisableCustomPlaybackForIOS10Plus(e){this.i=!!e},setDisableFlashAds:t,setFeatureFlags(e){this.f=!!e},setIsVpaidAdapter(e){this.M=e},setLocale(e){this.l=!!e},setNumRedirects(e){this.r=!!e},setPageCorrelator(e){this.R=e},setPlayerType(e){this.t=!!e},setPlayerVersion(e){this.v=!!e},setPpid(e){this.p=!!e},setVpaidMode(e){this.C=e},setSessionId:t,setStreamCorrelator:t,setVpaidAllowed:t,CompanionBackfillMode:{ALWAYS:"always",ON_MASTER_AD:"on_master_ad"},VpaidMode:{DISABLED:0,ENABLED:1,INSECURE:2}};const r=function(){this.listeners=new Map,this._dispatch=function(e){let t=this.listeners.get(e.type);t=t?t.values():[];for(const s of Array.from(t))try{s(e)}catch(e){console.trace(e)}},this.addEventListener=function(e,t,s,n){Array.isArray(e)||(e=[e]);for(let s=0;s<e.length;s+=1){const i=e[s];this.listeners.has(i)||this.listeners.set(i,new Map),this.listeners.get(i).set(t,t.bind(n||this))}},this.removeEventListener=function(e,t){Array.isArray(e)||(e=[e]);for(let s=0;s<e.length;s+=1){const n=e[s];this.listeners.get(n)?.delete(t)}}},o=new r;o.volume=1,o.collapse=t,o.configureAdsManager=t,o.destroy=t,o.discardAdBreak=t,o.expand=t,o.focus=t,o.getAdSkippableState=()=>!1,o.getCuePoints=()=>[0],o.getCurrentAd=()=>h,o.getCurrentAdCuePoints=()=>[],o.getRemainingTime=()=>0,o.getVolume=function(){return this.volume},o.init=t,o.isCustomClickTrackingUsed=()=>!1,o.isCustomPlaybackUsed=()=>!1,o.pause=t,o.requestNextAdBreak=t,o.resize=t,o.resume=t,o.setVolume=function(e){this.volume=e},o.skip=t,o.start=function(){for(const e of [T.Type.LOADED,T.Type.STARTED,T.Type.CONTENT_RESUME_REQUESTED,T.Type.AD_BUFFERING,T.Type.FIRST_QUARTILE,T.Type.MIDPOINT,T.Type.THIRD_QUARTILE,T.Type.COMPLETE,T.Type.ALL_ADS_COMPLETED])try{this._dispatch(new s.AdEvent(e))}catch(e){console.trace(e)}},o.stop=t,o.updateAdsRenderingSettings=t;const a=Object.create(o),d=function(e,t,s){this.type=e,this.adsRequest=t,this.userRequestContext=s};d.prototype={getAdsManager:()=>a,getUserRequestContext(){return this.userRequestContext?this.userRequestContext:{}}},d.Type={ADS_MANAGER_LOADED:"adsManagerLoaded"};const E=r;E.prototype.settings=new i,E.prototype.contentComplete=t,E.prototype.destroy=t,E.prototype.getSettings=function(){return this.settings},E.prototype.getVersion=()=>e,E.prototype.requestAds=function(e,t){requestAnimationFrame((()=>{const{ADS_MANAGER_LOADED:n}=d.Type,i=new s.AdsManagerLoadedEvent(n,e,t);this._dispatch(i)}));const n=new s.AdError("adPlayError",1205,1205,"The browser prevented playback initiated without user interaction.",e,t);requestAnimationFrame((()=>{this._dispatch(new s.AdErrorEvent(n))}))};const A=t,u=function(){};u.prototype={setAdWillAutoPlay:t,setAdWillPlayMuted:t,setContinuousPlayback:t};const l=function(){};l.prototype={getAdPosition:()=>1,getIsBumper:()=>!1,getMaxDuration:()=>-1,getPodIndex:()=>1,getTimeOffset:()=>0,getTotalAds:()=>1};const g=function(){};g.prototype.getAdIdRegistry=function(){return""},g.prototype.getAdIsValue=function(){return""};const p=function(){};p.prototype={pi:new l,getAdId:()=>"",getAdPodInfo(){return this.pi},getAdSystem:()=>"",getAdvertiserName:()=>"",getApiFramework:()=>null,getCompanionAds:()=>[],getContentType:()=>"",getCreativeAdId:()=>"",getDealId:()=>"",getDescription:()=>"",getDuration:()=>8.5,getHeight:()=>0,getMediaUrl:()=>null,getMinSuggestedDuration:()=>-2,getSkipTimeOffset:()=>-1,getSurveyUrl:()=>null,getTitle:()=>"",getTraffickingParametersString:()=>"",getUiElements:()=>[""],getUniversalAdIdRegistry:()=>"unknown",getUniversalAdIds:()=>[new g],getUniversalAdIdValue:()=>"unknown",getVastMediaBitrate:()=>0,getVastMediaHeight:()=>0,getVastMediaWidth:()=>0,getWidth:()=>0,getWrapperAdIds:()=>[""],getWrapperAdSystems:()=>[""],getWrapperCreativeIds:()=>[""],isLinear:()=>!0,isSkippable:()=>!0};const c=function(){};c.prototype={getAdSlotId:()=>"",getContent:()=>"",getContentType:()=>"",getHeight:()=>1,getWidth:()=>1};const C=function(e,t,s,n,i,r){this.errorCode=t,this.message=n,this.type=e,this.adsRequest=i,this.userRequestContext=r,this.getErrorCode=function(){return this.errorCode},this.getInnerError=function(){return null},this.getMessage=function(){return this.message},this.getType=function(){return this.type},this.getVastErrorCode=function(){return this.vastErrorCode},this.toString=function(){return`AdError ${this.errorCode}: ${this.message}`}};C.ErrorCode={},C.Type={};const h=(()=>{try{for(const e of Object.values(window.vidible._getContexts()))if(e.getPlayer()?.div?.innerHTML.includes("www.engadget.com"))return!0}catch(e){}return!1})()?void 0:new p,T=function(e){this.type=e};T.prototype={getAd:()=>h,getAdData:()=>{}},T.Type={AD_BREAK_READY:"adBreakReady",AD_BUFFERING:"adBuffering",AD_CAN_PLAY:"adCanPlay",AD_METADATA:"adMetadata",AD_PROGRESS:"adProgress",ALL_ADS_COMPLETED:"allAdsCompleted",CLICK:"click",COMPLETE:"complete",CONTENT_PAUSE_REQUESTED:"contentPauseRequested",CONTENT_RESUME_REQUESTED:"contentResumeRequested",DURATION_CHANGE:"durationChange",EXPANDED_CHANGED:"expandedChanged",FIRST_QUARTILE:"firstQuartile",IMPRESSION:"impression",INTERACTION:"interaction",LINEAR_CHANGE:"linearChange",LINEAR_CHANGED:"linearChanged",LOADED:"loaded",LOG:"log",MIDPOINT:"midpoint",PAUSED:"pause",RESUMED:"resume",SKIPPABLE_STATE_CHANGED:"skippableStateChanged",SKIPPED:"skip",STARTED:"start",THIRD_QUARTILE:"thirdQuartile",USER_CLOSE:"userClose",VIDEO_CLICKED:"videoClicked",VIDEO_ICON_CLICKED:"videoIconClicked",VIEWABLE_IMPRESSION:"viewable_impression",VOLUME_CHANGED:"volumeChange",VOLUME_MUTED:"mute"};const y=function(e){this.error=e,this.type="adError",this.getError=function(){return this.error},this.getUserRequestContext=function(){return this.error?.userRequestContext?this.error.userRequestContext:{}}};y.Type={AD_ERROR:"adError"};const I=function(){};I.Type={CUSTOM_CONTENT_LOADED:"deprecated-event"};const R=function(){};R.CreativeType={ALL:"All",FLASH:"Flash",IMAGE:"Image"},R.ResourceType={ALL:"All",HTML:"Html",IFRAME:"IFrame",STATIC:"Static"},R.SizeCriteria={IGNORE:"IgnoreSize",SELECT_EXACT_MATCH:"SelectExactMatch",SELECT_NEAR_MATCH:"SelectNearMatch"};const S=function(){};S.prototype={getCuePoints:()=>[],getAdIdRegistry:()=>"",getAdIdValue:()=>""};const D=t;Object.assign(s,{AdCuePoints:S,AdDisplayContainer:n,AdError:C,AdErrorEvent:y,AdEvent:T,AdPodInfo:l,AdProgressData:D,AdsLoader:E,AdsManager:a,AdsManagerLoadedEvent:d,AdsRenderingSettings:A,AdsRequest:u,CompanionAd:c,CompanionAdSelectionSettings:R,CustomContentLoadedEvent:I,gptProxyInstance:{},ImaSdkSettings:i,OmidAccessMode:{DOMAIN:"domain",FULL:"full",LIMITED:"limited"},OmidVerificationVendor:{1:"OTHER",2:"MOAT",3:"DOUBLEVERIFY",4:"INTEGRAL_AD_SCIENCE",5:"PIXELATE",6:"NIELSEN",7:"COMSCORE",8:"MEETRICS",9:"GOOGLE",OTHER:1,MOAT:2,DOUBLEVERIFY:3,INTEGRAL_AD_SCIENCE:4,PIXELATE:5,NIELSEN:6,COMSCORE:7,MEETRICS:8,GOOGLE:9},settings:new i,UiElements:{AD_ATTRIBUTION:"adAttribution",COUNTDOWN:"countdown"},UniversalAdIdInfo:g,VERSION:e,ViewMode:{FULLSCREEN:"fullscreen",NORMAL:"normal"}}),window.google||(window.google={}),window.google.ima?.dai&&(s.dai=window.google.ima.dai),window.google.ima=s})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d7a710ada6cca5832af6d92e62726e74 === e) return;
            (() => {
                const e = "3.453.0", t = function() {}, n = {}, r = function(e) {
                    const t = document.createElement("div");
                    t.style.setProperty("display", "none", "important"), t.style.setProperty("visibility", "collapse", "important"), 
                    e && e.appendChild(t);
                };
                r.prototype.destroy = t, r.prototype.initialize = t;
                const i = function() {};
                i.CompanionBackfillMode = {
                    ALWAYS: "always",
                    ON_MASTER_AD: "on_master_ad"
                }, i.VpaidMode = {
                    DISABLED: 0,
                    ENABLED: 1,
                    INSECURE: 2
                }, i.prototype = {
                    c: !0,
                    f: {},
                    i: !1,
                    l: "",
                    p: "",
                    r: 0,
                    t: "",
                    v: "",
                    getCompanionBackfill: t,
                    getDisableCustomPlaybackForIOS10Plus() {
                        return this.i;
                    },
                    getDisabledFlashAds: () => !0,
                    getFeatureFlags() {
                        return this.f;
                    },
                    getLocale() {
                        return this.l;
                    },
                    getNumRedirects() {
                        return this.r;
                    },
                    getPlayerType() {
                        return this.t;
                    },
                    getPlayerVersion() {
                        return this.v;
                    },
                    getPpid() {
                        return this.p;
                    },
                    getVpaidMode() {
                        return this.C;
                    },
                    isCookiesEnabled() {
                        return this.c;
                    },
                    isVpaidAdapter() {
                        return this.M;
                    },
                    setCompanionBackfill: t,
                    setAutoPlayAdBreaks(e) {
                        this.K = e;
                    },
                    setCookiesEnabled(e) {
                        this.c = !!e;
                    },
                    setDisableCustomPlaybackForIOS10Plus(e) {
                        this.i = !!e;
                    },
                    setDisableFlashAds: t,
                    setFeatureFlags(e) {
                        this.f = !!e;
                    },
                    setIsVpaidAdapter(e) {
                        this.M = e;
                    },
                    setLocale(e) {
                        this.l = !!e;
                    },
                    setNumRedirects(e) {
                        this.r = !!e;
                    },
                    setPageCorrelator(e) {
                        this.R = e;
                    },
                    setPlayerType(e) {
                        this.t = !!e;
                    },
                    setPlayerVersion(e) {
                        this.v = !!e;
                    },
                    setPpid(e) {
                        this.p = !!e;
                    },
                    setVpaidMode(e) {
                        this.C = e;
                    },
                    setSessionId: t,
                    setStreamCorrelator: t,
                    setVpaidAllowed: t,
                    CompanionBackfillMode: {
                        ALWAYS: "always",
                        ON_MASTER_AD: "on_master_ad"
                    },
                    VpaidMode: {
                        DISABLED: 0,
                        ENABLED: 1,
                        INSECURE: 2
                    }
                };
                const s = function() {
                    this.listeners = new Map, this._dispatch = function(e) {
                        let t = this.listeners.get(e.type);
                        t = t ? t.values() : [];
                        for (const n of Array.from(t)) try {
                            n(e);
                        } catch (e) {
                            console.trace(e);
                        }
                    }, this.addEventListener = function(e, t, n, r) {
                        Array.isArray(e) || (e = [ e ]);
                        for (let n = 0; n < e.length; n += 1) {
                            const i = e[n];
                            this.listeners.has(i) || this.listeners.set(i, new Map), this.listeners.get(i).set(t, t.bind(r || this));
                        }
                    }, this.removeEventListener = function(e, t) {
                        Array.isArray(e) || (e = [ e ]);
                        for (let n = 0; n < e.length; n += 1) {
                            const r = e[n];
                            this.listeners.get(r)?.delete(t);
                        }
                    };
                }, o = new s;
                o.volume = 1, o.collapse = t, o.configureAdsManager = t, o.destroy = t, o.discardAdBreak = t, 
                o.expand = t, o.focus = t, o.getAdSkippableState = () => !1, o.getCuePoints = () => [ 0 ], 
                o.getCurrentAd = () => h, o.getCurrentAdCuePoints = () => [], o.getRemainingTime = () => 0, 
                o.getVolume = function() {
                    return this.volume;
                }, o.init = t, o.isCustomClickTrackingUsed = () => !1, o.isCustomPlaybackUsed = () => !1, 
                o.pause = t, o.requestNextAdBreak = t, o.resize = t, o.resume = t, o.setVolume = function(e) {
                    this.volume = e;
                }, o.skip = t, o.start = function() {
                    for (const e of [ T.Type.LOADED, T.Type.STARTED, T.Type.CONTENT_RESUME_REQUESTED, T.Type.AD_BUFFERING, T.Type.FIRST_QUARTILE, T.Type.MIDPOINT, T.Type.THIRD_QUARTILE, T.Type.COMPLETE, T.Type.ALL_ADS_COMPLETED ]) try {
                        this._dispatch(new n.AdEvent(e));
                    } catch (e) {
                        console.trace(e);
                    }
                }, o.stop = t, o.updateAdsRenderingSettings = t;
                const a = Object.create(o), d = function(e, t, n) {
                    this.type = e, this.adsRequest = t, this.userRequestContext = n;
                };
                d.prototype = {
                    getAdsManager: () => a,
                    getUserRequestContext() {
                        return this.userRequestContext ? this.userRequestContext : {};
                    }
                }, d.Type = {
                    ADS_MANAGER_LOADED: "adsManagerLoaded"
                };
                const u = s;
                u.prototype.settings = new i, u.prototype.contentComplete = t, u.prototype.destroy = t, 
                u.prototype.getSettings = function() {
                    return this.settings;
                }, u.prototype.getVersion = () => e, u.prototype.requestAds = function(e, t) {
                    requestAnimationFrame((() => {
                        const {ADS_MANAGER_LOADED: r} = d.Type, i = new n.AdsManagerLoadedEvent(r, e, t);
                        this._dispatch(i);
                    }));
                    const r = new n.AdError("adPlayError", 1205, 1205, "The browser prevented playback initiated without user interaction.", e, t);
                    requestAnimationFrame((() => {
                        this._dispatch(new n.AdErrorEvent(r));
                    }));
                };
                const E = t, A = function() {};
                A.prototype = {
                    setAdWillAutoPlay: t,
                    setAdWillPlayMuted: t,
                    setContinuousPlayback: t
                };
                const l = function() {};
                l.prototype = {
                    getAdPosition: () => 1,
                    getIsBumper: () => !1,
                    getMaxDuration: () => -1,
                    getPodIndex: () => 1,
                    getTimeOffset: () => 0,
                    getTotalAds: () => 1
                };
                const g = function() {};
                g.prototype.getAdIdRegistry = function() {
                    return "";
                }, g.prototype.getAdIsValue = function() {
                    return "";
                };
                const c = function() {};
                c.prototype = {
                    pi: new l,
                    getAdId: () => "",
                    getAdPodInfo() {
                        return this.pi;
                    },
                    getAdSystem: () => "",
                    getAdvertiserName: () => "",
                    getApiFramework: () => null,
                    getCompanionAds: () => [],
                    getContentType: () => "",
                    getCreativeAdId: () => "",
                    getDealId: () => "",
                    getDescription: () => "",
                    getDuration: () => 8.5,
                    getHeight: () => 0,
                    getMediaUrl: () => null,
                    getMinSuggestedDuration: () => -2,
                    getSkipTimeOffset: () => -1,
                    getSurveyUrl: () => null,
                    getTitle: () => "",
                    getTraffickingParametersString: () => "",
                    getUiElements: () => [ "" ],
                    getUniversalAdIdRegistry: () => "unknown",
                    getUniversalAdIds: () => [ new g ],
                    getUniversalAdIdValue: () => "unknown",
                    getVastMediaBitrate: () => 0,
                    getVastMediaHeight: () => 0,
                    getVastMediaWidth: () => 0,
                    getWidth: () => 0,
                    getWrapperAdIds: () => [ "" ],
                    getWrapperAdSystems: () => [ "" ],
                    getWrapperCreativeIds: () => [ "" ],
                    isLinear: () => !0,
                    isSkippable: () => !0
                };
                const p = function() {};
                p.prototype = {
                    getAdSlotId: () => "",
                    getContent: () => "",
                    getContentType: () => "",
                    getHeight: () => 1,
                    getWidth: () => 1
                };
                const C = function(e, t, n, r, i, s) {
                    this.errorCode = t, this.message = r, this.type = e, this.adsRequest = i, this.userRequestContext = s, 
                    this.getErrorCode = function() {
                        return this.errorCode;
                    }, this.getInnerError = function() {
                        return null;
                    }, this.getMessage = function() {
                        return this.message;
                    }, this.getType = function() {
                        return this.type;
                    }, this.getVastErrorCode = function() {
                        return this.vastErrorCode;
                    }, this.toString = function() {
                        return `AdError ${this.errorCode}: ${this.message}`;
                    };
                };
                C.ErrorCode = {}, C.Type = {};
                const h = (() => {
                    try {
                        for (const e of Object.values(window.vidible._getContexts())) if (e.getPlayer()?.div?.innerHTML.includes("www.engadget.com")) return !0;
                    } catch (e) {}
                    return !1;
                })() ? void 0 : new c, T = function(e) {
                    this.type = e;
                };
                T.prototype = {
                    getAd: () => h,
                    getAdData: () => {}
                }, T.Type = {
                    AD_BREAK_READY: "adBreakReady",
                    AD_BUFFERING: "adBuffering",
                    AD_CAN_PLAY: "adCanPlay",
                    AD_METADATA: "adMetadata",
                    AD_PROGRESS: "adProgress",
                    ALL_ADS_COMPLETED: "allAdsCompleted",
                    CLICK: "click",
                    COMPLETE: "complete",
                    CONTENT_PAUSE_REQUESTED: "contentPauseRequested",
                    CONTENT_RESUME_REQUESTED: "contentResumeRequested",
                    DURATION_CHANGE: "durationChange",
                    EXPANDED_CHANGED: "expandedChanged",
                    FIRST_QUARTILE: "firstQuartile",
                    IMPRESSION: "impression",
                    INTERACTION: "interaction",
                    LINEAR_CHANGE: "linearChange",
                    LINEAR_CHANGED: "linearChanged",
                    LOADED: "loaded",
                    LOG: "log",
                    MIDPOINT: "midpoint",
                    PAUSED: "pause",
                    RESUMED: "resume",
                    SKIPPABLE_STATE_CHANGED: "skippableStateChanged",
                    SKIPPED: "skip",
                    STARTED: "start",
                    THIRD_QUARTILE: "thirdQuartile",
                    USER_CLOSE: "userClose",
                    VIDEO_CLICKED: "videoClicked",
                    VIDEO_ICON_CLICKED: "videoIconClicked",
                    VIEWABLE_IMPRESSION: "viewable_impression",
                    VOLUME_CHANGED: "volumeChange",
                    VOLUME_MUTED: "mute"
                };
                const y = function(e) {
                    this.error = e, this.type = "adError", this.getError = function() {
                        return this.error;
                    }, this.getUserRequestContext = function() {
                        return this.error?.userRequestContext ? this.error.userRequestContext : {};
                    };
                };
                y.Type = {
                    AD_ERROR: "adError"
                };
                const I = function() {};
                I.Type = {
                    CUSTOM_CONTENT_LOADED: "deprecated-event"
                };
                const R = function() {};
                R.CreativeType = {
                    ALL: "All",
                    FLASH: "Flash",
                    IMAGE: "Image"
                }, R.ResourceType = {
                    ALL: "All",
                    HTML: "Html",
                    IFRAME: "IFrame",
                    STATIC: "Static"
                }, R.SizeCriteria = {
                    IGNORE: "IgnoreSize",
                    SELECT_EXACT_MATCH: "SelectExactMatch",
                    SELECT_NEAR_MATCH: "SelectNearMatch"
                };
                const S = function() {};
                S.prototype = {
                    getCuePoints: () => [],
                    getAdIdRegistry: () => "",
                    getAdIdValue: () => ""
                };
                const D = t;
                Object.assign(n, {
                    AdCuePoints: S,
                    AdDisplayContainer: r,
                    AdError: C,
                    AdErrorEvent: y,
                    AdEvent: T,
                    AdPodInfo: l,
                    AdProgressData: D,
                    AdsLoader: u,
                    AdsManager: a,
                    AdsManagerLoadedEvent: d,
                    AdsRenderingSettings: E,
                    AdsRequest: A,
                    CompanionAd: p,
                    CompanionAdSelectionSettings: R,
                    CustomContentLoadedEvent: I,
                    gptProxyInstance: {},
                    ImaSdkSettings: i,
                    OmidAccessMode: {
                        DOMAIN: "domain",
                        FULL: "full",
                        LIMITED: "limited"
                    },
                    OmidVerificationVendor: {
                        1: "OTHER",
                        2: "MOAT",
                        3: "DOUBLEVERIFY",
                        4: "INTEGRAL_AD_SCIENCE",
                        5: "PIXELATE",
                        6: "NIELSEN",
                        7: "COMSCORE",
                        8: "MEETRICS",
                        9: "GOOGLE",
                        OTHER: 1,
                        MOAT: 2,
                        DOUBLEVERIFY: 3,
                        INTEGRAL_AD_SCIENCE: 4,
                        PIXELATE: 5,
                        NIELSEN: 6,
                        COMSCORE: 7,
                        MEETRICS: 8,
                        GOOGLE: 9
                    },
                    settings: new i,
                    UiElements: {
                        AD_ATTRIBUTION: "adAttribution",
                        COUNTDOWN: "countdown"
                    },
                    UniversalAdIdInfo: g,
                    VERSION: e,
                    ViewMode: {
                        FULLSCREEN: "fullscreen",
                        NORMAL: "normal"
                    }
                }), window.google || (window.google = {}), window.google.ima?.dai && (n.dai = window.google.ima.dai), 
                window.google.ima = n;
            })();
            Object.defineProperty(Window.prototype.toString, "d7a710ada6cca5832af6d92e62726e74", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d7a710ada6cca5832af6d92e62726e74" due to: ' + e);
        }
    },
    '(()=>{const t=[];t.push=function(t){"object"==typeof t&&t.events&&Object.values(t.events).forEach((t=>{if("function"==typeof t)try{t()}catch(t){}}))},window.AdBridg={cmd:t}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f6311be2c1ed023feeb00c3d41dea489 === e) return;
            (() => {
                const e = [];
                e.push = function(e) {
                    "object" == typeof e && e.events && Object.values(e.events).forEach((e => {
                        if ("function" == typeof e) try {
                            e();
                        } catch (e) {}
                    }));
                }, window.AdBridg = {
                    cmd: e
                };
            })();
            Object.defineProperty(Window.prototype.toString, "f6311be2c1ed023feeb00c3d41dea489", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f6311be2c1ed023feeb00c3d41dea489" due to: ' + e);
        }
    },
    '(()=>{let t=window?.__iasPET?.queue;Array.isArray(t)||(t=[]);const s=JSON.stringify({brandSafety:{},slots:{}});function e(t){try{t?.dataHandler?.(s)}catch(t){}}for(t.push=e,window.__iasPET={VERSION:"1.16.18",queue:t,sessionId:"",setTargetingForAppNexus(){},setTargetingForGPT(){},start(){}};t.length;)e(t.shift())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.baf394a72c20f8e6c3a0adc04c9df104 === e) return;
            (() => {
                let e = window?.__iasPET?.queue;
                Array.isArray(e) || (e = []);
                const t = JSON.stringify({
                    brandSafety: {},
                    slots: {}
                });
                function r(e) {
                    try {
                        e?.dataHandler?.(t);
                    } catch (e) {}
                }
                for (e.push = r, window.__iasPET = {
                    VERSION: "1.16.18",
                    queue: e,
                    sessionId: "",
                    setTargetingForAppNexus() {},
                    setTargetingForGPT() {},
                    start() {}
                }; e.length; ) r(e.shift());
            })();
            Object.defineProperty(Window.prototype.toString, "baf394a72c20f8e6c3a0adc04c9df104", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "baf394a72c20f8e6c3a0adc04c9df104" due to: ' + e);
        }
    },
    '(()=>{window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,{apply:async(a,b,c)=>{const d=c[1];if("string"!=typeof d||0===d.length)return Reflect.apply(a,b,c);const e=/topaz\\.dai\\.viacomcbs\\.digital\\/ondemand\\/hls\\/.*\\.m3u8/.test(d),f=/dai\\.google\\.com\\/ondemand\\/v.*\\/hls\\/content\\/.*\\/vid\\/.*\\/stream/.test(d);return(e||f)&&b.addEventListener("readystatechange",function(){if(4===b.readyState){const a=b.response;if(Object.defineProperty(b,"response",{writable:!0}),Object.defineProperty(b,"responseText",{writable:!0}),f&&(null!==a&&void 0!==a&&a.ad_breaks&&(a.ad_breaks=[]),null!==a&&void 0!==a&&a.apple_tv&&(a.apple_tv={})),e){const c=a.replaceAll(/#EXTINF:(\\d|\\d\\.\\d+)\\,\\nhttps:\\/\\/redirector\\.googlevideo\\.com\\/videoplayback\\?[\\s\\S]*?&source=dclk_video_ads&[\\s\\S]*?\\n/g,"");b.response=c,b.responseText=c}}}),Reflect.apply(a,b,c)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a8c6f78e34ee76b7ae128e62027dec2f === e) return;
            window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, {
                apply: async (e, t, o) => {
                    const n = o[1];
                    if ("string" != typeof n || 0 === n.length) return Reflect.apply(e, t, o);
                    const r = /topaz\.dai\.viacomcbs\.digital\/ondemand\/hls\/.*\.m3u8/.test(n), a = /dai\.google\.com\/ondemand\/v.*\/hls\/content\/.*\/vid\/.*\/stream/.test(n);
                    return (r || a) && t.addEventListener("readystatechange", (function() {
                        if (4 === t.readyState) {
                            const e = t.response;
                            if (Object.defineProperty(t, "response", {
                                writable: !0
                            }), Object.defineProperty(t, "responseText", {
                                writable: !0
                            }), a && (null != e && e.ad_breaks && (e.ad_breaks = []), null != e && e.apple_tv && (e.apple_tv = {})), 
                            r) {
                                const o = e.replaceAll(/#EXTINF:(\d|\d\.\d+)\,\nhttps:\/\/redirector\.googlevideo\.com\/videoplayback\?[\s\S]*?&source=dclk_video_ads&[\s\S]*?\n/g, "");
                                t.response = o, t.responseText = o;
                            }
                        }
                    })), Reflect.apply(e, t, o);
                }
            });
            Object.defineProperty(Window.prototype.toString, "a8c6f78e34ee76b7ae128e62027dec2f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a8c6f78e34ee76b7ae128e62027dec2f" due to: ' + e);
        }
    },
    "(function(){window.twttr={conversion:{trackPid:function(){}}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b207994a134acba69e58503a5393b31a === e) return;
            window.twttr = {
                conversion: {
                    trackPid: function() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "b207994a134acba69e58503a5393b31a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b207994a134acba69e58503a5393b31a" due to: ' + e);
        }
    },
    '(()=>{const replaceMap={adBreaks:[],adState:null,currentAdBreak:"undefined"};Object.defineProperty=new Proxy(Object.defineProperty,{apply:(target,thisArg,ArgsList)=>{const original=Reflect.apply(target,thisArg,ArgsList);if("getAdBreaks"===ArgsList[1]||"getAdsDisplayStringParams"===ArgsList[1]||"_refreshAds"===ArgsList[1])return original[ArgsList[1]]=function(){};if("adBreaks"===ArgsList[1]||"currentAdBreak"===ArgsList[1]||void 0!==original.adBreaks){for(var[key,value]of Object.entries(original))void 0!==replaceMap[key]&&"undefined"!==replaceMap[key]?original[key]=replaceMap[key]:void 0!==replaceMap[key]&&"undefined"===replaceMap[key]&&(original[key]=void 0);return original}return original}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.be0abc13a3b8457c43baedc2afb27c15 === e) return;
            (() => {
                const e = {
                    adBreaks: [],
                    adState: null,
                    currentAdBreak: "undefined"
                };
                Object.defineProperty = new Proxy(Object.defineProperty, {
                    apply: (r, t, a) => {
                        const n = Reflect.apply(r, t, a);
                        if ("getAdBreaks" === a[1] || "getAdsDisplayStringParams" === a[1] || "_refreshAds" === a[1]) return n[a[1]] = function() {};
                        if ("adBreaks" === a[1] || "currentAdBreak" === a[1] || void 0 !== n.adBreaks) {
                            for (var [d, o] of Object.entries(n)) void 0 !== e[d] && "undefined" !== e[d] ? n[d] = e[d] : void 0 !== e[d] && "undefined" === e[d] && (n[d] = void 0);
                            return n;
                        }
                        return n;
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "be0abc13a3b8457c43baedc2afb27c15", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "be0abc13a3b8457c43baedc2afb27c15" due to: ' + e);
        }
    },
    '(()=>{const a=window.fetch,b={apply:async(b,c,d)=>{const e=d[0]instanceof Request?d[0].url:d[0];if("string"!=typeof e||0===e.length)return Reflect.apply(b,c,d);if(e.includes("uplynk.com/")&&e.includes(".m3u8")){const b=await a(...d);let c=await b.text();return c=c.replaceAll(/#UPLYNK-SEGMENT: \\S*\\,ad\\s[\\s\\S]+?((#UPLYNK-SEGMENT: \\S+\\,segment)|(#EXT-X-ENDLIST))/g,"$1"),new Response(c)}return Reflect.apply(b,c,d)}};try{window.fetch=new Proxy(window.fetch,b)}catch(a){}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f2cc35b643de55322eb7ef4e3811aa59 === e) return;
            (() => {
                const e = window.fetch, t = {
                    apply: async (t, n, r) => {
                        const c = r[0] instanceof Request ? r[0].url : r[0];
                        if ("string" != typeof c || 0 === c.length) return Reflect.apply(t, n, r);
                        if (c.includes("uplynk.com/") && c.includes(".m3u8")) {
                            const t = await e(...r);
                            let n = await t.text();
                            return n = n.replaceAll(/#UPLYNK-SEGMENT: \S*\,ad\s[\s\S]+?((#UPLYNK-SEGMENT: \S+\,segment)|(#EXT-X-ENDLIST))/g, "$1"), 
                            new Response(n);
                        }
                        return Reflect.apply(t, n, r);
                    }
                };
                try {
                    window.fetch = new Proxy(window.fetch, t);
                } catch (e) {}
            })();
            Object.defineProperty(Window.prototype.toString, "f2cc35b643de55322eb7ef4e3811aa59", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f2cc35b643de55322eb7ef4e3811aa59" due to: ' + e);
        }
    },
    '(()=>{const t="#displayAdCard { display: none !important; }";let e=null;const o=new WeakMap,n=n=>{if((t=>"adoptedStyleSheets"in t&&"function"==typeof CSSStyleSheet&&"function"==typeof CSSStyleSheet.prototype.replaceSync)(n))try{return void(o=>{if(!e){const o=new CSSStyleSheet;o.replaceSync(t),e=o}const n=o.adoptedStyleSheets;n.includes(e)||(o.adoptedStyleSheets=[...n,e])})(n)}catch{}try{(e=>{if(o.get(e)?.parentNode===e)return;const n=(e.ownerDocument??document).createElement("style");n.textContent=t,e.appendChild(n),o.set(e,n)})(n)}catch{}},a={apply:(t,e,o)=>{const a=Reflect.apply(t,e,o);try{const t=e.getRootNode();t instanceof ShadowRoot&&n(t)}catch{}return a}},c=window.Element.prototype;"function"==typeof c.attachShadow&&(c.attachShadow=new Proxy(c.attachShadow,a))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7b79b86d861659eb4ee0781339ef5cbd"] === e) return;
            (() => {
                const e = "#displayAdCard { display: none !important; }";
                let t = null;
                const o = new WeakMap, n = n => {
                    if ((e => "adoptedStyleSheets" in e && "function" == typeof CSSStyleSheet && "function" == typeof CSSStyleSheet.prototype.replaceSync)(n)) try {
                        return void (o => {
                            if (!t) {
                                const o = new CSSStyleSheet;
                                o.replaceSync(e), t = o;
                            }
                            const n = o.adoptedStyleSheets;
                            n.includes(t) || (o.adoptedStyleSheets = [ ...n, t ]);
                        })(n);
                    } catch {}
                    try {
                        (t => {
                            if (o.get(t)?.parentNode === t) return;
                            const n = (t.ownerDocument ?? document).createElement("style");
                            n.textContent = e, t.appendChild(n), o.set(t, n);
                        })(n);
                    } catch {}
                }, c = {
                    apply: (e, t, o) => {
                        const c = Reflect.apply(e, t, o);
                        try {
                            const e = t.getRootNode();
                            e instanceof ShadowRoot && n(e);
                        } catch {}
                        return c;
                    }
                }, r = window.Element.prototype;
                "function" == typeof r.attachShadow && (r.attachShadow = new Proxy(r.attachShadow, c));
            })();
            Object.defineProperty(Window.prototype.toString, "7b79b86d861659eb4ee0781339ef5cbd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7b79b86d861659eb4ee0781339ef5cbd" due to: ' + e);
        }
    },
    '(()=>{window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,{apply:async(a,b,c)=>{const d=c[1];return"string"!=typeof d||0===d.length?Reflect.apply(a,b,c):(d.match(/pubads\\.g\\.doubleclick.net\\/ondemand\\/hls\\/.*\\.m3u8/)&&b.addEventListener("readystatechange",function(){if(4===b.readyState){const a=b.response;Object.defineProperty(b,"response",{writable:!0}),Object.defineProperty(b,"responseText",{writable:!0});const c=a.replaceAll(/#EXTINF:(\\d|\\d\\.\\d+)\\,\\nhttps:\\/\\/redirector\\.googlevideo\\.com\\/videoplayback\\?[\\s\\S]*?&source=dclk_video_ads&[\\s\\S]*?\\n/g,"");b.response=c,b.responseText=c}}),Reflect.apply(a,b,c))}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0664f2a8c7617fced3e7790a26b1c7f8"] === e) return;
            window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, {
                apply: async (e, t, o) => {
                    const r = o[1];
                    return "string" != typeof r || 0 === r.length || r.match(/pubads\.g\.doubleclick.net\/ondemand\/hls\/.*\.m3u8/) && t.addEventListener("readystatechange", (function() {
                        if (4 === t.readyState) {
                            const e = t.response;
                            Object.defineProperty(t, "response", {
                                writable: !0
                            }), Object.defineProperty(t, "responseText", {
                                writable: !0
                            });
                            const o = e.replaceAll(/#EXTINF:(\d|\d\.\d+)\,\nhttps:\/\/redirector\.googlevideo\.com\/videoplayback\?[\s\S]*?&source=dclk_video_ads&[\s\S]*?\n/g, "");
                            t.response = o, t.responseText = o;
                        }
                    })), Reflect.apply(e, t, o);
                }
            });
            Object.defineProperty(Window.prototype.toString, "0664f2a8c7617fced3e7790a26b1c7f8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0664f2a8c7617fced3e7790a26b1c7f8" due to: ' + e);
        }
    },
    '(()=>{const a=window.fetch;window.fetch=new Proxy(window.fetch,{apply:async(b,c,d)=>{const e=d[0];if("string"!=typeof e||0===e.length)return Reflect.apply(b,c,d);if(e.match(/pubads\\.g\\.doubleclick\\.net\\/ondemand\\/.*\\/content\\/.*\\/vid\\/.*\\/streams\\/.*\\/manifest\\.mpd|pubads\\.g\\.doubleclick.net\\/ondemand\\/hls\\/.*\\.m3u8/)){const b=await a(...d);let c=await b.text();return c=c.replaceAll(/<Period id="(pre|mid|post)-roll-.-ad-[\\s\\S]*?>[\\s\\S]*?<\\/Period>|#EXTINF:(\\d|\\d\\.\\d+)\\,\\nhttps:\\/\\/redirector\\.googlevideo\\.com\\/videoplayback\\?[\\s\\S]*?&source=dclk_video_ads&[\\s\\S]*?\\n/g,""),new Response(c)}return Reflect.apply(b,c,d)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cce15678b7fd141ec70a16bc1f01aa96 === e) return;
            (() => {
                const e = window.fetch;
                window.fetch = new Proxy(window.fetch, {
                    apply: async (t, o, c) => {
                        const n = c[0];
                        if ("string" != typeof n || 0 === n.length) return Reflect.apply(t, o, c);
                        if (n.match(/pubads\.g\.doubleclick\.net\/ondemand\/.*\/content\/.*\/vid\/.*\/streams\/.*\/manifest\.mpd|pubads\.g\.doubleclick.net\/ondemand\/hls\/.*\.m3u8/)) {
                            const t = await e(...c);
                            let o = await t.text();
                            return o = o.replaceAll(/<Period id="(pre|mid|post)-roll-.-ad-[\s\S]*?>[\s\S]*?<\/Period>|#EXTINF:(\d|\d\.\d+)\,\nhttps:\/\/redirector\.googlevideo\.com\/videoplayback\?[\s\S]*?&source=dclk_video_ads&[\s\S]*?\n/g, ""), 
                            new Response(o);
                        }
                        return Reflect.apply(t, o, c);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "cce15678b7fd141ec70a16bc1f01aa96", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cce15678b7fd141ec70a16bc1f01aa96" due to: ' + e);
        }
    },
    "(()=>{window.FAVE=window.FAVE||{};const s={set:(s,e,a,n)=>{if(s?.settings?.ads?.ssai?.prod?.clips?.enabled&&(s.settings.ads.ssai.prod.clips.enabled=!1),s?.settings?.ads?.ssai?.prod?.liveAuth?.enabled&&(s.settings.ads.ssai.prod.liveAuth.enabled=!1),s?.settings?.ads?.ssai?.prod?.liveUnauth?.enabled&&(s.settings.ads.ssai.prod.liveUnauth.enabled=!1),s?.player?.instances)for(var i of Object.keys(s.player.instances))s.player.instances[i]?.configs?.ads?.ssai?.prod?.clips?.enabled&&(s.player.instances[i].configs.ads.ssai.prod.clips.enabled=!1),s.player.instances[i]?.configs?.ads?.ssai?.prod?.liveAuth?.enabled&&(s.player.instances[i].configs.ads.ssai.prod.liveAuth.enabled=!1),s.player.instances[i]?.configs?.ads?.ssai?.prod?.liveUnauth?.enabled&&(s.player.instances[i].configs.ads.ssai.prod.liveUnauth.enabled=!1);return Reflect.set(s,e,a,n)}};window.FAVE=new Proxy(window.FAVE,s)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.db4626a48a0140f6bfa4180ae874f6ce === e) return;
            (() => {
                window.FAVE = window.FAVE || {};
                const e = {
                    set: (e, s, a, n) => {
                        if (e?.settings?.ads?.ssai?.prod?.clips?.enabled && (e.settings.ads.ssai.prod.clips.enabled = !1), 
                        e?.settings?.ads?.ssai?.prod?.liveAuth?.enabled && (e.settings.ads.ssai.prod.liveAuth.enabled = !1), 
                        e?.settings?.ads?.ssai?.prod?.liveUnauth?.enabled && (e.settings.ads.ssai.prod.liveUnauth.enabled = !1), 
                        e?.player?.instances) for (var i of Object.keys(e.player.instances)) e.player.instances[i]?.configs?.ads?.ssai?.prod?.clips?.enabled && (e.player.instances[i].configs.ads.ssai.prod.clips.enabled = !1), 
                        e.player.instances[i]?.configs?.ads?.ssai?.prod?.liveAuth?.enabled && (e.player.instances[i].configs.ads.ssai.prod.liveAuth.enabled = !1), 
                        e.player.instances[i]?.configs?.ads?.ssai?.prod?.liveUnauth?.enabled && (e.player.instances[i].configs.ads.ssai.prod.liveUnauth.enabled = !1);
                        return Reflect.set(e, s, a, n);
                    }
                };
                window.FAVE = new Proxy(window.FAVE, e);
            })();
            Object.defineProperty(Window.prototype.toString, "db4626a48a0140f6bfa4180ae874f6ce", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "db4626a48a0140f6bfa4180ae874f6ce" due to: ' + e);
        }
    },
    "(()=>{window.PostRelease={Start(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f442d027f2647247aaa89f75941826f0 === e) return;
            window.PostRelease = {
                Start() {}
            };
            Object.defineProperty(Window.prototype.toString, "f442d027f2647247aaa89f75941826f0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f442d027f2647247aaa89f75941826f0" due to: ' + e);
        }
    },
    '(()=>{window.com_adswizz_synchro_decorateUrl=function(a){if("string"===typeof a&&a.startsWith("http"))return a}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2b3b012135adb550eb133e7becf3e060"] === e) return;
            window.com_adswizz_synchro_decorateUrl = function(e) {
                if ("string" == typeof e && e.startsWith("http")) return e;
            };
            Object.defineProperty(Window.prototype.toString, "2b3b012135adb550eb133e7becf3e060", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2b3b012135adb550eb133e7becf3e060" due to: ' + e);
        }
    },
    '(()=>{window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,{apply:async(a,b,c)=>{const d=c[1];return"string"!=typeof d||0===d.length?Reflect.apply(a,b,c):(d.match(/manifest\\..*\\.theplatform\\.com\\/.*\\/.*\\.m3u8\\?.*|manifest\\..*\\.theplatform\\.com\\/.*\\/*\\.meta.*/)&&b.addEventListener("readystatechange",function(){if(4===b.readyState){const a=b.response;Object.defineProperty(b,"response",{writable:!0}),Object.defineProperty(b,"responseText",{writable:!0});const c=a.replaceAll(/#EXTINF:.*\\n.*tvessaiprod\\.nbcuni\\.com\\/video\\/[\\s\\S]*?#EXT-X-DISCONTINUITY|#EXT-X-VMAP-AD-BREAK[\\s\\S]*?#EXT-X-ENDLIST/g,"");b.response=c,b.responseText=c}}),Reflect.apply(a,b,c))}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6f3d40e53e83daab7ecb0b1ff3b3d011"] === e) return;
            window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, {
                apply: async (e, t, o) => {
                    const r = o[1];
                    return "string" != typeof r || 0 === r.length || r.match(/manifest\..*\.theplatform\.com\/.*\/.*\.m3u8\?.*|manifest\..*\.theplatform\.com\/.*\/*\.meta.*/) && t.addEventListener("readystatechange", (function() {
                        if (4 === t.readyState) {
                            const e = t.response;
                            Object.defineProperty(t, "response", {
                                writable: !0
                            }), Object.defineProperty(t, "responseText", {
                                writable: !0
                            });
                            const o = e.replaceAll(/#EXTINF:.*\n.*tvessaiprod\.nbcuni\.com\/video\/[\s\S]*?#EXT-X-DISCONTINUITY|#EXT-X-VMAP-AD-BREAK[\s\S]*?#EXT-X-ENDLIST/g, "");
                            t.response = o, t.responseText = o;
                        }
                    })), Reflect.apply(e, t, o);
                }
            });
            Object.defineProperty(Window.prototype.toString, "6f3d40e53e83daab7ecb0b1ff3b3d011", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6f3d40e53e83daab7ecb0b1ff3b3d011" due to: ' + e);
        }
    },
    '(()=>{let e,t=!1;const n=function(){},o=function(t,n){if("function"==typeof n)try{window.KalturaPlayer?n([]):e=n}catch(e){console.error(e)}};let r;Object.defineProperty(window,"PWT",{get:()=>({requestBids:o,generateConfForGPT:o,addKeyValuePairsToGPTSlots:n,generateDFPURL:n}),set(){}}),Object.defineProperty(window,"KalturaPlayer",{get:function(){return r},set:function(n){r=n,!t&&e&&(t=!0,e([]))}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c8bf49746912973d817a11811377a065 === e) return;
            (() => {
                let e, t = !1;
                const r = function() {}, o = function(t, r) {
                    if ("function" == typeof r) try {
                        window.KalturaPlayer ? r([]) : e = r;
                    } catch (e) {
                        console.error(e);
                    }
                };
                let n;
                Object.defineProperty(window, "PWT", {
                    get: () => ({
                        requestBids: o,
                        generateConfForGPT: o,
                        addKeyValuePairsToGPTSlots: r,
                        generateDFPURL: r
                    }),
                    set() {}
                }), Object.defineProperty(window, "KalturaPlayer", {
                    get: function() {
                        return n;
                    },
                    set: function(r) {
                        n = r, !t && e && (t = !0, e([]));
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "c8bf49746912973d817a11811377a065", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c8bf49746912973d817a11811377a065" due to: ' + e);
        }
    },
    '(()=>{const a=function(){},b=function(c,a){if("function"==typeof a)try{a([])}catch(a){console.error(a)}};Object.defineProperty(window,"PWT",{value:{requestBids:b,generateConfForGPT:b,addKeyValuePairsToGPTSlots:a,generateDFPURL:a}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7a089dd23e47e252f413e97c2c706704"] === e) return;
            (() => {
                const e = function() {}, o = function(e, o) {
                    if ("function" == typeof o) try {
                        o([]);
                    } catch (o) {
                        console.error(o);
                    }
                };
                Object.defineProperty(window, "PWT", {
                    value: {
                        requestBids: o,
                        generateConfForGPT: o,
                        addKeyValuePairsToGPTSlots: e,
                        generateDFPURL: e
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "7a089dd23e47e252f413e97c2c706704", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7a089dd23e47e252f413e97c2c706704" due to: ' + e);
        }
    },
    "(()=>{window.turner_getTransactionId=turner_getGuid=function(){},window.AdFuelUtils={getUMTOCookies(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b023e1f40db016717028fe62421a3285 === e) return;
            window.turner_getTransactionId = turner_getGuid = function() {}, window.AdFuelUtils = {
                getUMTOCookies() {}
            };
            Object.defineProperty(Window.prototype.toString, "b023e1f40db016717028fe62421a3285", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b023e1f40db016717028fe62421a3285" due to: ' + e);
        }
    },
    '(function(){window.adsbygoogle={loaded:!0,push:function(a){if(null!==a&&a instanceof Object&&"Object"===a.constructor.name)for(let b in a)if("function"==typeof a[b])try{a[b].call()}catch(a){console.error(a)}}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2ba6aeb1954873824c6148e3102a091c"] === e) return;
            window.adsbygoogle = {
                loaded: !0,
                push: function(e) {
                    if (null !== e && e instanceof Object && "Object" === e.constructor.name) for (let o in e) if ("function" == typeof e[o]) try {
                        e[o].call();
                    } catch (e) {
                        console.error(e);
                    }
                }
            };
            Object.defineProperty(Window.prototype.toString, "2ba6aeb1954873824c6148e3102a091c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2ba6aeb1954873824c6148e3102a091c" due to: ' + e);
        }
    },
    "(()=>{document.addEventListener('DOMContentLoaded',()=>{setTimeout(function(){(function(){window.AdFuel={queueRegistry(){},destroySlots(){}}})()},500);})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d4ca083794994e22dcb36f8fd698d98e === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    window.AdFuel = {
                        queueRegistry() {},
                        destroySlots() {}
                    };
                }), 500);
            }));
            Object.defineProperty(Window.prototype.toString, "d4ca083794994e22dcb36f8fd698d98e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d4ca083794994e22dcb36f8fd698d98e" due to: ' + e);
        }
    },
    "(function(){var a={setConfig:function(){},aliasBidder:function(){},removeAdUnit:function(){},que:[push=function(){}]};window.pbjs=a})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0d58ac66c89ef6fa9de7481fe82dcc9b"] === e) return;
            !function() {
                var e = {
                    setConfig: function() {},
                    aliasBidder: function() {},
                    removeAdUnit: function() {},
                    que: [ push = function() {} ]
                };
                window.pbjs = e;
            }();
            Object.defineProperty(Window.prototype.toString, "0d58ac66c89ef6fa9de7481fe82dcc9b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0d58ac66c89ef6fa9de7481fe82dcc9b" due to: ' + e);
        }
    },
    "window.addEventListener('DOMContentLoaded', function() { document.body.innerHTML = document.body.innerHTML.replace(/Adverts/g, \"\"); })": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3238470ccdeda8472a95e2bbb72a4f2a"] === e) return;
            window.addEventListener("DOMContentLoaded", (function() {
                document.body.innerHTML = document.body.innerHTML.replace(/Adverts/g, "");
            }));
            Object.defineProperty(Window.prototype.toString, "3238470ccdeda8472a95e2bbb72a4f2a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3238470ccdeda8472a95e2bbb72a4f2a" due to: ' + e);
        }
    },
    "!function(){window.rTimer=function(){};window.jitaJS={rtk:{refreshAdUnits:function(){}}};}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["642c5e10be75a4087f7ce1326ec9a7ee"] === e) return;
            !function() {
                window.rTimer = function() {};
                window.jitaJS = {
                    rtk: {
                        refreshAdUnits: function() {}
                    }
                };
            }();
            Object.defineProperty(Window.prototype.toString, "642c5e10be75a4087f7ce1326ec9a7ee", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "642c5e10be75a4087f7ce1326ec9a7ee" due to: ' + e);
        }
    },
    '(()=>{const t="div:not([class], [id])",e=new MutationObserver((e=>{const o=new Set;for(const{target:n}of e){const e=n.getRootNode();if(o.has(e))continue;if(o.add(e),!(e instanceof ShadowRoot&&e.host.matches(t)))continue;const a=e.firstElementChild,c=a?.firstElementChild;if(!a?.matches(t)||!c?.matches(t))continue;const s=c.textContent.trim().toLowerCase();if(s&&s.length<20&&s.includes("advertisement"))try{e.host.remove()}catch(t){}}})),o={apply:(t,o,n)=>{const a=Reflect.apply(t,o,n);try{"div"===o.localName&&e.observe(a,{subtree:!0,childList:!0,characterData:!0})}catch(t){}return a}};window.Element.prototype.attachShadow=new Proxy(window.Element.prototype.attachShadow,o)})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["565e17954b4a030f74f55f6d26d55632"] === t) return;
            (() => {
                const t = "div:not([class], [id])", e = new MutationObserver((e => {
                    const o = new Set;
                    for (const {target: n} of e) {
                        const e = n.getRootNode();
                        if (o.has(e)) continue;
                        if (o.add(e), !(e instanceof ShadowRoot && e.host.matches(t))) continue;
                        const r = e.firstElementChild, a = r?.firstElementChild;
                        if (!r?.matches(t) || !a?.matches(t)) continue;
                        const c = a.textContent.trim().toLowerCase();
                        if (c && c.length < 20 && c.includes("advertisement")) try {
                            e.host.remove();
                        } catch (t) {}
                    }
                })), o = {
                    apply: (t, o, n) => {
                        const r = Reflect.apply(t, o, n);
                        try {
                            "div" === o.localName && e.observe(r, {
                                subtree: !0,
                                childList: !0,
                                characterData: !0
                            });
                        } catch (t) {}
                        return r;
                    }
                };
                window.Element.prototype.attachShadow = new Proxy(window.Element.prototype.attachShadow, o);
            })();
            Object.defineProperty(Window.prototype.toString, "565e17954b4a030f74f55f6d26d55632", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "565e17954b4a030f74f55f6d26d55632" due to: ' + t);
        }
    },
    'document.cookie="vpn=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c30e73df868a56abad82ef46aea39100 === e) return;
            document.cookie = "vpn=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "c30e73df868a56abad82ef46aea39100", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c30e73df868a56abad82ef46aea39100" due to: ' + e);
        }
    },
    "(()=>{document.addEventListener(\"DOMContentLoaded\",(()=>{ if(typeof jQuery) { jQuery('#SearchButtom').unbind('click'); } }));})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1e2d5574e33a449dcd46c38824d46820"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                jQuery("#SearchButtom").unbind("click");
            }));
            Object.defineProperty(Window.prototype.toString, "1e2d5574e33a449dcd46c38824d46820", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1e2d5574e33a449dcd46c38824d46820" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{ if(typeof videofunc) { videofunc(); } }));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c89cf796658574c24a11e4139372f1f6 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                videofunc();
            }));
            Object.defineProperty(Window.prototype.toString, "c89cf796658574c24a11e4139372f1f6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c89cf796658574c24a11e4139372f1f6" due to: ' + e);
        }
    },
    'document.cookie="p3006=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d2d456e85d536f31a032f2a730cbde22 === e) return;
            document.cookie = "p3006=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "d2d456e85d536f31a032f2a730cbde22", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d2d456e85d536f31a032f2a730cbde22" due to: ' + e);
        }
    },
    'document.cookie="rpuShownDesktop=1; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["651f3ee34f9ac7a2ac075d8fab9c1c17"] === e) return;
            document.cookie = "rpuShownDesktop=1; path=/;";
            Object.defineProperty(Window.prototype.toString, "651f3ee34f9ac7a2ac075d8fab9c1c17", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "651f3ee34f9ac7a2ac075d8fab9c1c17" due to: ' + e);
        }
    },
    '(()=>{if(!location.href.includes("/embed/")&&!location.href.includes("/file/"))return;const e={get(e,t,r){try{return"disabled"===t&&"function"==typeof e.start?(queueMicrotask((()=>{try{e.start()}catch(e){}})),!0):Reflect.get(e,t,r)}catch(c){return Reflect.get(e,t,r)}}},t={apply:(t,r,c)=>{try{const n=Reflect.apply(t,r,c);if(n&&"object"==typeof n){if((()=>{try{return(new Error).stack||""}catch{return""}})().includes("getVideoAdInstance"))return new Proxy(n,e)}return n}catch(e){return Reflect.apply(t,r,c)}}};window.Object.create=new Proxy(window.Object.create,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["08ac4125fe79ad45be931eeed20c8e89"] === e) return;
            (() => {
                if (!location.href.includes("/embed/") && !location.href.includes("/file/")) return;
                const e = {
                    get(e, t, r) {
                        try {
                            return "disabled" === t && "function" == typeof e.start ? (queueMicrotask((() => {
                                try {
                                    e.start();
                                } catch (e) {}
                            })), !0) : Reflect.get(e, t, r);
                        } catch (c) {
                            return Reflect.get(e, t, r);
                        }
                    }
                }, t = {
                    apply: (t, r, c) => {
                        try {
                            const n = Reflect.apply(t, r, c);
                            return n && "object" == typeof n && (() => {
                                try {
                                    return (new Error).stack || "";
                                } catch {
                                    return "";
                                }
                            })().includes("getVideoAdInstance") ? new Proxy(n, e) : n;
                        } catch (e) {
                            return Reflect.apply(t, r, c);
                        }
                    }
                };
                window.Object.create = new Proxy(window.Object.create, t);
            })();
            Object.defineProperty(Window.prototype.toString, "08ac4125fe79ad45be931eeed20c8e89", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "08ac4125fe79ad45be931eeed20c8e89" due to: ' + e);
        }
    },
    '(function(){if(-1!=window.location.href.indexOf("/intro-mm"))for(var c=document.cookie.split(";"),b=0;b<c.length;b++){var a=c[b].trim().split("=");if("redirect_url_to_intro"==a[0])try{var u=new URL(decodeURIComponent(a.slice(1).join("=")),location.href);if("http:"===u.protocol||"https:"===u.protocol)window.location.replace(u.href)}catch(e){}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["53089ce447cb43f1e5777079e1628d4b"] === e) return;
            !function() {
                if (-1 != window.location.href.indexOf("/intro-mm")) for (var e = document.cookie.split(";"), o = 0; o < e.length; o++) {
                    var t = e[o].trim().split("=");
                    if ("redirect_url_to_intro" == t[0]) try {
                        var r = new URL(decodeURIComponent(t.slice(1).join("=")), location.href);
                        "http:" !== r.protocol && "https:" !== r.protocol || window.location.replace(r.href);
                    } catch (e) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "53089ce447cb43f1e5777079e1628d4b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "53089ce447cb43f1e5777079e1628d4b" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"mousedown\"!=a&&-1==b.toString().indexOf('Z4P')&&c(a,b,d,e)}.bind(document); var b=window.setTimeout;window.setTimeout=function(a,c){if(!/\\..4P\\(|=setTimeout\\(/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["16fc905e6e4d01b1d36604ce246bdcac"] === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, o, d) {
                    "mousedown" != t && -1 == n.toString().indexOf("Z4P") && e(t, n, o, d);
                }.bind(document);
                var t = window.setTimeout;
                window.setTimeout = function(e, n) {
                    if (!/\..4P\(|=setTimeout\(/.test(e.toString())) return t(e, n);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "16fc905e6e4d01b1d36604ce246bdcac", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "16fc905e6e4d01b1d36604ce246bdcac" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"click\"!=a&&-1==b.toString().indexOf('bi()')&&c(a,b,d,e)}.bind(document);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a9336ddeda1e9f4d8198cac4f6a59557 === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, d, n, o) {
                    "click" != t && -1 == d.toString().indexOf("bi()") && e(t, d, n, o);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "a9336ddeda1e9f4d8198cac4f6a59557", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a9336ddeda1e9f4d8198cac4f6a59557" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"mousedown\"!=a&&-1==b.toString().indexOf('Z4P')&&c(a,b,d,e)}.bind(document); var b=window.setTimeout;window.setTimeout=function(a,c){if(!/Z4P/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["63f6bebe37e619f74c32a8b2415f86a2"] === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, o, r) {
                    "mousedown" != t && -1 == n.toString().indexOf("Z4P") && e(t, n, o, r);
                }.bind(document);
                var t = window.setTimeout;
                window.setTimeout = function(e, n) {
                    if (!/Z4P/.test(e.toString())) return t(e, n);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "63f6bebe37e619f74c32a8b2415f86a2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "63f6bebe37e619f74c32a8b2415f86a2" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"click\"!=a&&-1==b.toString().indexOf('checkTarget')&&c(a,b,d,e)}.bind(document);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d4daff20eda39f5bfe997a60b5b65564 === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, d, r) {
                    "click" != t && -1 == n.toString().indexOf("checkTarget") && e(t, n, d, r);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "d4daff20eda39f5bfe997a60b5b65564", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d4daff20eda39f5bfe997a60b5b65564" due to: ' + e);
        }
    },
    '(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){"mouseup"!=a&&-1==b.toString().indexOf(`var U="click";var R=\'_blank\';var v="href";`)&&c(a,b,d,e)}.bind(document);})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2e5eb7acf02c72e68933dbb1fd9704ba"] === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, r, o) {
                    "mouseup" != t && -1 == n.toString().indexOf('var U="click";var R=\'_blank\';var v="href";') && e(t, n, r, o);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "2e5eb7acf02c72e68933dbb1fd9704ba", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2e5eb7acf02c72e68933dbb1fd9704ba" due to: ' + e);
        }
    },
    "(function(){ var observer=new MutationObserver(hide);observer.observe(document,{childList:!0,subtree:!0});function hide(){var e=document.querySelectorAll('span[data-nosnippet] > .q-box');e.forEach(function(e){var i=e.innerText;if(i){if(i!==void 0&&(!0===i.includes('Sponsored')||!0===i.includes('Ad by')||!0===i.includes('Promoted by'))){e.style=\"display:none!important;\"}}})} })();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9f6813ab855c342f13c90469c95da251"] === e) return;
            new MutationObserver((function() {
                document.querySelectorAll("span[data-nosnippet] > .q-box").forEach((function(e) {
                    var o = e.innerText;
                    o && (void 0 === o || !0 !== o.includes("Sponsored") && !0 !== o.includes("Ad by") && !0 !== o.includes("Promoted by") || (e.style = "display:none!important;"));
                }));
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "9f6813ab855c342f13c90469c95da251", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9f6813ab855c342f13c90469c95da251" due to: ' + e);
        }
    },
    "(function(){ var observer=new MutationObserver(hide);observer.observe(document,{childList:!0,subtree:!0});function hide(){var e=document.querySelectorAll('.paged_list_wrapper > .pagedlist_item');e.forEach(function(e){var i=e.innerHTML;if(i){if(i!==void 0&&(!0===i.includes('Hide This Ad<\\/span>'))){e.style=\"display:none!important;\"}}})} })();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["17b3983e043325b0965b454cc7394766"] === e) return;
            new MutationObserver((function() {
                document.querySelectorAll(".paged_list_wrapper > .pagedlist_item").forEach((function(e) {
                    var t = e.innerHTML;
                    t && void 0 !== t && !0 === t.includes("Hide This Ad</span>") && (e.style = "display:none!important;");
                }));
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "17b3983e043325b0965b454cc7394766", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "17b3983e043325b0965b454cc7394766" due to: ' + e);
        }
    },
    '!function(){new MutationObserver((function(){document.querySelectorAll("article > div[class] > div[class]").forEach((function(e){Object.keys(e).forEach((function(c){if(c.includes("__reactEvents")||c.includes("__reactProps")){c=e[c];try{c.children?.props?.adFragmentKey?.items&&e.parentNode.remove()}catch(c){}}}))}))})).observe(document,{childList:!0,subtree:!0});}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["54509270c0f548739cf1d7c18ae3d312"] === e) return;
            new MutationObserver((function() {
                document.querySelectorAll("article > div[class] > div[class]").forEach((function(e) {
                    Object.keys(e).forEach((function(t) {
                        if (t.includes("__reactEvents") || t.includes("__reactProps")) {
                            t = e[t];
                            try {
                                t.children?.props?.adFragmentKey?.items && e.parentNode.remove();
                            } catch (t) {}
                        }
                    }));
                }));
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "54509270c0f548739cf1d7c18ae3d312", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "54509270c0f548739cf1d7c18ae3d312" due to: ' + e);
        }
    },
    '(()=>{var t=Object.hasOwn,e=Reflect.apply,n=Math.imul,r=1048576,o=/^[A-Za-z0-9+/]+={0,2}$/,a=/^[A-Za-z0-9_-]+$/,i=Object.keys,c=Object.getOwnPropertyDescriptor,u=String.prototype.includes,l=Array.prototype.splice;function s(t){return null!==t&&"object"==typeof t&&!Array.isArray(t)}function f(t,e=2166136261){for(let r=0;r<t.length;r+=1)e=n(e+t.charCodeAt(r)+1,16777619);return e}function p(t){return d(f(t))}function d(t){const e="abcdefghjkmnpqrstuvwxyz",n=e+"23456789";let r=t,o=e.at(r%23);for(let e=1;e<8;e+=1)r=f(":"+e+":"+r,t),o+=n.at(r%n.length);return o}function y(t){return t.charCodeAt(0)+256*t.charCodeAt(1)+65536*t.charCodeAt(2)}function _(t){if("string"!=typeof t||t.length>r)throw new TypeError("Expected a bounded base64 metadata pack");const e=t.includes("."),n=e?t.replaceAll(".",""):t;if(!a.test(n)&&(e||!o.test(n)))throw new TypeError("Expected a bounded base64 metadata pack");const i=atob(n.replaceAll("-","+").replaceAll("_","/"));if(i.length<=3)throw new SyntaxError("Metadata pack is too short");return i}function h(t){const n=function(t){let n="";for(let r=0;r<t.length;r+=8192)n+=e(String.fromCharCode,null,t.subarray(r,r+8192));const r=n.replace(/[%\\x80-\\xff]/g,t=>"%"+t.charCodeAt(0).toString(16));return decodeURIComponent(r).replace(/^\\uFEFF/,"")}(t),r=/[ \\t\\r\\n]*("(?:[^"\\\\\\x00-\\x1f]|\\\\(?:["\\\\/bfnrt]|u[0-9a-fA-F]{4}))*"|true|false|null|-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?|[{}[\\],:])/y,o=()=>{throw new SyntaxError("Invalid feed metadata")},a=()=>r.exec(n)?.[1]??o();const i=function t(e,n,r){if(n>64&&o(),"{"!==e&&"["!==e)return"true"===e||"false"===e?"true"===e:("}],:".includes(e)&&o(),null);const i="{"===e,c=i?"}":"]",u=i&&r?{__proto__:null}:null;let l=a();if(l===c)return u;for(;;){let e;i&&(\'"\'===l[0]&&":"===a()||o(),u&&(e=l.slice(1,-1).replace(/\\\\u([\\da-fA-F]{4})/g,(t,e)=>String.fromCharCode(parseInt(e,16)))),l=a());const r=t(l,n+1,0===n&&"ad_data"===e);"is_promoted"!==e&&"has_affiliate_products"!==e&&"ad_data"!==e&&"creative_type"!==e&&"pin_promotion_id"!==e||(u[e]=r);const s=a();if(s===c)return u;","!==s&&o(),l=a()}}(a(),0,!0);return s(i)&&/^[ \\t\\r\\n]*$/.test(n.slice(r.lastIndex))||o(),i}function v(e){if(!s(e)||!0!==c(e,"is_promoted")?.value)return!1;const n=c(e,"ad_data")?.value;return s(n)&&t(c(n,"creative_type")??{},"value")&&t(c(e,"pin_promotion_id")??{},"value")}function g(e,n,r,o){if(!s(e))return;if(t(e,"has_affiliate_products"))return c(e,"has_affiliate_products")?.value;if(!n)return;if(t(e,n.affiliate))return c(e,n.affiliate)?.value;const a=o(e,n.pack,r);return a&&c(a,"has_affiliate_products")?.value}function m(t){return n(t-1013904223,4276115653)}function A(t,e){const r="adFieldsPack";let o=t;for(let t=11;t>=0;t-=1)o=n(o,899433627)-r.charCodeAt(t)-1;return d(f("pack",o))===e}function k(t,e){if(t.length<8||t.length>65536)return;const r=t.charCodeAt(5)<<24,o=t.charCodeAt(6)-123<<24,a=t.charCodeAt(7)-34&255,i=n(y(t)+1,2654435761),c=1664525,u=16777216,l=4294967296,s=o-n(r,c)-1013904223>>>0,{ceil:f,min:p,max:d}=Math;let _;for(let o=s-l;o<c*u;o+=l){const l=p(u,f((o+u)/c));for(let u=d(0,f(o/c));u<l;u+=1){const o=r+u,l=n(o,c)+1013904223;if(n(l,c)+1013904223>>>24!==a)continue;const s=m(o),f=m(s),p=256*(t.charCodeAt(4)-(s>>>24)&255)+(t.charCodeAt(3)-(f>>>24)&255);if(p<2||p+6>t.length)continue;const d=m(f)-i|0;if(A(d,e)){if(void 0!==_)return;_=d}}}return _}function C(t,e,r){const o=c(t,e)?.value;if("string"==typeof o)try{return h(function(t,e){const r=_(t),o=t.includes(".");let a=e+n(y(r)+1,2654435761)|0;const i=new Uint8Array(r.length-3);let c=i.length,u=0;for(let t=0;t<c;t+=1)if(a=n(a,1664525)+1013904223|0,i[t]=r.charCodeAt(t+3)-(a>>>24)&255,o&&2===t&&(u=3,c=u+i[0]+256*i[1]+65536*i[2],c<=u||c>i.length))throw new SyntaxError("Invalid metadata pack length");return i.subarray(u,c)}(o,"number"==typeof r?r:f(r)))}catch{}}function x(n,r){function o(n){if(!t(n,"constructor"))for(let o=n.length-1;o>=0;o-=1){const a=c(n,o);if(!a||!t(a,"value"))return;const i=a.value;s(i)&&"pin"===c(i,"type")?.value&&r(i)&&e(l,n,[o,1])}}if(Array.isArray(n))o(n);else if(s(n)&&"pin"!==c(n,"type")?.value)for(const t of i(n)){const e=c(n,t)?.value;Array.isArray(e)&&o(e)}}function b(e){const n=c(e,"resources")?.value;if(!s(n))return;let o;const a=e=>function(t,e){const n=c(t,"story_pin_data")?.value;if(v(t)||!0===g(n))return!0;for(const{pack:r,seed:o}of e){if(s(n)){const t=C(n,r,o);if(t&&!0===c(t,"has_affiliate_products")?.value)return!0}if(v(C(t,r,o)))return!0}return!1}(e,o??=function(e){const n="undefined"==typeof document?null:document.scripts,o=[];for(let t=0;n&&t<n.length&&o.length<8;t+=1){const e=n[t].nonce;"string"==typeof e&&e&&"__PPR_CSP_NONCE_PLACEHOLDER__"!==e&&!o.includes(e)&&o.push(e)}const a=o.map(t=>({pack:p(t+":pack"),seed:f(t+":adFieldsPack")}));if(a.some(({pack:n})=>t(e,n)))return a;for(const t of i(e)){if(!/^[a-z][a-z2-9]{7}$/.test(t))continue;const n=c(e,t)?.value;if(!("string"!=typeof n||n.length>r)&&n.includes(".")){try{const r=k(_(n),t);if(void 0!==r){const n=C(e,t,r);n&&"boolean"==typeof c(n,"is_promoted")?.value&&a.push({pack:t,seed:r})}}catch{}break}}return a}(e));for(const t of i(n)){const e=c(n,t)?.value;if(s(e))for(const t of i(e)){const n=c(e,t)?.value;s(n)&&x(c(n,"data")?.value,a)}}}!function(){const n=JSON.parse,r=new Proxy(n,{apply(n,r,o){const a=e(n,r,o);try{if("string"!=typeof o[0]||"function"==typeof o[1]||!s(a))return a;const n=c(a,"resource_response")?.value;if(!s(n)){const t=c(a,"initialReduxState")?.value;return s(t)&&e(u,o[0],[\'"initialReduxState"\'])&&b(t),a}let r,i;x(c(n,"data")?.value,n=>(void 0===i&&(r=function(t,n){const r=c(t,"client_context")?.value;if(!s(r)||void 0!==n&&!e(u,n,[\'"app_version"\']))return null;const o=c(r,"app_version")?.value;return function(t,e){if(e.seed)return e.seed;const n=e.build??t?.client_context?.app_version??t?.appVersion;return"string"==typeof n&&/^[a-f0-9]{7}$/i.test(n)?n+":adFieldsPack":null}(null,{build:o})}(a),i=function(t){if(!t||!/^[a-f0-9]{7}:adFieldsPack$/i.test(t))return null;const e=t.slice(0,8);return{pack:p(e+"adFieldsPackResponseKey"),affiliate:p(e+"has_affiliate_products"),promoted:p(e+"isPromotedResponseKey"),data:p(e+"adDataResponseKey"),promotionId:p(e+"pinPromotionIdResponseKey")}}(r)),function(e,n,r){const o=c(e,"is_promoted"),a=o?null:n;if(!0!==(o??(a&&c(e,a.promoted)))?.value)return!1;const i=c(e,a?.promotionId??"pin_promotion_id");if(i&&!t(i,"value"))return!1;const u=c(e,a?.data??"ad_data"),l=!u&&o&&n&&r?c(e,r.slice(0,7)+"-pa")?.value:u?.value;return s(l)&&t(c(l,"creative_type")??{},"value")}(n,i,r)||!0===g(c(n,"story_pin_data")?.value,i,r,C)||null!==i&&v(C(n,i.pack,r))))}catch{}return a}}),o=new WeakMap,a=WeakMap.prototype.get,i=WeakMap.prototype.set,l=Function.prototype.toString,f=new Proxy(l,{apply(t,n,r){const i=e(a,o,[n]);return e(t,void 0===i?n:i,r)}});e(i,o,[r,n]),e(i,o,[f,l]),JSON.parse=r,Reflect.set(Function.prototype,"toString",f)}()})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["269851b24f6a8aa5bf4efbf309d72624"] === t) return;
            (() => {
                var t = Object.hasOwn, e = Reflect.apply, n = Math.imul, r = 1048576, o = /^[A-Za-z0-9+/]+={0,2}$/, a = /^[A-Za-z0-9_-]+$/, i = Object.keys, c = Object.getOwnPropertyDescriptor, u = String.prototype.includes, l = Array.prototype.splice;
                function f(t) {
                    return null !== t && "object" == typeof t && !Array.isArray(t);
                }
                function s(t, e = 2166136261) {
                    for (let r = 0; r < t.length; r += 1) e = n(e + t.charCodeAt(r) + 1, 16777619);
                    return e;
                }
                function d(t) {
                    return p(s(t));
                }
                function p(t) {
                    const e = "abcdefghjkmnpqrstuvwxyz", n = e + "23456789";
                    let r = t, o = e.at(r % 23);
                    for (let e = 1; e < 8; e += 1) r = s(":" + e + ":" + r, t), o += n.at(r % n.length);
                    return o;
                }
                function y(t) {
                    return t.charCodeAt(0) + 256 * t.charCodeAt(1) + 65536 * t.charCodeAt(2);
                }
                function h(t) {
                    if ("string" != typeof t || t.length > r) throw new TypeError("Expected a bounded base64 metadata pack");
                    const e = t.includes("."), n = e ? t.replaceAll(".", "") : t;
                    if (!a.test(n) && (e || !o.test(n))) throw new TypeError("Expected a bounded base64 metadata pack");
                    const i = atob(n.replaceAll("-", "+").replaceAll("_", "/"));
                    if (i.length <= 3) throw new SyntaxError("Metadata pack is too short");
                    return i;
                }
                function _(t) {
                    const n = function(t) {
                        let n = "";
                        for (let r = 0; r < t.length; r += 8192) n += e(String.fromCharCode, null, t.subarray(r, r + 8192));
                        const r = n.replace(/[%\x80-\xff]/g, (t => "%" + t.charCodeAt(0).toString(16)));
                        return decodeURIComponent(r).replace(/^\uFEFF/, "");
                    }(t), r = /[ \t\r\n]*("(?:[^"\\\x00-\x1f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"|true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}[\],:])/y, o = () => {
                        throw new SyntaxError("Invalid feed metadata");
                    }, a = () => r.exec(n)?.[1] ?? o(), i = function t(e, n, r) {
                        if (n > 64 && o(), "{" !== e && "[" !== e) return "true" === e || "false" === e ? "true" === e : ("}],:".includes(e) && o(), 
                        null);
                        const i = "{" === e, c = i ? "}" : "]", u = i && r ? {
                            __proto__: null
                        } : null;
                        let l = a();
                        if (l === c) return u;
                        for (;;) {
                            let e;
                            i && ('"' === l[0] && ":" === a() || o(), u && (e = l.slice(1, -1).replace(/\\u([\da-fA-F]{4})/g, ((t, e) => String.fromCharCode(parseInt(e, 16))))), 
                            l = a());
                            const r = t(l, n + 1, 0 === n && "ad_data" === e);
                            "is_promoted" !== e && "has_affiliate_products" !== e && "ad_data" !== e && "creative_type" !== e && "pin_promotion_id" !== e || (u[e] = r);
                            const f = a();
                            if (f === c) return u;
                            "," !== f && o(), l = a();
                        }
                    }(a(), 0, !0);
                    return f(i) && /^[ \t\r\n]*$/.test(n.slice(r.lastIndex)) || o(), i;
                }
                function v(e) {
                    if (!f(e) || !0 !== c(e, "is_promoted")?.value) return !1;
                    const n = c(e, "ad_data")?.value;
                    return f(n) && t(c(n, "creative_type") ?? {}, "value") && t(c(e, "pin_promotion_id") ?? {}, "value");
                }
                function g(e, n, r, o) {
                    if (!f(e)) return;
                    if (t(e, "has_affiliate_products")) return c(e, "has_affiliate_products")?.value;
                    if (!n) return;
                    if (t(e, n.affiliate)) return c(e, n.affiliate)?.value;
                    const a = o(e, n.pack, r);
                    return a && c(a, "has_affiliate_products")?.value;
                }
                function b(t) {
                    return n(t - 1013904223, 4276115653);
                }
                function m(t, e) {
                    let r = t;
                    for (let t = 11; t >= 0; t -= 1) r = n(r, 899433627) - "adFieldsPack".charCodeAt(t) - 1;
                    return p(s("pack", r)) === e;
                }
                function A(t, e) {
                    if (t.length < 8 || t.length > 65536) return;
                    const r = t.charCodeAt(5) << 24, o = t.charCodeAt(6) - 123 << 24, a = t.charCodeAt(7) - 34 & 255, i = n(y(t) + 1, 2654435761), c = 1664525, u = 16777216, l = 4294967296, f = o - n(r, c) - 1013904223 >>> 0, {ceil: s, min: d, max: p} = Math;
                    let h;
                    for (let o = f - l; o < c * u; o += l) {
                        const l = d(u, s((o + u) / c));
                        for (let u = p(0, s(o / c)); u < l; u += 1) {
                            const o = r + u, l = n(o, c) + 1013904223;
                            if (n(l, c) + 1013904223 >>> 24 !== a) continue;
                            const f = b(o), s = b(f), d = 256 * (t.charCodeAt(4) - (f >>> 24) & 255) + (t.charCodeAt(3) - (s >>> 24) & 255);
                            if (d < 2 || d + 6 > t.length) continue;
                            const p = b(s) - i | 0;
                            if (m(p, e)) {
                                if (void 0 !== h) return;
                                h = p;
                            }
                        }
                    }
                    return h;
                }
                function k(t, e, r) {
                    const o = c(t, e)?.value;
                    if ("string" == typeof o) try {
                        return _(function(t, e) {
                            const r = h(t), o = t.includes(".");
                            let a = e + n(y(r) + 1, 2654435761) | 0;
                            const i = new Uint8Array(r.length - 3);
                            let c = i.length, u = 0;
                            for (let t = 0; t < c; t += 1) if (a = n(a, 1664525) + 1013904223 | 0, i[t] = r.charCodeAt(t + 3) - (a >>> 24) & 255, 
                            o && 2 === t && (u = 3, c = u + i[0] + 256 * i[1] + 65536 * i[2], c <= u || c > i.length)) throw new SyntaxError("Invalid metadata pack length");
                            return i.subarray(u, c);
                        }(o, "number" == typeof r ? r : s(r)));
                    } catch {}
                }
                function w(n, r) {
                    function o(n) {
                        if (!t(n, "constructor")) for (let o = n.length - 1; o >= 0; o -= 1) {
                            const a = c(n, o);
                            if (!a || !t(a, "value")) return;
                            const i = a.value;
                            f(i) && "pin" === c(i, "type")?.value && r(i) && e(l, n, [ o, 1 ]);
                        }
                    }
                    if (Array.isArray(n)) o(n); else if (f(n) && "pin" !== c(n, "type")?.value) for (const t of i(n)) {
                        const e = c(n, t)?.value;
                        Array.isArray(e) && o(e);
                    }
                }
                function C(e) {
                    const n = c(e, "resources")?.value;
                    if (!f(n)) return;
                    let o;
                    const a = e => function(t, e) {
                        const n = c(t, "story_pin_data")?.value;
                        if (v(t) || !0 === g(n)) return !0;
                        for (const {pack: r, seed: o} of e) {
                            if (f(n)) {
                                const t = k(n, r, o);
                                if (t && !0 === c(t, "has_affiliate_products")?.value) return !0;
                            }
                            if (v(k(t, r, o))) return !0;
                        }
                        return !1;
                    }(e, o ??= function(e) {
                        const n = "undefined" == typeof document ? null : document.scripts, o = [];
                        for (let t = 0; n && t < n.length && o.length < 8; t += 1) {
                            const e = n[t].nonce;
                            "string" == typeof e && e && "__PPR_CSP_NONCE_PLACEHOLDER__" !== e && !o.includes(e) && o.push(e);
                        }
                        const a = o.map((t => ({
                            pack: d(t + ":pack"),
                            seed: s(t + ":adFieldsPack")
                        })));
                        if (a.some((({pack: n}) => t(e, n)))) return a;
                        for (const t of i(e)) {
                            if (!/^[a-z][a-z2-9]{7}$/.test(t)) continue;
                            const n = c(e, t)?.value;
                            if (!("string" != typeof n || n.length > r) && n.includes(".")) {
                                try {
                                    const r = A(h(n), t);
                                    if (void 0 !== r) {
                                        const n = k(e, t, r);
                                        n && "boolean" == typeof c(n, "is_promoted")?.value && a.push({
                                            pack: t,
                                            seed: r
                                        });
                                    }
                                } catch {}
                                break;
                            }
                        }
                        return a;
                    }(e));
                    for (const t of i(n)) {
                        const e = c(n, t)?.value;
                        if (f(e)) for (const t of i(e)) {
                            const n = c(e, t)?.value;
                            f(n) && w(c(n, "data")?.value, a);
                        }
                    }
                }
                !function() {
                    const n = JSON.parse, r = new Proxy(n, {
                        apply(n, r, o) {
                            const a = e(n, r, o);
                            try {
                                if ("string" != typeof o[0] || "function" == typeof o[1] || !f(a)) return a;
                                const n = c(a, "resource_response")?.value;
                                if (!f(n)) {
                                    const t = c(a, "initialReduxState")?.value;
                                    return f(t) && e(u, o[0], [ '"initialReduxState"' ]) && C(t), a;
                                }
                                let r, i;
                                w(c(n, "data")?.value, (e => (void 0 === i && (r = function(t) {
                                    const e = c(t, "client_context")?.value;
                                    if (!f(e)) return null;
                                    const n = c(e, "app_version")?.value;
                                    return function(t, e) {
                                        if (e.seed) return e.seed;
                                        const n = e.build ?? undefined ?? undefined;
                                        return "string" == typeof n && /^[a-f0-9]{7}$/i.test(n) ? n + ":adFieldsPack" : null;
                                    }(0, {
                                        build: n
                                    });
                                }(a), i = function(t) {
                                    if (!t || !/^[a-f0-9]{7}:adFieldsPack$/i.test(t)) return null;
                                    const e = t.slice(0, 8);
                                    return {
                                        pack: d(e + "adFieldsPackResponseKey"),
                                        affiliate: d(e + "has_affiliate_products"),
                                        promoted: d(e + "isPromotedResponseKey"),
                                        data: d(e + "adDataResponseKey"),
                                        promotionId: d(e + "pinPromotionIdResponseKey")
                                    };
                                }(r)), function(e, n, r) {
                                    const o = c(e, "is_promoted"), a = o ? null : n;
                                    if (!0 !== (o ?? (a && c(e, a.promoted)))?.value) return !1;
                                    const i = c(e, a?.promotionId ?? "pin_promotion_id");
                                    if (i && !t(i, "value")) return !1;
                                    const u = c(e, a?.data ?? "ad_data"), l = !u && o && n && r ? c(e, r.slice(0, 7) + "-pa")?.value : u?.value;
                                    return f(l) && t(c(l, "creative_type") ?? {}, "value");
                                }(e, i, r) || !0 === g(c(e, "story_pin_data")?.value, i, r, k) || null !== i && v(k(e, i.pack, r)))));
                            } catch {}
                            return a;
                        }
                    }), o = new WeakMap, a = WeakMap.prototype.get, i = WeakMap.prototype.set, l = Function.prototype.toString, s = new Proxy(l, {
                        apply(t, n, r) {
                            const i = e(a, o, [ n ]);
                            return e(t, void 0 === i ? n : i, r);
                        }
                    });
                    e(i, o, [ r, n ]), e(i, o, [ s, l ]), JSON.parse = r, Reflect.set(Function.prototype, "toString", s);
                }();
            })();
            Object.defineProperty(Window.prototype.toString, "269851b24f6a8aa5bf4efbf309d72624", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "269851b24f6a8aa5bf4efbf309d72624" due to: ' + t);
        }
    },
    '(()=>{const e="SPONSORED",t="SponsoredData",r="AdsSideFeedUnit",n=["sponsored_data","th_dat_spo","qrz_ctx_seg","pso_tad_rens"],o="MarketplaceFeedAdStory",a=new WeakMap,i=[e,t,r,...n],s=[t,o,...n],p=window.String.prototype.split,l=window.String.prototype.trim,c=new WeakMap,d=new WeakMap,y=new WeakSet,f=(e,t,r=Proxy)=>{const n=d.get(e)??Reflect.apply(window.Function.prototype.toString,e,[]),o=new r(e,t);return c.set(o,c.get(e)??e),d.set(o,n),o},u=(e,t)=>e?.length>300&&t.some(t=>e?.includes?.(t)),w=e=>u(e,i),h=e=>Boolean(e?.startsWith?.("{")&&e?.endsWith?.("}")||e?.startsWith?.("[")&&e?.endsWith?.("]")),g=e=>h(e)&&w(e),m=e=>{try{e.JSON.parse=f(e.JSON.parse,L,e.Proxy),e.String.prototype.split=f(e.String.prototype.split,ue,e.Proxy),e.String=f(e.String,he,e.Proxy),e.String.prototype.constructor=e.String,e.Function.prototype.call=f(e.Function.prototype.call,Be,e.Proxy),e.Function.prototype.toString=f(e.Function.prototype.toString,qe,e.Proxy)}catch(e){}},_=e=>Boolean(e instanceof HTMLIFrameElement&&(""===e.src||e?.src?.startsWith("about:blank"))&&e.contentWindow),b=new Set(["append","prepend","before","after","insertNode","replaceWith","replaceChild","replaceChildren"]),{apply:S}={apply(e,t,r){const n=Reflect.apply(e,t,r);try{_(n)?m(n.contentWindow):b.has(e.name)&&r.forEach(e=>{_(e)&&m(e.contentWindow)})}catch(e){}return n}},A={apply:S};window.Node.prototype.appendChild=f(window.Node.prototype.appendChild,A),window.Node.prototype.insertBefore=f(window.Node.prototype.insertBefore,A),window.Node.prototype.replaceChild=f(window.Node.prototype.replaceChild,A),window.Element.prototype.append=f(window.Element.prototype.append,A),window.Element.prototype.prepend=f(window.Element.prototype.prepend,A),window.Element.prototype.replaceChildren=f(window.Element.prototype.replaceChildren,A),window.Element.prototype.replaceWith=f(window.Element.prototype.replaceWith,A),window.Element.prototype.before=f(window.Element.prototype.before,A),window.Element.prototype.after=f(window.Element.prototype.after,A),window.Element.prototype.insertAdjacentElement=f(window.Element.prototype.insertAdjacentElement,A),window.Range.prototype.insertNode=f(window.Range.prototype.insertNode,A),window.CharacterData.prototype.replaceWith=f(window.CharacterData.prototype.replaceWith,A);const x=["item_collection","ads"],v=["nodes","paneTiles","sillTablets"],E=["auxColumnUnits","sdieFede","gutterPanes","sideFeed"],O=e=>e?.__typename===r||x.some(t=>{const r=e?.[t]?.nodes;return Array.isArray(r)&&r.some(e=>e?.sponsored_data?.ad_id)}),j=e=>Boolean(e)&&(Object.values(e).some(e=>e?.__typename===t)||n.some(t=>{const r=e[t];return r&&"object"==typeof r&&!Array.isArray(r)&&[r.ad_id,r.lbl_adv_iden].some(e=>"string"==typeof e&&e.length>0)})),k=(e,t)=>{if(!e||"object"!=typeof e||Array.isArray(e))return!1;const r=Object.keys(e);return r.length===t.length&&t.every(e=>r.includes(e))},B=e=>k(e,["node"])&&k(e.node,["s"])&&k(e.node.s,["__typename"])&&e.node.s.__typename===t,R=new Set(["h4","r2","b3","d2","x5","g8","c7","c7k","k2vq","vq7n","zw7qmx","tp4nqvx","hv3xkdm","qn5zrwx","wz6pkdmq"]),q=["p","z9","k4","w7","q8","n3","v6","j5","t8","m6",...R],C=/^(?=[a-z\\d]{2,12}$)[a-z]+\\d[a-z\\d]*$/,N=["data","edges","require","extensions","__bbox"],P=e=>{const t=Array.isArray(e)&&1===e.length?e[0]:e;if(!t||"object"!=typeof t||Array.isArray(t))return!1;let r=q.find(e=>"string"==typeof t[e]);if(void 0===r){if(!Array.isArray(t.edges)||!Array.isArray(t.require))return!1;const e=Object.keys(t).filter(e=>!N.includes(e));if(1!==e.length||!C.test(e[0])||"string"!=typeof t[e[0]])return!1;r=e[0]}const n=["data","edges","require",r];if(Object.hasOwn(t,"extensions")){if(!(k(t.extensions,[])||k(t.extensions,["is_final"])&&!0===t.extensions.is_final))return!1;n.push("extensions")}if(Object.hasOwn(t,"__bbox")){if(!R.has(r)&&q.includes(r)||!k(t.extensions,["is_final"])||!0!==t.extensions.is_final||(o=t.__bbox,!(k(o,["result"])&&k(o.result,["data"])&&k(o.result.data,["node"])&&k(o.result.data.node,["s","th_dat_spo"])&&k(o.result.data.node.s,["__typename"])&&"CometStorySponsoredLabelStrategy"===o.result.data.node.s.__typename&&k(o.result.data.node.th_dat_spo,["s"])&&1===o.result.data.node.th_dat_spo.s)))return!1;n.push("__bbox")}var o;return k(t,n)&&B(t.data)&&Array.isArray(t.edges)&&1===t.edges.length&&B(t.edges[0])&&Array.isArray(t.require)&&1===t.require.length&&B(t.require[0])},W=(e,t,r,n)=>{if(!e||"object"!=typeof e||r<0)return!1;let o=!1;for(const t of v){const r=e[t];if(!Array.isArray(r))continue;const n=r.filter(e=>!O(e));r.length-n.length>0&&(e[t]=n,o=!0)}return Object.entries(e).forEach(([e,a])=>{o=W(a,`${t}.${e}`,r-1,n)||o}),o},F=(e,t=10)=>{const r=e?.data?.viewer,n=r??e?.[3]?.[1]?.__bbox?.result?.data?.viewer;if(!n)return!1;return W(n,r?"data.viewer":"item[3][1].__bbox.result.data.viewer",t,e)},$=(t,r)=>{if(!t||"object"!=typeof t)return!1;let n=!1;try{if(r){if(Array.isArray(t.require?.[0]?.[3]?.[0]?.__bbox?.require)&&t.require[0][3][0].__bbox.require.forEach(t=>{t[3]?.[1]?.__bbox?.result?.data?.category===e&&(delete t[3][1].__bbox.result.data.node,n=!0),j(t[3]?.[1]?.__bbox?.result?.data?.node)&&(delete t[3][1].__bbox.result.data.node,n=!0),n=F(t)||n}),o=t.data?.viewer,o&&"object"==typeof o&&Object.entries(o).some(([e,t])=>v.some(r=>{const n=t?.[r];return Array.isArray(n)&&(E.includes(e)||n.some(O))}))&&(n=F(t)||n),Array.isArray(t.data?.viewer?.news_feed?.edges)){const r=t.data.viewer.news_feed.edges.length;t.data.viewer.news_feed.edges=t.data.viewer.news_feed.edges.filter(t=>!j(t.node)&&t.category!==e),n=n||t.data.viewer.news_feed.edges.length!==r}j(t.data?.node)&&(delete t.data.node,n=!0),t.data?.category===e&&(delete t.data.node,n=!0)}}catch(e){}var o;return n},z=(e,t=10,r=new WeakMap)=>{if(!e||"object"!=typeof e||t<0)return!1;const n=r.get(e);if(void 0!==n&&n>=t)return!1;if(r.set(e,t),P(e))return!1;let o=$(e,!0);return 0===t||Object.values(e).forEach(e=>{o=z(e,t-1,r)||o}),o},J=(e,t)=>{try{const r="string"==typeof t;if(r&&!w(t))return e;if(P(e))return e;if(!r&&!w(JSON.stringify(e)))return e;z(e)&&e&&"object"==typeof e&&y.add(e)}catch(e){}return e},{apply:M}={apply(e,t,r){ye();const n=Reflect.apply(e,t,r);return J(n,r[0])}},L={apply:M};window.JSON.parse=f(window.JSON.parse,L);const D=new WeakMap,T=(e,t,r,n,o)=>{if(!e||"object"!=typeof e&&"function"!=typeof e)return;let i=D.get(e);i||(i=[...t],Object.keys(e).forEach(t=>{const r=Object.getOwnPropertyDescriptor(e,t)?.value;!i.includes(t)&&("function"==typeof r||null!==r&&"object"==typeof r)&&n?.(e,r,t)&&i.push(t)}),D.set(e,i));let s=a.get(e);if(!i.some(t=>"function"==typeof e[t]&&!c.has(e[t])&&(s?.get(t)??0)<10))return;s||(s=new Map,a.set(e,s));const p=new Map;[[o,D.get(o)],[e,i]].forEach(([e,t])=>{t?.forEach(t=>{const r=e[t];"function"==typeof r&&c.has(r)&&p.set(c.get(r),r)})}),i.forEach(t=>{const n=e[t],o=s.get(t)??0;if("function"!=typeof n||c.has(n)||o>=10)return;s.set(t,o+1);let a=p.get(n);a||(a=f(n,r),p.set(n,a)),e[t]=a})},H=["parse","parseText","readText","fromText","fromSource","fromChunk","fromBlock","fromSlice","fromPiece","fromSection","fromSegment","fromExcerpt","fromFragment","fromScrap","fromSliver","fromMorsel","fromCrumb","fromSpeck","fromShard","peelShard","shedVeneer","liftLacquer","dabSealant","buffVarnish","wipeShellac"],Z=["ghlParseServerJSPayload","readBootPayload","decodeBootScript","hydrateBootData","inflateBootPayload","expandBootPayload","unpackBootPayload","openBootPayload","loadBootPayload","readBootState","readBootRecord","readBootEntry","takeBootFrame","grabBootSlice","pullBootChunk","peelBootLayer","skimBootBatch","siftBootBundle","sortBootBin","bootLaneRack"],U=/^from[A-Z]/,V=/^function\\s*\\(\\s*([A-Za-z_$][\\w$]*)\\s*(?:,\\s*[A-Za-z_$][\\w$]*\\s*)*\\)\\s*\\{\\s*return\\s+[A-Za-z_$][\\w$]*\\(\\s*\\1\\s*(?:,\\s*(?:[A-Za-z_$][\\w$]*|void 0|null|-?\\d+|"(?:[^"\\\\\\r\\n]|\\\\.)*")\\s*)*\\)\\s*;?\\s*\\}$/,G=e=>{try{return d.get(e)??Reflect.apply(window.Function.prototype.toString,e,[])}catch{return}},I={apply:(e,t,r)=>J(Reflect.apply(e,t,r),r[0])},Q={apply:(e,t,r)=>J(Reflect.apply(e,t,r))},K=["bootShelfMap","bootCrateMap","bootDockLedger","bootWharfTally"],X=(e,t,r)=>{D.get(t)?.forEach(n=>{const o=t[n];null!==o&&"object"==typeof o&&(T(o,[],Q,()=>!0,e),r>1&&X(e,o,r-1))})},Y=e=>{if(!e||"object"!=typeof e)return e;let t=e;for(const[r,n]of Object.entries(e))if(n&&"object"==typeof n&&!Array.isArray(n))for(const[o,a]of Object.entries(n)){if(!Array.isArray(a))continue;const n=a.filter(e=>!e?.__fragments?.CometAdsSideFeedUnit_adsSideFeedUnit&&!O(e));n.length!==a.length&&(t===e&&(t={...e}),t[r]={...t[r],[o]:n})}return t},ee={apply(e,t,r){const[n,o]=r;if("string"==typeof n&&n.startsWith("adp_CometRightSideHeaderCardsQueryRelayPreloader_")){const e=o?.result,t=e?.data,n=Y(t?.viewer);n!==t?.viewer&&(r[1]={...o,result:{...e,data:{...t,viewer:n}}})}return Reflect.apply(e,t,r)}},te={apply(e,t,r){const n=Reflect.apply(e,t,r),o=n?.selector?.node?.name;if("CometHomeRightSideEgo_viewer"!==o&&"CometRightSideHeaderCards_viewerSideFeed"!==o)return n;const a=Y(n.data);return a===n.data?n:{...n,data:a}}},re=["read"],ne=["next"],oe=[[["json5"],e=>T(e,H,I,(e,t,r)=>t===e.parse||t===c.get(e.parse)||"function"==typeof t&&(U.test(r)||((e,t)=>{const r=G(t);return void 0!==r&&H.some(t=>{const n=e[t];return"function"==typeof n&&n!==e.parse&&c.get(n)!==e.parse&&G(n)===r})})(e,t)||(e=>V.test(G(e)??""))(t)))],[["GHLServerJSParse"],e=>{T(e,Z,Q,()=>!0),X(e,e,3);const t=e?.sortBootBin?.lane?.read;if(!c.has(t))return;const r=c.get(t),n=new Set(K.map(t=>e[t]));D.get(e)?.forEach(t=>{n.add(Object.getOwnPropertyDescriptor(e,t)?.value)}),n.forEach(e=>{e instanceof Map&&e.forEach((n,o)=>{n===r&&e.set(o,t)})})}],[["relay-runtime/store/RelayReader"],e=>T(e,re,te)],[["RelayPrefetchedStreamCache"],e=>T(e,ne,ee)]],ae=e=>{Array.isArray(e)&&oe.forEach(t=>{e.some(e=>e?.[1]===t[1])||e.push(t)})};let ie=null,se=!1,pe=!1;const le=new Map,ce=oe.map(([[e],t])=>r=>{le.set(e,r),t(r)}),de=()=>{if(!se&&"function"==typeof window.require){se=!0;const e=window.require("ifRequired");"function"==typeof e&&(ie=e)}return ie},ye=()=>{if(!pe)try{for(let e=0;e<oe.length;e+=1){const[[t],r]=oe[e],n=le.get(t);if(void 0===n){if(null===de())return;ie(t,ce[e])}else r(n)}}catch(e){pe=!0}},{apply:fe}={apply(e,t,r){let n;ye();try{if(h(t),g(t)){const e=JSON.parse(t);y.has(e)&&(n=JSON.stringify(e))}}catch(e){}return Reflect.apply(e,n??t,r)}},ue={apply:fe};window.String.prototype.split=f(window.String.prototype.split,ue),window.String.prototype.substring=f(window.String.prototype.substring,ue);const{apply:we}={apply(e,t,r){ye();const n=Reflect.apply(e,t,r);try{if(g(n)){const e=JSON.parse(n);if(y.has(e)){return JSON.stringify(e)}}}catch(e){}return n}},he={apply:we};window.String=f(window.String,he),window.String.prototype.constructor=window.String;const ge=new Map,me=/^[\\t\\r\\n \\v\\f\\u00a0\\u1680\\u2000-\\u200c\\u2028\\u2029\\u202f\\u205f\\u2060-\\u2064\\u3000\\ufeff]*[\\v\\f\\u00a0\\u1680\\u2000-\\u200c\\u2028\\u2029\\u202f\\u205f\\u2060-\\u2064\\u3000\\ufeff][\\t\\r\\n ]*/,_e=/^(?:[\\t\\r\\n ]*(?:\\/\\/[^\\r\\n]*(?:\\r\\n?|\\n)|\\/\\*[\\s\\S]*?\\*\\/))+/,be=/"(?:[^"\\\\]|\\\\[\\s\\S])*"|((?:(?:\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\r\\n]*(?:\\r\\n?|\\n|$))[\\t\\r\\n ]*)+)/g,Se=/^[\\t\\r\\n ]*(?:\\[[\\t\\r\\n ]*)?\\{[\\t\\r\\n ]*"(?:[^"\\\\]|\\\\.)*"[\\t\\r\\n ]*:/,Ae=/^[\\t\\r\\n ]*(?:\\[[\\t\\r\\n ]*)?\\{[\\t\\r\\n ]*"(?:[^"\\\\]|\\\\.)*"[\\t\\r\\n ]*:[\\t\\r\\n ]*(?:"(?:[^"\\\\]|\\\\.)*"|[[{]|true|false|null|-?[\\d.eE+-]+)/,xe=/^[\\t\\r\\n ]*(?:\\[[\\t\\r\\n ]*)?\\{[\\t\\r\\n ]*"(?:[^"\\\\]|\\\\.)*"[\\t\\r\\n ]*:[\\t\\r\\n ]*(?:"(?:[^"\\\\]|\\\\.)*"|[[{]|true|false|null|-?[\\d.eE+-]+)[\\t\\r\\n ]*(?:"(?:[^"\\\\]|\\\\.)*"[\\t\\r\\n ]*:|[,[{\\]}])/,ve=e=>{const t=ge.get(e);if(void 0!==t)return t;let r=e;try{const t=w(e);let n,o="";do{const t=e.slice(o.length);n=t.match(me)?.[0]||t.match(_e)?.[0]||"",o+=n}while(""!==n);const a=e.slice(o.length);let i=a,s="";if(t&&(/\\*\\/[\\t\\r\\n ]*$/.test(a)||/(?:\\r\\n?|\\n)[\\t ]*\\/\\/[^\\r\\n]*(?:[\\r\\n][\\t ]*)*$/.test(a)))for(const e of a.matchAll(be))if(e[1]&&e.index+e[0].length===a.length){const t=a.slice(0,e.index).search(/[\\t\\r\\n ]*$/);i=a.slice(0,t),s=a.slice(t);break}const p=Reflect.apply(l,i,[]);if(h(p)&&t){const e=p.slice(1).match(_e)?.[0]??"";let t=""===e?i:i.replace(e,"");const n=t.match(Se)?.[0]??"",a=""===n?"":t.slice(n.length).match(_e)?.[0]??"";""!==a&&(t=n+t.slice(n.length+a.length));const l=t.match(Ae)?.[0]??"",c=""===l?"":t.slice(l.length).match(_e)?.[0]??"";""!==c&&(t=l+" "+t.slice(l.length+c.length));const d=t.match(xe)?.[0]??"",f=""===d?"":t.slice(d.length).match(_e)?.[0]??"";""!==f&&(t=d+" "+t.slice(d.length+f.length));let u="";if(t.includes("/*")||t.includes("//"))for(const e of t.matchAll(be))if(e[1]&&/^[\\]}][\\t\\r\\n ]*$/.test(t.slice(e.index+e[0].length))){u=e[1],t=t.slice(0,e.index)+" "+t.slice(e.index+u.length);break}const w=JSON.parse(t);if(y.has(w)){let t=JSON.stringify(w);""!==f&&(t=t.replace(xe,e=>e+f)),""!==c&&(t=t.replace(Ae,e=>e+c)),""!==a&&(t=t.replace(Se,e=>e+a)),""!==u&&(t=t.slice(0,-1)+u+t.slice(-1)),r=o+t[0]+e+t.slice(1)+s}}}catch(e){}return((e,t)=>{if(ge.size>=2){const e=ge.keys().next().value;ge.delete(e)}return ge.set(e,t),t})(e,r)},{apply:Ee}={apply(e,t,r){let n=t;try{"string"==typeof t&&t.length>300&&(n=ve(t))}catch(e){}return Reflect.apply(e,n,r)}},Oe={apply:Ee};window.String.prototype.charAt=f(window.String.prototype.charAt,Oe);const je=e=>{const t=e?.data?.viewer?.marketplace_feed_stories;if(!Array.isArray(t?.edges))return!1;const r=t.edges.filter(e=>!(e=>{const t=e?.__typename;return"string"==typeof t&&t.includes(o)})(e?.node));return r.length!==t.edges.length&&(t.edges=r,!0)},{apply:ke}={apply(e,t,r){const n=r[2]?.[0];if(u(n,s))try{const e=(e=>{let t=!1;const r=Reflect.apply(p,e,[/\\r?\\n|\\r/]).map(e=>{if(""===e.trim())return e;let r;try{r=JSON.parse(e)}catch{return e}const n=y.has(r),o=je(r);return n||o?(t=!0,JSON.stringify(r)):e});return t?r.join("\\r\\n"):e})(n);if(e!==n){const t=r[2].slice();t[0]=e,r[2]=t}}catch(e){}return Reflect.apply(e,t,r)}},Be={apply:ke};window.Function.prototype.call=f(window.Function.prototype.call,Be);const{apply:Re}={apply:(e,t,r)=>d.has(t)?d.get(t):Reflect.apply(e,t,r)},qe={apply:Re};window.Function.prototype.toString=f(window.Function.prototype.toString,qe),(()=>{const e=window.__rl_stub;if("function"==typeof window.requireLazy&&!Array.isArray(e))return void oe.forEach(([e,t])=>{window.requireLazy(e,t)});let t=Array.isArray(e)?e:[];ae(t);try{Object.defineProperty(window,"__rl_stub",{configurable:!0,enumerable:!0,get:()=>t,set(e){t=e,ae(e)}})}catch(e){window.__rl_stub=t}})()})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["393e56732fd345c6ce122e708c7c205b"] === e) return;
            (() => {
                const e = "SPONSORED", t = "SponsoredData", r = "AdsSideFeedUnit", n = [ "sponsored_data", "th_dat_spo", "qrz_ctx_seg", "pso_tad_rens" ], o = "MarketplaceFeedAdStory", a = new WeakMap, i = [ e, t, r, ...n ], s = [ t, o, ...n ], p = window.String.prototype.split, l = window.String.prototype.trim, c = new WeakMap, d = new WeakMap, y = new WeakSet, f = (e, t, r = Proxy) => {
                    const n = d.get(e) ?? Reflect.apply(window.Function.prototype.toString, e, []), o = new r(e, t);
                    return c.set(o, c.get(e) ?? e), d.set(o, n), o;
                }, u = (e, t) => e?.length > 300 && t.some((t => e?.includes?.(t))), w = e => u(e, i), h = e => Boolean(e?.startsWith?.("{") && e?.endsWith?.("}") || e?.startsWith?.("[") && e?.endsWith?.("]")), g = e => h(e) && w(e), m = e => {
                    try {
                        e.JSON.parse = f(e.JSON.parse, L, e.Proxy), e.String.prototype.split = f(e.String.prototype.split, ue, e.Proxy), 
                        e.String = f(e.String, he, e.Proxy), e.String.prototype.constructor = e.String, 
                        e.Function.prototype.call = f(e.Function.prototype.call, ke, e.Proxy), e.Function.prototype.toString = f(e.Function.prototype.toString, Re, e.Proxy);
                    } catch (e) {}
                }, _ = e => Boolean(e instanceof HTMLIFrameElement && ("" === e.src || e?.src?.startsWith("about:blank")) && e.contentWindow), b = new Set([ "append", "prepend", "before", "after", "insertNode", "replaceWith", "replaceChild", "replaceChildren" ]), {apply: S} = {
                    apply(e, t, r) {
                        const n = Reflect.apply(e, t, r);
                        try {
                            _(n) ? m(n.contentWindow) : b.has(e.name) && r.forEach((e => {
                                _(e) && m(e.contentWindow);
                            }));
                        } catch (e) {}
                        return n;
                    }
                }, A = {
                    apply: S
                };
                window.Node.prototype.appendChild = f(window.Node.prototype.appendChild, A), window.Node.prototype.insertBefore = f(window.Node.prototype.insertBefore, A), 
                window.Node.prototype.replaceChild = f(window.Node.prototype.replaceChild, A), window.Element.prototype.append = f(window.Element.prototype.append, A), 
                window.Element.prototype.prepend = f(window.Element.prototype.prepend, A), window.Element.prototype.replaceChildren = f(window.Element.prototype.replaceChildren, A), 
                window.Element.prototype.replaceWith = f(window.Element.prototype.replaceWith, A), 
                window.Element.prototype.before = f(window.Element.prototype.before, A), window.Element.prototype.after = f(window.Element.prototype.after, A), 
                window.Element.prototype.insertAdjacentElement = f(window.Element.prototype.insertAdjacentElement, A), 
                window.Range.prototype.insertNode = f(window.Range.prototype.insertNode, A), window.CharacterData.prototype.replaceWith = f(window.CharacterData.prototype.replaceWith, A);
                const x = [ "item_collection", "ads" ], v = [ "nodes", "paneTiles", "sillTablets" ], E = [ "auxColumnUnits", "sdieFede", "gutterPanes", "sideFeed" ], j = e => e?.__typename === r || x.some((t => {
                    const r = e?.[t]?.nodes;
                    return Array.isArray(r) && r.some((e => e?.sponsored_data?.ad_id));
                })), O = e => Boolean(e) && (Object.values(e).some((e => e?.__typename === t)) || n.some((t => {
                    const r = e[t];
                    return r && "object" == typeof r && !Array.isArray(r) && [ r.ad_id, r.lbl_adv_iden ].some((e => "string" == typeof e && e.length > 0));
                }))), k = (e, t) => {
                    if (!e || "object" != typeof e || Array.isArray(e)) return !1;
                    const r = Object.keys(e);
                    return r.length === t.length && t.every((e => r.includes(e)));
                }, B = e => k(e, [ "node" ]) && k(e.node, [ "s" ]) && k(e.node.s, [ "__typename" ]) && e.node.s.__typename === t, R = new Set([ "h4", "r2", "b3", "d2", "x5", "g8", "c7", "c7k", "k2vq", "vq7n", "zw7qmx", "tp4nqvx", "hv3xkdm", "qn5zrwx", "wz6pkdmq" ]), q = [ "p", "z9", "k4", "w7", "q8", "n3", "v6", "j5", "t8", "m6", ...R ], P = /^(?=[a-z\d]{2,12}$)[a-z]+\d[a-z\d]*$/, C = [ "data", "edges", "require", "extensions", "__bbox" ], N = e => {
                    const t = Array.isArray(e) && 1 === e.length ? e[0] : e;
                    if (!t || "object" != typeof t || Array.isArray(t)) return !1;
                    let r = q.find((e => "string" == typeof t[e]));
                    if (void 0 === r) {
                        if (!Array.isArray(t.edges) || !Array.isArray(t.require)) return !1;
                        const e = Object.keys(t).filter((e => !C.includes(e)));
                        if (1 !== e.length || !P.test(e[0]) || "string" != typeof t[e[0]]) return !1;
                        r = e[0];
                    }
                    const n = [ "data", "edges", "require", r ];
                    if (Object.hasOwn(t, "extensions")) {
                        if (!(k(t.extensions, []) || k(t.extensions, [ "is_final" ]) && !0 === t.extensions.is_final)) return !1;
                        n.push("extensions");
                    }
                    if (Object.hasOwn(t, "__bbox")) {
                        if (!R.has(r) && q.includes(r) || !k(t.extensions, [ "is_final" ]) || !0 !== t.extensions.is_final || (o = t.__bbox, 
                        !(k(o, [ "result" ]) && k(o.result, [ "data" ]) && k(o.result.data, [ "node" ]) && k(o.result.data.node, [ "s", "th_dat_spo" ]) && k(o.result.data.node.s, [ "__typename" ]) && "CometStorySponsoredLabelStrategy" === o.result.data.node.s.__typename && k(o.result.data.node.th_dat_spo, [ "s" ]) && 1 === o.result.data.node.th_dat_spo.s))) return !1;
                        n.push("__bbox");
                    }
                    var o;
                    return k(t, n) && B(t.data) && Array.isArray(t.edges) && 1 === t.edges.length && B(t.edges[0]) && Array.isArray(t.require) && 1 === t.require.length && B(t.require[0]);
                }, W = (e, t, r, n) => {
                    if (!e || "object" != typeof e || r < 0) return !1;
                    let o = !1;
                    for (const t of v) {
                        const r = e[t];
                        if (!Array.isArray(r)) continue;
                        const n = r.filter((e => !j(e)));
                        r.length - n.length > 0 && (e[t] = n, o = !0);
                    }
                    return Object.entries(e).forEach((([e, a]) => {
                        o = W(a, `${t}.${e}`, r - 1, n) || o;
                    })), o;
                }, F = (e, t = 10) => {
                    const r = e?.data?.viewer, n = r ?? e?.[3]?.[1]?.__bbox?.result?.data?.viewer;
                    return !!n && W(n, r ? "data.viewer" : "item[3][1].__bbox.result.data.viewer", t, e);
                }, $ = (t, r) => {
                    if (!t || "object" != typeof t) return !1;
                    let n = !1;
                    try {
                        if (r) {
                            if (Array.isArray(t.require?.[0]?.[3]?.[0]?.__bbox?.require) && t.require[0][3][0].__bbox.require.forEach((t => {
                                t[3]?.[1]?.__bbox?.result?.data?.category === e && (delete t[3][1].__bbox.result.data.node, 
                                n = !0), O(t[3]?.[1]?.__bbox?.result?.data?.node) && (delete t[3][1].__bbox.result.data.node, 
                                n = !0), n = F(t) || n;
                            })), o = t.data?.viewer, o && "object" == typeof o && Object.entries(o).some((([e, t]) => v.some((r => {
                                const n = t?.[r];
                                return Array.isArray(n) && (E.includes(e) || n.some(j));
                            })))) && (n = F(t) || n), Array.isArray(t.data?.viewer?.news_feed?.edges)) {
                                const r = t.data.viewer.news_feed.edges.length;
                                t.data.viewer.news_feed.edges = t.data.viewer.news_feed.edges.filter((t => !O(t.node) && t.category !== e)), 
                                n = n || t.data.viewer.news_feed.edges.length !== r;
                            }
                            O(t.data?.node) && (delete t.data.node, n = !0), t.data?.category === e && (delete t.data.node, 
                            n = !0);
                        }
                    } catch (e) {}
                    var o;
                    return n;
                }, z = (e, t = 10, r = new WeakMap) => {
                    if (!e || "object" != typeof e || t < 0) return !1;
                    const n = r.get(e);
                    if (void 0 !== n && n >= t) return !1;
                    if (r.set(e, t), N(e)) return !1;
                    let o = $(e, !0);
                    return 0 === t || Object.values(e).forEach((e => {
                        o = z(e, t - 1, r) || o;
                    })), o;
                }, J = (e, t) => {
                    try {
                        const r = "string" == typeof t;
                        if (r && !w(t)) return e;
                        if (N(e)) return e;
                        if (!r && !w(JSON.stringify(e))) return e;
                        z(e) && e && "object" == typeof e && y.add(e);
                    } catch (e) {}
                    return e;
                }, {apply: M} = {
                    apply(e, t, r) {
                        ye();
                        const n = Reflect.apply(e, t, r);
                        return J(n, r[0]);
                    }
                }, L = {
                    apply: M
                };
                window.JSON.parse = f(window.JSON.parse, L);
                const D = new WeakMap, T = (e, t, r, n, o) => {
                    if (!e || "object" != typeof e && "function" != typeof e) return;
                    let i = D.get(e);
                    i || (i = [ ...t ], Object.keys(e).forEach((t => {
                        const r = Object.getOwnPropertyDescriptor(e, t)?.value;
                        !i.includes(t) && ("function" == typeof r || null !== r && "object" == typeof r) && n?.(e, r, t) && i.push(t);
                    })), D.set(e, i));
                    let s = a.get(e);
                    if (!i.some((t => "function" == typeof e[t] && !c.has(e[t]) && (s?.get(t) ?? 0) < 10))) return;
                    s || (s = new Map, a.set(e, s));
                    const p = new Map;
                    [ [ o, D.get(o) ], [ e, i ] ].forEach((([e, t]) => {
                        t?.forEach((t => {
                            const r = e[t];
                            "function" == typeof r && c.has(r) && p.set(c.get(r), r);
                        }));
                    })), i.forEach((t => {
                        const n = e[t], o = s.get(t) ?? 0;
                        if ("function" != typeof n || c.has(n) || o >= 10) return;
                        s.set(t, o + 1);
                        let a = p.get(n);
                        a || (a = f(n, r), p.set(n, a)), e[t] = a;
                    }));
                }, H = [ "parse", "parseText", "readText", "fromText", "fromSource", "fromChunk", "fromBlock", "fromSlice", "fromPiece", "fromSection", "fromSegment", "fromExcerpt", "fromFragment", "fromScrap", "fromSliver", "fromMorsel", "fromCrumb", "fromSpeck", "fromShard", "peelShard", "shedVeneer", "liftLacquer", "dabSealant", "buffVarnish", "wipeShellac" ], Z = [ "ghlParseServerJSPayload", "readBootPayload", "decodeBootScript", "hydrateBootData", "inflateBootPayload", "expandBootPayload", "unpackBootPayload", "openBootPayload", "loadBootPayload", "readBootState", "readBootRecord", "readBootEntry", "takeBootFrame", "grabBootSlice", "pullBootChunk", "peelBootLayer", "skimBootBatch", "siftBootBundle", "sortBootBin", "bootLaneRack" ], U = /^from[A-Z]/, G = /^function\s*\(\s*([A-Za-z_$][\w$]*)\s*(?:,\s*[A-Za-z_$][\w$]*\s*)*\)\s*\{\s*return\s+[A-Za-z_$][\w$]*\(\s*\1\s*(?:,\s*(?:[A-Za-z_$][\w$]*|void 0|null|-?\d+|"(?:[^"\\\r\n]|\\.)*")\s*)*\)\s*;?\s*\}$/, I = e => {
                    try {
                        return d.get(e) ?? Reflect.apply(window.Function.prototype.toString, e, []);
                    } catch {
                        return;
                    }
                }, V = {
                    apply: (e, t, r) => J(Reflect.apply(e, t, r), r[0])
                }, Q = {
                    apply: (e, t, r) => J(Reflect.apply(e, t, r))
                }, K = [ "bootShelfMap", "bootCrateMap", "bootDockLedger", "bootWharfTally" ], X = (e, t, r) => {
                    D.get(t)?.forEach((n => {
                        const o = t[n];
                        null !== o && "object" == typeof o && (T(o, [], Q, (() => !0), e), r > 1 && X(e, o, r - 1));
                    }));
                }, Y = e => {
                    if (!e || "object" != typeof e) return e;
                    let t = e;
                    for (const [r, n] of Object.entries(e)) if (n && "object" == typeof n && !Array.isArray(n)) for (const [o, a] of Object.entries(n)) {
                        if (!Array.isArray(a)) continue;
                        const n = a.filter((e => !e?.__fragments?.CometAdsSideFeedUnit_adsSideFeedUnit && !j(e)));
                        n.length !== a.length && (t === e && (t = {
                            ...e
                        }), t[r] = {
                            ...t[r],
                            [o]: n
                        });
                    }
                    return t;
                }, ee = {
                    apply(e, t, r) {
                        const [n, o] = r;
                        if ("string" == typeof n && n.startsWith("adp_CometRightSideHeaderCardsQueryRelayPreloader_")) {
                            const e = o?.result, t = e?.data, n = Y(t?.viewer);
                            n !== t?.viewer && (r[1] = {
                                ...o,
                                result: {
                                    ...e,
                                    data: {
                                        ...t,
                                        viewer: n
                                    }
                                }
                            });
                        }
                        return Reflect.apply(e, t, r);
                    }
                }, te = {
                    apply(e, t, r) {
                        const n = Reflect.apply(e, t, r), o = n?.selector?.node?.name;
                        if ("CometHomeRightSideEgo_viewer" !== o && "CometRightSideHeaderCards_viewerSideFeed" !== o) return n;
                        const a = Y(n.data);
                        return a === n.data ? n : {
                            ...n,
                            data: a
                        };
                    }
                }, re = [ "read" ], ne = [ "next" ], oe = [ [ [ "json5" ], e => T(e, H, V, ((e, t, r) => t === e.parse || t === c.get(e.parse) || "function" == typeof t && (U.test(r) || ((e, t) => {
                    const r = I(t);
                    return void 0 !== r && H.some((t => {
                        const n = e[t];
                        return "function" == typeof n && n !== e.parse && c.get(n) !== e.parse && I(n) === r;
                    }));
                })(e, t) || (e => G.test(I(e) ?? ""))(t)))) ], [ [ "GHLServerJSParse" ], e => {
                    T(e, Z, Q, (() => !0)), X(e, e, 3);
                    const t = e?.sortBootBin?.lane?.read;
                    if (!c.has(t)) return;
                    const r = c.get(t), n = new Set(K.map((t => e[t])));
                    D.get(e)?.forEach((t => {
                        n.add(Object.getOwnPropertyDescriptor(e, t)?.value);
                    })), n.forEach((e => {
                        e instanceof Map && e.forEach(((n, o) => {
                            n === r && e.set(o, t);
                        }));
                    }));
                } ], [ [ "relay-runtime/store/RelayReader" ], e => T(e, re, te) ], [ [ "RelayPrefetchedStreamCache" ], e => T(e, ne, ee) ] ], ae = e => {
                    Array.isArray(e) && oe.forEach((t => {
                        e.some((e => e?.[1] === t[1])) || e.push(t);
                    }));
                };
                let ie = null, se = !1, pe = !1;
                const le = new Map, ce = oe.map((([[e], t]) => r => {
                    le.set(e, r), t(r);
                })), de = () => {
                    if (!se && "function" == typeof window.require) {
                        se = !0;
                        const e = window.require("ifRequired");
                        "function" == typeof e && (ie = e);
                    }
                    return ie;
                }, ye = () => {
                    if (!pe) try {
                        for (let e = 0; e < oe.length; e += 1) {
                            const [[t], r] = oe[e], n = le.get(t);
                            if (void 0 === n) {
                                if (null === de()) return;
                                ie(t, ce[e]);
                            } else r(n);
                        }
                    } catch (e) {
                        pe = !0;
                    }
                }, {apply: fe} = {
                    apply(e, t, r) {
                        let n;
                        ye();
                        try {
                            if (h(t), g(t)) {
                                const e = JSON.parse(t);
                                y.has(e) && (n = JSON.stringify(e));
                            }
                        } catch (e) {}
                        return Reflect.apply(e, n ?? t, r);
                    }
                }, ue = {
                    apply: fe
                };
                window.String.prototype.split = f(window.String.prototype.split, ue), window.String.prototype.substring = f(window.String.prototype.substring, ue);
                const {apply: we} = {
                    apply(e, t, r) {
                        ye();
                        const n = Reflect.apply(e, t, r);
                        try {
                            if (g(n)) {
                                const e = JSON.parse(n);
                                if (y.has(e)) return JSON.stringify(e);
                            }
                        } catch (e) {}
                        return n;
                    }
                }, he = {
                    apply: we
                };
                window.String = f(window.String, he), window.String.prototype.constructor = window.String;
                const ge = new Map, me = /^[\t\r\n \v\f\u00a0\u1680\u2000-\u200c\u2028\u2029\u202f\u205f\u2060-\u2064\u3000\ufeff]*[\v\f\u00a0\u1680\u2000-\u200c\u2028\u2029\u202f\u205f\u2060-\u2064\u3000\ufeff][\t\r\n ]*/, _e = /^(?:[\t\r\n ]*(?:\/\/[^\r\n]*(?:\r\n?|\n)|\/\*[\s\S]*?\*\/))+/, be = /"(?:[^"\\]|\\[\s\S])*"|((?:(?:\/\*[\s\S]*?\*\/|\/\/[^\r\n]*(?:\r\n?|\n|$))[\t\r\n ]*)+)/g, Se = /^[\t\r\n ]*(?:\[[\t\r\n ]*)?\{[\t\r\n ]*"(?:[^"\\]|\\.)*"[\t\r\n ]*:/, Ae = /^[\t\r\n ]*(?:\[[\t\r\n ]*)?\{[\t\r\n ]*"(?:[^"\\]|\\.)*"[\t\r\n ]*:[\t\r\n ]*(?:"(?:[^"\\]|\\.)*"|[[{]|true|false|null|-?[\d.eE+-]+)/, xe = /^[\t\r\n ]*(?:\[[\t\r\n ]*)?\{[\t\r\n ]*"(?:[^"\\]|\\.)*"[\t\r\n ]*:[\t\r\n ]*(?:"(?:[^"\\]|\\.)*"|[[{]|true|false|null|-?[\d.eE+-]+)[\t\r\n ]*(?:"(?:[^"\\]|\\.)*"[\t\r\n ]*:|[,[{\]}])/, {apply: ve} = {
                    apply(e, t, r) {
                        let n = t;
                        try {
                            "string" == typeof t && t.length > 300 && (n = (e => {
                                const t = ge.get(e);
                                if (void 0 !== t) return t;
                                let r = e;
                                try {
                                    const t = w(e);
                                    let n, o = "";
                                    do {
                                        const t = e.slice(o.length);
                                        n = t.match(me)?.[0] || t.match(_e)?.[0] || "", o += n;
                                    } while ("" !== n);
                                    const a = e.slice(o.length);
                                    let i = a, s = "";
                                    if (t && (/\*\/[\t\r\n ]*$/.test(a) || /(?:\r\n?|\n)[\t ]*\/\/[^\r\n]*(?:[\r\n][\t ]*)*$/.test(a))) for (const e of a.matchAll(be)) if (e[1] && e.index + e[0].length === a.length) {
                                        const t = a.slice(0, e.index).search(/[\t\r\n ]*$/);
                                        i = a.slice(0, t), s = a.slice(t);
                                        break;
                                    }
                                    const p = Reflect.apply(l, i, []);
                                    if (h(p) && t) {
                                        const e = p.slice(1).match(_e)?.[0] ?? "";
                                        let t = "" === e ? i : i.replace(e, "");
                                        const n = t.match(Se)?.[0] ?? "", a = "" === n ? "" : t.slice(n.length).match(_e)?.[0] ?? "";
                                        "" !== a && (t = n + t.slice(n.length + a.length));
                                        const l = t.match(Ae)?.[0] ?? "", c = "" === l ? "" : t.slice(l.length).match(_e)?.[0] ?? "";
                                        "" !== c && (t = l + " " + t.slice(l.length + c.length));
                                        const d = t.match(xe)?.[0] ?? "", f = "" === d ? "" : t.slice(d.length).match(_e)?.[0] ?? "";
                                        "" !== f && (t = d + " " + t.slice(d.length + f.length));
                                        let u = "";
                                        if (t.includes("/*") || t.includes("//")) for (const e of t.matchAll(be)) if (e[1] && /^[\]}][\t\r\n ]*$/.test(t.slice(e.index + e[0].length))) {
                                            u = e[1], t = t.slice(0, e.index) + " " + t.slice(e.index + u.length);
                                            break;
                                        }
                                        const w = JSON.parse(t);
                                        if (y.has(w)) {
                                            let t = JSON.stringify(w);
                                            "" !== f && (t = t.replace(xe, (e => e + f))), "" !== c && (t = t.replace(Ae, (e => e + c))), 
                                            "" !== a && (t = t.replace(Se, (e => e + a))), "" !== u && (t = t.slice(0, -1) + u + t.slice(-1)), 
                                            r = o + t[0] + e + t.slice(1) + s;
                                        }
                                    }
                                } catch (e) {}
                                return ((e, t) => {
                                    if (ge.size >= 2) {
                                        const e = ge.keys().next().value;
                                        ge.delete(e);
                                    }
                                    return ge.set(e, t), t;
                                })(e, r);
                            })(t));
                        } catch (e) {}
                        return Reflect.apply(e, n, r);
                    }
                }, Ee = {
                    apply: ve
                };
                window.String.prototype.charAt = f(window.String.prototype.charAt, Ee);
                const je = e => {
                    const t = e?.data?.viewer?.marketplace_feed_stories;
                    if (!Array.isArray(t?.edges)) return !1;
                    const r = t.edges.filter((e => !(e => {
                        const t = e?.__typename;
                        return "string" == typeof t && t.includes(o);
                    })(e?.node)));
                    return r.length !== t.edges.length && (t.edges = r, !0);
                }, {apply: Oe} = {
                    apply(e, t, r) {
                        const n = r[2]?.[0];
                        if (u(n, s)) try {
                            const e = (e => {
                                let t = !1;
                                const r = Reflect.apply(p, e, [ /\r?\n|\r/ ]).map((e => {
                                    if ("" === e.trim()) return e;
                                    let r;
                                    try {
                                        r = JSON.parse(e);
                                    } catch {
                                        return e;
                                    }
                                    const n = y.has(r), o = je(r);
                                    return n || o ? (t = !0, JSON.stringify(r)) : e;
                                }));
                                return t ? r.join("\r\n") : e;
                            })(n);
                            if (e !== n) {
                                const t = r[2].slice();
                                t[0] = e, r[2] = t;
                            }
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                }, ke = {
                    apply: Oe
                };
                window.Function.prototype.call = f(window.Function.prototype.call, ke);
                const {apply: Be} = {
                    apply: (e, t, r) => d.has(t) ? d.get(t) : Reflect.apply(e, t, r)
                }, Re = {
                    apply: Be
                };
                window.Function.prototype.toString = f(window.Function.prototype.toString, Re), 
                (() => {
                    const e = window.__rl_stub;
                    if ("function" == typeof window.requireLazy && !Array.isArray(e)) return void oe.forEach((([e, t]) => {
                        window.requireLazy(e, t);
                    }));
                    let t = Array.isArray(e) ? e : [];
                    ae(t);
                    try {
                        Object.defineProperty(window, "__rl_stub", {
                            configurable: !0,
                            enumerable: !0,
                            get: () => t,
                            set(e) {
                                t = e, ae(e);
                            }
                        });
                    } catch (e) {
                        window.__rl_stub = t;
                    }
                })();
            })();
            Object.defineProperty(Window.prototype.toString, "393e56732fd345c6ce122e708c7c205b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "393e56732fd345c6ce122e708c7c205b" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"click\"!=a&&-1==b.toString().indexOf('about:blank')&&c(a,b,d,e)}.bind(document);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b178c9ef485593de3d7ea5826bcd32c2 === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, d, o) {
                    "click" != t && -1 == n.toString().indexOf("about:blank") && e(t, n, d, o);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "b178c9ef485593de3d7ea5826bcd32c2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b178c9ef485593de3d7ea5826bcd32c2" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/Object\\[/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3b230fa3fd4e2e2f5fa5fd1889bef31f"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, f) {
                    if (!/Object\[/.test(t.toString())) return e(t, f);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "3b230fa3fd4e2e2f5fa5fd1889bef31f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3b230fa3fd4e2e2f5fa5fd1889bef31f" due to: ' + e);
        }
    },
    '(function(){Object.defineProperty(window,"open",{writable:!1,enumerable:!1,configurable:!1,value:window.open})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6ad868fcfeb6310fe49001d70d33c6cc"] === e) return;
            Object.defineProperty(window, "open", {
                writable: !1,
                enumerable: !1,
                configurable: !1,
                value: window.open
            });
            Object.defineProperty(Window.prototype.toString, "6ad868fcfeb6310fe49001d70d33c6cc", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6ad868fcfeb6310fe49001d70d33c6cc" due to: ' + e);
        }
    },
    "Object.defineProperty(window, 'sas_manager', { get: function() { return { noad: function() {} }; }, set: function() {} });": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["28fca7a5881cbf189a14d7cdf5e6b931"] === e) return;
            Object.defineProperty(window, "sas_manager", {
                get: function() {
                    return {
                        noad: function() {}
                    };
                },
                set: function() {}
            });
            Object.defineProperty(Window.prototype.toString, "28fca7a5881cbf189a14d7cdf5e6b931", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "28fca7a5881cbf189a14d7cdf5e6b931" due to: ' + e);
        }
    },
    "(function(){var c=document.addEventListener;document.addEventListener=function(a,b,d,e){\"click\"!=a&&-1==b.toString().indexOf('.hi()')&&c(a,b,d,e)}.bind(document);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fe0404e371f4ffecdbfb5cb284c5f6a9 === e) return;
            !function() {
                var e = document.addEventListener;
                document.addEventListener = function(t, n, f, c) {
                    "click" != t && -1 == n.toString().indexOf(".hi()") && e(t, n, f, c);
                }.bind(document);
            }();
            Object.defineProperty(Window.prototype.toString, "fe0404e371f4ffecdbfb5cb284c5f6a9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fe0404e371f4ffecdbfb5cb284c5f6a9" due to: ' + e);
        }
    },
    "document.addEventListener('DOMContentLoaded', function() { if (window.location.href.indexOf(\"hpinterstitialnew.html\") != -1) { window.setCookie1('sitecapture_interstitial', 1, 1); window.location.href = \"http://www.ndtv.com/\"; } })": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["9c145fd1fa9c4877477d33378243415b"] === t) return;
            document.addEventListener("DOMContentLoaded", (function() {
                if (-1 != window.location.href.indexOf("hpinterstitialnew.html")) {
                    window.setCookie1("sitecapture_interstitial", 1, 1);
                    window.location.href = "http://www.ndtv.com/";
                }
            }));
            Object.defineProperty(Window.prototype.toString, "9c145fd1fa9c4877477d33378243415b", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "9c145fd1fa9c4877477d33378243415b" due to: ' + t);
        }
    },
    "window.exo99HL3903jjdxtrnLoad = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ba561ed0ab3a43ea4e1d5efa8fb5a465 === e) return;
            window.exo99HL3903jjdxtrnLoad = !0;
            Object.defineProperty(Window.prototype.toString, "ba561ed0ab3a43ea4e1d5efa8fb5a465", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ba561ed0ab3a43ea4e1d5efa8fb5a465" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{ prerollskip(); setTimeout(function() { prerollskip(); }, 100); setTimeout(function() { prerollskip(); }, 300); }));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bea12eedfd9b904b94659dc26fd1e724 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                prerollskip();
                setTimeout((function() {
                    prerollskip();
                }), 100);
                setTimeout((function() {
                    prerollskip();
                }), 300);
            }));
            Object.defineProperty(Window.prototype.toString, "bea12eedfd9b904b94659dc26fd1e724", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bea12eedfd9b904b94659dc26fd1e724" due to: ' + e);
        }
    },
    "!function(a,b){b=new MutationObserver(function(){a.classList.contains('idle')&&a.classList.remove('idle')}),b.observe(a,{attributes:!0,attributeFilter:['class']})}(document.documentElement);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["58ce3922fa2965f0d4a1f9e3d1857281"] === e) return;
            !function(e) {
                new MutationObserver((function() {
                    e.classList.contains("idle") && e.classList.remove("idle");
                })).observe(e, {
                    attributes: !0,
                    attributeFilter: [ "class" ]
                });
            }(document.documentElement);
            Object.defineProperty(Window.prototype.toString, "58ce3922fa2965f0d4a1f9e3d1857281", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "58ce3922fa2965f0d4a1f9e3d1857281" due to: ' + e);
        }
    },
    'window["pop_clicked"] = 1;': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7388e0f8018a3f9b99906510f5d32edd"] === e) return;
            window.pop_clicked = 1;
            Object.defineProperty(Window.prototype.toString, "7388e0f8018a3f9b99906510f5d32edd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7388e0f8018a3f9b99906510f5d32edd" due to: ' + e);
        }
    },
    "window.canRunAds = !0;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["34f856bab5f3c1916f563203a5ea7281"] === e) return;
            window.canRunAds = !0;
            Object.defineProperty(Window.prototype.toString, "34f856bab5f3c1916f563203a5ea7281", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "34f856bab5f3c1916f563203a5ea7281" due to: ' + e);
        }
    },
    "window.myatu_bgm = 0;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cdba7f77c6423f0c201c738bf909c4e8 === e) return;
            window.myatu_bgm = 0;
            Object.defineProperty(Window.prototype.toString, "cdba7f77c6423f0c201c738bf909c4e8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cdba7f77c6423f0c201c738bf909c4e8" due to: ' + e);
        }
    },
    "window.runad = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["958f02264ba3a90c77c6ba0c98ad72ce"] === e) return;
            window.runad = function() {};
            Object.defineProperty(Window.prototype.toString, "958f02264ba3a90c77c6ba0c98ad72ce", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "958f02264ba3a90c77c6ba0c98ad72ce" due to: ' + e);
        }
    },
    "setTimeout(function() { window.show_popup=false; window.download_inited = true; }, 300);": () => {
        try {
            const o = "done";
            if (Window.prototype.toString.dc40c845363864583b847cd52bfc4bd3 === o) return;
            setTimeout((function() {
                window.show_popup = !1;
                window.download_inited = !0;
            }), 300);
            Object.defineProperty(Window.prototype.toString, "dc40c845363864583b847cd52bfc4bd3", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "dc40c845363864583b847cd52bfc4bd3" due to: ' + o);
        }
    },
    "function setOverlayHTML() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cc37d89d454cab3a16143f6e2ea4a4f3 === e) return;
            function setOverlayHTML() {}
            Object.defineProperty(Window.prototype.toString, "cc37d89d454cab3a16143f6e2ea4a4f3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (r) {
            console.error('Error executing AG js rule with uniqueId "cc37d89d454cab3a16143f6e2ea4a4f3" due to: ' + r);
        }
    },
    "function setOverlayHTML_new() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["085c413105051fb148c3d7a6bf82b5c3"] === e) return;
            function setOverlayHTML_new() {}
            Object.defineProperty(Window.prototype.toString, "085c413105051fb148c3d7a6bf82b5c3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (r) {
            console.error('Error executing AG js rule with uniqueId "085c413105051fb148c3d7a6bf82b5c3" due to: ' + r);
        }
    },
    "setTimeout(removeOverlayHTML, 2000);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b94a9a08e8bfdbb7535bd54ba79a2610 === e) return;
            setTimeout(removeOverlayHTML, 2e3);
            Object.defineProperty(Window.prototype.toString, "b94a9a08e8bfdbb7535bd54ba79a2610", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b94a9a08e8bfdbb7535bd54ba79a2610" due to: ' + e);
        }
    },
    '(()=>{const e=/adshield|adsentinel/,t="(function(){})();",r=/^\\(\\s*\\.\\.\\.\\s*([A-Za-z_$][\\w$]*)\\s*\\)\\s*=>\\s*[A-Za-z_$][\\w$]*\\s*\\.\\s*apply\\s*\\(\\s*this\\s*,\\s*\\1\\s*\\)\\s*$/,n=/^function\\s*\\(\\s*\\)\\s*\\{\\s*return\\s+[A-Za-z_$][\\w$]*\\s*\\.\\s*apply\\s*\\(\\s*this\\s*,\\s*arguments\\s*\\)\\s*;?\\s*\\}$/,o=/^function\\s*\\(\\s*\\)\\s*\\{\\s*for\\s*\\(\\s*var\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*arguments\\s*\\.\\s*length\\s*,\\s*([A-Za-z_$][\\w$]*)\\s*=\\s*new\\s+Array\\s*\\(\\s*\\1\\s*\\)[^{}]*\\breturn\\b[^{}]*\\.\\s*call\\s*\\(\\s*this\\s*,\\s*\\.\\.\\.\\s*\\2\\s*\\)[^{}]*\\}$/,s=(()=>{const e="[A-Za-z_$][\\\\w$]*",t="(?:0[xX][a-fA-F0-9]+|[0-9]+)",r="0(?:[xX]0+)?",n=e=>`\\\\[ \\\\k<decode> \\\\( (?<${e}>${t}) \\\\) \\\\]`,o=`^function \\\\( \\\\) \\\\{\\n            (?:(?:const|let|var)\\\\s+(?<alias>${e}) = ${e} ; )?for \\\\( (?:var|let)\\\\s+(?<size>${e}) =\\n            arguments \\\\[ (?<decode>${e}) \\\\( (?<lengthKey>${t}) \\\\) \\\\] , (?<copy>${e}) = new\\\\s+Array \\\\( \\\\k<size> \\\\) ,\\n            (?<pos>${e}) = ${r} ; \\\\k<pos> < \\\\k<size> ; (?:\\\\k<pos> \\\\+\\\\+|\\\\+\\\\+ \\\\k<pos>) \\\\)\\n            (?:\\\\{ )?\\\\k<copy> \\\\[ \\\\k<pos> \\\\] = arguments \\\\[ \\\\k<pos> \\\\](?: ;)?(?: \\\\})?\\n            return\\\\s+(?<test>${e}) \\\\( (?<handler>${e}) , (?<fn>${e}) \\\\)\\n            \\\\? \\\\k<handler> ${n("call")} \\\\( this , \\\\.\\\\.\\\\. \\\\k<copy> \\\\)\\n            : \\\\k<test> \\\\( \\\\k<handler> , (?<str>${e}) \\\\) \\\\? window ${n("evaluate")} \\\\( \\\\k<handler> \\\\)\\n            : \\\\k<test> \\\\( \\\\k<handler> ${n("event")} , \\\\k<fn> \\\\)\\n            \\\\? \\\\k<handler> ${n("listener")} ${n("listenerCall")} \\\\( \\\\k<handler> , \\\\.\\\\.\\\\. \\\\k<copy> \\\\)\\n            : void\\\\s+${r}(?: ;)? \\\\}$`;return new RegExp(o.replace(/\\s+/g,"\\\\s*"))})(),p=/^(?:\\(\\)=>\\{URL\\[(\\w+)\\(0x[\\da-f]+\\)\\]\\(\\w+\\),\\w+\\(\\w+\\(\\1\\(0x[\\da-f]+\\)\\)\\);\\}|\\(\\)=>\\w+\\(\\w+\\(\\w+\\(0x[\\da-f]+\\)\\)\\))$/,a=/^(?:application|text)\\/javascript(?:;\\s*charset=utf-8)?$/,c=/^(?:"use strict"|\'use strict\');\\s*\\(\\(\\)\\s*=>\\s*\\{[\\s\\S]*\\}\\)\\(\\s*\\);?\\s*$/,l=/^([A-Za-z_$][\\w$]*\\(\\s*\\)\\s*;)\\s*\\(async(?:\\s+function\\s*\\(\\s*\\)|\\s*\\(\\s*\\)\\s*=>)\\s*\\{[\\s\\S]*\\}\\)\\(\\s*\\);?\\s*$/,i=["requestAnimationFrame","requestIdleCallback","setInterval","setTimeout"],y={apply:Reflect.apply,construct:Reflect.construct,filter:Array.prototype.filter,every:Array.prototype.every,some:Array.prototype.some,isArray:Array.isArray,getOwnPropertyDescriptor:Object.getOwnPropertyDescriptor,includes:String.prototype.includes,regexTest:RegExp.prototype.test,regexExec:RegExp.prototype.exec,functionToString:Function.prototype.toString,queueMicrotask:window.queueMicrotask},d=new Set,u=/([\'"])(?:r|%72)(?:e|%65)(?:c|%63)(?:o|%6[Ff])(?:v|%76)(?:e|%65)(?:r|%72)(?:y|%79)\\1/,w=/([\'"])r_\\1/,$=/([\'"])recovery[\\w-]+\\1/,f=/([\'"])r%5[Ff]\\1/,[g,x,k,h]=(()=>{const e="[A-Za-z_$][\\\\w$]*",t="(?:0[xX][a-fA-F0-9]+|\\\\d+)",r=r=>`(?=(?:${r} (?<decoder>${e}) \\\\( ${t} \\\\))?)`,n=`(?=[A-Za-z_$])\\\\k<decoder> \\\\( ${t} \\\\)`,o=e=>`(?:\\\\. ${e}|\\\\[ ${n} \\\\])`,s=e=>{const t=`[\\\\w$-]{${e},8}`;return`(?:"${t}"|\'${t}\'|${n})`},p=s(1),a=s(0),c=`(?:${`\\\\[ ${p} , \\\\k<token> \\\\] ${o("join")} \\\\( ${a} \\\\)`}|${`${p} ${o("concat")} \\\\( \\\\k<token> \\\\)`}|${`(?:${n}|${`${e} \\\\( (?:${n}|"[^"\\\\\\\\]{1,12}"|\'[^\'\\\\\\\\]{1,12}\') \\\\)`}) \\\\+ \\\\k<token>`})`,l="(?:\\"\\\\*\\"|\'\\\\*\')",i=`(?:^|[^\\\\w$.])if \\\\( (?<token>${e}) \\\\) window${r("[^)]{0,200}?[\\\\[(]")}\\n            ${o("postMessage")} \\\\( ${c} , ${l} \\\\)`,y=`(?:^|[^\\\\w$.])(?<ack>${e}) = (?<token>${e}) &&\\n            ${r("(?:|[^;]{0,200}?[\\\\[(]|[^;]{0,200};[^;]{0,200}?[\\\\[(])")} ${c} ;\\n            if \\\\( \\\\k<ack> \\\\) window ${o("postMessage")} \\\\( \\\\k<ack> , ${l} \\\\)`,d=`\\\\[ ${e} \\\\( ${t} \\\\) \\\\]`,u=`(?<![\\\\w$.])document (?:\\\\. currentScript|${d})`,w=(e="")=>`(?:[^;{}${e}]|\\\\$\\\\{[^;{}]{0,40}\\\\}){0,160}?`,$=e=>`(?=${w(e)}(?:\\\\$\\\\{[^;{}]{0,40}?)?(?<![\\\\w$.\'"])\\\\k<token>(?![\\\\w$\'"]))`;return[i,y,`(?:^|[^\\\\w$.])if \\\\( (?<token>${e}) \\\\) window (?<post>\\\\. postMessage|${d})\\n            \\\\( ${$()}${w()} , ${l} \\\\) ; else \\\\{ [^{}]{0,80}?(?<![\\\\w$.])(?<other>${e}) =\\n            [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\\n            (?:\\\\k<other> &&|if \\\\( \\\\k<other> \\\\)) window \\\\k<post> \\\\( \\\\k<other> , ${l} \\\\)`,`(?:^|[^\\\\w$.])(?<ack>${e}) = (?<token>${e}) \\\\?\\n            ${$(":")}${w(":")} : [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\\n            [^;{}]{0,200}?(?<![\\\\w$.!])(?:\\\\k<ack> &&|if \\\\( \\\\k<ack> \\\\))\\n            window (?:\\\\. postMessage|${d}) \\\\( \\\\k<ack> , ${l} \\\\)`].map(e=>new RegExp(e.replace(/\\s+/g,"\\\\s*")))})(),_=/adshield|adsentinel|as_inventory_frame_listener_adder/,T=/([\'"])(__[a-zA-Z0-9_-]+_r)_\\1/,A=e=>{const t=t=>y.apply(y.includes,e,[t]);if(!t("currentScript")||!t("postMessage"))return null;const r=e=>t(`\'${e}\'`)||t(`"${e}"`);if(y.apply(y.regexTest,_,[e])&&y.apply(y.regexTest,u,[e])&&(y.apply(y.regexTest,w,[e])||y.apply(y.regexTest,g,[e])||y.apply(y.regexTest,x,[e])||y.apply(y.regexTest,k,[e])||y.apply(y.regexTest,h,[e])))return"recovery";if(y.apply(y.regexTest,_,[e])&&y.apply(y.regexTest,$,[e])&&y.apply(y.regexTest,f,[e])&&y.apply(y.regexTest,h,[e]))return"recovery";if(r("sentinel_apply")){const t=y.apply(y.regexExec,T,[e]);if(t){const e=`data-${t[2]}`;return r(e)?e:null}}return null},v=e=>null!==A(e);let m;if(window.TextDecoder){const e=Object.getPrototypeOf(Uint8Array.prototype),t=y.getOwnPropertyDescriptor(e,Symbol.toStringTag).get,r=y.getOwnPropertyDescriptor(e,"buffer").get,n=y.getOwnPropertyDescriptor(ArrayBuffer.prototype,"byteLength").get,o=y.getOwnPropertyDescriptor(ArrayBuffer.prototype,"resizable")?.get,s=new TextDecoder("utf-8",{fatal:!0}),p=TextDecoder.prototype.decode;m=(e,a=!1)=>{try{const c="Uint8Array"===y.apply(t,e,[]);if(!c&&!a)return"";const l=c?y.apply(r,e,[]):e;if(y.apply(n,l,[])>0&&(!o||!y.apply(o,l,[])))return y.apply(p,s,[e])}catch{}return""}}else m=()=>"";const b=window.crypto?.subtle;if("function"==typeof b?.digest&&window.TextEncoder&&window.TextDecoder){const e=(new TextEncoder).encode(t);b.digest=new Proxy(b.digest,{apply(t,r,n){try{const[t,o]=n;r===b&&"SHA-256"===t&&v(m(o,!0))&&(n[1]=e)}catch{}return y.apply(t,r,n)}})}const P=(e=!1)=>{const t={sdkOnly:e};return y.apply(y.queueMicrotask,window,[()=>d.delete(t)]),d.add(t),t},O=new WeakMap;"function"==typeof window.URL?.createObjectURL&&(URL.createObjectURL=new Proxy(URL.createObjectURL,{apply(e,t,r){const n=y.apply(e,t,r),o=O.get(r[0]);return o&&(O.delete(r[0]),d.has(o)||P(!0)),n}}));const j=(r,n,o,s=!1)=>{let p=!1,c=!1;try{const[r,o]=n,l=o&&"object"==typeof o?y.getOwnPropertyDescriptor(o,"type")?.value:void 0;if("string"==typeof l&&y.apply(y.regexTest,a,[l])&&y.isArray(r)){const o=1===r.length&&r[0],a="string"==typeof o&&v(o);p="application/javascript;charset=utf-8"===l&&a;(s?p:a||y.apply(y.every,r,[e=>"string"==typeof e])&&y.apply(y.some,r,[t=>y.apply(y.regexTest,e,[t])])||1===r.length&&"string"!=typeof o&&v(m(o)))&&(n[0]=[p?" ".repeat(o.length):t],c=!0)}}catch(e){}const l=y.construct(r,n,o);if(c)try{const e=P(s);p&&O.set(l,e)}catch(e){}return l},z={construct:j};window.Blob=new Proxy(window.Blob,z);const D=window.HTMLScriptElement,E=window.Element?.prototype.getAttribute,C=(t,r,n)=>{if("string"!=typeof r||r.length<8||!(t instanceof D))return!1;const o=n&&y.apply(y.regexTest,e,[r]),s=A(r);if(!o&&!s)return!1;const p=e=>y.apply(E,t,[e]),a=p(s||"recovery"),c=p("data-src"),l=p("type");return(a&&c||n&&"recovery"===s&&null===a&&null===c)&&null===p("src")&&(!l||"application/javascript"===l||"text/javascript"===l)};if(D&&E){for(const e of ["textContent","innerText","text"]){let r,n=D.prototype;for(;n&&!(r=y.getOwnPropertyDescriptor(n,e));)n=Object.getPrototypeOf(n);r?.set&&Object.defineProperty("textContent"===e?n:D.prototype,e,{...r,set:new Proxy(r.set,{apply(r,n,o){const s=C(n,o[0],"textContent"===e);s&&(o[0]=t);const p=y.apply(r,n,o);return s&&P(),p}})})}const e=window.Text&&window.CharacterData&&y.getOwnPropertyDescriptor(CharacterData.prototype,"data"),r=window.HTMLIFrameElement,n=(n,s=!1)=>new Proxy(n,{apply(n,p,a){if(!(p instanceof D)){const e=y.apply(n,p,a);return r&&e instanceof r&&o(p,e),e}let c,l=!1;const i=s?a.length:Math.min(1,a.length);for(let r=0;r<i;r++){const n=a[r],o=e&&n instanceof window.Text,i=o?y.apply(e.get,n,[]):n;(o||s)&&C(p,i,!1)&&(o?(c=i,y.apply(e.set,n,[t])):a[r]=t,l=!0)}if(!l)return y.apply(n,p,a);let d;try{d=y.apply(n,p,a)}catch(t){throw s||y.apply(e.set,a[0],[c]),t}return P(),d}}),o=(e,t)=>{try{if(e!==(document.documentElement||document.head)||"none"!==t.style.display||"true"!==y.apply(E,t,["aria-hidden"])||null!==y.apply(E,t,["src"])||null!==y.apply(E,t,["srcdoc"])||t.attributes?.length>2)return;const r=t.contentWindow;if(!r||r===window||"function"!=typeof r.clearTimeout)return;const o=(e,t,r)=>{const n=e[t];y.apply(y.queueMicrotask,window,[()=>{try{e[t]===r&&(e[t]=n)}catch{}}]),e[t]=r};o(r,"Blob",new Proxy(r.Blob,{construct:(e,t,r)=>j(e,t,r,!0)})),o(r,"setTimeout",new Proxy(r.setTimeout,{apply:(e,t,r)=>S(e,t,r,!0)})),r.Node?.prototype.appendChild&&o(r.Node.prototype,"appendChild",n(r.Node.prototype.appendChild))}catch{}},s=window.Node?.prototype;"function"==typeof s?.appendChild&&(s.appendChild=n(s.appendChild)),"function"==typeof D.prototype.append&&(D.prototype.append=n(D.prototype.append,!0))}const S=(e,t,a,c=!1)=>{if(!d.size)return y.apply(e,t,a);const l=d.values().next().value;d.delete(l);try{const[e,t]=a,i="number"==typeof t,d=i&&t>=4900&&t<5100,u=i&&t>=5300&&t<5900,w=u||i&&t>=4100&&t<4700;if((u||!c&&!l.sdkOnly)&&(w||d||i&&t>=3200&&t<3800)){const t="function"==typeof e?y.apply(y.functionToString,e,[]):"string"==typeof e?e:"";((w?"function"==typeof e&&y.apply(y.regexTest,p,[t]):y.apply(y.includes,t,["new Error"]))||!u&&"function"==typeof e&&(d&&(e=>{const t=y.apply(y.regexExec,s,[e])?.groups;return t&&(!t.alias||t.alias===t.decode)&&t.fn!==t.str&&+t.call===+t.listenerCall&&+t.event===+t.listener&&4===new Set([+t.lengthKey,+t.call,+t.evaluate,+t.event]).size})(t)||y.apply(y.regexTest,r,[t])||y.apply(y.regexTest,n,[t])||y.apply(y.regexTest,o,[t])))&&(a[0]=()=>{})}}catch(e){}return y.apply(e,t,a)},M={apply:S};window.setTimeout=new Proxy(window.setTimeout,M);const R={apply:(e,t,r)=>{try{"function"==typeof r[0]&&y.isArray(t)&&t.length===i.length&&y.apply(y.every,i,[(e,r)=>t[r]===e])&&(t=y.apply(y.filter,t,[e=>"setTimeout"!==e]))}catch(e){}return y.apply(e,t,r)}};window.Array.prototype.filter=new Proxy(window.Array.prototype.filter,R);const L={apply(e,r,n){const o=y.apply(e,r,n);try{if("string"!=typeof o)return o;const e=e=>y.apply(y.includes,o,[e]),r=()=>e("loader_light")&&e("last_bfa_at")&&e("/report?type=")&&e("as_modal_loaded")&&e("close-error-report")&&e("ECDSA")&&e("P-256"),n=y.apply(y.regexExec,l,[o]);if(n&&r())return n[1];if(!y.apply(y.regexTest,c,[o]))return o;if(e("__as_tag2_done")||e("_as_prehooked")||e("_onload2")||e("_onerror2"))return e("__as_tag2_done")&&e("_as_prehooked")&&e("_onload2")&&e("_onerror2")&&e(\'data-sdk^="pk/"\')?"window.__as_tag2_done=true;void 0;":o;if(e(\'data-sdk^="pk/"\')&&e("/recovery-light.js")&&e("/recovery.js")&&e("__as_cbs")&&e("__as_start_recovery")&&e("AdBlock detected")||r())return t}catch(e){}return o}};window.Array.prototype.join=new Proxy(window.Array.prototype.join,L)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["474d802203d3b834f604891807dcbef4"] === e) return;
            (() => {
                const e = /adshield|adsentinel/, t = "(function(){})();", r = /^\(\s*\.\.\.\s*([A-Za-z_$][\w$]*)\s*\)\s*=>\s*[A-Za-z_$][\w$]*\s*\.\s*apply\s*\(\s*this\s*,\s*\1\s*\)\s*$/, n = /^function\s*\(\s*\)\s*\{\s*return\s+[A-Za-z_$][\w$]*\s*\.\s*apply\s*\(\s*this\s*,\s*arguments\s*\)\s*;?\s*\}$/, o = /^function\s*\(\s*\)\s*\{\s*for\s*\(\s*var\s+([A-Za-z_$][\w$]*)\s*=\s*arguments\s*\.\s*length\s*,\s*([A-Za-z_$][\w$]*)\s*=\s*new\s+Array\s*\(\s*\1\s*\)[^{}]*\breturn\b[^{}]*\.\s*call\s*\(\s*this\s*,\s*\.\.\.\s*\2\s*\)[^{}]*\}$/, s = (() => {
                    const e = "[A-Za-z_$][\\w$]*", t = "(?:0[xX][a-fA-F0-9]+|[0-9]+)", r = "0(?:[xX]0+)?", n = e => `\\[ \\k<decode> \\( (?<${e}>${t}) \\) \\]`, o = `^function \\( \\) \\{\n            (?:(?:const|let|var)\\s+(?<alias>${e}) = ${e} ; )?for \\( (?:var|let)\\s+(?<size>${e}) =\n            arguments \\[ (?<decode>${e}) \\( (?<lengthKey>${t}) \\) \\] , (?<copy>${e}) = new\\s+Array \\( \\k<size> \\) ,\n            (?<pos>${e}) = ${r} ; \\k<pos> < \\k<size> ; (?:\\k<pos> \\+\\+|\\+\\+ \\k<pos>) \\)\n            (?:\\{ )?\\k<copy> \\[ \\k<pos> \\] = arguments \\[ \\k<pos> \\](?: ;)?(?: \\})?\n            return\\s+(?<test>${e}) \\( (?<handler>${e}) , (?<fn>${e}) \\)\n            \\? \\k<handler> ${n("call")} \\( this , \\.\\.\\. \\k<copy> \\)\n            : \\k<test> \\( \\k<handler> , (?<str>${e}) \\) \\? window ${n("evaluate")} \\( \\k<handler> \\)\n            : \\k<test> \\( \\k<handler> ${n("event")} , \\k<fn> \\)\n            \\? \\k<handler> ${n("listener")} ${n("listenerCall")} \\( \\k<handler> , \\.\\.\\. \\k<copy> \\)\n            : void\\s+${r}(?: ;)? \\}$`;
                    return new RegExp(o.replace(/\s+/g, "\\s*"));
                })(), p = /^(?:\(\)=>\{URL\[(\w+)\(0x[\da-f]+\)\]\(\w+\),\w+\(\w+\(\1\(0x[\da-f]+\)\)\);\}|\(\)=>\w+\(\w+\(\w+\(0x[\da-f]+\)\)\))$/, a = /^(?:application|text)\/javascript(?:;\s*charset=utf-8)?$/, c = /^(?:"use strict"|'use strict');\s*\(\(\)\s*=>\s*\{[\s\S]*\}\)\(\s*\);?\s*$/, i = /^([A-Za-z_$][\w$]*\(\s*\)\s*;)\s*\(async(?:\s+function\s*\(\s*\)|\s*\(\s*\)\s*=>)\s*\{[\s\S]*\}\)\(\s*\);?\s*$/, l = [ "requestAnimationFrame", "requestIdleCallback", "setInterval", "setTimeout" ], y = {
                    apply: Reflect.apply,
                    construct: Reflect.construct,
                    filter: Array.prototype.filter,
                    every: Array.prototype.every,
                    some: Array.prototype.some,
                    isArray: Array.isArray,
                    getOwnPropertyDescriptor: Object.getOwnPropertyDescriptor,
                    includes: String.prototype.includes,
                    regexTest: RegExp.prototype.test,
                    regexExec: RegExp.prototype.exec,
                    functionToString: Function.prototype.toString,
                    queueMicrotask: window.queueMicrotask
                }, d = new Set, u = /(['"])(?:r|%72)(?:e|%65)(?:c|%63)(?:o|%6[Ff])(?:v|%76)(?:e|%65)(?:r|%72)(?:y|%79)\1/, w = /(['"])r_\1/, f = /(['"])recovery[\w-]+\1/, $ = /(['"])r%5[Ff]\1/, [g, x, k, h] = (() => {
                    const e = "[A-Za-z_$][\\w$]*", t = "(?:0[xX][a-fA-F0-9]+|\\d+)", r = r => `(?=(?:${r} (?<decoder>${e}) \\( ${t} \\))?)`, n = `(?=[A-Za-z_$])\\k<decoder> \\( ${t} \\)`, o = e => `(?:\\. ${e}|\\[ ${n} \\])`, s = e => {
                        const t = `[\\w$-]{${e},8}`;
                        return `(?:"${t}"|'${t}'|${n})`;
                    }, p = s(1), a = s(0), c = `(?:\\[ ${p} , \\k<token> \\] ${o("join")} \\( ${a} \\)|${p} ${o("concat")} \\( \\k<token> \\)|(?:${n}|${e} \\( (?:${n}|"[^"\\\\]{1,12}"|'[^'\\\\]{1,12}') \\)) \\+ \\k<token>)`, i = "(?:\"\\*\"|'\\*')", l = `(?:^|[^\\w$.])if \\( (?<token>${e}) \\) window${r("[^)]{0,200}?[\\[(]")}\n            ${o("postMessage")} \\( ${c} , ${i} \\)`, y = `(?:^|[^\\w$.])(?<ack>${e}) = (?<token>${e}) &&\n            ${r("(?:|[^;]{0,200}?[\\[(]|[^;]{0,200};[^;]{0,200}?[\\[(])")} ${c} ;\n            if \\( \\k<ack> \\) window ${o("postMessage")} \\( \\k<ack> , ${i} \\)`, d = `\\[ ${e} \\( ${t} \\) \\]`, u = `(?<![\\w$.])document (?:\\. currentScript|${d})`, w = (e = "") => `(?:[^;{}${e}]|\\$\\{[^;{}]{0,40}\\}){0,160}?`, f = e => `(?=${w(e)}(?:\\$\\{[^;{}]{0,40}?)?(?<![\\w$.'"])\\k<token>(?![\\w$'"]))`;
                    return [ l, y, `(?:^|[^\\w$.])if \\( (?<token>${e}) \\) window (?<post>\\. postMessage|${d})\n            \\( ${f()}${w()} , ${i} \\) ; else \\{ [^{}]{0,80}?(?<![\\w$.])(?<other>${e}) =\n            [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\n            (?:\\k<other> &&|if \\( \\k<other> \\)) window \\k<post> \\( \\k<other> , ${i} \\)`, `(?:^|[^\\w$.])(?<ack>${e}) = (?<token>${e}) \\?\n            ${f(":")}${w(":")} : [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\n            [^;{}]{0,200}?(?<![\\w$.!])(?:\\k<ack> &&|if \\( \\k<ack> \\))\n            window (?:\\. postMessage|${d}) \\( \\k<ack> , ${i} \\)` ].map((e => new RegExp(e.replace(/\s+/g, "\\s*"))));
                })(), _ = /adshield|adsentinel|as_inventory_frame_listener_adder/, T = /(['"])(__[a-zA-Z0-9_-]+_r)_\1/, A = e => {
                    const t = t => y.apply(y.includes, e, [ t ]);
                    if (!t("currentScript") || !t("postMessage")) return null;
                    const r = e => t(`'${e}'`) || t(`"${e}"`);
                    if (y.apply(y.regexTest, _, [ e ]) && y.apply(y.regexTest, u, [ e ]) && (y.apply(y.regexTest, w, [ e ]) || y.apply(y.regexTest, g, [ e ]) || y.apply(y.regexTest, x, [ e ]) || y.apply(y.regexTest, k, [ e ]) || y.apply(y.regexTest, h, [ e ]))) return "recovery";
                    if (y.apply(y.regexTest, _, [ e ]) && y.apply(y.regexTest, f, [ e ]) && y.apply(y.regexTest, $, [ e ]) && y.apply(y.regexTest, h, [ e ])) return "recovery";
                    if (r("sentinel_apply")) {
                        const t = y.apply(y.regexExec, T, [ e ]);
                        if (t) {
                            const e = `data-${t[2]}`;
                            return r(e) ? e : null;
                        }
                    }
                    return null;
                }, b = e => null !== A(e);
                let v;
                if (window.TextDecoder) {
                    const e = Object.getPrototypeOf(Uint8Array.prototype), t = y.getOwnPropertyDescriptor(e, Symbol.toStringTag).get, r = y.getOwnPropertyDescriptor(e, "buffer").get, n = y.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, o = y.getOwnPropertyDescriptor(ArrayBuffer.prototype, "resizable")?.get, s = new TextDecoder("utf-8", {
                        fatal: !0
                    }), p = TextDecoder.prototype.decode;
                    v = (e, a = !1) => {
                        try {
                            const c = "Uint8Array" === y.apply(t, e, []);
                            if (!c && !a) return "";
                            const i = c ? y.apply(r, e, []) : e;
                            if (y.apply(n, i, []) > 0 && (!o || !y.apply(o, i, []))) return y.apply(p, s, [ e ]);
                        } catch {}
                        return "";
                    };
                } else v = () => "";
                const m = window.crypto?.subtle;
                if ("function" == typeof m?.digest && window.TextEncoder && window.TextDecoder) {
                    const e = (new TextEncoder).encode(t);
                    m.digest = new Proxy(m.digest, {
                        apply(t, r, n) {
                            try {
                                const [t, o] = n;
                                r === m && "SHA-256" === t && b(v(o, !0)) && (n[1] = e);
                            } catch {}
                            return y.apply(t, r, n);
                        }
                    });
                }
                const P = (e = !1) => {
                    const t = {
                        sdkOnly: e
                    };
                    return y.apply(y.queueMicrotask, window, [ () => d.delete(t) ]), d.add(t), t;
                }, O = new WeakMap;
                "function" == typeof window.URL?.createObjectURL && (URL.createObjectURL = new Proxy(URL.createObjectURL, {
                    apply(e, t, r) {
                        const n = y.apply(e, t, r), o = O.get(r[0]);
                        return o && (O.delete(r[0]), d.has(o) || P(!0)), n;
                    }
                }));
                const j = (r, n, o, s = !1) => {
                    let p = !1, c = !1;
                    try {
                        const [r, o] = n, i = o && "object" == typeof o ? y.getOwnPropertyDescriptor(o, "type")?.value : void 0;
                        if ("string" == typeof i && y.apply(y.regexTest, a, [ i ]) && y.isArray(r)) {
                            const o = 1 === r.length && r[0], a = "string" == typeof o && b(o);
                            p = "application/javascript;charset=utf-8" === i && a;
                            (s ? p : a || y.apply(y.every, r, [ e => "string" == typeof e ]) && y.apply(y.some, r, [ t => y.apply(y.regexTest, e, [ t ]) ]) || 1 === r.length && "string" != typeof o && b(v(o))) && (n[0] = [ p ? " ".repeat(o.length) : t ], 
                            c = !0);
                        }
                    } catch (e) {}
                    const i = y.construct(r, n, o);
                    if (c) try {
                        const e = P(s);
                        p && O.set(i, e);
                    } catch (e) {}
                    return i;
                }, E = {
                    construct: j
                };
                window.Blob = new Proxy(window.Blob, E);
                const S = window.HTMLScriptElement, z = window.Element?.prototype.getAttribute, D = (t, r, n) => {
                    if ("string" != typeof r || r.length < 8 || !(t instanceof S)) return !1;
                    const o = n && y.apply(y.regexTest, e, [ r ]), s = A(r);
                    if (!o && !s) return !1;
                    const p = e => y.apply(z, t, [ e ]), a = p(s || "recovery"), c = p("data-src"), i = p("type");
                    return (a && c || n && "recovery" === s && null === a && null === c) && null === p("src") && (!i || "application/javascript" === i || "text/javascript" === i);
                };
                if (S && z) {
                    for (const e of [ "textContent", "innerText", "text" ]) {
                        let r, n = S.prototype;
                        for (;n && !(r = y.getOwnPropertyDescriptor(n, e)); ) n = Object.getPrototypeOf(n);
                        r?.set && Object.defineProperty("textContent" === e ? n : S.prototype, e, {
                            ...r,
                            set: new Proxy(r.set, {
                                apply(r, n, o) {
                                    const s = D(n, o[0], "textContent" === e);
                                    s && (o[0] = t);
                                    const p = y.apply(r, n, o);
                                    return s && P(), p;
                                }
                            })
                        });
                    }
                    const e = window.Text && window.CharacterData && y.getOwnPropertyDescriptor(CharacterData.prototype, "data"), r = window.HTMLIFrameElement, n = (n, s = !1) => new Proxy(n, {
                        apply(n, p, a) {
                            if (!(p instanceof S)) {
                                const e = y.apply(n, p, a);
                                return r && e instanceof r && o(p, e), e;
                            }
                            let c, i = !1;
                            const l = s ? a.length : Math.min(1, a.length);
                            for (let r = 0; r < l; r++) {
                                const n = a[r], o = e && n instanceof window.Text, l = o ? y.apply(e.get, n, []) : n;
                                (o || s) && D(p, l, !1) && (o ? (c = l, y.apply(e.set, n, [ t ])) : a[r] = t, i = !0);
                            }
                            if (!i) return y.apply(n, p, a);
                            let d;
                            try {
                                d = y.apply(n, p, a);
                            } catch (t) {
                                throw s || y.apply(e.set, a[0], [ c ]), t;
                            }
                            return P(), d;
                        }
                    }), o = (e, t) => {
                        try {
                            if (e !== (document.documentElement || document.head) || "none" !== t.style.display || "true" !== y.apply(z, t, [ "aria-hidden" ]) || null !== y.apply(z, t, [ "src" ]) || null !== y.apply(z, t, [ "srcdoc" ]) || t.attributes?.length > 2) return;
                            const r = t.contentWindow;
                            if (!r || r === window || "function" != typeof r.clearTimeout) return;
                            const o = (e, t, r) => {
                                const n = e[t];
                                y.apply(y.queueMicrotask, window, [ () => {
                                    try {
                                        e[t] === r && (e[t] = n);
                                    } catch {}
                                } ]), e[t] = r;
                            };
                            o(r, "Blob", new Proxy(r.Blob, {
                                construct: (e, t, r) => j(e, t, r, !0)
                            })), o(r, "setTimeout", new Proxy(r.setTimeout, {
                                apply: (e, t, r) => C(e, t, r, !0)
                            })), r.Node?.prototype.appendChild && o(r.Node.prototype, "appendChild", n(r.Node.prototype.appendChild));
                        } catch {}
                    }, s = window.Node?.prototype;
                    "function" == typeof s?.appendChild && (s.appendChild = n(s.appendChild)), "function" == typeof S.prototype.append && (S.prototype.append = n(S.prototype.append, !0));
                }
                const C = (e, t, a, c = !1) => {
                    if (!d.size) return y.apply(e, t, a);
                    const i = d.values().next().value;
                    d.delete(i);
                    try {
                        const [e, t] = a, l = "number" == typeof t, d = l && t >= 4900 && t < 5100, u = l && t >= 5300 && t < 5900, w = u || l && t >= 4100 && t < 4700;
                        if ((u || !c && !i.sdkOnly) && (w || d || l && t >= 3200 && t < 3800)) {
                            const t = "function" == typeof e ? y.apply(y.functionToString, e, []) : "string" == typeof e ? e : "";
                            ((w ? "function" == typeof e && y.apply(y.regexTest, p, [ t ]) : y.apply(y.includes, t, [ "new Error" ])) || !u && "function" == typeof e && (d && (e => {
                                const t = y.apply(y.regexExec, s, [ e ])?.groups;
                                return t && (!t.alias || t.alias === t.decode) && t.fn !== t.str && +t.call == +t.listenerCall && +t.event == +t.listener && 4 === new Set([ +t.lengthKey, +t.call, +t.evaluate, +t.event ]).size;
                            })(t) || y.apply(y.regexTest, r, [ t ]) || y.apply(y.regexTest, n, [ t ]) || y.apply(y.regexTest, o, [ t ]))) && (a[0] = () => {});
                        }
                    } catch (e) {}
                    return y.apply(e, t, a);
                }, M = {
                    apply: C
                };
                window.setTimeout = new Proxy(window.setTimeout, M);
                const R = {
                    apply: (e, t, r) => {
                        try {
                            "function" == typeof r[0] && y.isArray(t) && t.length === l.length && y.apply(y.every, l, [ (e, r) => t[r] === e ]) && (t = y.apply(y.filter, t, [ e => "setTimeout" !== e ]));
                        } catch (e) {}
                        return y.apply(e, t, r);
                    }
                };
                window.Array.prototype.filter = new Proxy(window.Array.prototype.filter, R);
                const L = {
                    apply(e, r, n) {
                        const o = y.apply(e, r, n);
                        try {
                            if ("string" != typeof o) return o;
                            const e = e => y.apply(y.includes, o, [ e ]), r = () => e("loader_light") && e("last_bfa_at") && e("/report?type=") && e("as_modal_loaded") && e("close-error-report") && e("ECDSA") && e("P-256"), n = y.apply(y.regexExec, i, [ o ]);
                            if (n && r()) return n[1];
                            if (!y.apply(y.regexTest, c, [ o ])) return o;
                            if (e("__as_tag2_done") || e("_as_prehooked") || e("_onload2") || e("_onerror2")) return e("__as_tag2_done") && e("_as_prehooked") && e("_onload2") && e("_onerror2") && e('data-sdk^="pk/"') ? "window.__as_tag2_done=true;void 0;" : o;
                            if (e('data-sdk^="pk/"') && e("/recovery-light.js") && e("/recovery.js") && e("__as_cbs") && e("__as_start_recovery") && e("AdBlock detected") || r()) return t;
                        } catch (e) {}
                        return o;
                    }
                };
                window.Array.prototype.join = new Proxy(window.Array.prototype.join, L);
            })();
            Object.defineProperty(Window.prototype.toString, "474d802203d3b834f604891807dcbef4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "474d802203d3b834f604891807dcbef4" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,o)=>{try{o[0].src?.includes?.("html-load.com")&&(o[0]=document.createElement("script"))}catch(e){}return Reflect.apply(e,t,o)}};window.Node.prototype.insertBefore=new Proxy(window.Node.prototype.insertBefore,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ed57bbfd824aa9ad074678e5893c0dfa === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            o[0].src?.includes?.("html-load.com") && (o[0] = document.createElement("script"));
                        } catch (e) {}
                        return Reflect.apply(e, t, o);
                    }
                };
                window.Node.prototype.insertBefore = new Proxy(window.Node.prototype.insertBefore, e);
            })();
            Object.defineProperty(Window.prototype.toString, "ed57bbfd824aa9ad074678e5893c0dfa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ed57bbfd824aa9ad074678e5893c0dfa" due to: ' + e);
        }
    },
    '(()=>{const e=/adshield|adsentinel/,t="(function(){})();",r=/^\\(\\s*\\.\\.\\.\\s*([A-Za-z_$][\\w$]*)\\s*\\)\\s*=>\\s*[A-Za-z_$][\\w$]*\\s*\\.\\s*apply\\s*\\(\\s*this\\s*,\\s*\\1\\s*\\)\\s*$/,n=/^function\\s*\\(\\s*\\)\\s*\\{\\s*return\\s+[A-Za-z_$][\\w$]*\\s*\\.\\s*apply\\s*\\(\\s*this\\s*,\\s*arguments\\s*\\)\\s*;?\\s*\\}$/,o=/^function\\s*\\(\\s*\\)\\s*\\{\\s*for\\s*\\(\\s*var\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*arguments\\s*\\.\\s*length\\s*,\\s*([A-Za-z_$][\\w$]*)\\s*=\\s*new\\s+Array\\s*\\(\\s*\\1\\s*\\)[^{}]*\\breturn\\b[^{}]*\\.\\s*call\\s*\\(\\s*this\\s*,\\s*\\.\\.\\.\\s*\\2\\s*\\)[^{}]*\\}$/,s=(()=>{const e="[A-Za-z_$][\\\\w$]*",t="(?:0[xX][a-fA-F0-9]+|[0-9]+)",r="0(?:[xX]0+)?",n=e=>`\\\\[ \\\\k<decode> \\\\( (?<${e}>${t}) \\\\) \\\\]`,o=`^function \\\\( \\\\) \\\\{\\n            (?:(?:const|let|var)\\\\s+(?<alias>${e}) = ${e} ; )?for \\\\( (?:var|let)\\\\s+(?<size>${e}) =\\n            arguments \\\\[ (?<decode>${e}) \\\\( (?<lengthKey>${t}) \\\\) \\\\] , (?<copy>${e}) = new\\\\s+Array \\\\( \\\\k<size> \\\\) ,\\n            (?<pos>${e}) = ${r} ; \\\\k<pos> < \\\\k<size> ; (?:\\\\k<pos> \\\\+\\\\+|\\\\+\\\\+ \\\\k<pos>) \\\\)\\n            (?:\\\\{ )?\\\\k<copy> \\\\[ \\\\k<pos> \\\\] = arguments \\\\[ \\\\k<pos> \\\\](?: ;)?(?: \\\\})?\\n            return\\\\s+(?<test>${e}) \\\\( (?<handler>${e}) , (?<fn>${e}) \\\\)\\n            \\\\? \\\\k<handler> ${n("call")} \\\\( this , \\\\.\\\\.\\\\. \\\\k<copy> \\\\)\\n            : \\\\k<test> \\\\( \\\\k<handler> , (?<str>${e}) \\\\) \\\\? window ${n("evaluate")} \\\\( \\\\k<handler> \\\\)\\n            : \\\\k<test> \\\\( \\\\k<handler> ${n("event")} , \\\\k<fn> \\\\)\\n            \\\\? \\\\k<handler> ${n("listener")} ${n("listenerCall")} \\\\( \\\\k<handler> , \\\\.\\\\.\\\\. \\\\k<copy> \\\\)\\n            : void\\\\s+${r}(?: ;)? \\\\}$`;return new RegExp(o.replace(/\\s+/g,"\\\\s*"))})(),p=/^(?:\\(\\)=>\\{URL\\[(\\w+)\\(0x[\\da-f]+\\)\\]\\(\\w+\\),\\w+\\(\\w+\\(\\1\\(0x[\\da-f]+\\)\\)\\);\\}|\\(\\)=>\\w+\\(\\w+\\(\\w+\\(0x[\\da-f]+\\)\\)\\))$/,a=/^(?:application|text)\\/javascript(?:;\\s*charset=utf-8)?$/,i=/^(?:"use strict"|\'use strict\');\\s*\\(\\(\\)\\s*=>\\s*\\{[\\s\\S]*\\}\\)\\(\\s*\\);?\\s*$/,c=/^([A-Za-z_$][\\w$]*\\(\\s*\\)\\s*;)\\s*\\(async(?:\\s+function\\s*\\(\\s*\\)|\\s*\\(\\s*\\)\\s*=>)\\s*\\{[\\s\\S]*\\}\\)\\(\\s*\\);?\\s*$/,l=["requestAnimationFrame","requestIdleCallback","setInterval","setTimeout"],y=/html-load\\.com|loader\\.min\\.js|\\/recovery(?:-light)?\\.js(?:[?#:\\s)]|$)|andwonderful\\.com\\/safe\\.min\\.js|shieldload\\.|:\\/\\/loader\\.|core\\.js|\\/sdk\\.js|\\/app\\.js|\\/main\\.js|\\/vendor\\.js|\\/bundle\\.js|(?:whoinasmuch|assuredwhoa|contentyet)\\.com|\\/(?:routes|output|framework|vendors~framework|_vendors-lib\\.core|shared)\\/.*\\.js/,d={apply:Reflect.apply,construct:Reflect.construct,filter:Array.prototype.filter,every:Array.prototype.every,some:Array.prototype.some,isArray:Array.isArray,defineProperty:Object.defineProperty,getOwnPropertyDescriptor:Object.getOwnPropertyDescriptor,includes:String.prototype.includes,regexTest:RegExp.prototype.test,regexExec:RegExp.prototype.exec,functionToString:Function.prototype.toString,queueMicrotask:window.queueMicrotask},u=new Set,w=()=>{const e=Error;let t,r;try{const r=d.getOwnPropertyDescriptor(e,"stackTraceLimit");r?.writable&&"number"==typeof r.value&&r.value<50&&(t=r,e.stackTraceLimit=50)}catch{}try{r=(new e).stack}catch{return!1}finally{if(t)try{d.defineProperty(e,"stackTraceLimit",t)}catch{}}return"string"==typeof r&&d.apply(d.regexTest,y,[r])},f=/([\'"])(?:r|%72)(?:e|%65)(?:c|%63)(?:o|%6[Ff])(?:v|%76)(?:e|%65)(?:r|%72)(?:y|%79)\\1/,$=/([\'"])r_\\1/,g=/([\'"])recovery[\\w-]+\\1/,k=/([\'"])r%5[Ff]\\1/,[h,x,_,m]=(()=>{const e="[A-Za-z_$][\\\\w$]*",t="(?:0[xX][a-fA-F0-9]+|\\\\d+)",r=r=>`(?=(?:${r} (?<decoder>${e}) \\\\( ${t} \\\\))?)`,n=`(?=[A-Za-z_$])\\\\k<decoder> \\\\( ${t} \\\\)`,o=e=>`(?:\\\\. ${e}|\\\\[ ${n} \\\\])`,s=e=>{const t=`[\\\\w$-]{${e},8}`;return`(?:"${t}"|\'${t}\'|${n})`},p=s(1),a=s(0),i=`(?:${`\\\\[ ${p} , \\\\k<token> \\\\] ${o("join")} \\\\( ${a} \\\\)`}|${`${p} ${o("concat")} \\\\( \\\\k<token> \\\\)`}|${`(?:${n}|${`${e} \\\\( (?:${n}|"[^"\\\\\\\\]{1,12}"|\'[^\'\\\\\\\\]{1,12}\') \\\\)`}) \\\\+ \\\\k<token>`})`,c="(?:\\"\\\\*\\"|\'\\\\*\')",l=`(?:^|[^\\\\w$.])if \\\\( (?<token>${e}) \\\\) window${r("[^)]{0,200}?[\\\\[(]")}\\n            ${o("postMessage")} \\\\( ${i} , ${c} \\\\)`,y=`(?:^|[^\\\\w$.])(?<ack>${e}) = (?<token>${e}) &&\\n            ${r("(?:|[^;]{0,200}?[\\\\[(]|[^;]{0,200};[^;]{0,200}?[\\\\[(])")} ${i} ;\\n            if \\\\( \\\\k<ack> \\\\) window ${o("postMessage")} \\\\( \\\\k<ack> , ${c} \\\\)`,d=`\\\\[ ${e} \\\\( ${t} \\\\) \\\\]`,u=`(?<![\\\\w$.])document (?:\\\\. currentScript|${d})`,w=(e="")=>`(?:[^;{}${e}]|\\\\$\\\\{[^;{}]{0,40}\\\\}){0,160}?`,f=e=>`(?=${w(e)}(?:\\\\$\\\\{[^;{}]{0,40}?)?(?<![\\\\w$.\'"])\\\\k<token>(?![\\\\w$\'"]))`;return[l,y,`(?:^|[^\\\\w$.])if \\\\( (?<token>${e}) \\\\) window (?<post>\\\\. postMessage|${d})\\n            \\\\( ${f()}${w()} , ${c} \\\\) ; else \\\\{ [^{}]{0,80}?(?<![\\\\w$.])(?<other>${e}) =\\n            [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\\n            (?:\\\\k<other> &&|if \\\\( \\\\k<other> \\\\)) window \\\\k<post> \\\\( \\\\k<other> , ${c} \\\\)`,`(?:^|[^\\\\w$.])(?<ack>${e}) = (?<token>${e}) \\\\?\\n            ${f(":")}${w(":")} : [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\\n            [^;{}]{0,200}?(?<![\\\\w$.!])(?:\\\\k<ack> &&|if \\\\( \\\\k<ack> \\\\))\\n            window (?:\\\\. postMessage|${d}) \\\\( \\\\k<ack> , ${c} \\\\)`].map(e=>new RegExp(e.replace(/\\s+/g,"\\\\s*")))})(),T=/adshield|adsentinel|as_inventory_frame_listener_adder/,v=/([\'"])(__[a-zA-Z0-9_-]+_r)_\\1/,j=e=>{const t=t=>d.apply(d.includes,e,[t]);if(!t("currentScript")||!t("postMessage"))return null;const r=e=>t(`\'${e}\'`)||t(`"${e}"`);if(d.apply(d.regexTest,T,[e])&&d.apply(d.regexTest,f,[e])){if(d.apply(d.regexTest,h,[e])||d.apply(d.regexTest,x,[e]))return{attribute:"recovery",joined:!0};if(d.apply(d.regexTest,$,[e]))return{attribute:"recovery",joined:!1};if(d.apply(d.regexTest,_,[e])||d.apply(d.regexTest,m,[e]))return{attribute:"recovery",joined:!0}}if(d.apply(d.regexTest,T,[e])&&d.apply(d.regexTest,g,[e])&&d.apply(d.regexTest,k,[e])&&d.apply(d.regexTest,m,[e]))return{attribute:"recovery",joined:!0};if(r("sentinel_apply")){const t=d.apply(d.regexExec,v,[e]);if(t){const e=`data-${t[2]}`;return r(e)?{attribute:e,joined:!1}:null}}return null};let b;if(window.TextDecoder){const e=Object.getPrototypeOf(Uint8Array.prototype),t=d.getOwnPropertyDescriptor(e,Symbol.toStringTag).get,r=d.getOwnPropertyDescriptor(e,"buffer").get,n=d.getOwnPropertyDescriptor(ArrayBuffer.prototype,"byteLength").get,o=d.getOwnPropertyDescriptor(ArrayBuffer.prototype,"resizable")?.get,s=new TextDecoder("utf-8",{fatal:!0}),p=TextDecoder.prototype.decode;b=(e,a=!1)=>{try{const i="Uint8Array"===d.apply(t,e,[]);if(!i&&!a)return"";const c=i?d.apply(r,e,[]):e;if(d.apply(n,c,[])>0&&(!o||!d.apply(o,c,[])))return d.apply(p,s,[e])}catch{}return""}}else b=()=>"";const A=window.crypto?.subtle;if("function"==typeof A?.digest&&window.TextEncoder&&window.TextDecoder){const e=(new TextEncoder).encode(t);A.digest=new Proxy(A.digest,{apply(t,r,n){try{const[t,o]=n,s=r===A&&"SHA-256"===t&&j(b(o,!0));s&&(s.joined||w())&&(n[1]=e)}catch{}return d.apply(t,r,n)}})}const P=(e=!1,t=!1)=>{const r={sdkOnly:e,joined:t};return d.apply(d.queueMicrotask,window,[()=>u.delete(r)]),u.add(r),r},O=new WeakMap;"function"==typeof window.URL?.createObjectURL&&(URL.createObjectURL=new Proxy(URL.createObjectURL,{apply(e,t,r){const n=d.apply(e,t,r),o=O.get(r[0]);return o&&(O.delete(r[0]),u.has(o)||P(!0)),n}}));const D=(r,n,o,s=!1)=>{let p=!1,i=!1,c=!1;try{const[r,o]=n,l=o&&"object"==typeof o?d.getOwnPropertyDescriptor(o,"type")?.value:void 0;if("string"==typeof l&&d.apply(d.regexTest,a,[l])&&d.isArray(r)){const o=1===r.length&&r[0],a="string"==typeof o,y=a?j(o):!s&&1===r.length&&j(b(o));c=!a&&y&&y.joined,p=a&&"application/javascript;charset=utf-8"===l&&!!y;(s?p:y||d.apply(d.every,r,[e=>"string"==typeof e])&&d.apply(d.some,r,[t=>d.apply(d.regexTest,e,[t])]))&&(c||w())&&(n[0]=[p?" ".repeat(o.length):t],i=!0)}}catch(e){}const l=d.construct(r,n,o);if(i)try{const e=P(s,c);p&&O.set(l,e)}catch(e){}return l},E={construct:D};window.Blob=new Proxy(window.Blob,E);const z=window.HTMLScriptElement,C=window.Element?.prototype.getAttribute,S=(t,r,n)=>{if("string"!=typeof r||r.length<8||!(t instanceof z))return null;const o=n&&d.apply(d.regexTest,e,[r]),s=j(r),p=s?.attribute;if(!o&&!p)return null;const a=e=>d.apply(C,t,[e]),i=a(p||"recovery"),c=a("data-src"),l=a("type"),y=n&&"recovery"===p&&null===i&&null===c;if(!y&&(!i||!c)||null!==a("src")||l&&"application/javascript"!==l&&"text/javascript"!==l)return null;const u=y&&s.joined;return u||w()?{joined:u}:null};if(z&&C){for(const e of ["textContent","innerText","text"]){let r,n=z.prototype;for(;n&&!(r=d.getOwnPropertyDescriptor(n,e));)n=Object.getPrototypeOf(n);r?.set&&Object.defineProperty("textContent"===e?n:z.prototype,e,{...r,set:new Proxy(r.set,{apply(r,n,o){const s=S(n,o[0],"textContent"===e);s&&(o[0]=t);const p=d.apply(r,n,o);return s&&P(!1,s.joined),p}})})}const e=window.Text&&window.CharacterData&&d.getOwnPropertyDescriptor(CharacterData.prototype,"data"),r=window.HTMLIFrameElement,n=(n,s=!1)=>new Proxy(n,{apply(n,p,a){if(!(p instanceof z)){const e=d.apply(n,p,a);return r&&e instanceof r&&o(p,e),e}let i,c=!1;const l=s?a.length:Math.min(1,a.length);for(let r=0;r<l;r++){const n=a[r],o=e&&n instanceof window.Text,l=o?d.apply(e.get,n,[]):n;(o||s)&&S(p,l,!1)&&(o?(i=l,d.apply(e.set,n,[t])):a[r]=t,c=!0)}if(!c)return d.apply(n,p,a);let y;try{y=d.apply(n,p,a)}catch(t){throw s||d.apply(e.set,a[0],[i]),t}return P(),y}}),o=(e,t)=>{try{if(e!==(document.documentElement||document.head)||"none"!==t.style.display||"true"!==d.apply(C,t,["aria-hidden"])||null!==d.apply(C,t,["src"])||null!==d.apply(C,t,["srcdoc"])||t.attributes?.length>2||!w())return;const r=t.contentWindow;if(!r||r===window||"function"!=typeof r.clearTimeout)return;const o=(e,t,r)=>{const n=e[t];d.apply(d.queueMicrotask,window,[()=>{try{e[t]===r&&(e[t]=n)}catch{}}]),e[t]=r};o(r,"Blob",new Proxy(r.Blob,{construct:(e,t,r)=>D(e,t,r,!0)})),o(r,"setTimeout",new Proxy(r.setTimeout,{apply:(e,t,r)=>L(e,t,r,!0)})),r.Node?.prototype.appendChild&&o(r.Node.prototype,"appendChild",n(r.Node.prototype.appendChild))}catch{}},s=window.Node?.prototype;"function"==typeof s?.appendChild&&(s.appendChild=n(s.appendChild)),"function"==typeof z.prototype.append&&(z.prototype.append=n(z.prototype.append,!0))}const L=(e,t,a,i=!1)=>{if(!u.size)return d.apply(e,t,a);const c=u.values().next().value;u.delete(c);try{const[e,t]=a,l="number"==typeof t,y=l&&t>=4900&&t<5100,u=l&&t>=5300&&t<5900,f=u||l&&t>=4100&&t<4700;if((u||!i&&!c.sdkOnly)&&(f||y||l&&t>=3200&&t<3800)){const t="function"==typeof e?d.apply(d.functionToString,e,[]):"string"==typeof e?e:"";((f?"function"==typeof e&&d.apply(d.regexTest,p,[t]):d.apply(d.includes,t,["new Error"]))||!u&&"function"==typeof e&&(y&&(e=>{const t=d.apply(d.regexExec,s,[e])?.groups;return t&&(!t.alias||t.alias===t.decode)&&t.fn!==t.str&&+t.call===+t.listenerCall&&+t.event===+t.listener&&4===new Set([+t.lengthKey,+t.call,+t.evaluate,+t.event]).size})(t)||d.apply(d.regexTest,r,[t])||d.apply(d.regexTest,n,[t])||d.apply(d.regexTest,o,[t])))&&(c.joined&&y||w())&&(a[0]=()=>{})}}catch(e){}return d.apply(e,t,a)},M={apply:L};window.setTimeout=new Proxy(window.setTimeout,M);const R={apply:(e,t,r)=>{try{"function"==typeof r[0]&&d.isArray(t)&&t.length===l.length&&d.apply(d.every,l,[(e,r)=>t[r]===e])&&w()&&(t=d.apply(d.filter,t,[e=>"setTimeout"!==e]))}catch(e){}return d.apply(e,t,r)}};window.Array.prototype.filter=new Proxy(window.Array.prototype.filter,R);const Z={apply(e,r,n){const o=d.apply(e,r,n);try{if("string"!=typeof o)return o;const e=e=>d.apply(d.includes,o,[e]),r=()=>e("loader_light")&&e("last_bfa_at")&&e("/report?type=")&&e("as_modal_loaded")&&e("close-error-report")&&e("ECDSA")&&e("P-256"),n=d.apply(d.regexExec,c,[o]);if(n&&r())return n[1];if(!d.apply(d.regexTest,i,[o]))return o;if(e("__as_tag2_done")||e("_as_prehooked")||e("_onload2")||e("_onerror2"))return e("__as_tag2_done")&&e("_as_prehooked")&&e("_onload2")&&e("_onerror2")&&e(\'data-sdk^="pk/"\')?"window.__as_tag2_done=true;void 0;":o;if(e(\'data-sdk^="pk/"\')&&e("/recovery-light.js")&&e("/recovery.js")&&e("__as_cbs")&&e("__as_start_recovery")&&e("AdBlock detected")||r())return t}catch(e){}return o}};window.Array.prototype.join=new Proxy(window.Array.prototype.join,Z)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b4ed30f3ca173de41962087f2389d85c === e) return;
            (() => {
                const e = /adshield|adsentinel/, t = "(function(){})();", r = /^\(\s*\.\.\.\s*([A-Za-z_$][\w$]*)\s*\)\s*=>\s*[A-Za-z_$][\w$]*\s*\.\s*apply\s*\(\s*this\s*,\s*\1\s*\)\s*$/, n = /^function\s*\(\s*\)\s*\{\s*return\s+[A-Za-z_$][\w$]*\s*\.\s*apply\s*\(\s*this\s*,\s*arguments\s*\)\s*;?\s*\}$/, o = /^function\s*\(\s*\)\s*\{\s*for\s*\(\s*var\s+([A-Za-z_$][\w$]*)\s*=\s*arguments\s*\.\s*length\s*,\s*([A-Za-z_$][\w$]*)\s*=\s*new\s+Array\s*\(\s*\1\s*\)[^{}]*\breturn\b[^{}]*\.\s*call\s*\(\s*this\s*,\s*\.\.\.\s*\2\s*\)[^{}]*\}$/, s = (() => {
                    const e = "[A-Za-z_$][\\w$]*", t = "(?:0[xX][a-fA-F0-9]+|[0-9]+)", r = "0(?:[xX]0+)?", n = e => `\\[ \\k<decode> \\( (?<${e}>${t}) \\) \\]`, o = `^function \\( \\) \\{\n            (?:(?:const|let|var)\\s+(?<alias>${e}) = ${e} ; )?for \\( (?:var|let)\\s+(?<size>${e}) =\n            arguments \\[ (?<decode>${e}) \\( (?<lengthKey>${t}) \\) \\] , (?<copy>${e}) = new\\s+Array \\( \\k<size> \\) ,\n            (?<pos>${e}) = ${r} ; \\k<pos> < \\k<size> ; (?:\\k<pos> \\+\\+|\\+\\+ \\k<pos>) \\)\n            (?:\\{ )?\\k<copy> \\[ \\k<pos> \\] = arguments \\[ \\k<pos> \\](?: ;)?(?: \\})?\n            return\\s+(?<test>${e}) \\( (?<handler>${e}) , (?<fn>${e}) \\)\n            \\? \\k<handler> ${n("call")} \\( this , \\.\\.\\. \\k<copy> \\)\n            : \\k<test> \\( \\k<handler> , (?<str>${e}) \\) \\? window ${n("evaluate")} \\( \\k<handler> \\)\n            : \\k<test> \\( \\k<handler> ${n("event")} , \\k<fn> \\)\n            \\? \\k<handler> ${n("listener")} ${n("listenerCall")} \\( \\k<handler> , \\.\\.\\. \\k<copy> \\)\n            : void\\s+${r}(?: ;)? \\}$`;
                    return new RegExp(o.replace(/\s+/g, "\\s*"));
                })(), p = /^(?:\(\)=>\{URL\[(\w+)\(0x[\da-f]+\)\]\(\w+\),\w+\(\w+\(\1\(0x[\da-f]+\)\)\);\}|\(\)=>\w+\(\w+\(\w+\(0x[\da-f]+\)\)\))$/, a = /^(?:application|text)\/javascript(?:;\s*charset=utf-8)?$/, c = /^(?:"use strict"|'use strict');\s*\(\(\)\s*=>\s*\{[\s\S]*\}\)\(\s*\);?\s*$/, i = /^([A-Za-z_$][\w$]*\(\s*\)\s*;)\s*\(async(?:\s+function\s*\(\s*\)|\s*\(\s*\)\s*=>)\s*\{[\s\S]*\}\)\(\s*\);?\s*$/, l = [ "requestAnimationFrame", "requestIdleCallback", "setInterval", "setTimeout" ], y = /html-load\.com|loader\.min\.js|\/recovery(?:-light)?\.js(?:[?#:\s)]|$)|andwonderful\.com\/safe\.min\.js|shieldload\.|:\/\/loader\.|core\.js|\/sdk\.js|\/app\.js|\/main\.js|\/vendor\.js|\/bundle\.js|(?:whoinasmuch|assuredwhoa|contentyet)\.com|\/(?:routes|output|framework|vendors~framework|_vendors-lib\.core|shared)\/.*\.js/, d = {
                    apply: Reflect.apply,
                    construct: Reflect.construct,
                    filter: Array.prototype.filter,
                    every: Array.prototype.every,
                    some: Array.prototype.some,
                    isArray: Array.isArray,
                    defineProperty: Object.defineProperty,
                    getOwnPropertyDescriptor: Object.getOwnPropertyDescriptor,
                    includes: String.prototype.includes,
                    regexTest: RegExp.prototype.test,
                    regexExec: RegExp.prototype.exec,
                    functionToString: Function.prototype.toString,
                    queueMicrotask: window.queueMicrotask
                }, u = new Set, w = () => {
                    const e = Error;
                    let t, r;
                    try {
                        const r = d.getOwnPropertyDescriptor(e, "stackTraceLimit");
                        r?.writable && "number" == typeof r.value && r.value < 50 && (t = r, e.stackTraceLimit = 50);
                    } catch {}
                    try {
                        r = (new e).stack;
                    } catch {
                        return !1;
                    } finally {
                        if (t) try {
                            d.defineProperty(e, "stackTraceLimit", t);
                        } catch {}
                    }
                    return "string" == typeof r && d.apply(d.regexTest, y, [ r ]);
                }, f = /(['"])(?:r|%72)(?:e|%65)(?:c|%63)(?:o|%6[Ff])(?:v|%76)(?:e|%65)(?:r|%72)(?:y|%79)\1/, $ = /(['"])r_\1/, g = /(['"])recovery[\w-]+\1/, h = /(['"])r%5[Ff]\1/, [k, x, _, m] = (() => {
                    const e = "[A-Za-z_$][\\w$]*", t = "(?:0[xX][a-fA-F0-9]+|\\d+)", r = r => `(?=(?:${r} (?<decoder>${e}) \\( ${t} \\))?)`, n = `(?=[A-Za-z_$])\\k<decoder> \\( ${t} \\)`, o = e => `(?:\\. ${e}|\\[ ${n} \\])`, s = e => {
                        const t = `[\\w$-]{${e},8}`;
                        return `(?:"${t}"|'${t}'|${n})`;
                    }, p = s(1), a = s(0), c = `(?:\\[ ${p} , \\k<token> \\] ${o("join")} \\( ${a} \\)|${p} ${o("concat")} \\( \\k<token> \\)|(?:${n}|${e} \\( (?:${n}|"[^"\\\\]{1,12}"|'[^'\\\\]{1,12}') \\)) \\+ \\k<token>)`, i = "(?:\"\\*\"|'\\*')", l = `(?:^|[^\\w$.])if \\( (?<token>${e}) \\) window${r("[^)]{0,200}?[\\[(]")}\n            ${o("postMessage")} \\( ${c} , ${i} \\)`, y = `(?:^|[^\\w$.])(?<ack>${e}) = (?<token>${e}) &&\n            ${r("(?:|[^;]{0,200}?[\\[(]|[^;]{0,200};[^;]{0,200}?[\\[(])")} ${c} ;\n            if \\( \\k<ack> \\) window ${o("postMessage")} \\( \\k<ack> , ${i} \\)`, d = `\\[ ${e} \\( ${t} \\) \\]`, u = `(?<![\\w$.])document (?:\\. currentScript|${d})`, w = (e = "") => `(?:[^;{}${e}]|\\$\\{[^;{}]{0,40}\\}){0,160}?`, f = e => `(?=${w(e)}(?:\\$\\{[^;{}]{0,40}?)?(?<![\\w$.'"])\\k<token>(?![\\w$'"]))`;
                    return [ l, y, `(?:^|[^\\w$.])if \\( (?<token>${e}) \\) window (?<post>\\. postMessage|${d})\n            \\( ${f()}${w()} , ${i} \\) ; else \\{ [^{}]{0,80}?(?<![\\w$.])(?<other>${e}) =\n            [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\n            (?:\\k<other> &&|if \\( \\k<other> \\)) window \\k<post> \\( \\k<other> , ${i} \\)`, `(?:^|[^\\w$.])(?<ack>${e}) = (?<token>${e}) \\?\n            ${f(":")}${w(":")} : [^;{}]{0,200}?${u}[^;{}]{0,200}? ;\n            [^;{}]{0,200}?(?<![\\w$.!])(?:\\k<ack> &&|if \\( \\k<ack> \\))\n            window (?:\\. postMessage|${d}) \\( \\k<ack> , ${i} \\)` ].map((e => new RegExp(e.replace(/\s+/g, "\\s*"))));
                })(), T = /adshield|adsentinel|as_inventory_frame_listener_adder/, b = /(['"])(__[a-zA-Z0-9_-]+_r)_\1/, j = e => {
                    const t = t => d.apply(d.includes, e, [ t ]);
                    if (!t("currentScript") || !t("postMessage")) return null;
                    const r = e => t(`'${e}'`) || t(`"${e}"`);
                    if (d.apply(d.regexTest, T, [ e ]) && d.apply(d.regexTest, f, [ e ])) {
                        if (d.apply(d.regexTest, k, [ e ]) || d.apply(d.regexTest, x, [ e ])) return {
                            attribute: "recovery",
                            joined: !0
                        };
                        if (d.apply(d.regexTest, $, [ e ])) return {
                            attribute: "recovery",
                            joined: !1
                        };
                        if (d.apply(d.regexTest, _, [ e ]) || d.apply(d.regexTest, m, [ e ])) return {
                            attribute: "recovery",
                            joined: !0
                        };
                    }
                    if (d.apply(d.regexTest, T, [ e ]) && d.apply(d.regexTest, g, [ e ]) && d.apply(d.regexTest, h, [ e ]) && d.apply(d.regexTest, m, [ e ])) return {
                        attribute: "recovery",
                        joined: !0
                    };
                    if (r("sentinel_apply")) {
                        const t = d.apply(d.regexExec, b, [ e ]);
                        if (t) {
                            const e = `data-${t[2]}`;
                            return r(e) ? {
                                attribute: e,
                                joined: !1
                            } : null;
                        }
                    }
                    return null;
                };
                let v;
                if (window.TextDecoder) {
                    const e = Object.getPrototypeOf(Uint8Array.prototype), t = d.getOwnPropertyDescriptor(e, Symbol.toStringTag).get, r = d.getOwnPropertyDescriptor(e, "buffer").get, n = d.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, o = d.getOwnPropertyDescriptor(ArrayBuffer.prototype, "resizable")?.get, s = new TextDecoder("utf-8", {
                        fatal: !0
                    }), p = TextDecoder.prototype.decode;
                    v = (e, a = !1) => {
                        try {
                            const c = "Uint8Array" === d.apply(t, e, []);
                            if (!c && !a) return "";
                            const i = c ? d.apply(r, e, []) : e;
                            if (d.apply(n, i, []) > 0 && (!o || !d.apply(o, i, []))) return d.apply(p, s, [ e ]);
                        } catch {}
                        return "";
                    };
                } else v = () => "";
                const A = window.crypto?.subtle;
                if ("function" == typeof A?.digest && window.TextEncoder && window.TextDecoder) {
                    const e = (new TextEncoder).encode(t);
                    A.digest = new Proxy(A.digest, {
                        apply(t, r, n) {
                            try {
                                const [t, o] = n, s = r === A && "SHA-256" === t && j(v(o, !0));
                                s && (s.joined || w()) && (n[1] = e);
                            } catch {}
                            return d.apply(t, r, n);
                        }
                    });
                }
                const P = (e = !1, t = !1) => {
                    const r = {
                        sdkOnly: e,
                        joined: t
                    };
                    return d.apply(d.queueMicrotask, window, [ () => u.delete(r) ]), u.add(r), r;
                }, O = new WeakMap;
                "function" == typeof window.URL?.createObjectURL && (URL.createObjectURL = new Proxy(URL.createObjectURL, {
                    apply(e, t, r) {
                        const n = d.apply(e, t, r), o = O.get(r[0]);
                        return o && (O.delete(r[0]), u.has(o) || P(!0)), n;
                    }
                }));
                const E = (r, n, o, s = !1) => {
                    let p = !1, c = !1, i = !1;
                    try {
                        const [r, o] = n, l = o && "object" == typeof o ? d.getOwnPropertyDescriptor(o, "type")?.value : void 0;
                        if ("string" == typeof l && d.apply(d.regexTest, a, [ l ]) && d.isArray(r)) {
                            const o = 1 === r.length && r[0], a = "string" == typeof o, y = a ? j(o) : !s && 1 === r.length && j(v(o));
                            i = !a && y && y.joined, p = a && "application/javascript;charset=utf-8" === l && !!y;
                            (s ? p : y || d.apply(d.every, r, [ e => "string" == typeof e ]) && d.apply(d.some, r, [ t => d.apply(d.regexTest, e, [ t ]) ])) && (i || w()) && (n[0] = [ p ? " ".repeat(o.length) : t ], 
                            c = !0);
                        }
                    } catch (e) {}
                    const l = d.construct(r, n, o);
                    if (c) try {
                        const e = P(s, i);
                        p && O.set(l, e);
                    } catch (e) {}
                    return l;
                }, D = {
                    construct: E
                };
                window.Blob = new Proxy(window.Blob, D);
                const S = window.HTMLScriptElement, z = window.Element?.prototype.getAttribute, C = (t, r, n) => {
                    if ("string" != typeof r || r.length < 8 || !(t instanceof S)) return null;
                    const o = n && d.apply(d.regexTest, e, [ r ]), s = j(r), p = s?.attribute;
                    if (!o && !p) return null;
                    const a = e => d.apply(z, t, [ e ]), c = a(p || "recovery"), i = a("data-src"), l = a("type"), y = n && "recovery" === p && null === c && null === i;
                    if (!y && (!c || !i) || null !== a("src") || l && "application/javascript" !== l && "text/javascript" !== l) return null;
                    const u = y && s.joined;
                    return u || w() ? {
                        joined: u
                    } : null;
                };
                if (S && z) {
                    for (const e of [ "textContent", "innerText", "text" ]) {
                        let r, n = S.prototype;
                        for (;n && !(r = d.getOwnPropertyDescriptor(n, e)); ) n = Object.getPrototypeOf(n);
                        r?.set && Object.defineProperty("textContent" === e ? n : S.prototype, e, {
                            ...r,
                            set: new Proxy(r.set, {
                                apply(r, n, o) {
                                    const s = C(n, o[0], "textContent" === e);
                                    s && (o[0] = t);
                                    const p = d.apply(r, n, o);
                                    return s && P(!1, s.joined), p;
                                }
                            })
                        });
                    }
                    const e = window.Text && window.CharacterData && d.getOwnPropertyDescriptor(CharacterData.prototype, "data"), r = window.HTMLIFrameElement, n = (n, s = !1) => new Proxy(n, {
                        apply(n, p, a) {
                            if (!(p instanceof S)) {
                                const e = d.apply(n, p, a);
                                return r && e instanceof r && o(p, e), e;
                            }
                            let c, i = !1;
                            const l = s ? a.length : Math.min(1, a.length);
                            for (let r = 0; r < l; r++) {
                                const n = a[r], o = e && n instanceof window.Text, l = o ? d.apply(e.get, n, []) : n;
                                (o || s) && C(p, l, !1) && (o ? (c = l, d.apply(e.set, n, [ t ])) : a[r] = t, i = !0);
                            }
                            if (!i) return d.apply(n, p, a);
                            let y;
                            try {
                                y = d.apply(n, p, a);
                            } catch (t) {
                                throw s || d.apply(e.set, a[0], [ c ]), t;
                            }
                            return P(), y;
                        }
                    }), o = (e, t) => {
                        try {
                            if (e !== (document.documentElement || document.head) || "none" !== t.style.display || "true" !== d.apply(z, t, [ "aria-hidden" ]) || null !== d.apply(z, t, [ "src" ]) || null !== d.apply(z, t, [ "srcdoc" ]) || t.attributes?.length > 2 || !w()) return;
                            const r = t.contentWindow;
                            if (!r || r === window || "function" != typeof r.clearTimeout) return;
                            const o = (e, t, r) => {
                                const n = e[t];
                                d.apply(d.queueMicrotask, window, [ () => {
                                    try {
                                        e[t] === r && (e[t] = n);
                                    } catch {}
                                } ]), e[t] = r;
                            };
                            o(r, "Blob", new Proxy(r.Blob, {
                                construct: (e, t, r) => E(e, t, r, !0)
                            })), o(r, "setTimeout", new Proxy(r.setTimeout, {
                                apply: (e, t, r) => L(e, t, r, !0)
                            })), r.Node?.prototype.appendChild && o(r.Node.prototype, "appendChild", n(r.Node.prototype.appendChild));
                        } catch {}
                    }, s = window.Node?.prototype;
                    "function" == typeof s?.appendChild && (s.appendChild = n(s.appendChild)), "function" == typeof S.prototype.append && (S.prototype.append = n(S.prototype.append, !0));
                }
                const L = (e, t, a, c = !1) => {
                    if (!u.size) return d.apply(e, t, a);
                    const i = u.values().next().value;
                    u.delete(i);
                    try {
                        const [e, t] = a, l = "number" == typeof t, y = l && t >= 4900 && t < 5100, u = l && t >= 5300 && t < 5900, f = u || l && t >= 4100 && t < 4700;
                        if ((u || !c && !i.sdkOnly) && (f || y || l && t >= 3200 && t < 3800)) {
                            const t = "function" == typeof e ? d.apply(d.functionToString, e, []) : "string" == typeof e ? e : "";
                            ((f ? "function" == typeof e && d.apply(d.regexTest, p, [ t ]) : d.apply(d.includes, t, [ "new Error" ])) || !u && "function" == typeof e && (y && (e => {
                                const t = d.apply(d.regexExec, s, [ e ])?.groups;
                                return t && (!t.alias || t.alias === t.decode) && t.fn !== t.str && +t.call == +t.listenerCall && +t.event == +t.listener && 4 === new Set([ +t.lengthKey, +t.call, +t.evaluate, +t.event ]).size;
                            })(t) || d.apply(d.regexTest, r, [ t ]) || d.apply(d.regexTest, n, [ t ]) || d.apply(d.regexTest, o, [ t ]))) && (i.joined && y || w()) && (a[0] = () => {});
                        }
                    } catch (e) {}
                    return d.apply(e, t, a);
                }, M = {
                    apply: L
                };
                window.setTimeout = new Proxy(window.setTimeout, M);
                const R = {
                    apply: (e, t, r) => {
                        try {
                            "function" == typeof r[0] && d.isArray(t) && t.length === l.length && d.apply(d.every, l, [ (e, r) => t[r] === e ]) && w() && (t = d.apply(d.filter, t, [ e => "setTimeout" !== e ]));
                        } catch (e) {}
                        return d.apply(e, t, r);
                    }
                };
                window.Array.prototype.filter = new Proxy(window.Array.prototype.filter, R);
                const Z = {
                    apply(e, r, n) {
                        const o = d.apply(e, r, n);
                        try {
                            if ("string" != typeof o) return o;
                            const e = e => d.apply(d.includes, o, [ e ]), r = () => e("loader_light") && e("last_bfa_at") && e("/report?type=") && e("as_modal_loaded") && e("close-error-report") && e("ECDSA") && e("P-256"), n = d.apply(d.regexExec, i, [ o ]);
                            if (n && r()) return n[1];
                            if (!d.apply(d.regexTest, c, [ o ])) return o;
                            if (e("__as_tag2_done") || e("_as_prehooked") || e("_onload2") || e("_onerror2")) return e("__as_tag2_done") && e("_as_prehooked") && e("_onload2") && e("_onerror2") && e('data-sdk^="pk/"') ? "window.__as_tag2_done=true;void 0;" : o;
                            if (e('data-sdk^="pk/"') && e("/recovery-light.js") && e("/recovery.js") && e("__as_cbs") && e("__as_start_recovery") && e("AdBlock detected") || r()) return t;
                        } catch (e) {}
                        return o;
                    }
                };
                window.Array.prototype.join = new Proxy(window.Array.prototype.join, Z);
            })();
            Object.defineProperty(Window.prototype.toString, "b4ed30f3ca173de41962087f2389d85c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b4ed30f3ca173de41962087f2389d85c" due to: ' + e);
        }
    },
    '(()=>{const e=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");if(!e||"function"!=typeof e.set)return;const t={apply:(e,t,n)=>{if(""!==n[0]||t!==document.head&&t!==document.body)return Reflect.apply(e,t,n)}};Object.defineProperty(Element.prototype,"innerHTML",{...e,set:new Proxy(e.set,t)})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5e69e2a3c1711fb584b74475b50d351c"] === e) return;
            (() => {
                const e = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
                if (!e || "function" != typeof e.set) return;
                const t = {
                    apply: (e, t, r) => {
                        if ("" !== r[0] || t !== document.head && t !== document.body) return Reflect.apply(e, t, r);
                    }
                };
                Object.defineProperty(Element.prototype, "innerHTML", {
                    ...e,
                    set: new Proxy(e.set, t)
                });
            })();
            Object.defineProperty(Window.prototype.toString, "5e69e2a3c1711fb584b74475b50d351c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5e69e2a3c1711fb584b74475b50d351c" due to: ' + e);
        }
    },
    '(()=>{const A={apply:(A,B,Q)=>{try{const A=Q[0];A&&A._uri&&A._uri.startsWith("spotify:ad:")&&A._url&&(A._url="data:video/mp4;base64,AAAAHGZ0eXBNNFYgAAACAGlzb21pc28yYXZjMQAAAAhmcmVlAAAGF21kYXTeBAAAbGliZmFhYyAxLjI4AABCAJMgBDIARwAAArEGBf//rdxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNDIgcjIgOTU2YzhkOCAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMTQgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz02IGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTI1IHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCB2YnZfbWF4cmF0ZT03NjggdmJ2X2J1ZnNpemU9MzAwMCBjcmZfbWF4PTAuMCBuYWxfaHJkPW5vbmUgZmlsbGVyPTAgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAAFZliIQL8mKAAKvMnJycnJycnJycnXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXiEASZACGQAjgCEASZACGQAjgAAAAAdBmjgX4GSAIQBJkAIZACOAAAAAB0GaVAX4GSAhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGagC/AySEASZACGQAjgAAAAAZBmqAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZrAL8DJIQBJkAIZACOAAAAABkGa4C/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmwAvwMkhAEmQAhkAI4AAAAAGQZsgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGbQC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm2AvwMkhAEmQAhkAI4AAAAAGQZuAL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGboC/AySEASZACGQAjgAAAAAZBm8AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZvgL8DJIQBJkAIZACOAAAAABkGaAC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmiAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpAL8DJIQBJkAIZACOAAAAABkGaYC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmoAvwMkhAEmQAhkAI4AAAAAGQZqgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGawC/AySEASZACGQAjgAAAAAZBmuAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZsAL8DJIQBJkAIZACOAAAAABkGbIC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm0AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZtgL8DJIQBJkAIZACOAAAAABkGbgCvAySEASZACGQAjgCEASZACGQAjgAAAAAZBm6AnwMkhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AAAAhubW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAABDcAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAzB0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+kAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAALAAAACQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPpAAAAAAABAAAAAAKobWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAB1MAAAdU5VxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACU21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAhNzdGJsAAAAr3N0c2QAAAAAAAAAAQAAAJ9hdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAALAAkABIAAAASAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAALWF2Y0MBQsAN/+EAFWdCwA3ZAsTsBEAAAPpAADqYA8UKkgEABWjLg8sgAAAAHHV1aWRraEDyXyRPxbo5pRvPAyPzAAAAAAAAABhzdHRzAAAAAAAAAAEAAAAeAAAD6QAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAABAAAAAQAAAIxzdHN6AAAAAAAAAAAAAAAeAAADDwAAAAsAAAALAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAAiHN0Y28AAAAAAAAAHgAAAEYAAANnAAADewAAA5gAAAO0AAADxwAAA+MAAAP2AAAEEgAABCUAAARBAAAEXQAABHAAAASMAAAEnwAABLsAAATOAAAE6gAABQYAAAUZAAAFNQAABUgAAAVkAAAFdwAABZMAAAWmAAAFwgAABd4AAAXxAAAGDQAABGh0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAABDcAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAQkAAADcAABAAAAAAPgbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAykBVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAADi21pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAADT3N0YmwAAABnc3RzZAAAAAAAAAABAAAAV21wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAAM2VzZHMAAAAAA4CAgCIAAgAEgICAFEAVBbjYAAu4AAAADcoFgICAAhGQBoCAgAECAAAAIHN0dHMAAAAAAAAAAgAAADIAAAQAAAAAAQAAAkAAAAFUc3RzYwAAAAAAAAAbAAAAAQAAAAEAAAABAAAAAgAAAAIAAAABAAAAAwAAAAEAAAABAAAABAAAAAIAAAABAAAABgAAAAEAAAABAAAABwAAAAIAAAABAAAACAAAAAEAAAABAAAACQAAAAIAAAABAAAACgAAAAEAAAABAAAACwAAAAIAAAABAAAADQAAAAEAAAABAAAADgAAAAIAAAABAAAADwAAAAEAAAABAAAAEAAAAAIAAAABAAAAEQAAAAEAAAABAAAAEgAAAAIAAAABAAAAFAAAAAEAAAABAAAAFQAAAAIAAAABAAAAFgAAAAEAAAABAAAAFwAAAAIAAAABAAAAGAAAAAEAAAABAAAAGQAAAAIAAAABAAAAGgAAAAEAAAABAAAAGwAAAAIAAAABAAAAHQAAAAEAAAABAAAAHgAAAAIAAAABAAAAHwAAAAQAAAABAAAA4HN0c3oAAAAAAAAAAAAAADMAAAAaAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAACMc3RjbwAAAAAAAAAfAAAALAAAA1UAAANyAAADhgAAA6IAAAO+AAAD0QAAA+0AAAQAAAAEHAAABC8AAARLAAAEZwAABHoAAASWAAAEqQAABMUAAATYAAAE9AAABRAAAAUjAAAFPwAABVIAAAVuAAAFgQAABZ0AAAWwAAAFzAAABegAAAX7AAAGFwAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNTUuMzMuMTAw")}catch(A){}return Reflect.apply(A,B,Q)}},B={apply:(B,Q,X)=>{try{const B=X[0]?.toString?.();B?.includes("this._getCacheKey")&&(X[0]=new Proxy(X[0],A))}catch(A){}return Reflect.apply(B,Q,X)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,B)})();': () => {
        try {
            const A = "done";
            if (Window.prototype.toString["03d84ff2ff86b8c8fdacb1bde4ca448a"] === A) return;
            (() => {
                const A = {
                    apply: (A, B, Q) => {
                        try {
                            const A = Q[0];
                            A && A._uri && A._uri.startsWith("spotify:ad:") && A._url && (A._url = "data:video/mp4;base64,AAAAHGZ0eXBNNFYgAAACAGlzb21pc28yYXZjMQAAAAhmcmVlAAAGF21kYXTeBAAAbGliZmFhYyAxLjI4AABCAJMgBDIARwAAArEGBf//rdxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNDIgcjIgOTU2YzhkOCAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMTQgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz02IGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTI1IHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCB2YnZfbWF4cmF0ZT03NjggdmJ2X2J1ZnNpemU9MzAwMCBjcmZfbWF4PTAuMCBuYWxfaHJkPW5vbmUgZmlsbGVyPTAgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAAFZliIQL8mKAAKvMnJycnJycnJycnXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXiEASZACGQAjgCEASZACGQAjgAAAAAdBmjgX4GSAIQBJkAIZACOAAAAAB0GaVAX4GSAhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGagC/AySEASZACGQAjgAAAAAZBmqAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZrAL8DJIQBJkAIZACOAAAAABkGa4C/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmwAvwMkhAEmQAhkAI4AAAAAGQZsgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGbQC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm2AvwMkhAEmQAhkAI4AAAAAGQZuAL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGboC/AySEASZACGQAjgAAAAAZBm8AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZvgL8DJIQBJkAIZACOAAAAABkGaAC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmiAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpAL8DJIQBJkAIZACOAAAAABkGaYC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmoAvwMkhAEmQAhkAI4AAAAAGQZqgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGawC/AySEASZACGQAjgAAAAAZBmuAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZsAL8DJIQBJkAIZACOAAAAABkGbIC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm0AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZtgL8DJIQBJkAIZACOAAAAABkGbgCvAySEASZACGQAjgCEASZACGQAjgAAAAAZBm6AnwMkhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AAAAhubW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAABDcAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAzB0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+kAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAALAAAACQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPpAAAAAAABAAAAAAKobWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAB1MAAAdU5VxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACU21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAhNzdGJsAAAAr3N0c2QAAAAAAAAAAQAAAJ9hdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAALAAkABIAAAASAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAALWF2Y0MBQsAN/+EAFWdCwA3ZAsTsBEAAAPpAADqYA8UKkgEABWjLg8sgAAAAHHV1aWRraEDyXyRPxbo5pRvPAyPzAAAAAAAAABhzdHRzAAAAAAAAAAEAAAAeAAAD6QAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAABAAAAAQAAAIxzdHN6AAAAAAAAAAAAAAAeAAADDwAAAAsAAAALAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAAiHN0Y28AAAAAAAAAHgAAAEYAAANnAAADewAAA5gAAAO0AAADxwAAA+MAAAP2AAAEEgAABCUAAARBAAAEXQAABHAAAASMAAAEnwAABLsAAATOAAAE6gAABQYAAAUZAAAFNQAABUgAAAVkAAAFdwAABZMAAAWmAAAFwgAABd4AAAXxAAAGDQAABGh0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAABDcAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAQkAAADcAABAAAAAAPgbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAykBVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAADi21pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAADT3N0YmwAAABnc3RzZAAAAAAAAAABAAAAV21wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAAM2VzZHMAAAAAA4CAgCIAAgAEgICAFEAVBbjYAAu4AAAADcoFgICAAhGQBoCAgAECAAAAIHN0dHMAAAAAAAAAAgAAADIAAAQAAAAAAQAAAkAAAAFUc3RzYwAAAAAAAAAbAAAAAQAAAAEAAAABAAAAAgAAAAIAAAABAAAAAwAAAAEAAAABAAAABAAAAAIAAAABAAAABgAAAAEAAAABAAAABwAAAAIAAAABAAAACAAAAAEAAAABAAAACQAAAAIAAAABAAAACgAAAAEAAAABAAAACwAAAAIAAAABAAAADQAAAAEAAAABAAAADgAAAAIAAAABAAAADwAAAAEAAAABAAAAEAAAAAIAAAABAAAAEQAAAAEAAAABAAAAEgAAAAIAAAABAAAAFAAAAAEAAAABAAAAFQAAAAIAAAABAAAAFgAAAAEAAAABAAAAFwAAAAIAAAABAAAAGAAAAAEAAAABAAAAGQAAAAIAAAABAAAAGgAAAAEAAAABAAAAGwAAAAIAAAABAAAAHQAAAAEAAAABAAAAHgAAAAIAAAABAAAAHwAAAAQAAAABAAAA4HN0c3oAAAAAAAAAAAAAADMAAAAaAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAACMc3RjbwAAAAAAAAAfAAAALAAAA1UAAANyAAADhgAAA6IAAAO+AAAD0QAAA+0AAAQAAAAEHAAABC8AAARLAAAEZwAABHoAAASWAAAEqQAABMUAAATYAAAE9AAABRAAAAUjAAAFPwAABVIAAAVuAAAFgQAABZ0AAAWwAAAFzAAABegAAAX7AAAGFwAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNTUuMzMuMTAw");
                        } catch (A) {}
                        return Reflect.apply(A, B, Q);
                    }
                }, B = {
                    apply: (B, Q, X) => {
                        try {
                            const B = X[0]?.toString?.();
                            B?.includes("this._getCacheKey") && (X[0] = new Proxy(X[0], A));
                        } catch (A) {}
                        return Reflect.apply(B, Q, X);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, B);
            })();
            Object.defineProperty(Window.prototype.toString, "03d84ff2ff86b8c8fdacb1bde4ca448a", {
                value: A,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (A) {
            console.error('Error executing AG js rule with uniqueId "03d84ff2ff86b8c8fdacb1bde4ca448a" due to: ' + A);
        }
    },
    '(()=>{const t={apply:(t,o,n)=>{const e=n[0];return"function"==typeof e&&e.toString().includes("onAbnormalityDetected")&&(n[0]=function(){}),Reflect.apply(t,o,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b149f5f8f73c8f7b2b21d20e1538bea4 === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const n = o[0];
                        return "function" == typeof n && n.toString().includes("onAbnormalityDetected") && (o[0] = function() {}), 
                        Reflect.apply(e, t, o);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, e);
            })();
            Object.defineProperty(Window.prototype.toString, "b149f5f8f73c8f7b2b21d20e1538bea4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b149f5f8f73c8f7b2b21d20e1538bea4" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,n)=>{const o=Reflect.apply(e,t,n);try{o instanceof HTMLIFrameElement&&"about:blank"===o.src&&o.contentWindow&&(o.contentWindow.fetch=window.fetch,o.contentWindow.Request=window.Request)}catch(e){}return o}};Node.prototype.appendChild=new Proxy(Node.prototype.appendChild,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b2938935474adeb9fa9f991bc00ad666 === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const n = Reflect.apply(e, t, o);
                        try {
                            n instanceof HTMLIFrameElement && "about:blank" === n.src && n.contentWindow && (n.contentWindow.fetch = window.fetch, 
                            n.contentWindow.Request = window.Request);
                        } catch (e) {}
                        return n;
                    }
                };
                Node.prototype.appendChild = new Proxy(Node.prototype.appendChild, e);
            })();
            Object.defineProperty(Window.prototype.toString, "b2938935474adeb9fa9f991bc00ad666", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b2938935474adeb9fa9f991bc00ad666" due to: ' + e);
        }
    },
    '(()=>{let t=document.location.href,e=[],n=[],o="",r=!1;const i=Array.prototype.push,a={apply:(t,o,a)=>(window.yt?.config_?.EXPERIMENT_FLAGS?.html5_enable_ssap_entity_id&&a[0]&&a[0]!==window&&"number"==typeof a[0].start&&a[0].end&&"ssap"===a[0].namespace&&a[0].id&&(r||0!==a[0]?.start||n.includes(a[0].id)||(e.length=0,n.length=0,r=!0,i.call(e,a[0]),i.call(n,a[0].id)),r&&0!==a[0]?.start&&!n.includes(a[0].id)&&(i.call(e,a[0]),i.call(n,a[0].id))),Reflect.apply(t,o,a))};window.Array.prototype.push=new Proxy(window.Array.prototype.push,a),document.addEventListener("DOMContentLoaded",(function(){if(!window.yt?.config_?.EXPERIMENT_FLAGS?.html5_enable_ssap_entity_id)return;const i=()=>{const t=document.querySelector("video");if(t&&e.length){const i=Math.round(t.duration),a=Math.round(e.at(-1).end/1e3),c=n.join(",");if(!1===t.loop&&o!==c&&i&&i===a){const n=e.at(-1).start/1e3;t.currentTime<n&&(t.currentTime=n,r=!1,o=c)}else if(!0===t.loop&&i&&i===a){const n=e.at(-1).start/1e3;t.currentTime<n&&(t.currentTime=n,r=!1,o=c)}}};i();new MutationObserver((()=>{t!==document.location.href&&(t=document.location.href,e.length=0,n.length=0,r=!1),i()})).observe(document,{childList:!0,subtree:!0})}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ae4fa77cc5169989696ccbb4288099b4 === e) return;
            (() => {
                let e = document.location.href, t = [], n = [], o = "", r = !1;
                const c = Array.prototype.push, i = {
                    apply: (e, o, i) => (window.yt?.config_?.EXPERIMENT_FLAGS?.html5_enable_ssap_entity_id && i[0] && i[0] !== window && "number" == typeof i[0].start && i[0].end && "ssap" === i[0].namespace && i[0].id && (r || 0 !== i[0]?.start || n.includes(i[0].id) || (t.length = 0, 
                    n.length = 0, r = !0, c.call(t, i[0]), c.call(n, i[0].id)), r && 0 !== i[0]?.start && !n.includes(i[0].id) && (c.call(t, i[0]), 
                    c.call(n, i[0].id))), Reflect.apply(e, o, i))
                };
                window.Array.prototype.push = new Proxy(window.Array.prototype.push, i), document.addEventListener("DOMContentLoaded", (function() {
                    if (!window.yt?.config_?.EXPERIMENT_FLAGS?.html5_enable_ssap_entity_id) return;
                    const c = () => {
                        const e = document.querySelector("video");
                        if (e && t.length) {
                            const c = Math.round(e.duration), i = Math.round(t.at(-1).end / 1e3), a = n.join(",");
                            if (!1 === e.loop && o !== a && c && c === i) {
                                const n = t.at(-1).start / 1e3;
                                e.currentTime < n && (e.currentTime = n, r = !1, o = a);
                            } else if (!0 === e.loop && c && c === i) {
                                const n = t.at(-1).start / 1e3;
                                e.currentTime < n && (e.currentTime = n, r = !1, o = a);
                            }
                        }
                    };
                    c();
                    new MutationObserver((() => {
                        e !== document.location.href && (e = document.location.href, t.length = 0, n.length = 0, 
                        r = !1), c();
                    })).observe(document, {
                        childList: !0,
                        subtree: !0
                    });
                }));
            })();
            Object.defineProperty(Window.prototype.toString, "ae4fa77cc5169989696ccbb4288099b4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ae4fa77cc5169989696ccbb4288099b4" due to: ' + e);
        }
    },
    '(()=>{const e=["param_first","param_second","pyv","client_screen","ad_type"];(()=>{const t="pyv",a="param_first",n="param_second",c="client_screen",o="ad_type",r="none",l="eAFgAQ",i="8AUB",y="YAHI",s="CHANNEL",p=e[0]??r;let u=p,d=null,b=!1;const f=()=>location.href.includes("/shorts/")||location.href.includes("youtube.com/tv"),m=Object.getOwnPropertyDescriptor(Document.prototype,"visibilityState"),C=()=>{try{Object.defineProperty(document,"visibilityState",{get:()=>"visible",configurable:!0})}catch(e){}},x=window.JSON.stringify,R=e=>{u=e};(()=>{try{const e=Object.getOwnPropertyDescriptor(window.JSON,"parse");return!!e&&e.writable}catch(e){return!1}})()||((()=>{const e={apply:(e,t,a)=>{try{const e=t;e?.includes(\'"minimumPlaybackRate":100,"maximumPlaybackRate":100\')&&(t=e.replace(\'"minimumPlaybackRate":100,"maximumPlaybackRate":100\',\'"minimumPlaybackRate":25,"maximumPlaybackRate":200\'))}catch(e){}return Reflect.apply(e,t,a)}};window.String.prototype.replace=new Proxy(window.String.prototype.replace,e)})(),R(c));const k=e=>{(e.playbackContext||e.playerRequest)&&delete e.context?.client?.configInfo?.appInstallData},P=e=>{e.context.client.clientScreen!==s&&(b=!0,e.context.client.clientScreen=s)},w=(e,f,x)=>{try{if(!e?.context?.client||!f||"object"!=typeof f||!x)return;if("vis"in f||"lactMilliseconds"in f)return;const w=document.getElementById("movie_player")?.getPlayerResponse?.()?.playabilityStatus?.status;"CONTENT_CHECK_REQUIRED"!==w&&"1"!==new URLSearchParams(location.search).get("rco")||(e.racyCheckOk=!0,e.playerRequest&&(e.playerRequest.racyCheckOk=!0)),(e=>{const t=e?.videoId||e?.playerRequest?.videoId;t&&(d&&d!==t&&(R(p),b=!1),d=t)})(e),x=u,((e,t)=>{const a=[e,e.playerRequest,t];e.context.client.clientScreen===s&&a.some(e=>e?.params===i)&&(b=!0);for(const e of a)e?.params!==l&&e?.params!==i||delete e.params;const n=t.adPlaybackContext;!0===n?.pyv&&delete n.pyv,"AD_TYPE_INSTREAM"===n?.adType&&delete n.adType,n&&0===Object.keys(n).length&&delete t.adPlaybackContext})(e,f);const g=e.context.client.clientScreen!==s||b;if(("LOGIN_REQUIRED"===w||"CONTENT_CHECK_REQUIRED"===w&&!e?.racyCheckOk)&&(x=r),x===a&&g&&!e.params?.startsWith(y))return e.params=l,f.params=l,e.playerRequest&&e.playerRequest.params!==l&&(e.playerRequest.params=l),e.playbackContext&&e.playbackContext.params!==l&&(e.playbackContext.params=l),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===n&&g&&!e.params?.startsWith(y))return f.params=i,e.params!==i&&(e.params=i),e.playerRequest&&e.playerRequest.params!==i&&(e.playerRequest.params=i),e.playbackContext&&e.playbackContext.params!==i&&(e.playbackContext.params=i),e.playlistId||P(e),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===t&&g&&!f.params?.startsWith(l)&&!f.params?.startsWith(i))return f.adPlaybackContext={...f.adPlaybackContext,pyv:!0},f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),void k(e);if(x===c&&"WEB"===e.context?.client?.clientName)return P(e),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===o)return f.adPlaybackContext={...f.adPlaybackContext,adType:"AD_TYPE_INSTREAM"},f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===r)return void(()=>{try{Object.defineProperty(document,"visibilityState",m)}catch(e){}})()}catch(e){}},g=["playerErrorMessageRenderer","UNPLAYABLE"],S={apply:(t,n,c)=>{if(f()||u===r)return Reflect.apply(t,n,c);let l;try{if(l=Reflect.apply(t,n,c),!l.responseContext&&!l.playabilityStatus)return l;const i=x(l);return g.some(e=>i.includes(e))&&!i.includes("CONTENT_CHECK_REQUIRED")?(R((()=>{const t=e.indexOf(u);return t<0?r:e[t+1]??r})()),l):(u===a&&l.playerConfig?.audioConfig?.muteOnStart&&(location.href.includes("/watch")||l.cards&&!l.playabilityStatus?.miniplayer)&&(delete l.playerConfig.audioConfig.muteOnStart,l.messages?.[0]?.youThereRenderer&&delete l.messages[0].youThereRenderer),u===o&&l.playerConfig?.granularVariableSpeedConfig&&(l.playerConfig.granularVariableSpeedConfig.maximumPlaybackRate=200,l.playerConfig.granularVariableSpeedConfig.minimumPlaybackRate=25),l)}catch(e){}return Reflect.apply(t,n,c)}};window.JSON.parse=new Proxy(window.JSON.parse,S);const E={apply:(e,t,a)=>{if(f())return Reflect.apply(e,t,a);try{let n=a[0];if(n&&(n.includes(\'"contentPlaybackContext"\')||n.includes(\'"adSignalsInfo"\'))){const c=JSON.parse(n);if(!c.context?.client)return Reflect.apply(e,t,a);c.playbackContext&&w(c,c.playbackContext,u),c.playerRequest&&w(c,c.playerRequest.playbackContext,u),n=x(c),a[0]=n}}catch(e){}return Reflect.apply(e,t,a)}};window.TextEncoder.prototype.encode=new Proxy(window.TextEncoder.prototype.encode,E);const h={apply:(e,t,a)=>{if(f())return Reflect.apply(e,t,a);try{const n=a[0];if(!n?.context?.client)return Reflect.apply(e,t,a);for(const e of [n.playbackContext,n.playerRequest?.playbackContext]){const t=e?.adPlaybackContext;!e||t&&!0!==t.pyv&&"AD_TYPE_INSTREAM"!==t.adType||w(n,e,u)}a[0]=n}catch(e){}return Reflect.apply(e,t,a)}};window.JSON.stringify=new Proxy(window.JSON.stringify,h);const O={construct:(e,t,a)=>{try{const n=t[0];let c=t[1]?.body;if(!n?.includes("youtubei")||f()||!c)return Reflect.construct(e,t,a);if(c.includes(\'"contentPlaybackContext"\')||c.includes(\'"adSignalsInfo"\')){const n=JSON.parse(c);if(!n.context?.client)return Reflect.construct(e,t,a);n.playbackContext&&w(n,n.playbackContext,u),n.playerRequest&&w(n,n.playerRequest.playbackContext,u),c=x(n),t[1].body=c}}catch(e){}return Reflect.construct(e,t,a)}};window.Request=new Proxy(window.Request,O)})()})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["75f74dcea0215b1be95bd31d5cdfcd1f"] === e) return;
            (() => {
                const e = [ "param_first", "param_second", "pyv", "client_screen", "ad_type" ];
                (() => {
                    const t = "param_first", a = "client_screen", n = "ad_type", c = "none", o = "eAFgAQ", r = "8AUB", l = "YAHI", i = "CHANNEL", y = e[0] ?? c;
                    let s = y, p = null, d = !1;
                    const u = () => location.href.includes("/shorts/") || location.href.includes("youtube.com/tv"), b = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState"), f = () => {
                        try {
                            Object.defineProperty(document, "visibilityState", {
                                get: () => "visible",
                                configurable: !0
                            });
                        } catch (e) {}
                    }, m = window.JSON.stringify, x = e => {
                        s = e;
                    };
                    (() => {
                        try {
                            const e = Object.getOwnPropertyDescriptor(window.JSON, "parse");
                            return !!e && e.writable;
                        } catch (e) {
                            return !1;
                        }
                    })() || ((() => {
                        const e = {
                            apply: (e, t, a) => {
                                try {
                                    const e = t;
                                    e?.includes('"minimumPlaybackRate":100,"maximumPlaybackRate":100') && (t = e.replace('"minimumPlaybackRate":100,"maximumPlaybackRate":100', '"minimumPlaybackRate":25,"maximumPlaybackRate":200'));
                                } catch (e) {}
                                return Reflect.apply(e, t, a);
                            }
                        };
                        window.String.prototype.replace = new Proxy(window.String.prototype.replace, e);
                    })(), x(a));
                    const C = e => {
                        (e.playbackContext || e.playerRequest) && delete e.context?.client?.configInfo?.appInstallData;
                    }, R = e => {
                        e.context.client.clientScreen !== i && (d = !0, e.context.client.clientScreen = i);
                    }, k = (e, u, m) => {
                        try {
                            if (!e?.context?.client || !u || "object" != typeof u || !m) return;
                            if ("vis" in u || "lactMilliseconds" in u) return;
                            const k = document.getElementById("movie_player")?.getPlayerResponse?.()?.playabilityStatus?.status;
                            "CONTENT_CHECK_REQUIRED" !== k && "1" !== new URLSearchParams(location.search).get("rco") || (e.racyCheckOk = !0, 
                            e.playerRequest && (e.playerRequest.racyCheckOk = !0)), (e => {
                                const t = e?.videoId || e?.playerRequest?.videoId;
                                t && (p && p !== t && (x(y), d = !1), p = t);
                            })(e), m = s, ((e, t) => {
                                const a = [ e, e.playerRequest, t ];
                                e.context.client.clientScreen === i && a.some((e => e?.params === r)) && (d = !0);
                                for (const e of a) e?.params !== o && e?.params !== r || delete e.params;
                                const n = t.adPlaybackContext;
                                !0 === n?.pyv && delete n.pyv, "AD_TYPE_INSTREAM" === n?.adType && delete n.adType, 
                                n && 0 === Object.keys(n).length && delete t.adPlaybackContext;
                            })(e, u);
                            const P = e.context.client.clientScreen !== i || d;
                            if (("LOGIN_REQUIRED" === k || "CONTENT_CHECK_REQUIRED" === k && !e?.racyCheckOk) && (m = c), 
                            m === t && P && !e.params?.startsWith(l)) return e.params = o, u.params = o, e.playerRequest && e.playerRequest.params !== o && (e.playerRequest.params = o), 
                            e.playbackContext && e.playbackContext.params !== o && (e.playbackContext.params = o), 
                            u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            f(), void C(e);
                            if ("param_second" === m && P && !e.params?.startsWith(l)) return u.params = r, 
                            e.params !== r && (e.params = r), e.playerRequest && e.playerRequest.params !== r && (e.playerRequest.params = r), 
                            e.playbackContext && e.playbackContext.params !== r && (e.playbackContext.params = r), 
                            e.playlistId || R(e), u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            f(), void C(e);
                            if ("pyv" === m && P && !u.params?.startsWith(o) && !u.params?.startsWith(r)) return u.adPlaybackContext = {
                                ...u.adPlaybackContext,
                                pyv: !0
                            }, u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            void C(e);
                            if (m === a && "WEB" === e.context?.client?.clientName) return R(e), u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            f(), void C(e);
                            if (m === n) return u.adPlaybackContext = {
                                ...u.adPlaybackContext,
                                adType: "AD_TYPE_INSTREAM"
                            }, u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            f(), void C(e);
                            if (m === c) return void (() => {
                                try {
                                    Object.defineProperty(document, "visibilityState", b);
                                } catch (e) {}
                            })();
                        } catch (e) {}
                    }, P = [ "playerErrorMessageRenderer", "UNPLAYABLE" ], w = {
                        apply: (a, o, r) => {
                            if (u() || s === c) return Reflect.apply(a, o, r);
                            let l;
                            try {
                                if (l = Reflect.apply(a, o, r), !l.responseContext && !l.playabilityStatus) return l;
                                const i = m(l);
                                return P.some((e => i.includes(e))) && !i.includes("CONTENT_CHECK_REQUIRED") ? (x((() => {
                                    const t = e.indexOf(s);
                                    return t < 0 ? c : e[t + 1] ?? c;
                                })()), l) : (s === t && l.playerConfig?.audioConfig?.muteOnStart && (location.href.includes("/watch") || l.cards && !l.playabilityStatus?.miniplayer) && (delete l.playerConfig.audioConfig.muteOnStart, 
                                l.messages?.[0]?.youThereRenderer && delete l.messages[0].youThereRenderer), s === n && l.playerConfig?.granularVariableSpeedConfig && (l.playerConfig.granularVariableSpeedConfig.maximumPlaybackRate = 200, 
                                l.playerConfig.granularVariableSpeedConfig.minimumPlaybackRate = 25), l);
                            } catch (e) {}
                            return Reflect.apply(a, o, r);
                        }
                    };
                    window.JSON.parse = new Proxy(window.JSON.parse, w);
                    const g = {
                        apply: (e, t, a) => {
                            if (u()) return Reflect.apply(e, t, a);
                            try {
                                let n = a[0];
                                if (n && (n.includes('"contentPlaybackContext"') || n.includes('"adSignalsInfo"'))) {
                                    const c = JSON.parse(n);
                                    if (!c.context?.client) return Reflect.apply(e, t, a);
                                    c.playbackContext && k(c, c.playbackContext, s), c.playerRequest && k(c, c.playerRequest.playbackContext, s), 
                                    n = m(c), a[0] = n;
                                }
                            } catch (e) {}
                            return Reflect.apply(e, t, a);
                        }
                    };
                    window.TextEncoder.prototype.encode = new Proxy(window.TextEncoder.prototype.encode, g);
                    const S = {
                        apply: (e, t, a) => {
                            if (u()) return Reflect.apply(e, t, a);
                            try {
                                const n = a[0];
                                if (!n?.context?.client) return Reflect.apply(e, t, a);
                                for (const e of [ n.playbackContext, n.playerRequest?.playbackContext ]) {
                                    const t = e?.adPlaybackContext;
                                    !e || t && !0 !== t.pyv && "AD_TYPE_INSTREAM" !== t.adType || k(n, e, s);
                                }
                                a[0] = n;
                            } catch (e) {}
                            return Reflect.apply(e, t, a);
                        }
                    };
                    window.JSON.stringify = new Proxy(window.JSON.stringify, S);
                    const h = {
                        construct: (e, t, a) => {
                            try {
                                const n = t[0];
                                let c = t[1]?.body;
                                if (!n?.includes("youtubei") || u() || !c) return Reflect.construct(e, t, a);
                                if (c.includes('"contentPlaybackContext"') || c.includes('"adSignalsInfo"')) {
                                    const n = JSON.parse(c);
                                    if (!n.context?.client) return Reflect.construct(e, t, a);
                                    n.playbackContext && k(n, n.playbackContext, s), n.playerRequest && k(n, n.playerRequest.playbackContext, s), 
                                    c = m(n), t[1].body = c;
                                }
                            } catch (e) {}
                            return Reflect.construct(e, t, a);
                        }
                    };
                    window.Request = new Proxy(window.Request, h);
                })();
            })();
            Object.defineProperty(Window.prototype.toString, "75f74dcea0215b1be95bd31d5cdfcd1f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "75f74dcea0215b1be95bd31d5cdfcd1f" due to: ' + e);
        }
    },
    '(()=>{const t=["param_first","param_second","pyv","client_screen","ad_type"];(()=>{const e="movie_player",a="ytd-watch-flexy[player-unavailable]",n=`#${e} > .ytp-error`,r="yt-playability-error-supported-renderers#error-screen:has(>*)",o=\'yt-playability-error-supported-renderers#error-screen a[href^="//support.google.com/youtube/answer/2802245"]\',c="LOGIN_REQUIRED",l="CONTENT_CHECK_REQUIRED",s="pyv",i="param_first",y="param_second",p="client_screen",d="ad_type",u="none",b="eAFgAQ",m="8AUB",f="YAHI",x="CHANNEL",C=t[0]??u;let P=C,k=null,v=!1;const S=new Set,h=()=>location.pathname.startsWith("/embed/"),R=(t,{videoId:e,timeInSeconds:a})=>{if(t&&"function"==typeof t.loadVideoById)try{t.loadVideoById(e,a)}catch(t){}},g=()=>{let t=null,e=null,a=0;return(n,r)=>{try{return!!n&&(!!r&&(t===r&&e===n?a++:(t=r,e=n,a=1),a>=2&&(a=0,!0)))}catch(t){return!1}}};let I=g();const q=t=>{P=t},w=t=>{const e=t?.videoId||t?.playerRequest?.videoId;e&&(k!==e&&(q(C),v=!1,I=g(),S.clear()),k=e)},_=Object.getOwnPropertyDescriptor(Document.prototype,"visibilityState"),E=()=>{try{Object.defineProperty(document,"visibilityState",{get:()=>"visible",configurable:!0})}catch(t){}},D=t=>{"none"===t?.style.getPropertyValue("display")&&"important"===t.style.getPropertyPriority("display")&&(t.style.removeProperty("display"),t.style.length||t.removeAttribute("style"))},A=t=>{(t.playbackContext||t.playerRequest)&&delete t.context?.client?.configInfo?.appInstallData},O=t=>{t.context.client.clientScreen!==x&&(v=!0,t.context.client.clientScreen=x)},M=(t,a,n)=>{try{if(!t?.context?.client||!a||"object"!=typeof a||!n)return;if("vis"in a||"lactMilliseconds"in a)return;const r=document.getElementById(e)?.getPlayerResponse?.()?.playabilityStatus?.status;r!==l&&"1"!==new URLSearchParams(location.search).get("rco")||(t.racyCheckOk=!0,t.playerRequest&&(t.playerRequest.racyCheckOk=!0)),w(t),n=P,((t,e)=>{const a=[t,t.playerRequest,e];t.context.client.clientScreen===x&&a.some(t=>t?.params===m)&&(v=!0);for(const t of a)t?.params!==b&&t?.params!==m||delete t.params;const n=e.adPlaybackContext;!0===n?.pyv&&delete n.pyv,"AD_TYPE_INSTREAM"===n?.adType&&delete n.adType,n&&0===Object.keys(n).length&&delete e.adPlaybackContext})(t,a);const o=t.context.client.clientScreen!==x||v;if(n===i&&o&&!t.params?.startsWith(f))return t.params=b,a.params=b,t.playerRequest&&t.playerRequest.params!==b&&(t.playerRequest.params=b),t.playbackContext&&t.playbackContext.params!==b&&(t.playbackContext.params=b),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),E(),void A(t);if(n===y&&o&&!t.params?.startsWith(f))return a.params=m,t.params!==m&&(t.params=m),t.playerRequest&&t.playerRequest.params!==m&&(t.playerRequest.params=m),t.playbackContext&&t.playbackContext.params!==m&&(t.playbackContext.params=m),t.playlistId||O(t),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),E(),void A(t);if(n===s&&o&&!a.params?.startsWith(b)&&!a.params?.startsWith(m))return a.adPlaybackContext={...a.adPlaybackContext,pyv:!0},a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),E(),void A(t);if(n===p&&"WEB"===t.context?.client?.clientName)return O(t),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),E(),void A(t);if(n===d)return a.adPlaybackContext={...a.adPlaybackContext,adType:"AD_TYPE_INSTREAM"},a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),E(),void A(t);if(n===u)return void(()=>{try{Object.defineProperty(document,"visibilityState",_)}catch(t){}})()}catch(t){}},j={apply:(t,e,a)=>{try{let n=a[0];if(!n||location.href.includes("youtube.com/tv"))return Reflect.apply(t,e,a);const r=Array.isArray(n),o=r?n[0]:n;if("string"!=typeof o)return Reflect.apply(t,e,a);if(!o.includes(\'"contentPlaybackContext"\')&&!o.includes(\'"adSignalsInfo"\'))return Reflect.apply(t,e,a);const c=JSON.parse(o);if(!c.context?.client)return Reflect.apply(t,e,a);c.playbackContext&&M(c,c.playbackContext,P),c.playerRequest&&M(c,c.playerRequest.playbackContext,P);const l=JSON.stringify(c);r?a[0][0]=l:a[0]=l}catch(t){}return Reflect.apply(t,e,a)}};window.XMLHttpRequest.prototype.send=new Proxy(window.XMLHttpRequest.prototype.send,j);const N=document.documentElement,T=(e,a)=>{if(P===u){const{videoId:t}=a;if(!t||S.has(t))return;return S.add(t),void R(e,a)}const n=(()=>{const e=t.indexOf(P);return e<0?u:t[e+1]??u})();I(n,a.videoId)&&q(n),R(e,a)};new MutationObserver(()=>{const t=document.getElementById(e),s=(t=>new URLSearchParams(location.search).get("v")||(h()?location.pathname.split("/")[2]:null)||t?.getVideoData?.()?.video_id)(t);if(!s)return;w({videoId:s});const i=t?.getPlayerResponse?.();((t,e)=>{const n=document.querySelector(r),s=document.querySelector("yt-playability-error-supported-renderers.ytdMiniplayerPlayerContainerPlayabilityError:has(>*)"),i=document.querySelector(a),y=document.querySelector(o);if(t&&!y)e?.playabilityStatus?.status===c||e?.playabilityStatus?.status===l?(D(n),D(s)):(i||s)&&(n?.style.setProperty("display","none","important"),s?.style.setProperty("display","none","important"),i?.removeAttribute("player-unavailable"))})(t,i),((t,e)=>{const s=document.querySelector(n),i=document.querySelector(r),y=document.querySelector(a),p=document.querySelector(o);if(!t||p)return!1;if(e?.playabilityStatus?.status===c||e?.playabilityStatus?.status===l)return!1;const d=t.getVideoData?.();return(i||y||s)&&null!=d?.errorCode})(t,i)&&(h()&&!i||P===u&&S.has(s)||T(t,((t,e)=>{const a=new URLSearchParams(location.search).get("t"),n=t?.getVideoData?.()?.video_id,r=a??(n===e?t?.getCurrentTime?.():0);return{videoId:e,timeInSeconds:parseInt(r,10)||0}})(t,s)))}).observe(N,{attributes:!0,childList:!0,subtree:!0})})()})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.da61a3dc8f0899ef218c9c765e36c38b === t) return;
            (() => {
                const t = [ "param_first", "param_second", "pyv", "client_screen", "ad_type" ];
                (() => {
                    const e = "movie_player", a = "ytd-watch-flexy[player-unavailable]", n = `#${e} > .ytp-error`, r = "yt-playability-error-supported-renderers#error-screen:has(>*)", o = 'yt-playability-error-supported-renderers#error-screen a[href^="//support.google.com/youtube/answer/2802245"]', c = "LOGIN_REQUIRED", l = "CONTENT_CHECK_REQUIRED", i = "none", s = "eAFgAQ", y = "8AUB", p = "YAHI", d = "CHANNEL", u = t[0] ?? i;
                    let b = u, m = null, f = !1;
                    const x = new Set, P = () => location.pathname.startsWith("/embed/"), C = (t, {videoId: e, timeInSeconds: a}) => {
                        if (t && "function" == typeof t.loadVideoById) try {
                            t.loadVideoById(e, a);
                        } catch (t) {}
                    }, S = () => {
                        let t = null, e = null, a = 0;
                        return (n, r) => {
                            try {
                                return !!n && !!r && (t === r && e === n ? a++ : (t = r, e = n, a = 1), a >= 2 && (a = 0, 
                                !0));
                            } catch (t) {
                                return !1;
                            }
                        };
                    };
                    let k = S();
                    const v = t => {
                        b = t;
                    }, g = t => {
                        const e = t?.videoId || t?.playerRequest?.videoId;
                        e && (m !== e && (v(u), f = !1, k = S(), x.clear()), m = e);
                    }, h = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState"), R = () => {
                        try {
                            Object.defineProperty(document, "visibilityState", {
                                get: () => "visible",
                                configurable: !0
                            });
                        } catch (t) {}
                    }, I = t => {
                        "none" === t?.style.getPropertyValue("display") && "important" === t.style.getPropertyPriority("display") && (t.style.removeProperty("display"), 
                        t.style.length || t.removeAttribute("style"));
                    }, q = t => {
                        (t.playbackContext || t.playerRequest) && delete t.context?.client?.configInfo?.appInstallData;
                    }, w = t => {
                        t.context.client.clientScreen !== d && (f = !0, t.context.client.clientScreen = d);
                    }, _ = (t, a, n) => {
                        try {
                            if (!t?.context?.client || !a || "object" != typeof a || !n) return;
                            if ("vis" in a || "lactMilliseconds" in a) return;
                            const r = document.getElementById(e)?.getPlayerResponse?.()?.playabilityStatus?.status;
                            r !== l && "1" !== new URLSearchParams(location.search).get("rco") || (t.racyCheckOk = !0, 
                            t.playerRequest && (t.playerRequest.racyCheckOk = !0)), g(t), n = b, ((t, e) => {
                                const a = [ t, t.playerRequest, e ];
                                t.context.client.clientScreen === d && a.some((t => t?.params === y)) && (f = !0);
                                for (const t of a) t?.params !== s && t?.params !== y || delete t.params;
                                const n = e.adPlaybackContext;
                                !0 === n?.pyv && delete n.pyv, "AD_TYPE_INSTREAM" === n?.adType && delete n.adType, 
                                n && 0 === Object.keys(n).length && delete e.adPlaybackContext;
                            })(t, a);
                            const o = t.context.client.clientScreen !== d || f;
                            if ("param_first" === n && o && !t.params?.startsWith(p)) return t.params = s, a.params = s, 
                            t.playerRequest && t.playerRequest.params !== s && (t.playerRequest.params = s), 
                            t.playbackContext && t.playbackContext.params !== s && (t.playbackContext.params = s), 
                            a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(t);
                            if ("param_second" === n && o && !t.params?.startsWith(p)) return a.params = y, 
                            t.params !== y && (t.params = y), t.playerRequest && t.playerRequest.params !== y && (t.playerRequest.params = y), 
                            t.playbackContext && t.playbackContext.params !== y && (t.playbackContext.params = y), 
                            t.playlistId || w(t), a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(t);
                            if ("pyv" === n && o && !a.params?.startsWith(s) && !a.params?.startsWith(y)) return a.adPlaybackContext = {
                                ...a.adPlaybackContext,
                                pyv: !0
                            }, a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(t);
                            if ("client_screen" === n && "WEB" === t.context?.client?.clientName) return w(t), 
                            a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(t);
                            if ("ad_type" === n) return a.adPlaybackContext = {
                                ...a.adPlaybackContext,
                                adType: "AD_TYPE_INSTREAM"
                            }, a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(t);
                            if (n === i) return void (() => {
                                try {
                                    Object.defineProperty(document, "visibilityState", h);
                                } catch (t) {}
                            })();
                        } catch (t) {}
                    }, E = {
                        apply: (t, e, a) => {
                            try {
                                let n = a[0];
                                if (!n || location.href.includes("youtube.com/tv")) return Reflect.apply(t, e, a);
                                const r = Array.isArray(n), o = r ? n[0] : n;
                                if ("string" != typeof o) return Reflect.apply(t, e, a);
                                if (!o.includes('"contentPlaybackContext"') && !o.includes('"adSignalsInfo"')) return Reflect.apply(t, e, a);
                                const c = JSON.parse(o);
                                if (!c.context?.client) return Reflect.apply(t, e, a);
                                c.playbackContext && _(c, c.playbackContext, b), c.playerRequest && _(c, c.playerRequest.playbackContext, b);
                                const l = JSON.stringify(c);
                                r ? a[0][0] = l : a[0] = l;
                            } catch (t) {}
                            return Reflect.apply(t, e, a);
                        }
                    };
                    window.XMLHttpRequest.prototype.send = new Proxy(window.XMLHttpRequest.prototype.send, E);
                    const D = document.documentElement, A = (e, a) => {
                        if (b === i) {
                            const {videoId: t} = a;
                            if (!t || x.has(t)) return;
                            return x.add(t), void C(e, a);
                        }
                        const n = (() => {
                            const e = t.indexOf(b);
                            return e < 0 ? i : t[e + 1] ?? i;
                        })();
                        k(n, a.videoId) && v(n), C(e, a);
                    };
                    new MutationObserver((() => {
                        const t = document.getElementById(e), s = (t => new URLSearchParams(location.search).get("v") || (P() ? location.pathname.split("/")[2] : null) || t?.getVideoData?.()?.video_id)(t);
                        if (!s) return;
                        g({
                            videoId: s
                        });
                        const y = t?.getPlayerResponse?.();
                        ((t, e) => {
                            const n = document.querySelector(r), i = document.querySelector("yt-playability-error-supported-renderers.ytdMiniplayerPlayerContainerPlayabilityError:has(>*)"), s = document.querySelector(a), y = document.querySelector(o);
                            t && !y && (e?.playabilityStatus?.status === c || e?.playabilityStatus?.status === l ? (I(n), 
                            I(i)) : (s || i) && (n?.style.setProperty("display", "none", "important"), i?.style.setProperty("display", "none", "important"), 
                            s?.removeAttribute("player-unavailable")));
                        })(t, y), ((t, e) => {
                            const i = document.querySelector(n), s = document.querySelector(r), y = document.querySelector(a), p = document.querySelector(o);
                            if (!t || p) return !1;
                            if (e?.playabilityStatus?.status === c || e?.playabilityStatus?.status === l) return !1;
                            const d = t.getVideoData?.();
                            return (s || y || i) && null != d?.errorCode;
                        })(t, y) && (P() && !y || b === i && x.has(s) || A(t, ((t, e) => {
                            const a = new URLSearchParams(location.search).get("t"), n = t?.getVideoData?.()?.video_id, r = a ?? (n === e ? t?.getCurrentTime?.() : 0);
                            return {
                                videoId: e,
                                timeInSeconds: parseInt(r, 10) || 0
                            };
                        })(t, s)));
                    })).observe(D, {
                        attributes: !0,
                        childList: !0,
                        subtree: !0
                    });
                })();
            })();
            Object.defineProperty(Window.prototype.toString, "da61a3dc8f0899ef218c9c765e36c38b", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "da61a3dc8f0899ef218c9c765e36c38b" due to: ' + t);
        }
    },
    '(()=>{const e=["param_first","param_second","pyv","client_screen","ad_type"];(()=>{const t="pyv",a="param_first",n="param_second",c="client_screen",o="ad_type",r="none",l="eAFgAQ",i="8AUB",y="YAHI",s="CHANNEL",p=e[0]??r;let u=p,d=null,b=!1;const f=()=>location.href.includes("/shorts/")||location.href.includes("youtube.com/tv"),m=Object.getOwnPropertyDescriptor(Document.prototype,"visibilityState"),C=()=>{try{Object.defineProperty(document,"visibilityState",{get:()=>"visible",configurable:!0})}catch(e){}},x=window.JSON.stringify,R=e=>{u=e};(()=>{try{const e=Object.getOwnPropertyDescriptor(window.JSON,"parse");return!!e&&e.writable}catch(e){return!1}})()||((()=>{const e={apply:(e,t,a)=>{try{const e=t;e?.includes(\'"minimumPlaybackRate":100,"maximumPlaybackRate":100\')&&(t=e.replace(\'"minimumPlaybackRate":100,"maximumPlaybackRate":100\',\'"minimumPlaybackRate":25,"maximumPlaybackRate":200\'))}catch(e){}return Reflect.apply(e,t,a)}};window.String.prototype.replace=new Proxy(window.String.prototype.replace,e)})(),R(c));const k=e=>{(e.playbackContext||e.playerRequest)&&delete e.context?.client?.configInfo?.appInstallData},P=e=>{e.context.client.clientScreen!==s&&(b=!0,e.context.client.clientScreen=s)},w=(e,f,x)=>{try{if(!e?.context?.client||!f||"object"!=typeof f||!x)return;if("vis"in f||"lactMilliseconds"in f)return;const w=document.getElementById("movie_player")?.getPlayerResponse?.()?.playabilityStatus?.status;"CONTENT_CHECK_REQUIRED"!==w&&"1"!==new URLSearchParams(location.search).get("rco")||(e.racyCheckOk=!0,e.playerRequest&&(e.playerRequest.racyCheckOk=!0)),(e=>{const t=e?.videoId||e?.playerRequest?.videoId;t&&(d&&d!==t&&(R(p),b=!1),d=t)})(e),x=u,((e,t)=>{const a=[e,e.playerRequest,t];e.context.client.clientScreen===s&&a.some(e=>e?.params===i)&&(b=!0);for(const e of a)e?.params!==l&&e?.params!==i||delete e.params;const n=t.adPlaybackContext;!0===n?.pyv&&delete n.pyv,"AD_TYPE_INSTREAM"===n?.adType&&delete n.adType,n&&0===Object.keys(n).length&&delete t.adPlaybackContext})(e,f);const g=e.context.client.clientScreen!==s||b;if(("LOGIN_REQUIRED"===w||"AGE_CHECK_REQUIRED"===w||"CONTENT_CHECK_REQUIRED"===w&&!e?.racyCheckOk)&&(x=r),x===a&&g&&!e.params?.startsWith(y))return e.params=l,f.params=l,e.playerRequest&&e.playerRequest.params!==l&&(e.playerRequest.params=l),e.playbackContext&&e.playbackContext.params!==l&&(e.playbackContext.params=l),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===n&&g&&!e.params?.startsWith(y))return f.params=i,e.params!==i&&(e.params=i),e.playerRequest&&e.playerRequest.params!==i&&(e.playerRequest.params=i),e.playbackContext&&e.playbackContext.params!==i&&(e.playbackContext.params=i),e.playlistId||P(e),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===t&&g&&!f.params?.startsWith(l)&&!f.params?.startsWith(i))return f.adPlaybackContext={...f.adPlaybackContext,pyv:!0},f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),void k(e);if(x===c&&"WEB"===e.context?.client?.clientName)return P(e),f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===o)return f.adPlaybackContext={...f.adPlaybackContext,adType:"AD_TYPE_INSTREAM"},f.contentPlaybackContext&&"object"==typeof f.contentPlaybackContext&&(f.contentPlaybackContext.lactMilliseconds=String(Date.now())),C(),void k(e);if(x===r)return void(()=>{try{Object.defineProperty(document,"visibilityState",m)}catch(e){}})()}catch(e){}},g=["playerErrorMessageRenderer","UNPLAYABLE"],S={apply:(t,n,c)=>{if(f()||u===r)return Reflect.apply(t,n,c);let l;try{if(l=Reflect.apply(t,n,c),!l.responseContext&&!l.playabilityStatus)return l;const i=x(l);return g.some(e=>i.includes(e))&&!i.includes("CONTENT_CHECK_REQUIRED")?(R((()=>{const t=e.indexOf(u);return t<0?r:e[t+1]??r})()),l):(u===a&&l.playerConfig?.audioConfig?.muteOnStart&&(location.href.includes("/watch")||l.cards&&!l.playabilityStatus?.miniplayer)&&(delete l.playerConfig.audioConfig.muteOnStart,l.messages?.[0]?.youThereRenderer&&delete l.messages[0].youThereRenderer),u===o&&l.playerConfig?.granularVariableSpeedConfig&&(l.playerConfig.granularVariableSpeedConfig.maximumPlaybackRate=200,l.playerConfig.granularVariableSpeedConfig.minimumPlaybackRate=25),l)}catch(e){}return Reflect.apply(t,n,c)}};window.JSON.parse=new Proxy(window.JSON.parse,S);const E={apply:(e,t,a)=>{if(f())return Reflect.apply(e,t,a);try{let n=a[0];if(n&&(n.includes(\'"contentPlaybackContext"\')||n.includes(\'"adSignalsInfo"\'))){const c=JSON.parse(n);if(!c.context?.client)return Reflect.apply(e,t,a);c.playbackContext&&w(c,c.playbackContext,u),c.playerRequest&&w(c,c.playerRequest.playbackContext,u),n=x(c),a[0]=n}}catch(e){}return Reflect.apply(e,t,a)}};window.TextEncoder.prototype.encode=new Proxy(window.TextEncoder.prototype.encode,E);const h={apply:(e,t,a)=>{if(f())return Reflect.apply(e,t,a);try{const n=a[0];if(!n?.context?.client)return Reflect.apply(e,t,a);for(const e of [n.playbackContext,n.playerRequest?.playbackContext]){const t=e?.adPlaybackContext;!e||t&&!0!==t.pyv&&"AD_TYPE_INSTREAM"!==t.adType||w(n,e,u)}a[0]=n}catch(e){}return Reflect.apply(e,t,a)}};window.JSON.stringify=new Proxy(window.JSON.stringify,h);const O={construct:(e,t,a)=>{try{const n=t[0];let c=t[1]?.body;if(!n?.includes("youtubei")||f()||!c)return Reflect.construct(e,t,a);if(c.includes(\'"contentPlaybackContext"\')||c.includes(\'"adSignalsInfo"\')){const n=JSON.parse(c);if(!n.context?.client)return Reflect.construct(e,t,a);n.playbackContext&&w(n,n.playbackContext,u),n.playerRequest&&w(n,n.playerRequest.playbackContext,u),c=x(n),t[1].body=c}}catch(e){}return Reflect.construct(e,t,a)}};window.Request=new Proxy(window.Request,O)})()})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["97f0e2b4a7ad1ff9f91974432ffad908"] === e) return;
            (() => {
                const e = [ "param_first", "param_second", "pyv", "client_screen", "ad_type" ];
                (() => {
                    const t = "param_first", a = "client_screen", n = "ad_type", c = "none", o = "eAFgAQ", r = "8AUB", l = "YAHI", i = "CHANNEL", y = e[0] ?? c;
                    let s = y, p = null, d = !1;
                    const u = () => location.href.includes("/shorts/") || location.href.includes("youtube.com/tv"), f = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState"), b = () => {
                        try {
                            Object.defineProperty(document, "visibilityState", {
                                get: () => "visible",
                                configurable: !0
                            });
                        } catch (e) {}
                    }, m = window.JSON.stringify, C = e => {
                        s = e;
                    };
                    (() => {
                        try {
                            const e = Object.getOwnPropertyDescriptor(window.JSON, "parse");
                            return !!e && e.writable;
                        } catch (e) {
                            return !1;
                        }
                    })() || ((() => {
                        const e = {
                            apply: (e, t, a) => {
                                try {
                                    const e = t;
                                    e?.includes('"minimumPlaybackRate":100,"maximumPlaybackRate":100') && (t = e.replace('"minimumPlaybackRate":100,"maximumPlaybackRate":100', '"minimumPlaybackRate":25,"maximumPlaybackRate":200'));
                                } catch (e) {}
                                return Reflect.apply(e, t, a);
                            }
                        };
                        window.String.prototype.replace = new Proxy(window.String.prototype.replace, e);
                    })(), C(a));
                    const x = e => {
                        (e.playbackContext || e.playerRequest) && delete e.context?.client?.configInfo?.appInstallData;
                    }, R = e => {
                        e.context.client.clientScreen !== i && (d = !0, e.context.client.clientScreen = i);
                    }, k = (e, u, m) => {
                        try {
                            if (!e?.context?.client || !u || "object" != typeof u || !m) return;
                            if ("vis" in u || "lactMilliseconds" in u) return;
                            const k = document.getElementById("movie_player")?.getPlayerResponse?.()?.playabilityStatus?.status;
                            "CONTENT_CHECK_REQUIRED" !== k && "1" !== new URLSearchParams(location.search).get("rco") || (e.racyCheckOk = !0, 
                            e.playerRequest && (e.playerRequest.racyCheckOk = !0)), (e => {
                                const t = e?.videoId || e?.playerRequest?.videoId;
                                t && (p && p !== t && (C(y), d = !1), p = t);
                            })(e), m = s, ((e, t) => {
                                const a = [ e, e.playerRequest, t ];
                                e.context.client.clientScreen === i && a.some((e => e?.params === r)) && (d = !0);
                                for (const e of a) e?.params !== o && e?.params !== r || delete e.params;
                                const n = t.adPlaybackContext;
                                !0 === n?.pyv && delete n.pyv, "AD_TYPE_INSTREAM" === n?.adType && delete n.adType, 
                                n && 0 === Object.keys(n).length && delete t.adPlaybackContext;
                            })(e, u);
                            const P = e.context.client.clientScreen !== i || d;
                            if (("LOGIN_REQUIRED" === k || "AGE_CHECK_REQUIRED" === k || "CONTENT_CHECK_REQUIRED" === k && !e?.racyCheckOk) && (m = c), 
                            m === t && P && !e.params?.startsWith(l)) return e.params = o, u.params = o, e.playerRequest && e.playerRequest.params !== o && (e.playerRequest.params = o), 
                            e.playbackContext && e.playbackContext.params !== o && (e.playbackContext.params = o), 
                            u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            b(), void x(e);
                            if ("param_second" === m && P && !e.params?.startsWith(l)) return u.params = r, 
                            e.params !== r && (e.params = r), e.playerRequest && e.playerRequest.params !== r && (e.playerRequest.params = r), 
                            e.playbackContext && e.playbackContext.params !== r && (e.playbackContext.params = r), 
                            e.playlistId || R(e), u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            b(), void x(e);
                            if ("pyv" === m && P && !u.params?.startsWith(o) && !u.params?.startsWith(r)) return u.adPlaybackContext = {
                                ...u.adPlaybackContext,
                                pyv: !0
                            }, u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            void x(e);
                            if (m === a && "WEB" === e.context?.client?.clientName) return R(e), u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            b(), void x(e);
                            if (m === n) return u.adPlaybackContext = {
                                ...u.adPlaybackContext,
                                adType: "AD_TYPE_INSTREAM"
                            }, u.contentPlaybackContext && "object" == typeof u.contentPlaybackContext && (u.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            b(), void x(e);
                            if (m === c) return void (() => {
                                try {
                                    Object.defineProperty(document, "visibilityState", f);
                                } catch (e) {}
                            })();
                        } catch (e) {}
                    }, P = [ "playerErrorMessageRenderer", "UNPLAYABLE" ], w = {
                        apply: (a, o, r) => {
                            if (u() || s === c) return Reflect.apply(a, o, r);
                            let l;
                            try {
                                if (l = Reflect.apply(a, o, r), !l.responseContext && !l.playabilityStatus) return l;
                                const i = m(l);
                                return P.some((e => i.includes(e))) && !i.includes("CONTENT_CHECK_REQUIRED") ? (C((() => {
                                    const t = e.indexOf(s);
                                    return t < 0 ? c : e[t + 1] ?? c;
                                })()), l) : (s === t && l.playerConfig?.audioConfig?.muteOnStart && (location.href.includes("/watch") || l.cards && !l.playabilityStatus?.miniplayer) && (delete l.playerConfig.audioConfig.muteOnStart, 
                                l.messages?.[0]?.youThereRenderer && delete l.messages[0].youThereRenderer), s === n && l.playerConfig?.granularVariableSpeedConfig && (l.playerConfig.granularVariableSpeedConfig.maximumPlaybackRate = 200, 
                                l.playerConfig.granularVariableSpeedConfig.minimumPlaybackRate = 25), l);
                            } catch (e) {}
                            return Reflect.apply(a, o, r);
                        }
                    };
                    window.JSON.parse = new Proxy(window.JSON.parse, w);
                    const g = {
                        apply: (e, t, a) => {
                            if (u()) return Reflect.apply(e, t, a);
                            try {
                                let n = a[0];
                                if (n && (n.includes('"contentPlaybackContext"') || n.includes('"adSignalsInfo"'))) {
                                    const c = JSON.parse(n);
                                    if (!c.context?.client) return Reflect.apply(e, t, a);
                                    c.playbackContext && k(c, c.playbackContext, s), c.playerRequest && k(c, c.playerRequest.playbackContext, s), 
                                    n = m(c), a[0] = n;
                                }
                            } catch (e) {}
                            return Reflect.apply(e, t, a);
                        }
                    };
                    window.TextEncoder.prototype.encode = new Proxy(window.TextEncoder.prototype.encode, g);
                    const S = {
                        apply: (e, t, a) => {
                            if (u()) return Reflect.apply(e, t, a);
                            try {
                                const n = a[0];
                                if (!n?.context?.client) return Reflect.apply(e, t, a);
                                for (const e of [ n.playbackContext, n.playerRequest?.playbackContext ]) {
                                    const t = e?.adPlaybackContext;
                                    !e || t && !0 !== t.pyv && "AD_TYPE_INSTREAM" !== t.adType || k(n, e, s);
                                }
                                a[0] = n;
                            } catch (e) {}
                            return Reflect.apply(e, t, a);
                        }
                    };
                    window.JSON.stringify = new Proxy(window.JSON.stringify, S);
                    const E = {
                        construct: (e, t, a) => {
                            try {
                                const n = t[0];
                                let c = t[1]?.body;
                                if (!n?.includes("youtubei") || u() || !c) return Reflect.construct(e, t, a);
                                if (c.includes('"contentPlaybackContext"') || c.includes('"adSignalsInfo"')) {
                                    const n = JSON.parse(c);
                                    if (!n.context?.client) return Reflect.construct(e, t, a);
                                    n.playbackContext && k(n, n.playbackContext, s), n.playerRequest && k(n, n.playerRequest.playbackContext, s), 
                                    c = m(n), t[1].body = c;
                                }
                            } catch (e) {}
                            return Reflect.construct(e, t, a);
                        }
                    };
                    window.Request = new Proxy(window.Request, E);
                })();
            })();
            Object.defineProperty(Window.prototype.toString, "97f0e2b4a7ad1ff9f91974432ffad908", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "97f0e2b4a7ad1ff9f91974432ffad908" due to: ' + e);
        }
    },
    '(()=>{const e=["param_first","param_second","pyv","client_screen","ad_type"];(()=>{const t="movie_player",a="ytd-watch-flexy[player-unavailable]",n=`#${t} > .ytp-error`,r="yt-playability-error-supported-renderers#error-screen:has(>*)",o=\'yt-playability-error-supported-renderers#error-screen a[href^="//support.google.com/youtube/answer/2802245"]\',c="CONTENT_CHECK_REQUIRED",l=["LOGIN_REQUIRED",c,"AGE_CHECK_REQUIRED"],s="pyv",i="param_first",y="param_second",p="client_screen",d="ad_type",u="none",b="eAFgAQ",m="8AUB",f="YAHI",x="CHANNEL",C=e[0]??u;let P=C,k=null,v=!1;const S=new Set,R=()=>location.pathname.startsWith("/embed/"),h=(e,{videoId:t,timeInSeconds:a})=>{if(e&&"function"==typeof e.loadVideoById)try{e.loadVideoById(t,a)}catch(e){}},g=()=>{let e=null,t=null,a=0;return(n,r)=>{try{return!!n&&(!!r&&(e===r&&t===n?a++:(e=r,t=n,a=1),a>=2&&(a=0,!0)))}catch(e){return!1}}};let I=g();const q=e=>{P=e},E=e=>{const t=e?.videoId||e?.playerRequest?.videoId;t&&(k!==t&&(q(C),v=!1,I=g(),S.clear()),k=t)},_=Object.getOwnPropertyDescriptor(Document.prototype,"visibilityState"),w=()=>{try{Object.defineProperty(document,"visibilityState",{get:()=>"visible",configurable:!0})}catch(e){}},D=e=>{"none"===e?.style.getPropertyValue("display")&&"important"===e.style.getPropertyPriority("display")&&(e.style.removeProperty("display"),e.style.length||e.removeAttribute("style"))},A=e=>{(e.playbackContext||e.playerRequest)&&delete e.context?.client?.configInfo?.appInstallData},O=e=>{e.context.client.clientScreen!==x&&(v=!0,e.context.client.clientScreen=x)},M=(e,a,n)=>{try{if(!e?.context?.client||!a||"object"!=typeof a||!n)return;if("vis"in a||"lactMilliseconds"in a)return;const r=document.getElementById(t)?.getPlayerResponse?.()?.playabilityStatus?.status;r!==c&&"1"!==new URLSearchParams(location.search).get("rco")||(e.racyCheckOk=!0,e.playerRequest&&(e.playerRequest.racyCheckOk=!0)),E(e),n=P,((e,t)=>{const a=[e,e.playerRequest,t];e.context.client.clientScreen===x&&a.some(e=>e?.params===m)&&(v=!0);for(const e of a)e?.params!==b&&e?.params!==m||delete e.params;const n=t.adPlaybackContext;!0===n?.pyv&&delete n.pyv,"AD_TYPE_INSTREAM"===n?.adType&&delete n.adType,n&&0===Object.keys(n).length&&delete t.adPlaybackContext})(e,a);const o=e.context.client.clientScreen!==x||v;if(n===i&&o&&!e.params?.startsWith(f))return e.params=b,a.params=b,e.playerRequest&&e.playerRequest.params!==b&&(e.playerRequest.params=b),e.playbackContext&&e.playbackContext.params!==b&&(e.playbackContext.params=b),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),w(),void A(e);if(n===y&&o&&!e.params?.startsWith(f))return a.params=m,e.params!==m&&(e.params=m),e.playerRequest&&e.playerRequest.params!==m&&(e.playerRequest.params=m),e.playbackContext&&e.playbackContext.params!==m&&(e.playbackContext.params=m),e.playlistId||O(e),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),w(),void A(e);if(n===s&&o&&!a.params?.startsWith(b)&&!a.params?.startsWith(m))return a.adPlaybackContext={...a.adPlaybackContext,pyv:!0},a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),w(),void A(e);if(n===p&&"WEB"===e.context?.client?.clientName)return O(e),a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),w(),void A(e);if(n===d)return a.adPlaybackContext={...a.adPlaybackContext,adType:"AD_TYPE_INSTREAM"},a.contentPlaybackContext&&"object"==typeof a.contentPlaybackContext&&(a.contentPlaybackContext.lactMilliseconds=String(Date.now())),w(),void A(e);if(n===u)return void(()=>{try{Object.defineProperty(document,"visibilityState",_)}catch(e){}})()}catch(e){}},j={apply:(e,t,a)=>{try{let n=a[0];if(!n||location.href.includes("youtube.com/tv"))return Reflect.apply(e,t,a);const r=Array.isArray(n),o=r?n[0]:n;if("string"!=typeof o)return Reflect.apply(e,t,a);if(!o.includes(\'"contentPlaybackContext"\')&&!o.includes(\'"adSignalsInfo"\'))return Reflect.apply(e,t,a);const c=JSON.parse(o);if(!c.context?.client)return Reflect.apply(e,t,a);c.playbackContext&&M(c,c.playbackContext,P),c.playerRequest&&M(c,c.playerRequest.playbackContext,P);const l=JSON.stringify(c);r?a[0][0]=l:a[0]=l}catch(e){}return Reflect.apply(e,t,a)}};window.XMLHttpRequest.prototype.send=new Proxy(window.XMLHttpRequest.prototype.send,j);const N=document.documentElement,T=(t,a)=>{if(P===u){const{videoId:e}=a;if(!e||S.has(e))return;return S.add(e),void h(t,a)}const n=(()=>{const t=e.indexOf(P);return t<0?u:e[t+1]??u})();I(n,a.videoId)&&q(n),h(t,a)};new MutationObserver(()=>{const e=document.getElementById(t),c=(e=>new URLSearchParams(location.search).get("v")||(R()?location.pathname.split("/")[2]:null)||e?.getVideoData?.()?.video_id)(e);if(!c)return;E({videoId:c});const s=e?.getPlayerResponse?.();((e,t)=>{const n=document.querySelector(r),c=document.querySelector("yt-playability-error-supported-renderers.ytdMiniplayerPlayerContainerPlayabilityError:has(>*)"),s=document.querySelector(a),i=document.querySelector(o);if(e&&!i)l.includes(t?.playabilityStatus?.status)?(D(n),D(c)):(s||c)&&(n?.style.setProperty("display","none","important"),c?.style.setProperty("display","none","important"),s?.removeAttribute("player-unavailable"))})(e,s),((e,t)=>{const c=document.querySelector(n),s=document.querySelector(r),i=document.querySelector(a),y=document.querySelector(o);if(!e||y)return!1;if(l.includes(t?.playabilityStatus?.status))return!1;const p=e.getVideoData?.();return(s||i||c)&&null!=p?.errorCode})(e,s)&&(R()&&!s||P===u&&S.has(c)||T(e,((e,t)=>{const a=new URLSearchParams(location.search).get("t"),n=e?.getVideoData?.()?.video_id,r=a??(n===t?e?.getCurrentTime?.():0);return{videoId:t,timeInSeconds:parseInt(r,10)||0}})(e,c)))}).observe(N,{attributes:!0,childList:!0,subtree:!0})})()})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d0382a1f2b499aaf456b74ab5ed1a048 === e) return;
            (() => {
                const e = [ "param_first", "param_second", "pyv", "client_screen", "ad_type" ];
                (() => {
                    const t = "movie_player", a = "ytd-watch-flexy[player-unavailable]", n = `#${t} > .ytp-error`, r = "yt-playability-error-supported-renderers#error-screen:has(>*)", o = 'yt-playability-error-supported-renderers#error-screen a[href^="//support.google.com/youtube/answer/2802245"]', c = "CONTENT_CHECK_REQUIRED", l = [ "LOGIN_REQUIRED", c, "AGE_CHECK_REQUIRED" ], i = "none", s = "eAFgAQ", y = "8AUB", p = "YAHI", d = "CHANNEL", u = e[0] ?? i;
                    let b = u, m = null, f = !1;
                    const x = new Set, C = () => location.pathname.startsWith("/embed/"), P = (e, {videoId: t, timeInSeconds: a}) => {
                        if (e && "function" == typeof e.loadVideoById) try {
                            e.loadVideoById(t, a);
                        } catch (e) {}
                    }, k = () => {
                        let e = null, t = null, a = 0;
                        return (n, r) => {
                            try {
                                return !!n && !!r && (e === r && t === n ? a++ : (e = r, t = n, a = 1), a >= 2 && (a = 0, 
                                !0));
                            } catch (e) {
                                return !1;
                            }
                        };
                    };
                    let v = k();
                    const S = e => {
                        b = e;
                    }, g = e => {
                        const t = e?.videoId || e?.playerRequest?.videoId;
                        t && (m !== t && (S(u), f = !1, v = k(), x.clear()), m = t);
                    }, h = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState"), R = () => {
                        try {
                            Object.defineProperty(document, "visibilityState", {
                                get: () => "visible",
                                configurable: !0
                            });
                        } catch (e) {}
                    }, I = e => {
                        "none" === e?.style.getPropertyValue("display") && "important" === e.style.getPropertyPriority("display") && (e.style.removeProperty("display"), 
                        e.style.length || e.removeAttribute("style"));
                    }, q = e => {
                        (e.playbackContext || e.playerRequest) && delete e.context?.client?.configInfo?.appInstallData;
                    }, w = e => {
                        e.context.client.clientScreen !== d && (f = !0, e.context.client.clientScreen = d);
                    }, E = (e, a, n) => {
                        try {
                            if (!e?.context?.client || !a || "object" != typeof a || !n) return;
                            if ("vis" in a || "lactMilliseconds" in a) return;
                            const r = document.getElementById(t)?.getPlayerResponse?.()?.playabilityStatus?.status;
                            r !== c && "1" !== new URLSearchParams(location.search).get("rco") || (e.racyCheckOk = !0, 
                            e.playerRequest && (e.playerRequest.racyCheckOk = !0)), g(e), n = b, ((e, t) => {
                                const a = [ e, e.playerRequest, t ];
                                e.context.client.clientScreen === d && a.some((e => e?.params === y)) && (f = !0);
                                for (const e of a) e?.params !== s && e?.params !== y || delete e.params;
                                const n = t.adPlaybackContext;
                                !0 === n?.pyv && delete n.pyv, "AD_TYPE_INSTREAM" === n?.adType && delete n.adType, 
                                n && 0 === Object.keys(n).length && delete t.adPlaybackContext;
                            })(e, a);
                            const o = e.context.client.clientScreen !== d || f;
                            if ("param_first" === n && o && !e.params?.startsWith(p)) return e.params = s, a.params = s, 
                            e.playerRequest && e.playerRequest.params !== s && (e.playerRequest.params = s), 
                            e.playbackContext && e.playbackContext.params !== s && (e.playbackContext.params = s), 
                            a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(e);
                            if ("param_second" === n && o && !e.params?.startsWith(p)) return a.params = y, 
                            e.params !== y && (e.params = y), e.playerRequest && e.playerRequest.params !== y && (e.playerRequest.params = y), 
                            e.playbackContext && e.playbackContext.params !== y && (e.playbackContext.params = y), 
                            e.playlistId || w(e), a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(e);
                            if ("pyv" === n && o && !a.params?.startsWith(s) && !a.params?.startsWith(y)) return a.adPlaybackContext = {
                                ...a.adPlaybackContext,
                                pyv: !0
                            }, a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(e);
                            if ("client_screen" === n && "WEB" === e.context?.client?.clientName) return w(e), 
                            a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(e);
                            if ("ad_type" === n) return a.adPlaybackContext = {
                                ...a.adPlaybackContext,
                                adType: "AD_TYPE_INSTREAM"
                            }, a.contentPlaybackContext && "object" == typeof a.contentPlaybackContext && (a.contentPlaybackContext.lactMilliseconds = String(Date.now())), 
                            R(), void q(e);
                            if (n === i) return void (() => {
                                try {
                                    Object.defineProperty(document, "visibilityState", h);
                                } catch (e) {}
                            })();
                        } catch (e) {}
                    }, _ = {
                        apply: (e, t, a) => {
                            try {
                                let n = a[0];
                                if (!n || location.href.includes("youtube.com/tv")) return Reflect.apply(e, t, a);
                                const r = Array.isArray(n), o = r ? n[0] : n;
                                if ("string" != typeof o) return Reflect.apply(e, t, a);
                                if (!o.includes('"contentPlaybackContext"') && !o.includes('"adSignalsInfo"')) return Reflect.apply(e, t, a);
                                const c = JSON.parse(o);
                                if (!c.context?.client) return Reflect.apply(e, t, a);
                                c.playbackContext && E(c, c.playbackContext, b), c.playerRequest && E(c, c.playerRequest.playbackContext, b);
                                const l = JSON.stringify(c);
                                r ? a[0][0] = l : a[0] = l;
                            } catch (e) {}
                            return Reflect.apply(e, t, a);
                        }
                    };
                    window.XMLHttpRequest.prototype.send = new Proxy(window.XMLHttpRequest.prototype.send, _);
                    const D = document.documentElement, A = (t, a) => {
                        if (b === i) {
                            const {videoId: e} = a;
                            if (!e || x.has(e)) return;
                            return x.add(e), void P(t, a);
                        }
                        const n = (() => {
                            const t = e.indexOf(b);
                            return t < 0 ? i : e[t + 1] ?? i;
                        })();
                        v(n, a.videoId) && S(n), P(t, a);
                    };
                    new MutationObserver((() => {
                        const e = document.getElementById(t), c = (e => new URLSearchParams(location.search).get("v") || (C() ? location.pathname.split("/")[2] : null) || e?.getVideoData?.()?.video_id)(e);
                        if (!c) return;
                        g({
                            videoId: c
                        });
                        const s = e?.getPlayerResponse?.();
                        ((e, t) => {
                            const n = document.querySelector(r), c = document.querySelector("yt-playability-error-supported-renderers.ytdMiniplayerPlayerContainerPlayabilityError:has(>*)"), i = document.querySelector(a), s = document.querySelector(o);
                            e && !s && (l.includes(t?.playabilityStatus?.status) ? (I(n), I(c)) : (i || c) && (n?.style.setProperty("display", "none", "important"), 
                            c?.style.setProperty("display", "none", "important"), i?.removeAttribute("player-unavailable")));
                        })(e, s), ((e, t) => {
                            const c = document.querySelector(n), i = document.querySelector(r), s = document.querySelector(a), y = document.querySelector(o);
                            if (!e || y) return !1;
                            if (l.includes(t?.playabilityStatus?.status)) return !1;
                            const p = e.getVideoData?.();
                            return (i || s || c) && null != p?.errorCode;
                        })(e, s) && (C() && !s || b === i && x.has(c) || A(e, ((e, t) => {
                            const a = new URLSearchParams(location.search).get("t"), n = e?.getVideoData?.()?.video_id, r = a ?? (n === t ? e?.getCurrentTime?.() : 0);
                            return {
                                videoId: t,
                                timeInSeconds: parseInt(r, 10) || 0
                            };
                        })(e, c)));
                    })).observe(D, {
                        attributes: !0,
                        childList: !0,
                        subtree: !0
                    });
                })();
            })();
            Object.defineProperty(Window.prototype.toString, "d0382a1f2b499aaf456b74ab5ed1a048", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d0382a1f2b499aaf456b74ab5ed1a048" due to: ' + e);
        }
    },
    '(()=>{const t=Function.prototype.call;let e=!1,o=!1,n=!1;const c={apply:(c,r,a)=>{const i=a[0];if(i?.requestNumber&&i?.snapshot)try{o=((t,e=5)=>{if("object"!=typeof t||null===t)return!1;const o=new Array(1e3);let c=0;const r=new WeakSet;for(o[c++]={obj:t,depth:0};c>0&&!n;){const{obj:t,depth:a}=o[--c];if(a>e||"object"!=typeof t||null===t||r.has(t))continue;let i;r.add(t);try{i=Object.hasOwn(t,"backoffTimeMs")}catch(t){}if(i)return void 0!==t.backoffTimeMs||(n=!0,!1);for(const e in t)if(Object.hasOwn(t,e)){let n;try{n=t[e]}catch(t){}null!==n&&"object"==typeof n&&!r.has(n)&&c<o.length&&(o[c++]={obj:n,depth:a+1})}}return!1})(i),e=!0,(o||n)&&(Function.prototype.call=t)}catch(t){}return Reflect.apply(c,r,a)}};window.Function.prototype.call=new Proxy(window.Function.prototype.call,c);window.addEventListener("DOMContentLoaded",(async()=>{if(Function.prototype.call=t,!o&&e)return;const n=window.location.search,c=new URLSearchParams(n).get("v");if(!c)return;const r=await(a="#movie_player",i=200,l=1e4,new Promise((t=>{if(!a||!i||!l)return void t(null);const e=Date.now()+l,o=()=>{const n=document.querySelector(a);n?t(n):Date.now()>e?t(null):setTimeout(o,i)};o()})));var a,i,l;if(!r)return;const s=new URLSearchParams(n).get("t")??"0",u=parseInt(s,10);if("function"==typeof r.loadVideoById)try{r.loadVideoById(c,u)}catch(t){}}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.af468cefec0552b8b5bf95042e3b10c0 === e) return;
            (() => {
                const e = Function.prototype.call;
                let t = !1, o = !1, n = !1;
                const c = {
                    apply: (c, r, a) => {
                        const i = a[0];
                        if (i?.requestNumber && i?.snapshot) try {
                            o = ((e, t = 5) => {
                                if ("object" != typeof e || null === e) return !1;
                                const o = new Array(1e3);
                                let c = 0;
                                const r = new WeakSet;
                                for (o[c++] = {
                                    obj: e,
                                    depth: 0
                                }; c > 0 && !n; ) {
                                    const {obj: a, depth: i} = o[--c];
                                    if (i > t || "object" != typeof a || null === a || r.has(a)) continue;
                                    let l;
                                    r.add(a);
                                    try {
                                        l = Object.hasOwn(a, "backoffTimeMs");
                                    } catch (e) {}
                                    if (l) return void 0 !== a.backoffTimeMs || (n = !0, !1);
                                    for (const t in a) if (Object.hasOwn(a, t)) {
                                        let n;
                                        try {
                                            n = a[t];
                                        } catch (e) {}
                                        null !== n && "object" == typeof n && !r.has(n) && c < o.length && (o[c++] = {
                                            obj: n,
                                            depth: i + 1
                                        });
                                    }
                                }
                                return !1;
                            })(i), t = !0, (o || n) && (Function.prototype.call = e);
                        } catch (e) {}
                        return Reflect.apply(c, r, a);
                    }
                };
                window.Function.prototype.call = new Proxy(window.Function.prototype.call, c);
                window.addEventListener("DOMContentLoaded", (async () => {
                    if (Function.prototype.call = e, !o && t) return;
                    const n = window.location.search, c = new URLSearchParams(n).get("v");
                    if (!c) return;
                    const r = await (a = "#movie_player", new Promise((e => {
                        0;
                        const t = Date.now() + 1e4, o = () => {
                            const n = document.querySelector(a);
                            n ? e(n) : Date.now() > t ? e(null) : setTimeout(o, 200);
                        };
                        o();
                    })));
                    var a;
                    if (!r) return;
                    const i = new URLSearchParams(n).get("t") ?? "0", l = parseInt(i, 10);
                    if ("function" == typeof r.loadVideoById) try {
                        r.loadVideoById(c, l);
                    } catch (e) {}
                }));
            })();
            Object.defineProperty(Window.prototype.toString, "af468cefec0552b8b5bf95042e3b10c0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "af468cefec0552b8b5bf95042e3b10c0" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,r,t)=>{const n=t[0];if("string"==typeof n?.value&&n.value.includes("playerResponse"))try{n.value=(l=n.value,(location.href.includes("/watch")||l.includes("cards")&&!l.includes(\'"miniplayer"\'))&&l.includes(\'"muteOnStart":true\')&&(l=l.replace(\'"muteOnStart":true\',\'"muteOnStart":false\')).includes(\'"youThereRenderer":\')&&(l=l.replace(\'"youThereRenderer":\',\'"no_youThereRenderer":\')),l.replace(/"(adSlots|playerAds)":/g,\'"no_ads":\')),t[0]=n}catch(e){}var l;return Reflect.apply(e,r,t)}},r={apply:(r,t,n)=>{const l=n[0];return"function"==typeof l&&l.toString().includes(".next(")&&(n[0]=new Proxy(l,e)),Reflect.apply(r,t,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,r)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6538866de1d555f6662421f37564b39c"] === e) return;
            (() => {
                const e = {
                    apply: (e, r, t) => {
                        const n = t[0];
                        if ("string" == typeof n?.value && n.value.includes("playerResponse")) try {
                            n.value = (o = n.value, (location.href.includes("/watch") || o.includes("cards") && !o.includes('"miniplayer"')) && o.includes('"muteOnStart":true') && (o = o.replace('"muteOnStart":true', '"muteOnStart":false')).includes('"youThereRenderer":') && (o = o.replace('"youThereRenderer":', '"no_youThereRenderer":')), 
                            o.replace(/"(adSlots|playerAds)":/g, '"no_ads":')), t[0] = n;
                        } catch (e) {}
                        var o;
                        return Reflect.apply(e, r, t);
                    }
                }, r = {
                    apply: (r, t, n) => {
                        const o = n[0];
                        return "function" == typeof o && o.toString().includes(".next(") && (n[0] = new Proxy(o, e)), 
                        Reflect.apply(r, t, n);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, r);
            })();
            Object.defineProperty(Window.prototype.toString, "6538866de1d555f6662421f37564b39c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6538866de1d555f6662421f37564b39c" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,o)=>{const n=Reflect.apply(e,t,o);if(n?.responseContext)try{delete n.adSlots,delete n.playerAds,n.playerConfig?.audioConfig?.muteOnStart&&(location.href.includes("/watch")||n.cards&&!n.playabilityStatus?.miniplayer)&&(delete n.playerConfig.audioConfig.muteOnStart,n.messages[0]?.youThereRenderer&&delete n.messages[0].youThereRenderer)}catch(e){}return n}},t={apply:(t,o,n)=>{const r=n[0];return"function"==typeof r&&r.toString().includes("jspbResponseCtor")&&(n[0]=new Proxy(r,e)),Reflect.apply(t,o,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cc07a31f6361dd25da8c32728ac08e9f === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        const r = Reflect.apply(e, t, o);
                        if (r?.responseContext) try {
                            delete r.adSlots, delete r.playerAds, r.playerConfig?.audioConfig?.muteOnStart && (location.href.includes("/watch") || r.cards && !r.playabilityStatus?.miniplayer) && (delete r.playerConfig.audioConfig.muteOnStart, 
                            r.messages[0]?.youThereRenderer && delete r.messages[0].youThereRenderer);
                        } catch (e) {}
                        return r;
                    }
                }, t = {
                    apply: (t, o, r) => {
                        const n = r[0];
                        return "function" == typeof n && n.toString().includes("jspbResponseCtor") && (r[0] = new Proxy(n, e)), 
                        Reflect.apply(t, o, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, t);
            })();
            Object.defineProperty(Window.prototype.toString, "cc07a31f6361dd25da8c32728ac08e9f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cc07a31f6361dd25da8c32728ac08e9f" due to: ' + e);
        }
    },
    "(()=>{let t=!1;const i={apply:(i,n,a)=>{try{!t&&window.ytInitialData&&(window.ytInitialData=JSON.parse(JSON.stringify(window.ytInitialData)),t=!0)}catch(t){}return Reflect.apply(i,n,a)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,i)})();": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["4fb0d297efd8c2d39f1903c82ecb7031"] === t) return;
            (() => {
                let t = !1;
                const e = {
                    apply: (e, o, r) => {
                        try {
                            !t && window.ytInitialData && (window.ytInitialData = JSON.parse(JSON.stringify(window.ytInitialData)), 
                            t = !0);
                        } catch (t) {}
                        return Reflect.apply(e, o, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, e);
            })();
            Object.defineProperty(Window.prototype.toString, "4fb0d297efd8c2d39f1903c82ecb7031", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "4fb0d297efd8c2d39f1903c82ecb7031" due to: ' + t);
        }
    },
    '(()=>{const t={apply:(t,e,n)=>{if(location.href.includes("/shorts/")||location.href.includes("youtube.com/tv")||location.href.includes("youtube.com/embed/"))return Reflect.apply(t,e,n);try{const a=n[0];if(!a?.context?.client)return Reflect.apply(t,e,n);const o=String(Date.now());a.playbackContext&&void 0===a.playbackContext.adPlaybackContext&&(a.playbackContext.contentPlaybackContext.lactMilliseconds=o),a.playerRequest&&void 0===a.playerRequest.playbackContext?.adPlaybackContext&&(a.playerRequest.playbackContext.contentPlaybackContext.lactMilliseconds=o),n[0]=a}catch(t){}return Reflect.apply(t,e,n)}};window.JSON.stringify=new Proxy(window.JSON.stringify,t)})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.ab30cf651bf4f7660cc398c45c285c13 === t) return;
            (() => {
                const t = {
                    apply: (t, e, c) => {
                        if (location.href.includes("/shorts/") || location.href.includes("youtube.com/tv") || location.href.includes("youtube.com/embed/")) return Reflect.apply(t, e, c);
                        try {
                            const o = c[0];
                            if (!o?.context?.client) return Reflect.apply(t, e, c);
                            const n = String(Date.now());
                            o.playbackContext && void 0 === o.playbackContext.adPlaybackContext && (o.playbackContext.contentPlaybackContext.lactMilliseconds = n), 
                            o.playerRequest && void 0 === o.playerRequest.playbackContext?.adPlaybackContext && (o.playerRequest.playbackContext.contentPlaybackContext.lactMilliseconds = n), 
                            c[0] = o;
                        } catch (t) {}
                        return Reflect.apply(t, e, c);
                    }
                };
                window.JSON.stringify = new Proxy(window.JSON.stringify, t);
            })();
            Object.defineProperty(Window.prototype.toString, "ab30cf651bf4f7660cc398c45c285c13", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "ab30cf651bf4f7660cc398c45c285c13" due to: ' + t);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{const t=document.querySelector(\'astro-island[uid][props*="https://file-upload.org/file-redirect.html?url=https"]\'),e=t?.getAttribute("props")?.match(/https:\\/\\/file-upload\\.org\\/file-redirect\\.html\\?url=[^"]+/)?.[0];e&&location.assign(e)}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["896d4e7886873212c99d5f3f2e740d13"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                const e = document.querySelector('astro-island[uid][props*="https://file-upload.org/file-redirect.html?url=https"]'), t = e?.getAttribute("props")?.match(/https:\/\/file-upload\.org\/file-redirect\.html\?url=[^"]+/)?.[0];
                t && location.assign(t);
            }));
            Object.defineProperty(Window.prototype.toString, "896d4e7886873212c99d5f3f2e740d13", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "896d4e7886873212c99d5f3f2e740d13" due to: ' + e);
        }
    },
    '(()=>{let t=!1;document.addEventListener("click",(e=>{const s=e.target.matches(".episode-item, .tray-slide, .top10-post")?e.target:e.target.closest(".episode-item, .tray-slide, .top10-post");s&&!t&&(((t,e=1,s=10)=>{if(!t||e<=0)return;let i=0;const o=()=>{i>=e||(t.click(),i++,i<e&&setTimeout(o,s))};setTimeout(o,s)})(s,2),t=!0)}),!0)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ddd60bb3848c953e31a4308a3fd1de65 === e) return;
            (() => {
                let e = !1;
                document.addEventListener("click", (t => {
                    const o = t.target.matches(".episode-item, .tray-slide, .top10-post") ? t.target : t.target.closest(".episode-item, .tray-slide, .top10-post");
                    o && !e && (((e, t = 1, o = 10) => {
                        if (!e || t <= 0) return;
                        let d = 0;
                        const r = () => {
                            d >= t || (e.click(), d++, d < t && setTimeout(r, o));
                        };
                        setTimeout(r, o);
                    })(o, 2), e = !0);
                }), !0);
            })();
            Object.defineProperty(Window.prototype.toString, "ddd60bb3848c953e31a4308a3fd1de65", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ddd60bb3848c953e31a4308a3fd1de65" due to: ' + e);
        }
    },
    '(()=>{let e=0;const t=new WeakSet,n=t=>{const n=t?.currentTarget||t?.target;if(n)try{if(e>0&&n.currentTime<e)return void(n.currentTime=e)}catch(e){}},r={apply:(r,c,i)=>{try{const r=c.currentSrc;e>0&&c.currentTime<e&&r?.includes("livestitches")&&(c.currentTime=e,t.has(c)||(c.addEventListener("timeupdate",n),t.add(c)))}catch(e){}return Reflect.apply(r,c,i)}};window.HTMLMediaElement.prototype.play=new Proxy(window.HTMLMediaElement.prototype.play,r);const c={apply:(t,n,r)=>{try{const t=r[1]?.response?.result;if(t){const n=t?.timeline?.[0];n&&"ad"===n?.type&&(e=n?.duration||0,delete r[1].response.result.timeline)}}catch(e){}return Reflect.apply(t,n,r)}};window.Function.prototype.call=new Proxy(window.Function.prototype.call,c)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1c396fe6bd39e959a9fa82c669329bca"] === e) return;
            (() => {
                let e = 0;
                const t = new WeakSet, r = t => {
                    const r = t?.currentTarget || t?.target;
                    if (r) try {
                        if (e > 0 && r.currentTime < e) return void (r.currentTime = e);
                    } catch (e) {}
                }, n = {
                    apply: (n, c, o) => {
                        try {
                            const n = c.currentSrc;
                            e > 0 && c.currentTime < e && n?.includes("livestitches") && (c.currentTime = e, 
                            t.has(c) || (c.addEventListener("timeupdate", r), t.add(c)));
                        } catch (e) {}
                        return Reflect.apply(n, c, o);
                    }
                };
                window.HTMLMediaElement.prototype.play = new Proxy(window.HTMLMediaElement.prototype.play, n);
                const c = {
                    apply: (t, r, n) => {
                        try {
                            const t = n[1]?.response?.result;
                            if (t) {
                                const r = t?.timeline?.[0];
                                r && "ad" === r?.type && (e = r?.duration || 0, delete n[1].response.result.timeline);
                            }
                        } catch (e) {}
                        return Reflect.apply(t, r, n);
                    }
                };
                window.Function.prototype.call = new Proxy(window.Function.prototype.call, c);
            })();
            Object.defineProperty(Window.prototype.toString, "1c396fe6bd39e959a9fa82c669329bca", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1c396fe6bd39e959a9fa82c669329bca" due to: ' + e);
        }
    },
    '(()=>{const t="/file/";if(!location.pathname.includes(t))return;const e=(new Date).toISOString(),n=location.pathname.split(t)[1];document.cookie=`adsRedirect_${n}=${e}; path=/;`})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2e6eacfae44118fb1fa0397d0470917e"] === e) return;
            (() => {
                const e = "/file/";
                if (!location.pathname.includes(e)) return;
                const t = (new Date).toISOString(), o = location.pathname.split(e)[1];
                document.cookie = `adsRedirect_${o}=${t}; path=/;`;
            })();
            Object.defineProperty(Window.prototype.toString, "2e6eacfae44118fb1fa0397d0470917e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2e6eacfae44118fb1fa0397d0470917e" due to: ' + e);
        }
    },
    '(()=>{const e={apply:async(n,o,t)=>(t[0]?.toString?.().includes("function () { [native code] }")&&(t[0]=new Proxy(t[0],e)),"object"==typeof t[0]&&t[0].linearAdBreaks&&(t[0].linearAdBreaks=[]),Reflect.apply(n,o,t))},n={construct:(n,o,t)=>{const r=o[0],c=r?.toString(),i=c?.includes("ad breaks");return i&&(o[0]=new Proxy(r,e)),Reflect.construct(n,o,t)}};window.Promise=new Proxy(window.Promise,n)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f9fdd7bf50948a3a4434700b9afa2851 === e) return;
            (() => {
                const e = {
                    apply: async (r, t, o) => (o[0]?.toString?.().includes("function () { [native code] }") && (o[0] = new Proxy(o[0], e)), 
                    "object" == typeof o[0] && o[0].linearAdBreaks && (o[0].linearAdBreaks = []), Reflect.apply(r, t, o))
                }, r = {
                    construct: (r, t, o) => {
                        const n = t[0], a = n?.toString(), i = a?.includes("ad breaks");
                        return i && (t[0] = new Proxy(n, e)), Reflect.construct(r, t, o);
                    }
                };
                window.Promise = new Proxy(window.Promise, r);
            })();
            Object.defineProperty(Window.prototype.toString, "f9fdd7bf50948a3a4434700b9afa2851", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f9fdd7bf50948a3a4434700b9afa2851" due to: ' + e);
        }
    },
    '(()=>{const e=!1,r=\':is(aside, div[role="complementary"])\',t=/"ads[A-Z]\\w*"\\s*:/,o=Reflect.apply,n=e=>{if(!e.matches(r))return!1;for(const r of e.querySelectorAll(\':scope > script[type="application/json"]\'))if(t.test(r.textContent))return!0;return!1},p=e=>{if(1===e?.nodeType&&n(e))return!0;if(1!==e?.nodeType&&11!==e?.nodeType)return!1;for(const t of e.querySelectorAll(r))if(n(t))return!0;return!1};window.Element.prototype.replaceChildren=new Proxy(window.Element.prototype.replaceChildren,{apply:(r,t,n)=>{try{for(const e of n)if(p(e))return void 0}catch(r){e}return o(r,t,n)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["18d6cf6971be6845e7549a55856cac3a"] === e) return;
            (() => {
                const e = ':is(aside, div[role="complementary"])', r = /"ads[A-Z]\w*"\s*:/, t = Reflect.apply, o = t => {
                    if (!t.matches(e)) return !1;
                    for (const e of t.querySelectorAll(':scope > script[type="application/json"]')) if (r.test(e.textContent)) return !0;
                    return !1;
                }, n = r => {
                    if (1 === r?.nodeType && o(r)) return !0;
                    if (1 !== r?.nodeType && 11 !== r?.nodeType) return !1;
                    for (const t of r.querySelectorAll(e)) if (o(t)) return !0;
                    return !1;
                };
                window.Element.prototype.replaceChildren = new Proxy(window.Element.prototype.replaceChildren, {
                    apply: (e, r, o) => {
                        try {
                            for (const e of o) if (n(e)) return;
                        } catch (e) {}
                        return t(e, r, o);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "18d6cf6971be6845e7549a55856cac3a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "18d6cf6971be6845e7549a55856cac3a" due to: ' + e);
        }
    },
    'function GoogleIma3Dai(){const t=t=>"object"==typeof t&&null!==t,e=e=>{if(!t(e))return{};const s={},i=Object.keys(e);for(let t=0;t<i.length;t+=1){const o=i[t];s[o]=String(e[o])}return s},s=t=>"string"==typeof t&&t.length>0?t:null,i=t=>{t.listeners=new Map},o=t=>{if("string"==typeof t)return[t];if(!Array.isArray(t))return[];const e=[];for(let s=0;s<t.length;s+=1){const i=t[s];"string"==typeof i&&e.push(i)}return e},n=(s,i)=>{s.adTagParameters={},s.apiKey=null,s.authToken=null,s.format="hls",s.networkCode=null,s.omidAccessModeRules=null,s.streamActivityMonitorId=null,s.ui={custom:null},t(i)&&Object.assign(s,i),s.adTagParameters=e(s.adTagParameters),s.ui=(e=>{if(!t(e))return{custom:null};const s=Object.assign({custom:null},e);return s.custom=t(s.custom)?s.custom:null,s})(s.ui),"string"==typeof s.format&&0!==s.format.length||(s.format="hls")},r=(t,e)=>{n(t,e),t.customAssetKey="string"==typeof t.customAssetKey?t.customAssetKey:""},a=function(){i(this)};a.prototype.addEventListener=function(t,e){if("function"!=typeof e)return;const s=o(t);for(let t=0;t<s.length;t+=1){const i=s[t];this.listeners.has(i)||this.listeners.set(i,new Set);const o=this.listeners.get(i);o&&o.add(e)}},a.prototype.removeEventListener=function(t,e){if("function"!=typeof e)return;const s=o(t);for(let t=0;t<s.length;t+=1){const i=this.listeners.get(s[t]);i&&i.delete(e)}},a.prototype.dispatchEvent=function(t){const e=this.listeners.get(t.type);if(e)for(const s of Array.from(e))try{s(t)}catch(t){logMessage(source,t)}};const c=function(t){n(this,t)};c.StreamFormat={DASH:"dash",HLS:"hls"};const u=function(t){n(this,t),this.assetKey="string"==typeof this.assetKey?this.assetKey:""};Object.setPrototypeOf(u.prototype,c.prototype);const h=function(t){r(this,t)};Object.setPrototypeOf(h.prototype,c.prototype);const l=function(e){r(this,e),this.liveStreamEventId="string"==typeof this.liveStreamEventId?this.liveStreamEventId:"",this.oAuthToken="string"==typeof this.oAuthToken?this.oAuthToken:null,this.projectNumber="string"==typeof this.projectNumber?this.projectNumber:null,this.region="string"==typeof this.region?this.region:null,this.videoStitcherSessionOptions=t(this.videoStitcherSessionOptions)?this.videoStitcherSessionOptions:null};Object.setPrototypeOf(l.prototype,h.prototype);const p=function(e){n(this,e),this.adTagUrl="string"==typeof this.adTagUrl?this.adTagUrl:"",this.contentSourceUrl="string"==typeof this.contentSourceUrl?this.contentSourceUrl:"",this.oAuthToken="string"==typeof this.oAuthToken?this.oAuthToken:null,this.projectNumber="string"==typeof this.projectNumber?this.projectNumber:null,this.region="string"==typeof this.region?this.region:null,this.videoStitcherSessionOptions=t(this.videoStitcherSessionOptions)?this.videoStitcherSessionOptions:null,this.vodConfigId="string"==typeof this.vodConfigId?this.vodConfigId:""};Object.setPrototypeOf(p.prototype,c.prototype);const d=function(t){n(this,t),this.contentSourceId="string"==typeof this.contentSourceId?this.contentSourceId:"",this.videoId="string"==typeof this.videoId?this.videoId:""};Object.setPrototypeOf(d.prototype,c.prototype);const f=function(e){this.adPeriodData=null,this.adProgressData=null,this.cuepoints=[],this.errorMessage=null,this.manifestFormat="HLS",this.streamId=null,this.subtitles=[],this.url="",t(e)&&Object.assign(this,e)},m=function(t,e,s){this.type=t,this.streamData=e||new f,this.ad=s||null};m.Type={AD_BREAK_ENDED:"adBreakEnded",AD_BREAK_STARTED:"adBreakStarted",AD_PERIOD_ENDED:"adPeriodEnded",AD_PERIOD_STARTED:"adPeriodStarted",AD_PROGRESS:"adProgress",CLICK:"click",COMPLETE:"complete",CUEPOINTS_CHANGED:"cuepointsChanged",ERROR:"error",FIRST_QUARTILE:"firstquartile",HIDE_AD_UI:"hideAdUi",LOADED:"loaded",MIDPOINT:"midpoint",PAUSED:"paused",RESUMED:"resumed",SHOW_AD_UI:"showAdUi",SKIPPABLE_STATE_CHANGED:"skippableStateChanged",SKIPPED:"skip",STARTED:"started",STREAM_INITIALIZED:"streamInitialized",THIRD_QUARTILE:"thirdquartile",VIDEO_CLICKED:"videoClicked"},m.prototype.getAd=function(){return this.ad},m.prototype.getStreamData=function(){return this.streamData};const g=function(){this.locale="en"};g.prototype.getLocale=function(){return this.locale},g.prototype.setLocale=function(t){"string"==typeof t&&t.length>0&&(this.locale=t)};const y={EXTERNAL:"external",NOT_SUPPORTED:"notSupported"},S=function(e){this.altText="",this.height=0,this.url="",this.width=0,t(e)&&Object.assign(this,e),this.altText=s(this.altText)||"",this.height="number"==typeof this.height?this.height:0,this.url=s(this.url)||"",this.width="number"==typeof this.width?this.width:0},T=function(e){if(this.clickable=!1,this.required=!1,t(e)&&Object.assign(this,e),this.clickable=Boolean(this.clickable),this.required=Boolean(this.required),Array.isArray(this.imageVariants)){const t=[];for(let e=0;e<this.imageVariants.length;e+=1)t.push(new S(this.imageVariants[e]));this.imageVariants=t}};T.UiImage=S;const E=function(e){this.aboutThisAdSupport=!1,this.clickThroughNavigation=y.NOT_SUPPORTED,this.skippableSupport=!1,t(e)&&Object.assign(this,e),this.aboutThisAdSupport=Boolean(this.aboutThisAdSupport),this.clickThroughNavigation=this.clickThroughNavigation===y.EXTERNAL?y.EXTERNAL:y.NOT_SUPPORTED,this.skippableSupport=Boolean(this.skippableSupport)};E.ClickThroughNavigation=y;const I=new WeakMap,A=function(e){I.set(this,t(e)?e:{})};A.prototype.onClick=function(t,e){const s=I.get(this);s&&"function"==typeof s.onClick&&s.onClick(t,e)},A.prototype.setVisibleElements=function(t){const e=I.get(this);e&&"function"==typeof e.setVisibleElements&&e.setVisibleElements(t)},A.prototype.getConfig=function(){const t=I.get(this);if(!t||"function"!=typeof t.getConfig)return new Map;const e=t.getConfig();return e instanceof Map?e:new Map},A.UiData=T,A.UiKey={ABOUT_THIS_AD_FALLBACK_IMAGE:"aboutThisAdFallbackImage",ABOUT_THIS_AD_ICON:"aboutThisAdIcon",AD_TITLE:"adTitle",ATTRIBUTION:"attribution",AUTHOR_ICON:"authorIcon",AUTHOR_TITLE:"authorTitle",CALL_TO_ACTION:"callToAction",PRE_SKIP:"preSkip",SKIP_BUTTON:"skipButton",VIDEO_OVERLAY:"videoOverlay"},A.UiOptions=E;const v=new WeakMap,O=function(){v.set(this,{})};O.prototype.getFeatureFlags=function(){return(t=>{const e=v.get(t);if(e)return e;const s={};return v.set(t,s),s})(this)},O.prototype.setFeatureFlags=function(t){v.set(this,Object.assign({},t))};const D=t=>{const e=t;return"string"==typeof e.assetKey&&e.assetKey.length>0},b=t=>{const e=t;return"string"==typeof e.networkCode&&e.networkCode.length>0&&"string"==typeof e.customAssetKey&&e.customAssetKey.length>0},k=t=>{const e=t;return"string"==typeof e.contentSourceId&&e.contentSourceId.length>0&&"string"==typeof e.videoId&&e.videoId.length>0},R=t=>{const e=t,s=t,i=t,o=t;return"string"==typeof i.vodConfigId&&i.vodConfigId.length>0?`mock-video-stitcher-vod-${i.vodConfigId}`:"string"==typeof i.contentSourceUrl&&i.contentSourceUrl.length>0?"mock-video-stitcher-vod":"string"==typeof s.liveStreamEventId&&s.liveStreamEventId.length>0?`mock-video-stitcher-live-${s.liveStreamEventId}`:"string"==typeof e.assetKey&&e.assetKey.length>0?`mock-live-${e.assetKey}`:"string"==typeof o.videoId&&o.videoId.length>0?`mock-vod-${o.videoId}`:"mock-stream"},_=t=>"string"==typeof t.format&&"dash"===t.format.toLowerCase()?"DASH":"HLS",w=(e,s,i,o)=>{const n=new f({cuepoints:s.slice(),errorMessage:i,manifestFormat:_(e),streamId:R(e),url:""});return t(o)&&Object.assign(n,o),n},U=(t,e)=>{const s=Object.keys(e.adTagParameters);for(let i=0;i<s.length;i+=1){const o=s[i];t.searchParams.set(o,e.adTagParameters[o])}e.apiKey&&t.searchParams.set("api-key",e.apiKey),e.authToken&&t.searchParams.set("auth-token",e.authToken),e.streamActivityMonitorId&&t.searchParams.set("dai-sam-id",e.streamActivityMonitorId)},P=(t,e)=>{const s=new URL(`${e}/ssai/event/${t.assetKey}/streams`);return U(s,t),s.toString()},C=(t,e)=>{const s=new URL(`${e}/ssai/pods/api/v1/network/${t.networkCode}/custom_asset/${t.customAssetKey}/stream`),i="dash"===t.format.toLowerCase()?"dash":"hls";return U(s,t),s.searchParams.set("manifest-type",i),s.toString()},L=(t,e)=>{const s="dash"===t.format.toLowerCase()?"dash":"hls",i=new URL(`${e}/ondemand/${s}/content/${t.contentSourceId}/vid/${t.videoId}/streams`);return U(i,t),i.toString()},M="https://dai.google.com",K="https://pubads.g.doubleclick.net",N=(t,e,i)=>{const o=s(i.pod_manifest_url)||s(i.podManifestUrl)||"",n=s(i.stream_id)||s(i.streamId),r=s(i.stream_manifest)||s(i.streamUrl)||o||"",a=(t=>s(t.errorMessage)||s(t.error_message))(i),c=r.length>0||null!==n&&n.length>0,u=a||(c?null:"Stream initialization response missing stream URL"),h=s(i.manifest_format)||s(i.manifestFormat)||_(t),l=n||R(t),p=Array.isArray(i.subtitles)?i.subtitles:[];return w(t,e,u,{manifestFormat:h,podManifestUrl:o,pod_manifest_url:o,streamId:l,subtitles:p,url:r})},j=t=>{(t=>{t.adUiElement&&(t.adUiElement.style.display="none")})(t),(t=>{t.videoElement&&!t.videoElement.controls&&(t.videoElement.controls=!0)})(t)},q=function(t,e,s){i(this),this.videoElement=t||null,this.adUiElement=e||null,this.uiSettings=s||new g,this.clickElement=e||null,this.streamData=new f,this.streamMonitor={},this.streamRequest=null,this.cuepoints=[],this.lastMetadata=null,this.lastTimedMetadata=null};Object.setPrototypeOf(q.prototype,a.prototype),q.prototype.contentTimeForStreamTime=function(t){return"number"==typeof t?t:0},q.prototype.destroy=function(){this.reset()},q.prototype.focus=function(){const t=this.clickElement;if(t&&"function"==typeof t.focus)try{t.focus()}catch(t){logMessage(source,t)}},q.prototype.getAdSkippableState=function(){return!0},q.prototype.getStreamData=function(){return this.streamData},q.prototype.loadStreamMetadata=function(){j(this),this.dispatchEvent(new m(m.Type.LOADED,this.streamData))},q.prototype.onTimedMetadata=function(t){this.lastTimedMetadata=t},q.prototype.previousCuePointForStreamTime=function(t){let e=null;for(let s=0;s<this.cuepoints.length;s+=1){const i=this.cuepoints[s];"number"==typeof i.start&&(i.start<=t&&(e=i))}return e},q.prototype.processMetadata=function(t,e,s){this.lastMetadata={data:e,timestamp:s,type:t}},q.prototype.replaceAdTagParameters=function(t){this.streamRequest||(this.streamRequest=new c),this.streamRequest.adTagParameters=e(t)},q.prototype.requestStream=function(e){const s=(e=>{if(e instanceof c)return e;if(t(e)){if("string"==typeof e.liveStreamEventId)return new l(e);if("string"==typeof e.contentSourceUrl||"string"==typeof e.vodConfigId||"string"==typeof e.adTagUrl)return new p(e);if("string"==typeof e.customAssetKey)return new h(e);if("string"==typeof e.assetKey)return new u(e);if("string"==typeof e.contentSourceId||"string"==typeof e.videoId)return new d(e)}return new c})(e);this.streamRequest=s;const i=(t,e)=>{var s;this.streamData=e,(t=>t===m.Type.LOADED||t===m.Type.STREAM_INITIALIZED)(t)&&j(this),s=()=>{this.dispatchEvent(new m(m.Type.STREAM_INITIALIZED,e)),this.dispatchEvent(new m(t,e))},"function"!=typeof requestAnimationFrame?setTimeout(s,0):requestAnimationFrame(s)};if(!(t=>D(t)||b(t)||(t=>{const e=t;return"string"==typeof e.liveStreamEventId&&e.liveStreamEventId.length>0})(t)||(t=>{const e=t,s="string"==typeof e.contentSourceUrl&&e.contentSourceUrl.length>0,i="string"==typeof e.vodConfigId&&e.vodConfigId.length>0;return s||i})(t)||k(t))(s))return void i(m.Type.ERROR,w(s,this.cuepoints,"Missing stream request identifiers"));const o=(t=>b(t)?[C(t,M),C(t,K)]:D(t)?[P(t,M),P(t,K)]:k(t)?[L(t,M),L(t,K)]:[])(s);if(o.length>0){const e=s,n=async s=>{try{const n=await fetch(o[s],{method:"POST",credentials:"include"}),r=await(async e=>{const s=e;if(s&&!1===s.ok)throw new Error(`Stream initialization failed with status ${String(s.status||0)}`);if(s&&"function"==typeof s.json){const e=await s.json();return t(e)?e:{}}return t(e)?e:{}})(n);if(this.streamRequest!==e)return;const a=N(e,this.cuepoints,r),c=a.errorMessage?m.Type.ERROR:m.Type.LOADED;i(c,a)}catch(r){if(this.streamRequest!==e)return;if(s+1<o.length)return void await n(s+1);i(m.Type.ERROR,w(e,this.cuepoints,(e=>t(e)&&"string"==typeof e.message&&e.message.length>0?e.message:"Stream initialization failed")(r)))}};n(0)}else i(m.Type.LOADED,w(s,this.cuepoints,null))},q.prototype.reset=function(){this.cuepoints=[],this.lastMetadata=null,this.lastTimedMetadata=null,this.streamData=new f,this.streamRequest=null},q.prototype.setClickElement=function(t){this.adUiElement||(this.clickElement=t)},q.prototype.streamTimeForContentTime=function(t){return"number"==typeof t?t:0};const B={customUi:{UiOptions:function(e){this.aboutThisAdSupport=!1,this.skippableSupport=!1,t(e)&&Object.assign(this,e),this.aboutThisAdSupport=Boolean(this.aboutThisAdSupport),this.skippableSupport=Boolean(this.skippableSupport)}},DaiSdkSettings:new O,LiveStreamRequest:u,PodStreamRequest:h,StreamData:f,StreamEvent:m,StreamManager:q,StreamRequest:c,ui:A,UiSettings:g,VideoStitcherLiveStreamRequest:l,VideoStitcherVodStreamRequest:p,VODStreamRequest:d},F=window,H=t(F.google)?F.google:{};t(F.google)||(F.google=H);const V=t(H.ima)?H.ima:{};H.ima=V;const $=t(V.dai)?V.dai:{};V.dai=$;const G=t($.api)?$.api:{};$.api=G,Object.assign(G,B)}GoogleIma3Dai();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.f04ef6cd522f3510fa620286ce3aaa5e === t) return;
            function GoogleIma3Dai() {
                const t = t => "object" == typeof t && null !== t, e = e => {
                    if (!t(e)) return {};
                    const s = {}, i = Object.keys(e);
                    for (let t = 0; t < i.length; t += 1) {
                        const o = i[t];
                        s[o] = String(e[o]);
                    }
                    return s;
                }, s = t => "string" == typeof t && t.length > 0 ? t : null, i = t => {
                    t.listeners = new Map;
                }, o = t => {
                    if ("string" == typeof t) return [ t ];
                    if (!Array.isArray(t)) return [];
                    const e = [];
                    for (let s = 0; s < t.length; s += 1) {
                        const i = t[s];
                        "string" == typeof i && e.push(i);
                    }
                    return e;
                }, n = (s, i) => {
                    s.adTagParameters = {}, s.apiKey = null, s.authToken = null, s.format = "hls", s.networkCode = null, 
                    s.omidAccessModeRules = null, s.streamActivityMonitorId = null, s.ui = {
                        custom: null
                    }, t(i) && Object.assign(s, i), s.adTagParameters = e(s.adTagParameters), s.ui = (e => {
                        if (!t(e)) return {
                            custom: null
                        };
                        const s = Object.assign({
                            custom: null
                        }, e);
                        return s.custom = t(s.custom) ? s.custom : null, s;
                    })(s.ui), "string" == typeof s.format && 0 !== s.format.length || (s.format = "hls");
                }, r = (t, e) => {
                    n(t, e), t.customAssetKey = "string" == typeof t.customAssetKey ? t.customAssetKey : "";
                }, a = function() {
                    i(this);
                };
                a.prototype.addEventListener = function(t, e) {
                    if ("function" != typeof e) return;
                    const s = o(t);
                    for (let t = 0; t < s.length; t += 1) {
                        const i = s[t];
                        this.listeners.has(i) || this.listeners.set(i, new Set);
                        const o = this.listeners.get(i);
                        o && o.add(e);
                    }
                }, a.prototype.removeEventListener = function(t, e) {
                    if ("function" != typeof e) return;
                    const s = o(t);
                    for (let t = 0; t < s.length; t += 1) {
                        const i = this.listeners.get(s[t]);
                        i && i.delete(e);
                    }
                }, a.prototype.dispatchEvent = function(t) {
                    const e = this.listeners.get(t.type);
                    if (e) for (const s of Array.from(e)) try {
                        s(t);
                    } catch (t) {
                        logMessage(source, t);
                    }
                };
                const c = function(t) {
                    n(this, t);
                };
                c.StreamFormat = {
                    DASH: "dash",
                    HLS: "hls"
                };
                const u = function(t) {
                    n(this, t), this.assetKey = "string" == typeof this.assetKey ? this.assetKey : "";
                };
                Object.setPrototypeOf(u.prototype, c.prototype);
                const h = function(t) {
                    r(this, t);
                };
                Object.setPrototypeOf(h.prototype, c.prototype);
                const l = function(e) {
                    r(this, e), this.liveStreamEventId = "string" == typeof this.liveStreamEventId ? this.liveStreamEventId : "", 
                    this.oAuthToken = "string" == typeof this.oAuthToken ? this.oAuthToken : null, this.projectNumber = "string" == typeof this.projectNumber ? this.projectNumber : null, 
                    this.region = "string" == typeof this.region ? this.region : null, this.videoStitcherSessionOptions = t(this.videoStitcherSessionOptions) ? this.videoStitcherSessionOptions : null;
                };
                Object.setPrototypeOf(l.prototype, h.prototype);
                const p = function(e) {
                    n(this, e), this.adTagUrl = "string" == typeof this.adTagUrl ? this.adTagUrl : "", 
                    this.contentSourceUrl = "string" == typeof this.contentSourceUrl ? this.contentSourceUrl : "", 
                    this.oAuthToken = "string" == typeof this.oAuthToken ? this.oAuthToken : null, this.projectNumber = "string" == typeof this.projectNumber ? this.projectNumber : null, 
                    this.region = "string" == typeof this.region ? this.region : null, this.videoStitcherSessionOptions = t(this.videoStitcherSessionOptions) ? this.videoStitcherSessionOptions : null, 
                    this.vodConfigId = "string" == typeof this.vodConfigId ? this.vodConfigId : "";
                };
                Object.setPrototypeOf(p.prototype, c.prototype);
                const d = function(t) {
                    n(this, t), this.contentSourceId = "string" == typeof this.contentSourceId ? this.contentSourceId : "", 
                    this.videoId = "string" == typeof this.videoId ? this.videoId : "";
                };
                Object.setPrototypeOf(d.prototype, c.prototype);
                const f = function(e) {
                    this.adPeriodData = null, this.adProgressData = null, this.cuepoints = [], this.errorMessage = null, 
                    this.manifestFormat = "HLS", this.streamId = null, this.subtitles = [], this.url = "", 
                    t(e) && Object.assign(this, e);
                }, g = function(t, e, s) {
                    this.type = t, this.streamData = e || new f, this.ad = s || null;
                };
                g.Type = {
                    AD_BREAK_ENDED: "adBreakEnded",
                    AD_BREAK_STARTED: "adBreakStarted",
                    AD_PERIOD_ENDED: "adPeriodEnded",
                    AD_PERIOD_STARTED: "adPeriodStarted",
                    AD_PROGRESS: "adProgress",
                    CLICK: "click",
                    COMPLETE: "complete",
                    CUEPOINTS_CHANGED: "cuepointsChanged",
                    ERROR: "error",
                    FIRST_QUARTILE: "firstquartile",
                    HIDE_AD_UI: "hideAdUi",
                    LOADED: "loaded",
                    MIDPOINT: "midpoint",
                    PAUSED: "paused",
                    RESUMED: "resumed",
                    SHOW_AD_UI: "showAdUi",
                    SKIPPABLE_STATE_CHANGED: "skippableStateChanged",
                    SKIPPED: "skip",
                    STARTED: "started",
                    STREAM_INITIALIZED: "streamInitialized",
                    THIRD_QUARTILE: "thirdquartile",
                    VIDEO_CLICKED: "videoClicked"
                }, g.prototype.getAd = function() {
                    return this.ad;
                }, g.prototype.getStreamData = function() {
                    return this.streamData;
                };
                const m = function() {
                    this.locale = "en";
                };
                m.prototype.getLocale = function() {
                    return this.locale;
                }, m.prototype.setLocale = function(t) {
                    "string" == typeof t && t.length > 0 && (this.locale = t);
                };
                const y = {
                    EXTERNAL: "external",
                    NOT_SUPPORTED: "notSupported"
                }, S = function(e) {
                    this.altText = "", this.height = 0, this.url = "", this.width = 0, t(e) && Object.assign(this, e), 
                    this.altText = s(this.altText) || "", this.height = "number" == typeof this.height ? this.height : 0, 
                    this.url = s(this.url) || "", this.width = "number" == typeof this.width ? this.width : 0;
                }, T = function(e) {
                    if (this.clickable = !1, this.required = !1, t(e) && Object.assign(this, e), this.clickable = Boolean(this.clickable), 
                    this.required = Boolean(this.required), Array.isArray(this.imageVariants)) {
                        const t = [];
                        for (let e = 0; e < this.imageVariants.length; e += 1) t.push(new S(this.imageVariants[e]));
                        this.imageVariants = t;
                    }
                };
                T.UiImage = S;
                const E = function(e) {
                    this.aboutThisAdSupport = !1, this.clickThroughNavigation = y.NOT_SUPPORTED, this.skippableSupport = !1, 
                    t(e) && Object.assign(this, e), this.aboutThisAdSupport = Boolean(this.aboutThisAdSupport), 
                    this.clickThroughNavigation = this.clickThroughNavigation === y.EXTERNAL ? y.EXTERNAL : y.NOT_SUPPORTED, 
                    this.skippableSupport = Boolean(this.skippableSupport);
                };
                E.ClickThroughNavigation = y;
                const I = new WeakMap, A = function(e) {
                    I.set(this, t(e) ? e : {});
                };
                A.prototype.onClick = function(t, e) {
                    const s = I.get(this);
                    s && "function" == typeof s.onClick && s.onClick(t, e);
                }, A.prototype.setVisibleElements = function(t) {
                    const e = I.get(this);
                    e && "function" == typeof e.setVisibleElements && e.setVisibleElements(t);
                }, A.prototype.getConfig = function() {
                    const t = I.get(this);
                    if (!t || "function" != typeof t.getConfig) return new Map;
                    const e = t.getConfig();
                    return e instanceof Map ? e : new Map;
                }, A.UiData = T, A.UiKey = {
                    ABOUT_THIS_AD_FALLBACK_IMAGE: "aboutThisAdFallbackImage",
                    ABOUT_THIS_AD_ICON: "aboutThisAdIcon",
                    AD_TITLE: "adTitle",
                    ATTRIBUTION: "attribution",
                    AUTHOR_ICON: "authorIcon",
                    AUTHOR_TITLE: "authorTitle",
                    CALL_TO_ACTION: "callToAction",
                    PRE_SKIP: "preSkip",
                    SKIP_BUTTON: "skipButton",
                    VIDEO_OVERLAY: "videoOverlay"
                }, A.UiOptions = E;
                const v = new WeakMap, O = function() {
                    v.set(this, {});
                };
                O.prototype.getFeatureFlags = function() {
                    return (t => {
                        const e = v.get(t);
                        if (e) return e;
                        const s = {};
                        return v.set(t, s), s;
                    })(this);
                }, O.prototype.setFeatureFlags = function(t) {
                    v.set(this, Object.assign({}, t));
                };
                const D = t => {
                    const e = t;
                    return "string" == typeof e.assetKey && e.assetKey.length > 0;
                }, b = t => {
                    const e = t;
                    return "string" == typeof e.networkCode && e.networkCode.length > 0 && "string" == typeof e.customAssetKey && e.customAssetKey.length > 0;
                }, k = t => {
                    const e = t;
                    return "string" == typeof e.contentSourceId && e.contentSourceId.length > 0 && "string" == typeof e.videoId && e.videoId.length > 0;
                }, R = t => {
                    const e = t, s = t, i = t, o = t;
                    return "string" == typeof i.vodConfigId && i.vodConfigId.length > 0 ? `mock-video-stitcher-vod-${i.vodConfigId}` : "string" == typeof i.contentSourceUrl && i.contentSourceUrl.length > 0 ? "mock-video-stitcher-vod" : "string" == typeof s.liveStreamEventId && s.liveStreamEventId.length > 0 ? `mock-video-stitcher-live-${s.liveStreamEventId}` : "string" == typeof e.assetKey && e.assetKey.length > 0 ? `mock-live-${e.assetKey}` : "string" == typeof o.videoId && o.videoId.length > 0 ? `mock-vod-${o.videoId}` : "mock-stream";
                }, w = t => "string" == typeof t.format && "dash" === t.format.toLowerCase() ? "DASH" : "HLS", _ = (e, s, i, o) => {
                    const n = new f({
                        cuepoints: s.slice(),
                        errorMessage: i,
                        manifestFormat: w(e),
                        streamId: R(e),
                        url: ""
                    });
                    return t(o) && Object.assign(n, o), n;
                }, U = (t, e) => {
                    const s = Object.keys(e.adTagParameters);
                    for (let i = 0; i < s.length; i += 1) {
                        const o = s[i];
                        t.searchParams.set(o, e.adTagParameters[o]);
                    }
                    e.apiKey && t.searchParams.set("api-key", e.apiKey), e.authToken && t.searchParams.set("auth-token", e.authToken), 
                    e.streamActivityMonitorId && t.searchParams.set("dai-sam-id", e.streamActivityMonitorId);
                }, P = (t, e) => {
                    const s = new URL(`${e}/ssai/event/${t.assetKey}/streams`);
                    return U(s, t), s.toString();
                }, C = (t, e) => {
                    const s = new URL(`${e}/ssai/pods/api/v1/network/${t.networkCode}/custom_asset/${t.customAssetKey}/stream`), i = "dash" === t.format.toLowerCase() ? "dash" : "hls";
                    return U(s, t), s.searchParams.set("manifest-type", i), s.toString();
                }, L = (t, e) => {
                    const s = "dash" === t.format.toLowerCase() ? "dash" : "hls", i = new URL(`${e}/ondemand/${s}/content/${t.contentSourceId}/vid/${t.videoId}/streams`);
                    return U(i, t), i.toString();
                }, M = "https://dai.google.com", K = "https://pubads.g.doubleclick.net", N = (t, e, i) => {
                    const o = s(i.pod_manifest_url) || s(i.podManifestUrl) || "", n = s(i.stream_id) || s(i.streamId), r = s(i.stream_manifest) || s(i.streamUrl) || o || "", a = (t => s(t.errorMessage) || s(t.error_message))(i), c = r.length > 0 || null !== n && n.length > 0, u = a || (c ? null : "Stream initialization response missing stream URL"), h = s(i.manifest_format) || s(i.manifestFormat) || w(t), l = n || R(t), p = Array.isArray(i.subtitles) ? i.subtitles : [];
                    return _(t, e, u, {
                        manifestFormat: h,
                        podManifestUrl: o,
                        pod_manifest_url: o,
                        streamId: l,
                        subtitles: p,
                        url: r
                    });
                }, j = t => {
                    (t => {
                        t.adUiElement && (t.adUiElement.style.display = "none");
                    })(t), (t => {
                        t.videoElement && !t.videoElement.controls && (t.videoElement.controls = !0);
                    })(t);
                }, q = function(t, e, s) {
                    i(this), this.videoElement = t || null, this.adUiElement = e || null, this.uiSettings = s || new m, 
                    this.clickElement = e || null, this.streamData = new f, this.streamMonitor = {}, 
                    this.streamRequest = null, this.cuepoints = [], this.lastMetadata = null, this.lastTimedMetadata = null;
                };
                Object.setPrototypeOf(q.prototype, a.prototype), q.prototype.contentTimeForStreamTime = function(t) {
                    return "number" == typeof t ? t : 0;
                }, q.prototype.destroy = function() {
                    this.reset();
                }, q.prototype.focus = function() {
                    const t = this.clickElement;
                    if (t && "function" == typeof t.focus) try {
                        t.focus();
                    } catch (t) {
                        logMessage(source, t);
                    }
                }, q.prototype.getAdSkippableState = function() {
                    return !0;
                }, q.prototype.getStreamData = function() {
                    return this.streamData;
                }, q.prototype.loadStreamMetadata = function() {
                    j(this), this.dispatchEvent(new g(g.Type.LOADED, this.streamData));
                }, q.prototype.onTimedMetadata = function(t) {
                    this.lastTimedMetadata = t;
                }, q.prototype.previousCuePointForStreamTime = function(t) {
                    let e = null;
                    for (let s = 0; s < this.cuepoints.length; s += 1) {
                        const i = this.cuepoints[s];
                        "number" == typeof i.start && i.start <= t && (e = i);
                    }
                    return e;
                }, q.prototype.processMetadata = function(t, e, s) {
                    this.lastMetadata = {
                        data: e,
                        timestamp: s,
                        type: t
                    };
                }, q.prototype.replaceAdTagParameters = function(t) {
                    this.streamRequest || (this.streamRequest = new c), this.streamRequest.adTagParameters = e(t);
                }, q.prototype.requestStream = function(e) {
                    const s = (e => {
                        if (e instanceof c) return e;
                        if (t(e)) {
                            if ("string" == typeof e.liveStreamEventId) return new l(e);
                            if ("string" == typeof e.contentSourceUrl || "string" == typeof e.vodConfigId || "string" == typeof e.adTagUrl) return new p(e);
                            if ("string" == typeof e.customAssetKey) return new h(e);
                            if ("string" == typeof e.assetKey) return new u(e);
                            if ("string" == typeof e.contentSourceId || "string" == typeof e.videoId) return new d(e);
                        }
                        return new c;
                    })(e);
                    this.streamRequest = s;
                    const i = (t, e) => {
                        var s;
                        this.streamData = e, (t => t === g.Type.LOADED || t === g.Type.STREAM_INITIALIZED)(t) && j(this), 
                        s = () => {
                            this.dispatchEvent(new g(g.Type.STREAM_INITIALIZED, e)), this.dispatchEvent(new g(t, e));
                        }, "function" != typeof requestAnimationFrame ? setTimeout(s, 0) : requestAnimationFrame(s);
                    };
                    if (!(t => D(t) || b(t) || (t => {
                        const e = t;
                        return "string" == typeof e.liveStreamEventId && e.liveStreamEventId.length > 0;
                    })(t) || (t => {
                        const e = t, s = "string" == typeof e.contentSourceUrl && e.contentSourceUrl.length > 0, i = "string" == typeof e.vodConfigId && e.vodConfigId.length > 0;
                        return s || i;
                    })(t) || k(t))(s)) return void i(g.Type.ERROR, _(s, this.cuepoints, "Missing stream request identifiers"));
                    const o = (t => b(t) ? [ C(t, M), C(t, K) ] : D(t) ? [ P(t, M), P(t, K) ] : k(t) ? [ L(t, M), L(t, K) ] : [])(s);
                    if (o.length > 0) {
                        const e = s, n = async s => {
                            try {
                                const n = await fetch(o[s], {
                                    method: "POST",
                                    credentials: "include"
                                }), r = await (async e => {
                                    const s = e;
                                    if (s && !1 === s.ok) throw new Error(`Stream initialization failed with status ${String(s.status || 0)}`);
                                    if (s && "function" == typeof s.json) {
                                        const e = await s.json();
                                        return t(e) ? e : {};
                                    }
                                    return t(e) ? e : {};
                                })(n);
                                if (this.streamRequest !== e) return;
                                const a = N(e, this.cuepoints, r), c = a.errorMessage ? g.Type.ERROR : g.Type.LOADED;
                                i(c, a);
                            } catch (r) {
                                if (this.streamRequest !== e) return;
                                if (s + 1 < o.length) return void await n(s + 1);
                                i(g.Type.ERROR, _(e, this.cuepoints, (e => t(e) && "string" == typeof e.message && e.message.length > 0 ? e.message : "Stream initialization failed")(r)));
                            }
                        };
                        n(0);
                    } else i(g.Type.LOADED, _(s, this.cuepoints, null));
                }, q.prototype.reset = function() {
                    this.cuepoints = [], this.lastMetadata = null, this.lastTimedMetadata = null, this.streamData = new f, 
                    this.streamRequest = null;
                }, q.prototype.setClickElement = function(t) {
                    this.adUiElement || (this.clickElement = t);
                }, q.prototype.streamTimeForContentTime = function(t) {
                    return "number" == typeof t ? t : 0;
                };
                const B = {
                    customUi: {
                        UiOptions: function(e) {
                            this.aboutThisAdSupport = !1, this.skippableSupport = !1, t(e) && Object.assign(this, e), 
                            this.aboutThisAdSupport = Boolean(this.aboutThisAdSupport), this.skippableSupport = Boolean(this.skippableSupport);
                        }
                    },
                    DaiSdkSettings: new O,
                    LiveStreamRequest: u,
                    PodStreamRequest: h,
                    StreamData: f,
                    StreamEvent: g,
                    StreamManager: q,
                    StreamRequest: c,
                    ui: A,
                    UiSettings: m,
                    VideoStitcherLiveStreamRequest: l,
                    VideoStitcherVodStreamRequest: p,
                    VODStreamRequest: d
                }, F = window, H = t(F.google) ? F.google : {};
                t(F.google) || (F.google = H);
                const V = t(H.ima) ? H.ima : {};
                H.ima = V;
                const $ = t(V.dai) ? V.dai : {};
                V.dai = $;
                const G = t($.api) ? $.api : {};
                $.api = G, Object.assign(G, B);
            }
            GoogleIma3Dai();
            Object.defineProperty(Window.prototype.toString, "f04ef6cd522f3510fa620286ce3aaa5e", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f04ef6cd522f3510fa620286ce3aaa5e" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{document.querySelectorAll(\'a[href^="https://af.gog.com/game/"]\').forEach((t=>{const e=t.getAttribute("href").replace("https://af.gog.com/","https://www.gog.com/");t.setAttribute("href",e)}))}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["639105ecfaab3d5ad7901b589aedc339"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                document.querySelectorAll('a[href^="https://af.gog.com/game/"]').forEach((e => {
                    const t = e.getAttribute("href").replace("https://af.gog.com/", "https://www.gog.com/");
                    e.setAttribute("href", t);
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "639105ecfaab3d5ad7901b589aedc339", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "639105ecfaab3d5ad7901b589aedc339" due to: ' + e);
        }
    },
    "new MutationObserver((_,o)=>{const c=document.getElementById('bookingPromo');c?.checked&&(c.click(),o.disconnect())}).observe(document,{childList:true,subtree:true});": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1b4d1beb1c6a9dd1e3de56f33c55dfcf"] === e) return;
            new MutationObserver(((e, t) => {
                const d = document.getElementById("bookingPromo");
                d?.checked && (d.click(), t.disconnect());
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "1b4d1beb1c6a9dd1e3de56f33c55dfcf", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1b4d1beb1c6a9dd1e3de56f33c55dfcf" due to: ' + e);
        }
    },
    'window.addEventListener("load",(()=>{window.stop()}));': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["30a2cb89c6bbab38b94dced993fe90d2"] === e) return;
            window.addEventListener("load", (() => {
                window.stop();
            }));
            Object.defineProperty(Window.prototype.toString, "30a2cb89c6bbab38b94dced993fe90d2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "30a2cb89c6bbab38b94dced993fe90d2" due to: ' + e);
        }
    },
    '(()=>{const e={apply:(e,t,n)=>{try{const[e,r]=n,a=r?.toString();if("click"===e&&a?.includes("attached")&&t instanceof HTMLElement&&t.matches(".share-embed-container"))return}catch(e){}return Reflect.apply(e,t,n)}};window.EventTarget.prototype.addEventListener=new Proxy(window.EventTarget.prototype.addEventListener,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["671bbc53b2753ab1de38c607e44cff6b"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const [e, n] = r, o = n?.toString();
                            if ("click" === e && o?.includes("attached") && t instanceof HTMLElement && t.matches(".share-embed-container")) return;
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.EventTarget.prototype.addEventListener = new Proxy(window.EventTarget.prototype.addEventListener, e);
            })();
            Object.defineProperty(Window.prototype.toString, "671bbc53b2753ab1de38c607e44cff6b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "671bbc53b2753ab1de38c607e44cff6b" due to: ' + e);
        }
    },
    '(()=>{const noop=()=>{},callbacks=[];let player=window.KalturaPlayer||null,ready=false,head=0,flushTimer=null,fallbackTimer=null;const invoke=callback=>{try{callback([]);}catch{}};const flush=()=>{if(ready)return;ready=true;if(flushTimer!==null){clearTimeout(flushTimer);flushTimer=null;}if(fallbackTimer!==null){clearTimeout(fallbackTimer);fallbackTimer=null;}while(head<callbacks.length)invoke(callbacks[head++]);callbacks.length=0;head=0;};const scheduleFlush=()=>{if(ready||flushTimer!==null||callbacks.length===0)return;flushTimer=setTimeout(()=>{flushTimer=null;flush();},150);};const requestBids=(_,callback)=>{if(typeof callback!=="function")return;if(ready){invoke(callback);return;}callbacks.push(callback);if(fallbackTimer===null)fallbackTimer=setTimeout(()=>{fallbackTimer=null;flush();},4000);if(player)scheduleFlush();};try{Object.defineProperty(window,"PWT",{configurable:true,get:()=>({requestBids,generateConfForGPT:noop,addKeyValuePairsToGPTSlots:noop,generateDFPURL:noop}),set:noop});}catch{}try{Object.defineProperty(window,"KalturaPlayer",{configurable:true,get:()=>player,set:value=>{player=value;if(value)scheduleFlush();}});}catch{}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3f397f368bcb4e8868719fa70f673598"] === e) return;
            (() => {
                const e = () => {}, t = [];
                let l = window.KalturaPlayer || null, n = !1, r = 0, o = null, u = null;
                const i = e => {
                    try {
                        e([]);
                    } catch {}
                }, f = () => {
                    if (!n) {
                        n = !0;
                        if (null !== o) {
                            clearTimeout(o);
                            o = null;
                        }
                        if (null !== u) {
                            clearTimeout(u);
                            u = null;
                        }
                        for (;r < t.length; ) i(t[r++]);
                        t.length = 0;
                        r = 0;
                    }
                }, a = () => {
                    n || null !== o || 0 === t.length || (o = setTimeout((() => {
                        o = null;
                        f();
                    }), 150));
                }, c = (e, r) => {
                    if ("function" == typeof r) if (n) i(r); else {
                        t.push(r);
                        null === u && (u = setTimeout((() => {
                            u = null;
                            f();
                        }), 4e3));
                        l && a();
                    }
                };
                try {
                    Object.defineProperty(window, "PWT", {
                        configurable: !0,
                        get: () => ({
                            requestBids: c,
                            generateConfForGPT: e,
                            addKeyValuePairsToGPTSlots: e,
                            generateDFPURL: e
                        }),
                        set: e
                    });
                } catch {}
                try {
                    Object.defineProperty(window, "KalturaPlayer", {
                        configurable: !0,
                        get: () => l,
                        set: e => {
                            l = e;
                            e && a();
                        }
                    });
                } catch {}
            })();
            Object.defineProperty(Window.prototype.toString, "3f397f368bcb4e8868719fa70f673598", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3f397f368bcb4e8868719fa70f673598" due to: ' + e);
        }
    },
    '(()=>{window.valstream=window.valstream||{},window.valstream.queue=window.valstream.queue||[],window.valstream.queue.push=e=>{if("function"==typeof e)try{e()}catch(e){}};})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bc60fc11e9c3b2a22d49c15918d91e72 === e) return;
            window.valstream = window.valstream || {}, window.valstream.queue = window.valstream.queue || [], 
            window.valstream.queue.push = e => {
                if ("function" == typeof e) try {
                    e();
                } catch (e) {}
            };
            Object.defineProperty(Window.prototype.toString, "bc60fc11e9c3b2a22d49c15918d91e72", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bc60fc11e9c3b2a22d49c15918d91e72" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,n)=>"data:text/javascript;base64,KCk9Pnt9"!==e&&Reflect.apply(t,e,n)};window.String.prototype.includes=new Proxy(window.String.prototype.includes,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.be0a03459654f3c6591908806278974c === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => "data:text/javascript;base64,KCk9Pnt9" !== t && Reflect.apply(e, t, o)
                };
                window.String.prototype.includes = new Proxy(window.String.prototype.includes, e);
            })();
            Object.defineProperty(Window.prototype.toString, "be0a03459654f3c6591908806278974c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "be0a03459654f3c6591908806278974c" due to: ' + e);
        }
    },
    '(()=>{window.addEventListener("click",(function(t){const e=t?.target?.closest?.(".BottomRecirc a[href].Post-item");e&&(t.preventDefault(),location.assign(e.href))}),!0);})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4dc032bef8d7d5715dc533a301523f7e"] === e) return;
            window.addEventListener("click", (function(e) {
                const t = e?.target?.closest?.(".BottomRecirc a[href].Post-item");
                t && (e.preventDefault(), location.assign(t.href));
            }), !0);
            Object.defineProperty(Window.prototype.toString, "4dc032bef8d7d5715dc533a301523f7e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4dc032bef8d7d5715dc533a301523f7e" due to: ' + e);
        }
    },
    '(()=>{const t={apply:async(t,e,r)=>{try{const o=await Reflect.apply(t,e,r);return o?.feed&&Array.isArray(o.feed)&&o.feed.forEach((t=>{t?.data?.shortUrl&&t?.data?.webStoryAction&&Object.keys(t.data.webStoryAction).forEach((e=>{const r=t.data.webStoryAction.webUrl;if("string"==typeof r){const e=r.split("web-blocker"),o=e.length>1?e[1]:null;if(o){const e=document.querySelector(`a[href*="${o}"]`);e&&(e.href=t.data.shortUrl,e.setAttribute("web-blocker","true"))}}t.data.webStoryAction[e]=t.data.shortUrl}))})),o}catch(t){console.trace("Error occurred:",t)}return await Reflect.apply(t,e,r)}};window.Response.prototype.json=new Proxy(window.Response.prototype.json,t),window.addEventListener("click",(function(t){t&&("A"===t.target?.nodeName||"H3"===t.target?.nodeName&&t.target?.closest("li")?.querySelector(\'a[web-blocker="true"]\'))&&t.stopPropagation()}),!0)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["32d2bdde9819ba509479277938f60b35"] === e) return;
            (() => {
                const e = {
                    apply: async (e, t, r) => {
                        try {
                            const o = await Reflect.apply(e, t, r);
                            return o?.feed && Array.isArray(o.feed) && o.feed.forEach((e => {
                                e?.data?.shortUrl && e?.data?.webStoryAction && Object.keys(e.data.webStoryAction).forEach((t => {
                                    const r = e.data.webStoryAction.webUrl;
                                    if ("string" == typeof r) {
                                        const t = r.split("web-blocker"), o = t.length > 1 ? t[1] : null;
                                        if (o) {
                                            const t = document.querySelector(`a[href*="${o}"]`);
                                            t && (t.href = e.data.shortUrl, t.setAttribute("web-blocker", "true"));
                                        }
                                    }
                                    e.data.webStoryAction[t] = e.data.shortUrl;
                                }));
                            })), o;
                        } catch (e) {
                            console.trace("Error occurred:", e);
                        }
                        return await Reflect.apply(e, t, r);
                    }
                };
                window.Response.prototype.json = new Proxy(window.Response.prototype.json, e), window.addEventListener("click", (function(e) {
                    e && ("A" === e.target?.nodeName || "H3" === e.target?.nodeName && e.target?.closest("li")?.querySelector('a[web-blocker="true"]')) && e.stopPropagation();
                }), !0);
            })();
            Object.defineProperty(Window.prototype.toString, "32d2bdde9819ba509479277938f60b35", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "32d2bdde9819ba509479277938f60b35" due to: ' + e);
        }
    },
    'document.cookie="dl-mobile-banner=hidden;path=/";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8b440f9710dbfd56131d1f8c2abc993c"] === e) return;
            document.cookie = "dl-mobile-banner=hidden;path=/";
            Object.defineProperty(Window.prototype.toString, "8b440f9710dbfd56131d1f8c2abc993c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8b440f9710dbfd56131d1f8c2abc993c" due to: ' + e);
        }
    },
    'document.cookie="downloadcta-state=hidden;path=/";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1d980de172103bc108eaf73424fc9bb2"] === e) return;
            document.cookie = "downloadcta-state=hidden;path=/";
            Object.defineProperty(Window.prototype.toString, "1d980de172103bc108eaf73424fc9bb2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1d980de172103bc108eaf73424fc9bb2" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("native-app-topper")&&(document.cookie="native-app-topper="+Date.now()+"; path=/;",location.reload())})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9d74c934588df2de463c39e31e3adc10"] === e) return;
            -1 == document.cookie.indexOf("native-app-topper") && (document.cookie = "native-app-topper=" + Date.now() + "; path=/;", 
            location.reload());
            Object.defineProperty(Window.prototype.toString, "9d74c934588df2de463c39e31e3adc10", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9d74c934588df2de463c39e31e3adc10" due to: ' + e);
        }
    },
    '(function(){var a=new Date;a=a.getFullYear()+"-"+(a.getMonth()+1)+"-"+a.getDate();document.cookie="closed="+a})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fe33bd03974a18f9ee09ea4bd62ae980 === e) return;
            !function() {
                var e = new Date;
                e = e.getFullYear() + "-" + (e.getMonth() + 1) + "-" + e.getDate();
                document.cookie = "closed=" + e;
            }();
            Object.defineProperty(Window.prototype.toString, "fe33bd03974a18f9ee09ea4bd62ae980", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fe33bd03974a18f9ee09ea4bd62ae980" due to: ' + e);
        }
    },
    'document.cookie="com.digidust.elokence.akinator.freemium-smartbanner-closed=true; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6e884abc83f56c42a030fb5b7c6a7e21"] === e) return;
            document.cookie = "com.digidust.elokence.akinator.freemium-smartbanner-closed=true; path=/;";
            Object.defineProperty(Window.prototype.toString, "6e884abc83f56c42a030fb5b7c6a7e21", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6e884abc83f56c42a030fb5b7c6a7e21" due to: ' + e);
        }
    },
    'document.cookie="sb-closed=true; path=/;";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5d933778415cb98cdeaf6df08d1c3ad3"] === e) return;
            document.cookie = "sb-closed=true; path=/;";
            Object.defineProperty(Window.prototype.toString, "5d933778415cb98cdeaf6df08d1c3ad3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5d933778415cb98cdeaf6df08d1c3ad3" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/loadAppStoreBanner/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4a9a4c88d375de003f5ff00b3d926a2e"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/loadAppStoreBanner/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "4a9a4c88d375de003f5ff00b3d926a2e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4a9a4c88d375de003f5ff00b3d926a2e" due to: ' + e);
        }
    },
    '(()=>{const t={construct:(t,e,n)=>{const r=e[0],o=r?.toString(),c=o?.includes("if(null==e?void 0:e.length)");return c&&(e[0]=()=>{}),Reflect.construct(t,e,n)}};window.IntersectionObserver=new Proxy(window.IntersectionObserver,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0086f61b25ccbf8ddee8ffb7e31168e9"] === e) return;
            (() => {
                const e = {
                    construct: (e, t, r) => {
                        const n = t[0], o = n?.toString(), c = o?.includes("if(null==e?void 0:e.length)");
                        return c && (t[0] = () => {}), Reflect.construct(e, t, r);
                    }
                };
                window.IntersectionObserver = new Proxy(window.IntersectionObserver, e);
            })();
            Object.defineProperty(Window.prototype.toString, "0086f61b25ccbf8ddee8ffb7e31168e9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0086f61b25ccbf8ddee8ffb7e31168e9" due to: ' + e);
        }
    },
    '(()=>{const t={construct:(t,e,n)=>{const r=e[0],o=r?.toString(),c=o?.includes("vidFloating");return c&&(e[0]=()=>{}),Reflect.construct(t,e,n)}};window.IntersectionObserver=new Proxy(window.IntersectionObserver,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["173c399349bb9c62a10677e96355749b"] === e) return;
            (() => {
                const e = {
                    construct: (e, t, r) => {
                        const n = t[0], o = n?.toString(), c = o?.includes("vidFloating");
                        return c && (t[0] = () => {}), Reflect.construct(e, t, r);
                    }
                };
                window.IntersectionObserver = new Proxy(window.IntersectionObserver, e);
            })();
            Object.defineProperty(Window.prototype.toString, "173c399349bb9c62a10677e96355749b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "173c399349bb9c62a10677e96355749b" due to: ' + e);
        }
    },
    '(()=>{var b=EventTarget.prototype.addEventListener,c=function(a,b){var c=document.querySelector("button.AppHeader-login, .AppHeader-userInfo > .AppHeader-profile > div > button.Button--blue");c&&b.bind(c)("click",function(){d.disconnect()},{once:!0})},d=new MutationObserver(function(){var a=document.querySelector(".Modal-wrapper .signFlowModal > .Modal-closeButton");a&&(d.disconnect(),e.disconnect(),a.click())});d.observe(document,{childList:!0,subtree:!0});var e=new MutationObserver(a=>{c(a,b)});e.observe(document,{childList:!0,subtree:!0}),setTimeout(function(){e.disconnect(),d.disconnect()},5E3)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f8538b151cd703002da3f4fc86771de0 === e) return;
            (() => {
                var e = EventTarget.prototype.addEventListener, t = new MutationObserver((function() {
                    var e = document.querySelector(".Modal-wrapper .signFlowModal > .Modal-closeButton");
                    e && (t.disconnect(), o.disconnect(), e.click());
                }));
                t.observe(document, {
                    childList: !0,
                    subtree: !0
                });
                var o = new MutationObserver((o => {
                    !function(e, o) {
                        var n = document.querySelector("button.AppHeader-login, .AppHeader-userInfo > .AppHeader-profile > div > button.Button--blue");
                        n && o.bind(n)("click", (function() {
                            t.disconnect();
                        }), {
                            once: !0
                        });
                    }(0, e);
                }));
                o.observe(document, {
                    childList: !0,
                    subtree: !0
                }), setTimeout((function() {
                    o.disconnect(), t.disconnect();
                }), 5e3);
            })();
            Object.defineProperty(Window.prototype.toString, "f8538b151cd703002da3f4fc86771de0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f8538b151cd703002da3f4fc86771de0" due to: ' + e);
        }
    },
    '(function(){if(!document.cookie.includes("zip_and_city=")){var a=encodeURIComponent(\'{"zip":"","city":""}\');document.cookie="zip_and_city="+a+"; path=/;"}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["150eefbfeffab2cb6822c774c048adf4"] === e) return;
            !function() {
                if (!document.cookie.includes("zip_and_city=")) {
                    var e = encodeURIComponent('{"zip":"","city":""}');
                    document.cookie = "zip_and_city=" + e + "; path=/;";
                }
            }();
            Object.defineProperty(Window.prototype.toString, "150eefbfeffab2cb6822c774c048adf4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "150eefbfeffab2cb6822c774c048adf4" due to: ' + e);
        }
    },
    "(function(){var b=window.alert;window.alert=function(a){if(!/do geolokalizacji/.test(a.toString()))return b(a)};})();": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["1362854a89198b0689400538f0b1a4dc"] === t) return;
            !function() {
                var t = window.alert;
                window.alert = function(e) {
                    if (!/do geolokalizacji/.test(e.toString())) return t(e);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "1362854a89198b0689400538f0b1a4dc", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "1362854a89198b0689400538f0b1a4dc" due to: ' + t);
        }
    },
    '(function(){var a=new Date,b=a.getTime();document.cookie="ucs=lbit="+b})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bc114c1bbc5dee318bd43b511cdcb308 === e) return;
            !function() {
                var e = (new Date).getTime();
                document.cookie = "ucs=lbit=" + e;
            }();
            Object.defineProperty(Window.prototype.toString, "bc114c1bbc5dee318bd43b511cdcb308", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bc114c1bbc5dee318bd43b511cdcb308" due to: ' + e);
        }
    },
    "var _st = window.setTimeout; window.setTimeout = function(a, b) { if(!/loginPopup.show/.test(a)){ _st(a,b);}};": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["1042964cb83bcd640195f230a152da77"] === t) return;
            var _st = window.setTimeout;
            window.setTimeout = function(t, e) {
                /loginPopup.show/.test(t) || _st(t, e);
            };
            Object.defineProperty(Window.prototype.toString, "1042964cb83bcd640195f230a152da77", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "1042964cb83bcd640195f230a152da77" due to: ' + t);
        }
    },
    "setInterval(function() { var el = document.querySelector('.howto-video video'); if (el) { el.pause(); el.src = ''; }}, 100);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6037ae33aba3b05f056f756787dd2f13"] === e) return;
            setInterval((function() {
                var e = document.querySelector(".howto-video video");
                if (e) {
                    e.pause();
                    e.src = "";
                }
            }), 100);
            Object.defineProperty(Window.prototype.toString, "6037ae33aba3b05f056f756787dd2f13", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6037ae33aba3b05f056f756787dd2f13" due to: ' + e);
        }
    },
    'document.addEventListener(\'DOMContentLoaded\', function(){setTimeout(function(){var a=document.querySelector(".onp-sl-content");if("function"===typeof jQuery&&"object"===typeof bizpanda.lockerOptions&&a)try{a=0;for(var c=Object.keys(bizpanda.lockerOptions);a<c.length;a++){var d=c[a];if(d.includes("onpLock")){var b=bizpanda.lockerOptions[d];b&&jQuery.ajax({url:b.ajaxUrl,method:"post",data:{lockerId:b.lockerId,action:"opanda_loader",hash:b.contentHash},success:function(a){var b=jQuery(".onp-sl-content"),c=jQuery(".onp-sl-social-locker"); b.append(a);b.css("display","block");c.css("display","none")}})}}}catch(e){}},1E3)});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f8726a98e9ee7f87afd7c9376374eb99 === e) return;
            document.addEventListener("DOMContentLoaded", (function() {
                setTimeout((function() {
                    var e = document.querySelector(".onp-sl-content");
                    if ("function" == typeof jQuery && "object" == typeof bizpanda.lockerOptions && e) try {
                        e = 0;
                        for (var o = Object.keys(bizpanda.lockerOptions); e < o.length; e++) {
                            var t = o[e];
                            if (t.includes("onpLock")) {
                                var n = bizpanda.lockerOptions[t];
                                n && jQuery.ajax({
                                    url: n.ajaxUrl,
                                    method: "post",
                                    data: {
                                        lockerId: n.lockerId,
                                        action: "opanda_loader",
                                        hash: n.contentHash
                                    },
                                    success: function(e) {
                                        var o = jQuery(".onp-sl-content"), t = jQuery(".onp-sl-social-locker");
                                        o.append(e);
                                        o.css("display", "block");
                                        t.css("display", "none");
                                    }
                                });
                            }
                        }
                    } catch (e) {}
                }), 1e3);
            }));
            Object.defineProperty(Window.prototype.toString, "f8726a98e9ee7f87afd7c9376374eb99", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f8726a98e9ee7f87afd7c9376374eb99" due to: ' + e);
        }
    },
    "(()=>{try{Object.defineProperty(window,'somS90wpw6',{value:true,writable:true,configurable:true});setInterval(()=>{try{if(window.somS90wpw6!==true)window.somS90wpw6=true}catch(e){}},50)}catch(e){}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["4e995e496a11dcf2dc2d2c43df92ba23"] === e) return;
            (() => {
                try {
                    Object.defineProperty(window, "somS90wpw6", {
                        value: !0,
                        writable: !0,
                        configurable: !0
                    });
                    setInterval((() => {
                        try {
                            !0 !== window.somS90wpw6 && (window.somS90wpw6 = !0);
                        } catch (e) {}
                    }), 50);
                } catch (e) {}
            })();
            Object.defineProperty(Window.prototype.toString, "4e995e496a11dcf2dc2d2c43df92ba23", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "4e995e496a11dcf2dc2d2c43df92ba23" due to: ' + e);
        }
    },
    "(()=>{try{const m=()=>{for(const s of document.querySelectorAll('ins.adsbygoogle')){const p=s.parentElement;if(!p)continue;const c=typeof p.className==='string'?p.className:'';if(!c.includes('api-ad-footer')&&!c.includes('web-ad-footer')&&!c.includes('intro-ad-footer')&&!c.includes('ad-rail')&&!c.includes('example-ad-sidebar'))continue;s.removeAttribute('data-ad-status');s.removeAttribute('data-adsbygoogle-status');const pr=p.getBoundingClientRect();s.style.setProperty('width',pr.width+'px','important');s.style.setProperty('height',pr.height+'px','important');s.style.setProperty('display','block','important');if(s.querySelector('[data-som-marker]'))continue;const cv=document.createElement('canvas');cv.setAttribute('data-som-marker','1');cv.style.cssText='width:10px;height:10px;display:block';s.appendChild(cv)}};m();document.addEventListener('DOMContentLoaded',m,{once:true});setInterval(m,500)}catch(e){}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b14d8a7c5b93fe158ba574990d481742 === e) return;
            (() => {
                try {
                    const e = () => {
                        for (const e of document.querySelectorAll("ins.adsbygoogle")) {
                            const t = e.parentElement;
                            if (!t) continue;
                            const o = "string" == typeof t.className ? t.className : "";
                            if (!(o.includes("api-ad-footer") || o.includes("web-ad-footer") || o.includes("intro-ad-footer") || o.includes("ad-rail") || o.includes("example-ad-sidebar"))) continue;
                            e.removeAttribute("data-ad-status");
                            e.removeAttribute("data-adsbygoogle-status");
                            const r = t.getBoundingClientRect();
                            e.style.setProperty("width", r.width + "px", "important");
                            e.style.setProperty("height", r.height + "px", "important");
                            e.style.setProperty("display", "block", "important");
                            if (e.querySelector("[data-som-marker]")) continue;
                            const a = document.createElement("canvas");
                            a.setAttribute("data-som-marker", "1");
                            a.style.cssText = "width:10px;height:10px;display:block";
                            e.appendChild(a);
                        }
                    };
                    e();
                    document.addEventListener("DOMContentLoaded", e, {
                        once: !0
                    });
                    setInterval(e, 500);
                } catch (e) {}
            })();
            Object.defineProperty(Window.prototype.toString, "b14d8a7c5b93fe158ba574990d481742", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b14d8a7c5b93fe158ba574990d481742" due to: ' + e);
        }
    },
    "document.addEventListener('DOMContentLoaded',function(){const o=new MutationObserver(function(m,b){const e=document.querySelector('.gtp-wrap.gtp-open button.gtp-decline');e&&e.click()});setTimeout(function(){o.disconnect()},60000);o.observe(document.body,{childList:!0,subtree:!0})})": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5d2ed20fe2cf48b0e460c65c0cdeff79"] === e) return;
            document.addEventListener("DOMContentLoaded", (function() {
                const e = new MutationObserver((function(e, t) {
                    const n = document.querySelector(".gtp-wrap.gtp-open button.gtp-decline");
                    n && n.click();
                }));
                setTimeout((function() {
                    e.disconnect();
                }), 6e4);
                e.observe(document.body, {
                    childList: !0,
                    subtree: !0
                });
            }));
            Object.defineProperty(Window.prototype.toString, "5d2ed20fe2cf48b0e460c65c0cdeff79", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5d2ed20fe2cf48b0e460c65c0cdeff79" due to: ' + e);
        }
    },
    '(()=>{let t,e=!0;document.addEventListener("click",(i=>{if(i.target.matches("button.button-login"))return e=!1,void(t&&(t.style.visibility="visible"));i.target.matches("button.close")&&document.querySelector("dialog.PartLoginModal").contains(i.target)&&(e=!0)}),!0),document.addEventListener("toggle",(i=>{i.target.matches("dialog.PartLoginModal")&&"open"===i.newState&&e&&(t=i.target,t.style.visibility="hidden",t.querySelector("button.close").click())}),!0)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["49ea6d8a2498702a6527351de1b83b18"] === e) return;
            (() => {
                let e, t = !0;
                document.addEventListener("click", (o => {
                    if (o.target.matches("button.button-login")) return t = !1, void (e && (e.style.visibility = "visible"));
                    o.target.matches("button.close") && document.querySelector("dialog.PartLoginModal").contains(o.target) && (t = !0);
                }), !0), document.addEventListener("toggle", (o => {
                    o.target.matches("dialog.PartLoginModal") && "open" === o.newState && t && (e = o.target, 
                    e.style.visibility = "hidden", e.querySelector("button.close").click());
                }), !0);
            })();
            Object.defineProperty(Window.prototype.toString, "49ea6d8a2498702a6527351de1b83b18", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "49ea6d8a2498702a6527351de1b83b18" due to: ' + e);
        }
    },
    "(function(){if(window.__cmgCont)return;window.__cmgCont=1;var S=['.game-meta-header','#continue-container','#timer-div'];var fk=function(e){var ks=Object.keys(e),i=0;for(;i<ks.length;i++){if(ks[i].indexOf('__reactFiber$')===0)return e[ks[i]]}return null};var get=function(){var i=0,j=0,es,e,b,n,m;for(;i<S.length;i++){es=document.querySelectorAll(S[i]);j=0;for(;j<es.length;j++){e=es[j];b=fk(e);for(n=0;b&&n<40;b=b.return,n++){m=b.memoizedProps;if(m&&typeof m.onContinue==='function')return m.onContinue}}}return null};var k=0,t=0,r=function(){var f=get();if(f){f();k+=1;if(k>3)return}t+=1;if(t>150)return;setTimeout(r,120)};setTimeout(r,0)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f6703934c6a19be573d585816a9f7130 === e) return;
            !function() {
                if (!window.__cmgCont) {
                    window.__cmgCont = 1;
                    var e = [ ".game-meta-header", "#continue-container", "#timer-div" ], n = function(e) {
                        for (var n = Object.keys(e), t = 0; t < n.length; t++) if (0 === n[t].indexOf("__reactFiber$")) return e[n[t]];
                        return null;
                    }, t = 0, r = 0, o = function() {
                        var i = function() {
                            for (var t, r, o, i, u, f = 0, c = 0; f < e.length; f++) {
                                t = document.querySelectorAll(e[f]);
                                c = 0;
                                for (;c < t.length; c++) {
                                    r = t[c];
                                    o = n(r);
                                    for (i = 0; o && i < 40; o = o.return, i++) if ((u = o.memoizedProps) && "function" == typeof u.onContinue) return u.onContinue;
                                }
                            }
                            return null;
                        }();
                        if (i) {
                            i();
                            if ((t += 1) > 3) return;
                        }
                        (r += 1) > 150 || setTimeout(o, 120);
                    };
                    setTimeout(o, 0);
                }
            }();
            Object.defineProperty(Window.prototype.toString, "f6703934c6a19be573d585816a9f7130", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f6703934c6a19be573d585816a9f7130" due to: ' + e);
        }
    },
    '(()=>{if(!location.href.includes("://embed.wcostream.com/inc/embed/index.php?file="))return;const e=`/inc/embed/video-js-new.php${location.search}`;location.href=e})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["87e40f3378bf9b805c8f9b3780009b47"] === e) return;
            (() => {
                if (!location.href.includes("://embed.wcostream.com/inc/embed/index.php?file=")) return;
                const e = `/inc/embed/video-js-new.php${location.search}`;
                location.href = e;
            })();
            Object.defineProperty(Window.prototype.toString, "87e40f3378bf9b805c8f9b3780009b47", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "87e40f3378bf9b805c8f9b3780009b47" due to: ' + e);
        }
    },
    '(()=>{if(!location.href.includes("/download-"))return;document.addEventListener("DOMContentLoaded",(()=>{document.querySelectorAll(\'#downloadpage > form[action][method="POST"] > input[value^="https://"]\').forEach((e=>{const o=e.closest("form");var t,n;o&&(t=o,n=e.value,t.addEventListener("click",(e=>{e.preventDefault(),window.location.href=n})))}))}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7d835d508a44fa6f33710266eee3a2c3"] === e) return;
            location.href.includes("/download-") && document.addEventListener("DOMContentLoaded", (() => {
                document.querySelectorAll('#downloadpage > form[action][method="POST"] > input[value^="https://"]').forEach((e => {
                    const o = e.closest("form");
                    var t, n;
                    o && (t = o, n = e.value, t.addEventListener("click", (e => {
                        e.preventDefault(), window.location.href = n;
                    })));
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "7d835d508a44fa6f33710266eee3a2c3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7d835d508a44fa6f33710266eee3a2c3" due to: ' + e);
        }
    },
    '(function(){try{var a=location.href.split("/#");if(a[1]){a=a[1];for(var b=0;10>b;b++){a=atob(a);try{var u=new URL(decodeURIComponent(a));var c=u.protocol==="http:"||u.protocol==="https:"}catch(d){c=!1}if(c)try{location.assign(u.href);break}catch(d){}}}}catch(d){}})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["4528af6d44eb12a761326328f63d77f5"] === t) return;
            !function() {
                try {
                    var t = location.href.split("/#");
                    if (t[1]) {
                        t = t[1];
                        for (var o = 0; 10 > o; o++) {
                            t = atob(t);
                            try {
                                var e = new URL(decodeURIComponent(t)), r = "http:" === e.protocol || "https:" === e.protocol;
                            } catch (t) {
                                r = !1;
                            }
                            if (r) try {
                                location.assign(e.href);
                                break;
                            } catch (t) {}
                        }
                    }
                } catch (t) {}
            }();
            Object.defineProperty(Window.prototype.toString, "4528af6d44eb12a761326328f63d77f5", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "4528af6d44eb12a761326328f63d77f5" due to: ' + t);
        }
    },
    '!function(){if(location.href.includes("wpsafelink")){var e=new MutationObserver((function(){try{var t=document.querySelector(\'form#landing > input[name="go"][value]\'),n=document.querySelector("body > script");t&&t.value.startsWith("aHR0c")&&n&&n.textContent.includes("document.getElementById(\'landing\').submit();")&&(n.remove(),e.disconnect(),location.assign(atob(t.value)))}catch(e){}}));e.observe(document,{childList:!0,subtree:!0}),setTimeout((function(){e.disconnect()}),1e4)}}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.eb7c35a03ee3cc3b96b7bb0b0d90a333 === e) return;
            !function() {
                if (location.href.includes("wpsafelink")) {
                    var e = new MutationObserver((function() {
                        try {
                            var t = document.querySelector('form#landing > input[name="go"][value]'), n = document.querySelector("body > script");
                            t && t.value.startsWith("aHR0c") && n && n.textContent.includes("document.getElementById('landing').submit();") && (n.remove(), 
                            e.disconnect(), location.assign(atob(t.value)));
                        } catch (e) {}
                    }));
                    e.observe(document, {
                        childList: !0,
                        subtree: !0
                    }), setTimeout((function() {
                        e.disconnect();
                    }), 1e4);
                }
            }();
            Object.defineProperty(Window.prototype.toString, "eb7c35a03ee3cc3b96b7bb0b0d90a333", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "eb7c35a03ee3cc3b96b7bb0b0d90a333" due to: ' + e);
        }
    },
    '!function(){if(-1<window.location.href.indexOf("/?go=")){var a=location.href.split("?go=");if(a&&a[1])try{var u=new URL(atob(a[1]),location.href);if(u.protocol==="http:"||u.protocol==="https:")window.location=u.href}catch(b){}}}();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString.b25487f32745e73481550624e26d6678 === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("/?go=")) {
                    var o = location.href.split("?go=");
                    if (o && o[1]) try {
                        var e = new URL(atob(o[1]), location.href);
                        "http:" !== e.protocol && "https:" !== e.protocol || (window.location = e.href);
                    } catch (o) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "b25487f32745e73481550624e26d6678", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "b25487f32745e73481550624e26d6678" due to: ' + o);
        }
    },
    '(function(){"function"===typeof fetch&&location.href.includes("/?id=")&&fetch(location.href).then(function(e){e.headers.forEach(function(a,f){if("refresh"===f&&a.includes("url=http"))try{if(a.includes("&url=aHR0c")){var b,c=null==(b=a.split(/&url=/))?void 0:b[1];location=atob(c)}else{var d;location=c=null==(d=a.split(/url=(.+)/))?void 0:d[1]}}catch(g){}})})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1aa697d9b99b2928e92895ee3e7133f4"] === e) return;
            "function" == typeof fetch && location.href.includes("/?id=") && fetch(location.href).then((function(e) {
                e.headers.forEach((function(e, t) {
                    if ("refresh" === t && e.includes("url=http")) try {
                        if (e.includes("&url=aHR0c")) {
                            var o, r = null == (o = e.split(/&url=/)) ? void 0 : o[1];
                            location = atob(r);
                        } else {
                            var n;
                            location = r = null == (n = e.split(/url=(.+)/)) ? void 0 : n[1];
                        }
                    } catch (e) {}
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "1aa697d9b99b2928e92895ee3e7133f4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1aa697d9b99b2928e92895ee3e7133f4" due to: ' + e);
        }
    },
    '!function(){if(window.location.href.includes("api")&&window.location.href.includes("&url=")){var b=location.href.split("&url=")[1];a:{try{var a=new URL(b)}catch(c){a=!1;break a}a="http:"===a.protocol||"https:"===a.protocol}if(a)try{window.location=b}catch(c){}}}();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString.a7aa2c291e20b59040377e4089cb13d8 === o) return;
            !function() {
                if (window.location.href.includes("api") && window.location.href.includes("&url=")) {
                    var o = location.href.split("&url=")[1];
                    o: {
                        try {
                            var e = new URL(o);
                        } catch (o) {
                            e = !1;
                            break o;
                        }
                        e = "http:" === e.protocol || "https:" === e.protocol;
                    }
                    if (e) try {
                        window.location = o;
                    } catch (o) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "a7aa2c291e20b59040377e4089cb13d8", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "a7aa2c291e20b59040377e4089cb13d8" due to: ' + o);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{const a=function(a){const b=new DOMParser().parseFromString(a,"text/html");return b.documentElement.textContent},b=function(){if("object"==typeof _sharedData&&"string"==typeof _sharedData[0]?.destination){const b=a(_sharedData[0].destination);if(b.startsWith("http"))try{window.location=b}catch(a){}}};if(window._sharedData)b();else{const a=new MutationObserver(function(){window._sharedData&&(a.disconnect(),b())});a.observe(document,{childList:!0,subtree:!0}),setTimeout(function(){a.disconnect()},1E4)}})})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["9cac65361b045047e010c7826d557bc0"] === t) return;
            document.addEventListener("DOMContentLoaded", (() => {
                const t = function() {
                    if ("object" == typeof _sharedData && "string" == typeof _sharedData[0]?.destination) {
                        const t = function(t) {
                            return (new DOMParser).parseFromString(t, "text/html").documentElement.textContent;
                        }(_sharedData[0].destination);
                        if (t.startsWith("http")) try {
                            window.location = t;
                        } catch (t) {}
                    }
                };
                if (window._sharedData) t(); else {
                    const e = new MutationObserver((function() {
                        window._sharedData && (e.disconnect(), t());
                    }));
                    e.observe(document, {
                        childList: !0,
                        subtree: !0
                    }), setTimeout((function() {
                        e.disconnect();
                    }), 1e4);
                }
            }));
            Object.defineProperty(Window.prototype.toString, "9cac65361b045047e010c7826d557bc0", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "9cac65361b045047e010c7826d557bc0" due to: ' + t);
        }
    },
    '(()=>{try{const u=new URL(location.href);if(u.origin!=="https://kpopstan.com"&&u.origin!=="https://www.kpopstan.com")return;if(u.pathname!=="/gotothedl.html")return;const p=u.searchParams.getAll("url");if(p.length!==1||!p[0])return;const decoded=atob(p[0]);const target=new URL(decoded,location.origin);if(target.protocol!=="http:"&&target.protocol!=="https:")return;location.assign(target.href)}catch(e){}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0ea94e21e1a93d5e06b1a26e2ca01980"] === e) return;
            (() => {
                try {
                    const e = new URL(location.href);
                    if ("https://kpopstan.com" !== e.origin && "https://www.kpopstan.com" !== e.origin) return;
                    if ("/gotothedl.html" !== e.pathname) return;
                    const t = e.searchParams.getAll("url");
                    if (1 !== t.length || !t[0]) return;
                    const o = atob(t[0]), r = new URL(o, location.origin);
                    if ("http:" !== r.protocol && "https:" !== r.protocol) return;
                    location.assign(r.href);
                } catch (e) {}
            })();
            Object.defineProperty(Window.prototype.toString, "0ea94e21e1a93d5e06b1a26e2ca01980", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0ea94e21e1a93d5e06b1a26e2ca01980" due to: ' + e);
        }
    },
    '(function(){-1==document.cookie.indexOf("exUserId")&&(document.cookie="exUserId=1; domain=.4shared.com; path=/;")})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["83200f16f2ddab39b258418b8f092a1e"] === e) return;
            -1 == document.cookie.indexOf("exUserId") && (document.cookie = "exUserId=1; domain=.4shared.com; path=/;");
            Object.defineProperty(Window.prototype.toString, "83200f16f2ddab39b258418b8f092a1e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "83200f16f2ddab39b258418b8f092a1e" due to: ' + e);
        }
    },
    '!function(){if(-1<location.pathname.indexOf("/redirect")){var a=(new URL(window.location.href)).searchParams.get("to");if(a)try{var u=new URL(atob(a));if(u.protocol==="http:"||u.protocol==="https:")window.location=u.href}catch(b){}}}();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["7fa6c2260e554cdf31d093932639d80d"] === t) return;
            !function() {
                if (-1 < location.pathname.indexOf("/redirect")) {
                    var t = new URL(window.location.href).searchParams.get("to");
                    if (t) try {
                        var e = new URL(atob(t));
                        "http:" !== e.protocol && "https:" !== e.protocol || (window.location = e.href);
                    } catch (t) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "7fa6c2260e554cdf31d093932639d80d", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "7fa6c2260e554cdf31d093932639d80d" due to: ' + t);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{if(-1<location.pathname.indexOf("/go/")){var b=new MutationObserver(function(){if(document.querySelector("#get_link_btn"))try{[].slice.call(document.getElementsByTagName("script")).some(function(a){var m=a.text.match(/goToUrl \\("([\\s\\S]*?)"\\);/);if(!m)return!1;try{var u=new URL(m[1],location.href);if("http:"===u.protocol||"https:"===u.protocol){location.assign(u.href);return!0}}catch(e){}return!1})}catch(a){}});b.observe(document,{childList:!0,subtree:!0});setTimeout(function(){b.disconnect()},1E4)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8cdebde9c43ad0e76673f559988e3a51"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                if (-1 < location.pathname.indexOf("/go/")) {
                    var e = new MutationObserver((function() {
                        if (document.querySelector("#get_link_btn")) try {
                            [].slice.call(document.getElementsByTagName("script")).some((function(e) {
                                var t = e.text.match(/goToUrl \("([\s\S]*?)"\);/);
                                if (!t) return !1;
                                try {
                                    var o = new URL(t[1], location.href);
                                    if ("http:" === o.protocol || "https:" === o.protocol) {
                                        location.assign(o.href);
                                        return !0;
                                    }
                                } catch (e) {}
                                return !1;
                            }));
                        } catch (e) {}
                    }));
                    e.observe(document, {
                        childList: !0,
                        subtree: !0
                    });
                    setTimeout((function() {
                        e.disconnect();
                    }), 1e4);
                }
            }));
            Object.defineProperty(Window.prototype.toString, "8cdebde9c43ad0e76673f559988e3a51", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8cdebde9c43ad0e76673f559988e3a51" due to: ' + e);
        }
    },
    "document.addEventListener('DOMContentLoad', function() { setTimeout(function() { second = 0; }, 300); });": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["034a6d2e27669874997985e584d3fc8b"] === e) return;
            document.addEventListener("DOMContentLoad", (function() {
                setTimeout((function() {
                    second = 0;
                }), 300);
            }));
            Object.defineProperty(Window.prototype.toString, "034a6d2e27669874997985e584d3fc8b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "034a6d2e27669874997985e584d3fc8b" due to: ' + e);
        }
    },
    '!function(){if(-1<window.location.href.indexOf("/?r=")){var a=location.href.split("?r=");if(a&&a[1])try{var u=new URL(atob(a[1]),location.href);if(u.protocol==="http:"||u.protocol==="https:")window.location=u.href}catch(b){}}}();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString["11dbba51fbcb61032a0f17cccf6ea34f"] === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("/?r=")) {
                    var o = location.href.split("?r=");
                    if (o && o[1]) try {
                        var t = new URL(atob(o[1]), location.href);
                        "http:" !== t.protocol && "https:" !== t.protocol || (window.location = t.href);
                    } catch (o) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "11dbba51fbcb61032a0f17cccf6ea34f", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "11dbba51fbcb61032a0f17cccf6ea34f" due to: ' + o);
        }
    },
    "(function(){var c=window.setInterval;window.setInterval=function(f,g){return g===1e3&&/removeAttr\\('disabled'\\)/.test(f.toString())&&(g*=0.01),c.apply(this,arguments)}.bind(window)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8a9f85f8cf15c1e19462f7c54155e865"] === e) return;
            !function() {
                var e = window.setInterval;
                window.setInterval = function(t, r) {
                    return 1e3 === r && /removeAttr\('disabled'\)/.test(t.toString()) && (r *= .01), 
                    e.apply(this, arguments);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "8a9f85f8cf15c1e19462f7c54155e865", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8a9f85f8cf15c1e19462f7c54155e865" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{setTimeout(function(){if("undefined"!==typeof aesCrypto&&"function"===typeof aesCrypto.decrypt&&-1<window.location.href.indexOf("#?o="))try{var u=new URL(aesCrypto.decrypt(window.location.href.split("#?o=")[1].replace(/^\\s+/,"").replace(/\\s+$/,""),"root"),location.href);if("http:"===u.protocol||"https:"===u.protocol)location.assign(u.href)}catch(a){}},300)})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c2d1a4fd9e94da0ef418544e4df5a7c7 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    if ("undefined" != typeof aesCrypto && "function" == typeof aesCrypto.decrypt && -1 < window.location.href.indexOf("#?o=")) try {
                        var e = new URL(aesCrypto.decrypt(window.location.href.split("#?o=")[1].replace(/^\s+/, "").replace(/\s+$/, ""), "root"), location.href);
                        "http:" !== e.protocol && "https:" !== e.protocol || location.assign(e.href);
                    } catch (e) {}
                }), 300);
            }));
            Object.defineProperty(Window.prototype.toString, "c2d1a4fd9e94da0ef418544e4df5a7c7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c2d1a4fd9e94da0ef418544e4df5a7c7" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{setTimeout(function(){if("undefined"!==typeof aesCrypto&&"function"===typeof aesCrypto.decrypt&&-1<window.location.href.indexOf("#?o="))try{var u=new URL(aesCrypto.decrypt($.urlParam("o").replace(/^\\s+/,"").replace(/\\s+$/,""),"root"),location.href);if("http:"===u.protocol||"https:"===u.protocol)location.assign(u.href)}catch(a){}},300)})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c9396a860e913d2f747dd1ea7af1015b === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    if ("undefined" != typeof aesCrypto && "function" == typeof aesCrypto.decrypt && -1 < window.location.href.indexOf("#?o=")) try {
                        var e = new URL(aesCrypto.decrypt($.urlParam("o").replace(/^\s+/, "").replace(/\s+$/, ""), "root"), location.href);
                        "http:" !== e.protocol && "https:" !== e.protocol || location.assign(e.href);
                    } catch (e) {}
                }), 300);
            }));
            Object.defineProperty(Window.prototype.toString, "c9396a860e913d2f747dd1ea7af1015b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c9396a860e913d2f747dd1ea7af1015b" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{setTimeout(function(){if("function"===typeof convertstr&&"function"===typeof aesCrypto.decrypt&&-1<window.location.href.indexOf("html#?o="))try{var u=new URL(aesCrypto.decrypt(convertstr($.urlParam("o")),convertstr("root")),location.href);if("http:"===u.protocol||"https:"===u.protocol)location.assign(u.href)}catch(a){}},300)})})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.bce404ccb73820642c0c94a66131b457 === t) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    if ("function" == typeof convertstr && "function" == typeof aesCrypto.decrypt && -1 < window.location.href.indexOf("html#?o=")) try {
                        var t = new URL(aesCrypto.decrypt(convertstr($.urlParam("o")), convertstr("root")), location.href);
                        "http:" !== t.protocol && "https:" !== t.protocol || location.assign(t.href);
                    } catch (t) {}
                }), 300);
            }));
            Object.defineProperty(Window.prototype.toString, "bce404ccb73820642c0c94a66131b457", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "bce404ccb73820642c0c94a66131b457" due to: ' + t);
        }
    },
    "(function(){var c=window.setInterval;window.setInterval=function(f,g){return g===1e3&&/'#timer'/.test(f.toString())&&(g*=0.01),c.apply(this,arguments)}.bind(window)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.de338228231bafa3ab4463a596c1790d === e) return;
            !function() {
                var e = window.setInterval;
                window.setInterval = function(t, r) {
                    return 1e3 === r && /'#timer'/.test(t.toString()) && (r *= .01), e.apply(this, arguments);
                }.bind(window);
            }();
            Object.defineProperty(Window.prototype.toString, "de338228231bafa3ab4463a596c1790d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "de338228231bafa3ab4463a596c1790d" due to: ' + e);
        }
    },
    '(()=>{const a=new MutationObserver(function(){const b=document.querySelector("script[src^=\\"/assets/js/unlock.js\\"]");if(b){a.disconnect();let c;for(let a of b.attributes)if(a.textContent.includes("aHR0c")){c=a.textContent;break}c&&setTimeout(function(){try{const u=new URL(atob(c),location.href);if("http:"===u.protocol||"https:"===u.protocol)location.assign(u.href)}catch(e){}},500)}});a.observe(document,{childList:!0,subtree:!0})})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["0a3bfa129355fc4c4d13895e56692a26"] === t) return;
            (() => {
                const t = new MutationObserver((function() {
                    const e = document.querySelector('script[src^="/assets/js/unlock.js"]');
                    if (e) {
                        t.disconnect();
                        let o;
                        for (let t of e.attributes) if (t.textContent.includes("aHR0c")) {
                            o = t.textContent;
                            break;
                        }
                        o && setTimeout((function() {
                            try {
                                const t = new URL(atob(o), location.href);
                                "http:" !== t.protocol && "https:" !== t.protocol || location.assign(t.href);
                            } catch (t) {}
                        }), 500);
                    }
                }));
                t.observe(document, {
                    childList: !0,
                    subtree: !0
                });
            })();
            Object.defineProperty(Window.prototype.toString, "0a3bfa129355fc4c4d13895e56692a26", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "0a3bfa129355fc4c4d13895e56692a26" due to: ' + t);
        }
    },
    '(()=>{document.addEventListener(\'DOMContentLoaded\',()=>{if(-1!==window.location.href.indexOf("onet.pl/?utm_source=")){const o=new MutationObserver(function(){var e=document.querySelector(\'a[href][onclick*="Nitro_clickmore"][onclick*="czytaj_wiecej"], a[href][class^="NitroCard_sectionLink_"], article[class^="NitroCard_nitroCard__"] > a[href][class^="Common_sectionLink__"]:not([href^="undefined"])\');e&&(o.disconnect(),function(){try{var u=new URL(e.href,location.href);if("http:"===u.protocol||"https:"===u.protocol)location.replace(u.href)}catch(a){}}())});o.observe(document,{childList:!0,subtree:!0}),setTimeout(function(){o.disconnect()},1e4)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f7d03adbeb6fd515cadd52cfe6638c37 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                if (-1 !== window.location.href.indexOf("onet.pl/?utm_source=")) {
                    const e = new MutationObserver((function() {
                        var t = document.querySelector('a[href][onclick*="Nitro_clickmore"][onclick*="czytaj_wiecej"], a[href][class^="NitroCard_sectionLink_"], article[class^="NitroCard_nitroCard__"] > a[href][class^="Common_sectionLink__"]:not([href^="undefined"])');
                        t && (e.disconnect(), function() {
                            try {
                                var e = new URL(t.href, location.href);
                                "http:" !== e.protocol && "https:" !== e.protocol || location.replace(e.href);
                            } catch (e) {}
                        }());
                    }));
                    e.observe(document, {
                        childList: !0,
                        subtree: !0
                    }), setTimeout((function() {
                        e.disconnect();
                    }), 1e4);
                }
            }));
            Object.defineProperty(Window.prototype.toString, "f7d03adbeb6fd515cadd52cfe6638c37", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f7d03adbeb6fd515cadd52cfe6638c37" due to: ' + e);
        }
    },
    '!function(){if(-1<window.location.href.indexOf("dynamic?r=")&&!/https?:\\/\\/(www\\.)?h-gen\\.xyz\\//.test(document.referrer)){var a=location.href.split("?r=");if(a&&a[1])try{var u=new URL(atob(a[1]),location.href);if(u.protocol==="http:"||u.protocol==="https:")window.location=u.href}catch(b){}}}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5dcba4c1fe1a394cc75f1d267244e495"] === e) return;
            !function() {
                if (-1 < window.location.href.indexOf("dynamic?r=") && !/https?:\/\/(www\.)?h-gen\.xyz\//.test(document.referrer)) {
                    var e = location.href.split("?r=");
                    if (e && e[1]) try {
                        var t = new URL(atob(e[1]), location.href);
                        "http:" !== t.protocol && "https:" !== t.protocol || (window.location = t.href);
                    } catch (e) {}
                }
            }();
            Object.defineProperty(Window.prototype.toString, "5dcba4c1fe1a394cc75f1d267244e495", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5dcba4c1fe1a394cc75f1d267244e495" due to: ' + e);
        }
    },
    "!function(){const t={apply:(t,e,n)=>{const a=Reflect.apply(t,e,n);return a?.data?.getDetailPageContent?.linkCustomAdOffers&&(a.data.getDetailPageContent.linkCustomAdOffers=[]),a}};window.JSON.parse=new Proxy(window.JSON.parse,t)}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c4448628d8540260def416c0db16d29f === e) return;
            !function() {
                const e = {
                    apply: (e, t, n) => {
                        const o = Reflect.apply(e, t, n);
                        return o?.data?.getDetailPageContent?.linkCustomAdOffers && (o.data.getDetailPageContent.linkCustomAdOffers = []), 
                        o;
                    }
                };
                window.JSON.parse = new Proxy(window.JSON.parse, e);
            }();
            Object.defineProperty(Window.prototype.toString, "c4448628d8540260def416c0db16d29f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c4448628d8540260def416c0db16d29f" due to: ' + e);
        }
    },
    "(() => {document.addEventListener(\"DOMContentLoaded\", (() => {setTimeout(function() { if(typeof player.pause != 'undefined') { player.pause(); } }, 3000);}));})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a74d879c7ac45de88fa5296db6cc0537 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                setTimeout((function() {
                    void 0 !== player.pause && player.pause();
                }), 3e3);
            }));
            Object.defineProperty(Window.prototype.toString, "a74d879c7ac45de88fa5296db6cc0537", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a74d879c7ac45de88fa5296db6cc0537" due to: ' + e);
        }
    },
    '(function(){var a="http"+(new URL(window.location.href)).searchParams.get("xurl");try{new URL(a);var b=!0}catch(c){b=!1}if(b)try{window.location=a}catch(c){}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.df209bc351ff0553f6a35cad491038e2 === e) return;
            !function() {
                var e = "http" + new URL(window.location.href).searchParams.get("xurl");
                try {
                    new URL(e);
                    var t = !0;
                } catch (e) {
                    t = !1;
                }
                if (t) try {
                    window.location = e;
                } catch (e) {}
            }();
            Object.defineProperty(Window.prototype.toString, "df209bc351ff0553f6a35cad491038e2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "df209bc351ff0553f6a35cad491038e2" due to: ' + e);
        }
    },
    "window.self = window.top;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["443a08e7b42a84571d7f5117b4d64c9f"] === e) return;
            window.self = window.top;
            Object.defineProperty(Window.prototype.toString, "443a08e7b42a84571d7f5117b4d64c9f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "443a08e7b42a84571d7f5117b4d64c9f" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{var b=document.getElementById("sm_dl_wait");if(b){var h=b.getAttribute("data-id")||"";try{var u=new URL(h,location.href);if("http:"!==u.protocol&&"https:"!==u.protocol)return;h=u.href}catch(a){return}var c=document.createElement("a");c.setAttribute("href",h);var t=document.createElement("b");t.textContent="function"==typeof window.a?IMSLPGetMsg("js-s"):"Click here to continue your download.";c.appendChild(t);var d=document.createElement("style");d.textContent="#sm_dl_wait{display:none!important;}";b.parentNode.insertBefore(c,b);b.parentNode.insertBefore(d,b)}}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5f80fc3ad93769adef3c16d51e5f3019"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                var e = document.getElementById("sm_dl_wait");
                if (e) {
                    var t = e.getAttribute("data-id") || "";
                    try {
                        var r = new URL(t, location.href);
                        if ("http:" !== r.protocol && "https:" !== r.protocol) return;
                        t = r.href;
                    } catch (e) {
                        return;
                    }
                    var n = document.createElement("a");
                    n.setAttribute("href", t);
                    var o = document.createElement("b");
                    o.textContent = "function" == typeof window.a ? IMSLPGetMsg("js-s") : "Click here to continue your download.";
                    n.appendChild(o);
                    var d = document.createElement("style");
                    d.textContent = "#sm_dl_wait{display:none!important;}";
                    e.parentNode.insertBefore(n, e);
                    e.parentNode.insertBefore(d, e);
                }
            }));
            Object.defineProperty(Window.prototype.toString, "5f80fc3ad93769adef3c16d51e5f3019", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5f80fc3ad93769adef3c16d51e5f3019" due to: ' + e);
        }
    },
    '(()=>{["contextmenu","copy","selectstart"].forEach((o=>{window.addEventListener(o,(o=>{o.stopPropagation()}),!0)}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["58381ff8715080c5ddef89be33326b0c"] === e) return;
            [ "contextmenu", "copy", "selectstart" ].forEach((e => {
                window.addEventListener(e, (e => {
                    e.stopPropagation();
                }), !0);
            }));
            Object.defineProperty(Window.prototype.toString, "58381ff8715080c5ddef89be33326b0c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "58381ff8715080c5ddef89be33326b0c" due to: ' + e);
        }
    },
    'window.addEventListener("contextmenu",function(a){a.stopPropagation()},!0); window.addEventListener("copy",function(a){a.stopPropagation()},!0);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f5bda0983617c9e82a78a551426bbb32 === e) return;
            window.addEventListener("contextmenu", (function(e) {
                e.stopPropagation();
            }), !0);
            window.addEventListener("copy", (function(e) {
                e.stopPropagation();
            }), !0);
            Object.defineProperty(Window.prototype.toString, "f5bda0983617c9e82a78a551426bbb32", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f5bda0983617c9e82a78a551426bbb32" due to: ' + e);
        }
    },
    'window.addEventListener("selectstart",function(a){a.stopPropagation()},!0);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bd1b4f0e1559b5644a30844b6213ffd3 === e) return;
            window.addEventListener("selectstart", (function(e) {
                e.stopPropagation();
            }), !0);
            Object.defineProperty(Window.prototype.toString, "bd1b4f0e1559b5644a30844b6213ffd3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bd1b4f0e1559b5644a30844b6213ffd3" due to: ' + e);
        }
    },
    "(function(){z=self.EventTarget.prototype.addEventListener;self.EventTarget.prototype.addEventListener=function(a,b){if(!/cut|copy|paste/.test(a.toString()))return z.apply(this,arguments)}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8342d640dabc53d6d2d38df78178b78e"] === e) return;
            !function() {
                z = self.EventTarget.prototype.addEventListener;
                self.EventTarget.prototype.addEventListener = function(e, t) {
                    if (!/cut|copy|paste/.test(e.toString())) return z.apply(this, arguments);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "8342d640dabc53d6d2d38df78178b78e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8342d640dabc53d6d2d38df78178b78e" due to: ' + e);
        }
    },
    'window.addEventListener("contextmenu",function(a){a.stopPropagation()},!0);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["99382d0bad7923913149eaceb54a5bcd"] === e) return;
            window.addEventListener("contextmenu", (function(e) {
                e.stopPropagation();
            }), !0);
            Object.defineProperty(Window.prototype.toString, "99382d0bad7923913149eaceb54a5bcd", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "99382d0bad7923913149eaceb54a5bcd" due to: ' + e);
        }
    },
    '(function(){const b=function(d){const a=Math.pow(10,d-1),b=Math.pow(10,d);return Math.floor(Math.random()*(b-a)+a)}(12);window.addEventListener("load",function(){window.google_image_requests=[],window.google_global_correlator=b,window._hmt=window._hmt||[],_hmt.id=b})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.eb04a415377ef4ca383dbeb96bc0959d === e) return;
            !function() {
                const e = function() {
                    const e = Math.pow(10, 11), o = Math.pow(10, 12);
                    return Math.floor(Math.random() * (o - e) + e);
                }();
                window.addEventListener("load", (function() {
                    window.google_image_requests = [], window.google_global_correlator = e, window._hmt = window._hmt || [], 
                    _hmt.id = e;
                }));
            }();
            Object.defineProperty(Window.prototype.toString, "eb04a415377ef4ca383dbeb96bc0959d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "eb04a415377ef4ca383dbeb96bc0959d" due to: ' + e);
        }
    },
    'function preventError(d){window.addEventListener("error",function(a){if(a.srcElement&&a.srcElement.src){const b=new RegExp(d);b.test(a.srcElement.src)&&(a.srcElement.onerror=function(){})}},!0)}preventError(/^(?!.*(rt-error.js)).*$/);': () => {
        try {
            const r = "done";
            if (Window.prototype.toString["2c65b37bc179c213f5741f032fbc81bd"] === r) return;
            function preventError(r) {
                window.addEventListener("error", (function(e) {
                    if (e.srcElement && e.srcElement.src) {
                        new RegExp(r).test(e.srcElement.src) && (e.srcElement.onerror = function() {});
                    }
                }), !0);
            }
            preventError(/^(?!.*(rt-error.js)).*$/);
            Object.defineProperty(Window.prototype.toString, "2c65b37bc179c213f5741f032fbc81bd", {
                value: r,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2c65b37bc179c213f5741f032fbc81bd" due to: ' + e);
        }
    },
    "window.ad = window.ads = window.dzad = window.dzads = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.ae3e820b38653aaf630b5b70d22a1bb6 === e) return;
            window.ad = window.ads = window.dzad = window.dzads = !0;
            Object.defineProperty(Window.prototype.toString, "ae3e820b38653aaf630b5b70d22a1bb6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "ae3e820b38653aaf630b5b70d22a1bb6" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/Adblock/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e156fcdd4472579f7801d0e4acc20c97 === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/Adblock/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "e156fcdd4472579f7801d0e4acc20c97", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e156fcdd4472579f7801d0e4acc20c97" due to: ' + e);
        }
    },
    "(function(){window._czc={push:function(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["23ea3840e6c6f4717038a47e91ac5633"] === e) return;
            window._czc = {
                push: function() {}
            };
            Object.defineProperty(Window.prototype.toString, "23ea3840e6c6f4717038a47e91ac5633", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "23ea3840e6c6f4717038a47e91ac5633" due to: ' + e);
        }
    },
    "(()=>{const t={apply:(t,o,a)=>{try{const t=o?.[0]?.data?.data??o?.data;t?.ad&&(t.ad={}),t?.ykad&&(t.ykad={})}catch(t){}return Reflect.apply(t,o,a)}};window.Array.prototype.slice=new Proxy(window.Array.prototype.slice,t),window.Object.prototype.hasOwnProperty=new Proxy(window.Object.prototype.hasOwnProperty,t)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["77bcd5521c5ec38b72cb9eb02b922338"] === e) return;
            (() => {
                const e = {
                    apply: (e, t, r) => {
                        try {
                            const e = t?.[0]?.data?.data ?? t?.data;
                            e?.ad && (e.ad = {}), e?.ykad && (e.ykad = {});
                        } catch (e) {}
                        return Reflect.apply(e, t, r);
                    }
                };
                window.Array.prototype.slice = new Proxy(window.Array.prototype.slice, e), window.Object.prototype.hasOwnProperty = new Proxy(window.Object.prototype.hasOwnProperty, e);
            })();
            Object.defineProperty(Window.prototype.toString, "77bcd5521c5ec38b72cb9eb02b922338", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "77bcd5521c5ec38b72cb9eb02b922338" due to: ' + e);
        }
    },
    '(()=>{const e="cna",t=()=>null!==document.cookie.match(new RegExp(`^${e}=|; ${e}=`));if(t())return;const o=new MutationObserver((()=>{const o=document.querySelector("preplay-layer > error-layer .preLayer-title");o&&o.textContent.includes("请关闭VPN代理软件或广告拦截插件后重试")&&!t()&&(document.cookie=`${e}=MwCHGEQKugYCAWoLKcbU0UGk;`,window.location.reload())})),n=document.documentElement;o.observe(n,{attributes:!0,childList:!0,subtree:!0}),setTimeout((()=>o.disconnect()),1e4)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["5f869f3607985cefd0f1d204585853ad"] === e) return;
            (() => {
                const e = "cna", t = () => null !== document.cookie.match(new RegExp(`^${e}=|; ${e}=`));
                if (t()) return;
                const o = new MutationObserver((() => {
                    const o = document.querySelector("preplay-layer > error-layer .preLayer-title");
                    o && o.textContent.includes("请关闭VPN代理软件或广告拦截插件后重试") && !t() && (document.cookie = `${e}=MwCHGEQKugYCAWoLKcbU0UGk;`, 
                    window.location.reload());
                })), r = document.documentElement;
                o.observe(r, {
                    attributes: !0,
                    childList: !0,
                    subtree: !0
                }), setTimeout((() => o.disconnect()), 1e4);
            })();
            Object.defineProperty(Window.prototype.toString, "5f869f3607985cefd0f1d204585853ad", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "5f869f3607985cefd0f1d204585853ad" due to: ' + e);
        }
    },
    "(()=>{let e=!1;window.qyMesh=window.qyMesh||{},window.qyMesh=new Proxy(window.qyMesh,{get:function(a,t,d){return!e&&a?.preload?.Page_recommend_1?.response?.items&&(a.preload.Page_recommend_1.response.items.forEach((e=>{e.extData?.dataExtAd&&(e.extData.dataExtAd={}),e.video&&e.video.forEach((e=>{e.adverts&&(e.adverts=[]),e.data&&(e.data=e.data.filter((e=>!e.ad)))}))})),e=!0),Reflect.get(a,t,d)}})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fde1dae48543296e9f6bd72f2157ce95 === e) return;
            (() => {
                let e = !1;
                window.qyMesh = window.qyMesh || {}, window.qyMesh = new Proxy(window.qyMesh, {
                    get: function(t, d, o) {
                        return !e && t?.preload?.Page_recommend_1?.response?.items && (t.preload.Page_recommend_1.response.items.forEach((e => {
                            e.extData?.dataExtAd && (e.extData.dataExtAd = {}), e.video && e.video.forEach((e => {
                                e.adverts && (e.adverts = []), e.data && (e.data = e.data.filter((e => !e.ad)));
                            }));
                        })), e = !0), Reflect.get(t, d, o);
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "fde1dae48543296e9f6bd72f2157ce95", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fde1dae48543296e9f6bd72f2157ce95" due to: ' + e);
        }
    },
    "(()=>{const e='iframe[style*=\"display: none;\"]:not([src])',t={apply:(t,n,o)=>{const r=Reflect.apply(t,n,o);try{r instanceof HTMLIFrameElement&&r.matches(e)&&r.contentWindow?r.contentWindow.JSON=window.JSON:r instanceof HTMLElement&&r.querySelector(e)&&r.querySelector(e).contentWindow&&(r.querySelector(e).contentWindow.JSON=window.JSON)}catch(e){}return r}};Node.prototype.appendChild=new Proxy(Node.prototype.appendChild,t),Element.prototype.insertAdjacentElement=new Proxy(Element.prototype.insertAdjacentElement,t)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f43bc11a3671a3238651c009c70574cb === e) return;
            (() => {
                const e = 'iframe[style*="display: none;"]:not([src])', t = {
                    apply: (t, n, o) => {
                        const r = Reflect.apply(t, n, o);
                        try {
                            r instanceof HTMLIFrameElement && r.matches(e) && r.contentWindow ? r.contentWindow.JSON = window.JSON : r instanceof HTMLElement && r.querySelector(e) && r.querySelector(e).contentWindow && (r.querySelector(e).contentWindow.JSON = window.JSON);
                        } catch (e) {}
                        return r;
                    }
                };
                Node.prototype.appendChild = new Proxy(Node.prototype.appendChild, t), Element.prototype.insertAdjacentElement = new Proxy(Element.prototype.insertAdjacentElement, t);
            })();
            Object.defineProperty(Window.prototype.toString, "f43bc11a3671a3238651c009c70574cb", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f43bc11a3671a3238651c009c70574cb" due to: ' + e);
        }
    },
    '(function(){window.eval=new Proxy(eval,{apply:(e,c,n)=>{const o=Reflect.apply(e,c,n);if("object"==typeof o&&o.banners)try{o.banners.forEach(((e,c)=>{e.commercial&&(e.commercial={})}))}catch(e){console.debug(e)}return o}})})();': () => {
        try {
            const flag = "done";
            if (Window.prototype.toString["119696f6d27a9b6c225cdaa7954a52fd"] === flag) return;
            (function() {
                window.eval = new Proxy(eval, {
                    apply: (e, a, o) => {
                        const r = Reflect.apply(e, a, o);
                        if ("object" == typeof r && r.banners) try {
                            r.banners.forEach(((e, a) => {
                                e.commercial && (e.commercial = {});
                            }));
                        } catch (e) {
                            console.debug(e);
                        }
                        return r;
                    }
                });
            })();
            Object.defineProperty(Window.prototype.toString, "119696f6d27a9b6c225cdaa7954a52fd", {
                value: flag,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "119696f6d27a9b6c225cdaa7954a52fd" due to: ' + e);
        }
    },
    '(()=>{const t=Function.prototype.toString,o={construct:(o,c,n)=>{try{const o=c[0];"function"==typeof o&&t.call(o).includes("adBlockerStatus")&&(c[0]=t=>t(!1))}catch(t){}return Reflect.construct(o,c,n)}};window.Promise=new Proxy(window.Promise,o)})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.b359064aecc5f72fc55faa29f80a5052 === t) return;
            (() => {
                const t = Function.prototype.toString, e = {
                    construct: (e, o, c) => {
                        try {
                            const e = o[0];
                            "function" == typeof e && t.call(e).includes("adBlockerStatus") && (o[0] = t => t(!1));
                        } catch (t) {}
                        return Reflect.construct(e, o, c);
                    }
                };
                window.Promise = new Proxy(window.Promise, e);
            })();
            Object.defineProperty(Window.prototype.toString, "b359064aecc5f72fc55faa29f80a5052", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "b359064aecc5f72fc55faa29f80a5052" due to: ' + t);
        }
    },
    '(()=>{const e=Function.prototype.toString,t=Object.getOwnPropertyDescriptor,n=/^([\\w$]+)=>[\\w$]+\\(([\\w$]+),\\1\\)\\?\\2\\[\\1\\]:""$/,r=/^([\\w$]+)=>[\\w$]+\\([\\w$]+,\\1\\)$/,o=["get","set","value","writable","enumerable","configurable"],c=(e,n)=>Reflect.apply(t,Object,[e,n]),a={apply:(t,a,l)=>{try{const[t,a,p]=l;if(("H2"===a||"rm"===a)&&p&&"object"==typeof p){const u=(e=>{const t={};for(const n of o){const r=c(e,n);if(r){if(!("value"in r))return;t[n]=r.value}else if(n in e)return}return t})(p),i="H2"===a?n:r;if(u&&"function"==typeof u.value&&i.test(Reflect.apply(e,u.value,[]))){const e=(e,n,r)=>{try{const e=c(t,"Nm")?.value;if(("H2"===a&&("noadv"===r[0]||"testMess"===r[0])||"rm"===a&&"unhashstyle"===r[0])&&Array.isArray(e)&&["wpmods","wppbjs","unhashstyle","prebidConfig"].every(t=>e.includes(t))&&"function"==typeof c(t,"K6")?.value&&"function"==typeof c(t,"Xb")?.value)return"rm"===a||("noadv"===r[0]?"1":"no")}catch{}return Reflect.apply(e,n,r)};l[2]={...u,value:new Proxy(u.value,{apply:e})}}}}catch{}return Reflect.apply(t,a,l)}};window.Object.defineProperty=new Proxy(window.Object.defineProperty,a)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["021784ef6764d9ad4ea3e16d935fce70"] === e) return;
            (() => {
                const e = Function.prototype.toString, t = Object.getOwnPropertyDescriptor, r = /^([\w$]+)=>[\w$]+\(([\w$]+),\1\)\?\2\[\1\]:""$/, n = /^([\w$]+)=>[\w$]+\([\w$]+,\1\)$/, o = [ "get", "set", "value", "writable", "enumerable", "configurable" ], a = (e, r) => Reflect.apply(t, Object, [ e, r ]), c = {
                    apply: (t, c, i) => {
                        try {
                            const [t, c, u] = i;
                            if (("H2" === c || "rm" === c) && u && "object" == typeof u) {
                                const l = (e => {
                                    const t = {};
                                    for (const r of o) {
                                        const n = a(e, r);
                                        if (n) {
                                            if (!("value" in n)) return;
                                            t[r] = n.value;
                                        } else if (r in e) return;
                                    }
                                    return t;
                                })(u), f = "H2" === c ? r : n;
                                if (l && "function" == typeof l.value && f.test(Reflect.apply(e, l.value, []))) {
                                    const e = (e, r, n) => {
                                        try {
                                            const e = a(t, "Nm")?.value;
                                            if (("H2" === c && ("noadv" === n[0] || "testMess" === n[0]) || "rm" === c && "unhashstyle" === n[0]) && Array.isArray(e) && [ "wpmods", "wppbjs", "unhashstyle", "prebidConfig" ].every((t => e.includes(t))) && "function" == typeof a(t, "K6")?.value && "function" == typeof a(t, "Xb")?.value) return "rm" === c || ("noadv" === n[0] ? "1" : "no");
                                        } catch {}
                                        return Reflect.apply(e, r, n);
                                    };
                                    i[2] = {
                                        ...l,
                                        value: new Proxy(l.value, {
                                            apply: e
                                        })
                                    };
                                }
                            }
                        } catch {}
                        return Reflect.apply(t, c, i);
                    }
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, c);
            })();
            Object.defineProperty(Window.prototype.toString, "021784ef6764d9ad4ea3e16d935fce70", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "021784ef6764d9ad4ea3e16d935fce70" due to: ' + e);
        }
    },
    '(()=>{const t=Function.prototype.toString,e={apply:(e,o,n)=>{try{const e=n[0];"function"==typeof e&&Reflect.apply(t,e,[]).includes("detected:")&&(n[0]=()=>{})}catch{}return Reflect.apply(e,o,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e156f86d52578dc755a18fbbeb4300cb === e) return;
            (() => {
                const e = Function.prototype.toString, t = {
                    apply: (t, o, r) => {
                        try {
                            const t = r[0];
                            "function" == typeof t && Reflect.apply(e, t, []).includes("detected:") && (r[0] = () => {});
                        } catch {}
                        return Reflect.apply(t, o, r);
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, t);
            })();
            Object.defineProperty(Window.prototype.toString, "e156f86d52578dc755a18fbbeb4300cb", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e156f86d52578dc755a18fbbeb4300cb" due to: ' + e);
        }
    },
    '(()=>{const t=Function.prototype.toString,e={apply:(e,r,o)=>{let p=r;try{Array.isArray(p)&&p.length>10&&p.length<30&&p.some(e=>"function"==typeof e&&Reflect.apply(t,e,[]).includes("ABDetector"))&&(p=[])}catch{}return Reflect.apply(e,p,o)}};window.Array.prototype.map=new Proxy(window.Array.prototype.map,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["69dda5469d8e1df0b5d8bf3e5a5dee10"] === e) return;
            (() => {
                const e = Function.prototype.toString, t = {
                    apply: (t, r, o) => {
                        let d = r;
                        try {
                            Array.isArray(d) && d.length > 10 && d.length < 30 && d.some((t => "function" == typeof t && Reflect.apply(e, t, []).includes("ABDetector"))) && (d = []);
                        } catch {}
                        return Reflect.apply(t, d, o);
                    }
                };
                window.Array.prototype.map = new Proxy(window.Array.prototype.map, t);
            })();
            Object.defineProperty(Window.prototype.toString, "69dda5469d8e1df0b5d8bf3e5a5dee10", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "69dda5469d8e1df0b5d8bf3e5a5dee10" due to: ' + e);
        }
    },
    '(()=>{const e=Function.prototype.toString,t=Object.getOwnPropertyDescriptor,n=new Set(["VP","w3","JW"]),o=/\\{return\\(.{1,5}\\)\\(\\)===.\\..\\}/,r=["get","set","value","writable","enumerable","configurable"],c=(e,n)=>Reflect.apply(t,Object,[e,n]),a=t=>Reflect.apply(e,t,[]),l=e=>void 0!==c(e,"toString"),i=e=>{try{window.localStorage.removeItem("WPadbd"),window.localStorage.removeItem("WPsad")}catch{}e(!1)},f={apply:(e,t,n)=>{try{if(!l(e)&&o.test(a(e)))return!1}catch{}return Reflect.apply(e,t,n)}},p={apply:(e,t,n)=>{const o=Reflect.apply(e,t,n);return"function"==typeof o?new Proxy(o,f):o}},u={apply:(e,t,o)=>{try{const e=o[1],t=o[2];if(("A"===e||n.has(e))&&t&&"object"==typeof t){const f=(e=>{const t={};for(const n of r){const o=c(e,n);if(o){if(!("value"in o))return;t[n]=o.value}else if(n in e)return}return t})(t);if(f&&"A"===e&&"function"==typeof f.value){const e=a(f.value);e.includes("WPadbd")&&e.includes("WPsad")&&e.includes("atfd_abd")&&(o[2]={...f,value:i})}else if(f&&"function"==typeof f.get&&!0===f.enumerable&&!0!==f.configurable&&!l(f.get)){const t=a(f.get);n.has(e)&&/^\\(\\)=>.$/.test(t)?o[2]={...f,get:()=>()=>!1}:"A"===e&&t.includes("()=>i")&&(o[2]={...f,get:new Proxy(f.get,p)})}}}catch{}return Reflect.apply(e,t,o)}};window.Object.defineProperty=new Proxy(window.Object.defineProperty,u)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.be5e87ae32fe00affdffd8c8466b87b2 === e) return;
            (() => {
                const e = Function.prototype.toString, t = Object.getOwnPropertyDescriptor, r = new Set([ "VP", "w3", "JW" ]), n = /\{return\(.{1,5}\)\(\)===.\..\}/, o = [ "get", "set", "value", "writable", "enumerable", "configurable" ], c = (e, r) => Reflect.apply(t, Object, [ e, r ]), a = t => Reflect.apply(e, t, []), f = e => void 0 !== c(e, "toString"), i = e => {
                    try {
                        window.localStorage.removeItem("WPadbd"), window.localStorage.removeItem("WPsad");
                    } catch {}
                    e(!1);
                }, l = {
                    apply: (e, t, r) => {
                        try {
                            if (!f(e) && n.test(a(e))) return !1;
                        } catch {}
                        return Reflect.apply(e, t, r);
                    }
                }, u = {
                    apply: (e, t, r) => {
                        const n = Reflect.apply(e, t, r);
                        return "function" == typeof n ? new Proxy(n, l) : n;
                    }
                }, d = {
                    apply: (e, t, n) => {
                        try {
                            const e = n[1], t = n[2];
                            if (("A" === e || r.has(e)) && t && "object" == typeof t) {
                                const l = (e => {
                                    const t = {};
                                    for (const r of o) {
                                        const n = c(e, r);
                                        if (n) {
                                            if (!("value" in n)) return;
                                            t[r] = n.value;
                                        } else if (r in e) return;
                                    }
                                    return t;
                                })(t);
                                if (l && "A" === e && "function" == typeof l.value) {
                                    const e = a(l.value);
                                    e.includes("WPadbd") && e.includes("WPsad") && e.includes("atfd_abd") && (n[2] = {
                                        ...l,
                                        value: i
                                    });
                                } else if (l && "function" == typeof l.get && !0 === l.enumerable && !0 !== l.configurable && !f(l.get)) {
                                    const t = a(l.get);
                                    r.has(e) && /^\(\)=>.$/.test(t) ? n[2] = {
                                        ...l,
                                        get: () => () => !1
                                    } : "A" === e && t.includes("()=>i") && (n[2] = {
                                        ...l,
                                        get: new Proxy(l.get, u)
                                    });
                                }
                            }
                        } catch {}
                        return Reflect.apply(e, t, n);
                    }
                };
                window.Object.defineProperty = new Proxy(window.Object.defineProperty, d);
            })();
            Object.defineProperty(Window.prototype.toString, "be5e87ae32fe00affdffd8c8466b87b2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "be5e87ae32fe00affdffd8c8466b87b2" due to: ' + e);
        }
    },
    '(()=>{const e=Promise.resolve({code:200}),t=()=>{},s=()=>({promise:e}),n=["init","add","remove","track","logEvent","identify","groupIdentify","setGroup","revenue","flush"],r=["getDeviceId","setDeviceId","getSessionId","setSessionId","getUserId","setUserId","setOptOut","setTransport","reset","extendSession"],o=()=>{const e={};return n.forEach(t=>{e[t]=s}),r.forEach(s=>{e[s]=t}),e},i=function(){},c=function(){return this};["add","append","clearAll","prepend","set","setOnce","unset","preInsert","postInsert","remove","setProductId","setQuantity","setPrice","setRevenue","setRevenueType","setEventProperties"].forEach(e=>{i.prototype[e]=c}),i.prototype.getUserProperties=()=>({}),i.prototype.getEventProperties=()=>({});const d=(t,s=[])=>{s.forEach(t=>{t.resolve?.(e)})},p=window.amplitude||{};Object.assign(p,o(),{createInstance:e=>{const t=o();return e&&p._iq&&(p._iq[e]=t),t},runQueuedFunctions:d,Identify:i,Revenue:i}),window.amplitude=p,p.invoked&&(d(0,p._q),p._q=[],Object.keys(p._iq||{}).forEach(e=>{const t=Object.assign(p._iq[e],o());d(0,t._q),t._q=[]}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3ab24128eccb37db781483fefedba398"] === e) return;
            (() => {
                const e = Promise.resolve({
                    code: 200
                }), t = () => {}, r = () => ({
                    promise: e
                }), n = [ "init", "add", "remove", "track", "logEvent", "identify", "groupIdentify", "setGroup", "revenue", "flush" ], o = [ "getDeviceId", "setDeviceId", "getSessionId", "setSessionId", "getUserId", "setUserId", "setOptOut", "setTransport", "reset", "extendSession" ], s = () => {
                    const e = {};
                    return n.forEach((t => {
                        e[t] = r;
                    })), o.forEach((r => {
                        e[r] = t;
                    })), e;
                }, i = function() {}, c = function() {
                    return this;
                };
                [ "add", "append", "clearAll", "prepend", "set", "setOnce", "unset", "preInsert", "postInsert", "remove", "setProductId", "setQuantity", "setPrice", "setRevenue", "setRevenueType", "setEventProperties" ].forEach((e => {
                    i.prototype[e] = c;
                })), i.prototype.getUserProperties = () => ({}), i.prototype.getEventProperties = () => ({});
                const d = (t, r = []) => {
                    r.forEach((t => {
                        t.resolve?.(e);
                    }));
                }, u = window.amplitude || {};
                Object.assign(u, s(), {
                    createInstance: e => {
                        const t = s();
                        return e && u._iq && (u._iq[e] = t), t;
                    },
                    runQueuedFunctions: d,
                    Identify: i,
                    Revenue: i
                }), window.amplitude = u, u.invoked && (d(0, u._q), u._q = [], Object.keys(u._iq || {}).forEach((e => {
                    const t = Object.assign(u._iq[e], s());
                    d(0, t._q), t._q = [];
                })));
            })();
            Object.defineProperty(Window.prototype.toString, "3ab24128eccb37db781483fefedba398", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3ab24128eccb37db781483fefedba398" due to: ' + e);
        }
    },
    '(()=>{const t={detect:()=>({bot:!1})},e={apply:(e,o,n)=>{try{const r=n[0];return"function"==typeof r&&r.toString().includes("Botd.load")?Promise.resolve(t):Reflect.apply(e,o,n)}catch(t){return Reflect.apply(e,o,n)}}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,e)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f9f6bbf8384615ad0ee86c40539bb83e === e) return;
            (() => {
                const e = {
                    detect: () => ({
                        bot: !1
                    })
                }, t = {
                    apply: (t, o, r) => {
                        try {
                            const n = r[0];
                            return "function" == typeof n && n.toString().includes("Botd.load") ? Promise.resolve(e) : Reflect.apply(t, o, r);
                        } catch (e) {
                            return Reflect.apply(t, o, r);
                        }
                    }
                };
                window.Promise.prototype.then = new Proxy(window.Promise.prototype.then, t);
            })();
            Object.defineProperty(Window.prototype.toString, "f9f6bbf8384615ad0ee86c40539bb83e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f9f6bbf8384615ad0ee86c40539bb83e" due to: ' + e);
        }
    },
    '(()=>{const i=function(){};window.__uid2=window.__uid2||{},window.__uid2.init=i,window.__uid2.setIdentityFromEmail=i,window.__uid2.callbacks=window.__uid2.callbacks||[],window.__uid2.callbacks.push=function(i){"function"==typeof i&&i("InitCompleted",{identity:null})}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b2a535efb393e3b426f36ad8e34ba1f7 === e) return;
            (() => {
                const e = function() {};
                window.__uid2 = window.__uid2 || {}, window.__uid2.init = e, window.__uid2.setIdentityFromEmail = e, 
                window.__uid2.callbacks = window.__uid2.callbacks || [], window.__uid2.callbacks.push = function(e) {
                    "function" == typeof e && e("InitCompleted", {
                        identity: null
                    });
                };
            })();
            Object.defineProperty(Window.prototype.toString, "b2a535efb393e3b426f36ad8e34ba1f7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b2a535efb393e3b426f36ad8e34ba1f7" due to: ' + e);
        }
    },
    "setTimeout(function() { var el = document.querySelector('input[name=\"dfp\"]'); if(el){el.value = '1234567890123456';} }, 300);": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a07f45c054f1a02c9581416dcc133e06 === e) return;
            setTimeout((function() {
                var e = document.querySelector('input[name="dfp"]');
                e && (e.value = "1234567890123456");
            }), 300);
            Object.defineProperty(Window.prototype.toString, "a07f45c054f1a02c9581416dcc133e06", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a07f45c054f1a02c9581416dcc133e06" due to: ' + e);
        }
    },
    "(()=>{const n=function(){};window.pa={avInsights:{Media:function(){return{set:n}}},setConfigurations:n,sendEvent:n,refresh:n,getVisitorId:n}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["79d1903ec5ebd79ef6e85148b259526b"] === e) return;
            (() => {
                const e = function() {};
                window.pa = {
                    avInsights: {
                        Media: function() {
                            return {
                                set: e
                            };
                        }
                    },
                    setConfigurations: e,
                    sendEvent: e,
                    refresh: e,
                    getVisitorId: e
                };
            })();
            Object.defineProperty(Window.prototype.toString, "79d1903ec5ebd79ef6e85148b259526b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "79d1903ec5ebd79ef6e85148b259526b" due to: ' + e);
        }
    },
    '(()=>{window.analytics=[],analytics.user=function(){return this},analytics.track=function(){},analytics.anonymousId=function(){},analytics.push=function(){[...arguments].forEach((n=>{if("function"==typeof n)try{n()}catch(n){console.debug(n)}Array.isArray(n)&&[...n].forEach((n=>{if("function"==typeof n)try{n()}catch(n){console.debug(n)}}))}))};})();': () => {
        try {
            const c = "done";
            if (Window.prototype.toString.c5eccff17c5bfd7b81d14b2ae2d579e6 === c) return;
            window.analytics = [], analytics.user = function() {
                return this;
            }, analytics.track = function() {}, analytics.anonymousId = function() {}, analytics.push = function() {
                [ ...arguments ].forEach((c => {
                    if ("function" == typeof c) try {
                        c();
                    } catch (c) {
                        console.debug(c);
                    }
                    Array.isArray(c) && [ ...c ].forEach((c => {
                        if ("function" == typeof c) try {
                            c();
                        } catch (c) {
                            console.debug(c);
                        }
                    }));
                }));
            };
            Object.defineProperty(Window.prototype.toString, "c5eccff17c5bfd7b81d14b2ae2d579e6", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "c5eccff17c5bfd7b81d14b2ae2d579e6" due to: ' + c);
        }
    },
    '(()=>{window.ga=function(){const a=arguments.length;if(0===a)return;const b=arguments[a-1];let c;b instanceof Object&&null!==b&&"function"==typeof b.hitCallback?c=b.hitCallback:"function"==typeof b&&(c=()=>{b(ga.create())});try{setTimeout(c,1)}catch(a){}}})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.c36460b31e5b7f98f266af7f13766c20 === t) return;
            window.ga = function() {
                const t = arguments.length;
                if (0 === t) return;
                const e = arguments[t - 1];
                let n;
                e instanceof Object && null !== e && "function" == typeof e.hitCallback ? n = e.hitCallback : "function" == typeof e && (n = () => {
                    e(ga.create());
                });
                try {
                    setTimeout(n, 1);
                } catch (t) {}
            };
            Object.defineProperty(Window.prototype.toString, "c36460b31e5b7f98f266af7f13766c20", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "c36460b31e5b7f98f266af7f13766c20" due to: ' + t);
        }
    },
    "(()=>{const t={getExperimentStates:function(){return[]}};window.optimizely={get:function(){return t}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f7c0c8e9372a7fa53bbbce0298119df8 === e) return;
            (() => {
                const e = {
                    getExperimentStates: function() {
                        return [];
                    }
                };
                window.optimizely = {
                    get: function() {
                        return e;
                    }
                };
            })();
            Object.defineProperty(Window.prototype.toString, "f7c0c8e9372a7fa53bbbce0298119df8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f7c0c8e9372a7fa53bbbce0298119df8" due to: ' + e);
        }
    },
    "(()=>{window.google_optimize={get(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["36df238a158cc003e8a8e5fdca90b30c"] === e) return;
            window.google_optimize = {
                get() {}
            };
            Object.defineProperty(Window.prototype.toString, "36df238a158cc003e8a8e5fdca90b30c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "36df238a158cc003e8a8e5fdca90b30c" due to: ' + e);
        }
    },
    "(()=>{window.tC={event:{track(){}}}})();": () => {
        try {
            const c = "done";
            if (Window.prototype.toString["99d72f7c5b99c10e8cdafc4f2cfcb2fd"] === c) return;
            window.tC = {
                event: {
                    track() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "99d72f7c5b99c10e8cdafc4f2cfcb2fd", {
                value: c,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (c) {
            console.error('Error executing AG js rule with uniqueId "99d72f7c5b99c10e8cdafc4f2cfcb2fd" due to: ' + c);
        }
    },
    "(()=>{window.CQ_Analytics={SegmentMgr:{loadSegments(){}},ClientContextUtils:{init(){}}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8715a0ec32e4b4aacff2e980a0cc496f"] === e) return;
            window.CQ_Analytics = {
                SegmentMgr: {
                    loadSegments() {}
                },
                ClientContextUtils: {
                    init() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "8715a0ec32e4b4aacff2e980a0cc496f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8715a0ec32e4b4aacff2e980a0cc496f" due to: ' + e);
        }
    },
    "(function(){window.DD_LOGS={onReady:function(){},logger:{log:function(){}}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8b87d29cf52f44fbcd9dd5303e9f1ad3"] === e) return;
            window.DD_LOGS = {
                onReady: function() {},
                logger: {
                    log: function() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "8b87d29cf52f44fbcd9dd5303e9f1ad3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8b87d29cf52f44fbcd9dd5303e9f1ad3" due to: ' + e);
        }
    },
    "(function(){window.swua={swEvent:function(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f28a1bc10a399048b74c1518d0e7b0c4 === e) return;
            window.swua = {
                swEvent: function() {}
            };
            Object.defineProperty(Window.prototype.toString, "f28a1bc10a399048b74c1518d0e7b0c4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f28a1bc10a399048b74c1518d0e7b0c4" due to: ' + e);
        }
    },
    "!function(){window.pSUPERFLY={virtualPage:function(){}};}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["400e65f5eeab811a9c314d5e9dc23b9a"] === e) return;
            window.pSUPERFLY = {
                virtualPage: function() {}
            };
            Object.defineProperty(Window.prototype.toString, "400e65f5eeab811a9c314d5e9dc23b9a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "400e65f5eeab811a9c314d5e9dc23b9a" due to: ' + e);
        }
    },
    'new MutationObserver(function(){var t=["?fbclid","%3Ffbclid","&fbclid","%26fbclid","&__tn__","%__26tn__","%3Futm","?utm","&fbc=","%26fbc%3D","?share=","%3Fshare%3D","%3F__twitter_impression%3D","?__twitter_impression=","?wtmc=","%3Fwtmc%3D","?originalReferrer=","%3ForiginalReferrer%3D","?wtrid=","%3Fwtrid%3D","?trbo=","%3Ftrbo%3D","?GEPC=","%3FGEPC%3D","?whatsapp=","%3Fwhatsapp%3D","?fbc=","%3Ffbc%3D","?dmcid=","%3Fdmcid%3D"];document.querySelectorAll(\'a[target="_blank"]\').forEach(function(e){for(i=0;i<t.length;i++){var r;e.href.includes(t[i])&&(r=(r=(r=e.href.split("#!")[1])||e.href.split("%23%21")[1])||"",e.href.includes("#!")&&(r="#!"+r),e.href.includes("%23%21")&&(r="%23%21"+r),r=(r=(r=e.href.split("&feature=share&")[1])||e.href.split("%26feature%3Dshare%26")[1])||"",e.href.includes("&feature=share&")&&(r="?"+r),e.href.includes("%26feature%3Dshare%26")&&(r="%3F"+r),r=(r=(r=e.href.split("&h=")[1])||e.href.split("%26h%3D")[1])||"",e.href.includes("&h=")&&(r="&h="+r),e.href.includes("%26h%3D")&&(r="%26h%3D"+r),e.setAttribute("href",e.href.split(t[i])[0]+r))}})}).observe(document,{childList:!0,subtree:!0});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["2ca94c74fb35fa6f5e63d15da842f5b6"] === e) return;
            new MutationObserver((function() {
                var e = [ "?fbclid", "%3Ffbclid", "&fbclid", "%26fbclid", "&__tn__", "%__26tn__", "%3Futm", "?utm", "&fbc=", "%26fbc%3D", "?share=", "%3Fshare%3D", "%3F__twitter_impression%3D", "?__twitter_impression=", "?wtmc=", "%3Fwtmc%3D", "?originalReferrer=", "%3ForiginalReferrer%3D", "?wtrid=", "%3Fwtrid%3D", "?trbo=", "%3Ftrbo%3D", "?GEPC=", "%3FGEPC%3D", "?whatsapp=", "%3Fwhatsapp%3D", "?fbc=", "%3Ffbc%3D", "?dmcid=", "%3Fdmcid%3D" ];
                document.querySelectorAll('a[target="_blank"]').forEach((function(r) {
                    for (i = 0; i < e.length; i++) {
                        var t;
                        r.href.includes(e[i]) && (t = (t = (t = r.href.split("#!")[1]) || r.href.split("%23%21")[1]) || "", 
                        r.href.includes("#!") && (t = "#!" + t), r.href.includes("%23%21") && (t = "%23%21" + t), 
                        t = (t = (t = r.href.split("&feature=share&")[1]) || r.href.split("%26feature%3Dshare%26")[1]) || "", 
                        r.href.includes("&feature=share&") && (t = "?" + t), r.href.includes("%26feature%3Dshare%26") && (t = "%3F" + t), 
                        t = (t = (t = r.href.split("&h=")[1]) || r.href.split("%26h%3D")[1]) || "", r.href.includes("&h=") && (t = "&h=" + t), 
                        r.href.includes("%26h%3D") && (t = "%26h%3D" + t), r.setAttribute("href", r.href.split(e[i])[0] + t));
                    }
                }));
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "2ca94c74fb35fa6f5e63d15da842f5b6", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "2ca94c74fb35fa6f5e63d15da842f5b6" due to: ' + e);
        }
    },
    'new MutationObserver(function(){var t=["&eid=","%26eid%3D","?eid=","%3Feid%3D","?__tn__=","%3F%5F%5Ftn%5F%5F%3D","&__tn__=","%26%5F%5Ftn%5F%5F%3D","?source=","%3Fsource%3D","?__xts__","%3F%5F%5Fxts%5F%5F","&__xts__","%26%5F%5Fxts%5F%5F","&amp;__xts__%5B","?ref=","%3Fref%3D","?fref=","%3Ffref%3D","?epa=","%3Fepa%3D","&ifg=","%26ifg%3D","?comment_tracking=","%3Fcomment_tracking%3D","?av=","%3Fav%3D","&av=","%26av%3D","?acontext=","%3Facontext%3D","&session_id=","%26session_id%3D","&amp;session_id=","?hc_location=","%3Fhc_location%3D","&fref=","%26fref%3D","?__cft","%3f__cft"];document.querySelectorAll(\'a:not([target="_blank"]):not([href*="2fac/"])\').forEach(function(e){for(i=0;i<t.length;i++)e.href.includes(t[i])&&e.setAttribute("href",e.href.split(t[i])[0])})}).observe(document,{childList:!0,subtree:!0});': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b53943d876c5b199f25b9db1658e015b === e) return;
            new MutationObserver((function() {
                var e = [ "&eid=", "%26eid%3D", "?eid=", "%3Feid%3D", "?__tn__=", "%3F%5F%5Ftn%5F%5F%3D", "&__tn__=", "%26%5F%5Ftn%5F%5F%3D", "?source=", "%3Fsource%3D", "?__xts__", "%3F%5F%5Fxts%5F%5F", "&__xts__", "%26%5F%5Fxts%5F%5F", "&amp;__xts__%5B", "?ref=", "%3Fref%3D", "?fref=", "%3Ffref%3D", "?epa=", "%3Fepa%3D", "&ifg=", "%26ifg%3D", "?comment_tracking=", "%3Fcomment_tracking%3D", "?av=", "%3Fav%3D", "&av=", "%26av%3D", "?acontext=", "%3Facontext%3D", "&session_id=", "%26session_id%3D", "&amp;session_id=", "?hc_location=", "%3Fhc_location%3D", "&fref=", "%26fref%3D", "?__cft", "%3f__cft" ];
                document.querySelectorAll('a:not([target="_blank"]):not([href*="2fac/"])').forEach((function(t) {
                    for (i = 0; i < e.length; i++) t.href.includes(e[i]) && t.setAttribute("href", t.href.split(e[i])[0]);
                }));
            })).observe(document, {
                childList: !0,
                subtree: !0
            });
            Object.defineProperty(Window.prototype.toString, "b53943d876c5b199f25b9db1658e015b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b53943d876c5b199f25b9db1658e015b" due to: ' + e);
        }
    },
    "var _gaq = []; var _gat = { _getTracker: function() { return { _initData: function(){}, _trackPageview: function(){}, _trackEvent: function(){}, _setAllowLinker: function() {}, _setCustomVar: function() {} } }, _createTracker: function() { return this._getTracker(); }, _anonymizeIp: function() {} };": () => {
        try {
            const t = "done";
            if (Window.prototype.toString["9af1bf2ffd37b0dabb58c7227027d089"] === t) return;
            var _gaq = [], _gat = {
                _getTracker: function() {
                    return {
                        _initData: function() {},
                        _trackPageview: function() {},
                        _trackEvent: function() {},
                        _setAllowLinker: function() {},
                        _setCustomVar: function() {}
                    };
                },
                _createTracker: function() {
                    return this._getTracker();
                },
                _anonymizeIp: function() {}
            };
            Object.defineProperty(Window.prototype.toString, "9af1bf2ffd37b0dabb58c7227027d089", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "9af1bf2ffd37b0dabb58c7227027d089" due to: ' + t);
        }
    },
    "function urchinTracker() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.aad463a3895c1cb1e7e6311e112123e8 === e) return;
            function urchinTracker() {}
            Object.defineProperty(Window.prototype.toString, "aad463a3895c1cb1e7e6311e112123e8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (r) {
            console.error('Error executing AG js rule with uniqueId "aad463a3895c1cb1e7e6311e112123e8" due to: ' + r);
        }
    },
    "window.ga = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a760a3059d00f32d9d1298bce181428e === e) return;
            window.ga = function() {};
            Object.defineProperty(Window.prototype.toString, "a760a3059d00f32d9d1298bce181428e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a760a3059d00f32d9d1298bce181428e" due to: ' + e);
        }
    },
    "window.google_trackConversion = function() {};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["71153fe6d998e6884985cac5294b8a71"] === e) return;
            window.google_trackConversion = function() {};
            Object.defineProperty(Window.prototype.toString, "71153fe6d998e6884985cac5294b8a71", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "71153fe6d998e6884985cac5294b8a71" due to: ' + e);
        }
    },
    "(()=>{window.a2a={init(){}}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c0325f223958d06b946b83a6dd260418 === e) return;
            window.a2a = {
                init() {}
            };
            Object.defineProperty(Window.prototype.toString, "c0325f223958d06b946b83a6dd260418", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c0325f223958d06b946b83a6dd260418" due to: ' + e);
        }
    },
    "twttr={events: { bind: function() {} }};": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["14a0dfcfc56570b45c7aa35014affd67"] === e) return;
            twttr = {
                events: {
                    bind: function() {}
                }
            };
            Object.defineProperty(Window.prototype.toString, "14a0dfcfc56570b45c7aa35014affd67", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "14a0dfcfc56570b45c7aa35014affd67" due to: ' + e);
        }
    },
    "!function(){window.somtag={cmd:function(){}};}();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["54ae50f5a5c3a82be06ee24cd3c05183"] === e) return;
            window.somtag = {
                cmd: function() {}
            };
            Object.defineProperty(Window.prototype.toString, "54ae50f5a5c3a82be06ee24cd3c05183", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "54ae50f5a5c3a82be06ee24cd3c05183" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/\\]\\.bab\\(window/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["346833de4a18e6e5f53bde8d214083c7"] === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/\]\.bab\(window/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "346833de4a18e6e5f53bde8d214083c7", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "346833de4a18e6e5f53bde8d214083c7" due to: ' + e);
        }
    },
    "window.werbeblocker = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["0f7c5eb1cea174c4baeb46ecd074e090"] === e) return;
            window.werbeblocker = !0;
            Object.defineProperty(Window.prototype.toString, "0f7c5eb1cea174c4baeb46ecd074e090", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "0f7c5eb1cea174c4baeb46ecd074e090" due to: ' + e);
        }
    },
    "adet = false;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a44a6107aec5ff60e35ccabb1052df4d === e) return;
            adet = !1;
            Object.defineProperty(Window.prototype.toString, "a44a6107aec5ff60e35ccabb1052df4d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a44a6107aec5ff60e35ccabb1052df4d" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{"function"==typeof initPage&&initPage()}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["094835ecb49c317258d87cdb8826694a"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                "function" == typeof initPage && initPage();
            }));
            Object.defineProperty(Window.prototype.toString, "094835ecb49c317258d87cdb8826694a", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "094835ecb49c317258d87cdb8826694a" due to: ' + e);
        }
    },
    "(()=>{const t={construct:(t,n,e)=>{const o=n[0],r=o?.toString();return r&&r.length>500&&r.length<1e3&&/=>[\\s\\S]*?for[\\s\\S]*?\\[.+\\]/.test(r)&&(n[0]=()=>{}),Reflect.construct(t,n,e)}};window.MutationObserver=new Proxy(window.MutationObserver,t)})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c7d43d7f4bded61bedc6218a5f6b0727 === e) return;
            (() => {
                const e = {
                    construct: (e, t, r) => {
                        const o = t[0], n = o?.toString();
                        return n && n.length > 500 && n.length < 1e3 && /=>[\s\S]*?for[\s\S]*?\[.+\]/.test(n) && (t[0] = () => {}), 
                        Reflect.construct(e, t, r);
                    }
                };
                window.MutationObserver = new Proxy(window.MutationObserver, e);
            })();
            Object.defineProperty(Window.prototype.toString, "c7d43d7f4bded61bedc6218a5f6b0727", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c7d43d7f4bded61bedc6218a5f6b0727" due to: ' + e);
        }
    },
    "(()=>{document.addEventListener('DOMContentLoaded',()=>{const o=[];[...document.scripts].forEach((c=>{const n=c.innerText,t=/window\\..*\\[\"(.*)\"]/;if(n.includes('\"impr\":')){const c=n.match(t)[1];o.push(c)}})),o.forEach((o=>{const c=document.querySelector(`.${o}`);c&&c.remove()}))})})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["457e0165e3e3728dbee48f0406d58268"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                const e = [];
                [ ...document.scripts ].forEach((t => {
                    const o = t.innerText, n = /window\..*\["(.*)"]/;
                    if (o.includes('"impr":')) {
                        const t = o.match(n)[1];
                        e.push(t);
                    }
                })), e.forEach((e => {
                    const t = document.querySelector(`.${e}`);
                    t && t.remove();
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "457e0165e3e3728dbee48f0406d58268", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "457e0165e3e3728dbee48f0406d58268" due to: ' + e);
        }
    },
    '(()=>{window.XMLHttpRequest.prototype.send=new Proxy(window.XMLHttpRequest.prototype.send,{apply:(a,b,c)=>{const d=b.urlCalled;return"string"!=typeof d||0===d.length?Reflect.apply(a,b,c):d.match(/\\.damoh\\./)?void 0:Reflect.apply(a,b,c)}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cc36ce7238df0916503c980264bdfe26 === e) return;
            window.XMLHttpRequest.prototype.send = new Proxy(window.XMLHttpRequest.prototype.send, {
                apply: (e, t, o) => {
                    const r = t.urlCalled;
                    return "string" != typeof r || 0 === r.length ? Reflect.apply(e, t, o) : r.match(/\.damoh\./) ? void 0 : Reflect.apply(e, t, o);
                }
            });
            Object.defineProperty(Window.prototype.toString, "cc36ce7238df0916503c980264bdfe26", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cc36ce7238df0916503c980264bdfe26" due to: ' + e);
        }
    },
    '!function(){var n={cmd:[],public:{getVideoAdUrl:function(){},createNewPosition:function(){},refreshAds:function(){},setTargetingOnPosition:function(){},getDailymotionAdsParamsForScript:function(n,t){if("function"==typeof t)try{1===t.length&&t({preroll:"moviepilot"})}catch(t){}},setConfig:function(){},loadPositions:function(){},displayPositions:function(){}}};n.cmd.push=function(n){let t=function(){try{"function"==typeof n&&n()}catch(n){}};"complete"===document.readyState?t():window.addEventListener("load",(()=>{t()}))},window.jad=n}();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString.f1c7875f7971c5540a49992dc8a2bd9e === t) return;
            !function() {
                var t = {
                    cmd: [],
                    public: {
                        getVideoAdUrl: function() {},
                        createNewPosition: function() {},
                        refreshAds: function() {},
                        setTargetingOnPosition: function() {},
                        getDailymotionAdsParamsForScript: function(t, o) {
                            if ("function" == typeof o) try {
                                1 === o.length && o({
                                    preroll: "moviepilot"
                                });
                            } catch (o) {}
                        },
                        setConfig: function() {},
                        loadPositions: function() {},
                        displayPositions: function() {}
                    }
                };
                t.cmd.push = function(t) {
                    let o = function() {
                        try {
                            "function" == typeof t && t();
                        } catch (t) {}
                    };
                    "complete" === document.readyState ? o() : window.addEventListener("load", (() => {
                        o();
                    }));
                }, window.jad = t;
            }();
            Object.defineProperty(Window.prototype.toString, "f1c7875f7971c5540a49992dc8a2bd9e", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "f1c7875f7971c5540a49992dc8a2bd9e" due to: ' + t);
        }
    },
    'var st = ".sidebar > div.widget-container:first-of-type, .sidebar > a[href^=\\"http://future-sale-system.de\\"], #messageList > li.message:not([id]), .sidebar > a[target=\\"_blank\\"] > img {display: none!important; }", a=document.createElement("style");a.type="text/css";a.styleSheet?a.styleSheet.cssText=st:a.innerHTML=st;document.getElementsByTagName("head")[0].appendChild(a);': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d5fec51f23abfe393fc62b4a6d96a44b === e) return;
            var st = '.sidebar > div.widget-container:first-of-type, .sidebar > a[href^="http://future-sale-system.de"], #messageList > li.message:not([id]), .sidebar > a[target="_blank"] > img {display: none!important; }', a = document.createElement("style");
            a.type = "text/css";
            a.styleSheet ? a.styleSheet.cssText = st : a.innerHTML = st;
            document.getElementsByTagName("head")[0].appendChild(a);
            Object.defineProperty(Window.prototype.toString, "d5fec51f23abfe393fc62b4a6d96a44b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d5fec51f23abfe393fc62b4a6d96a44b" due to: ' + e);
        }
    },
    "window.disablePopUnder = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b80435e9460675a80ec183f27eb50cbf === e) return;
            window.disablePopUnder = !0;
            Object.defineProperty(Window.prototype.toString, "b80435e9460675a80ec183f27eb50cbf", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b80435e9460675a80ec183f27eb50cbf" due to: ' + e);
        }
    },
    "var originalUserAgent = navigator.userAgent; Object.defineProperty(navigator, 'userAgent', { get: function() { return originalUserAgent + ' Edge'; } });": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c3123d07eda7051ae1561c7613cf6cd8 === e) return;
            var originalUserAgent = navigator.userAgent;
            Object.defineProperty(navigator, "userAgent", {
                get: function() {
                    return originalUserAgent + " Edge";
                }
            });
            Object.defineProperty(Window.prototype.toString, "c3123d07eda7051ae1561c7613cf6cd8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c3123d07eda7051ae1561c7613cf6cd8" due to: ' + e);
        }
    },
    "(function(){var a=Node.prototype.appendChild;Node.prototype.appendChild=function(b){try{if(b&&b.nodeType===1&&b.getAttribute('aria-hidden')==='true'&&b.style&&b.style.position==='absolute'&&b.style.left==='-9999px')return b}catch(e){}return a.apply(this,arguments)};var c=Document.prototype.querySelectorAll;Document.prototype.querySelectorAll=function(d){try{if(typeof d==='string'&&d.indexOf('adsbygoogle')>-1&&d.indexOf('data-ad-status')>-1)return this.createDocumentFragment().querySelectorAll('*')}catch(e){}return c.apply(this,arguments)}})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["222cf02d12745f81094499e9b53d1795"] === e) return;
            !function() {
                var e = Node.prototype.appendChild;
                Node.prototype.appendChild = function(t) {
                    try {
                        if (t && 1 === t.nodeType && "true" === t.getAttribute("aria-hidden") && t.style && "absolute" === t.style.position && "-9999px" === t.style.left) return t;
                    } catch (e) {}
                    return e.apply(this, arguments);
                };
                var t = Document.prototype.querySelectorAll;
                Document.prototype.querySelectorAll = function(e) {
                    try {
                        if ("string" == typeof e && e.indexOf("adsbygoogle") > -1 && e.indexOf("data-ad-status") > -1) return this.createDocumentFragment().querySelectorAll("*");
                    } catch (e) {}
                    return t.apply(this, arguments);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "222cf02d12745f81094499e9b53d1795", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "222cf02d12745f81094499e9b53d1795" due to: ' + e);
        }
    },
    '(()=>{let e=[];document.addEventListener("DOMContentLoaded",(()=>{const t=document.querySelector("body script").textContent.match(/"] = \'(.*?)\'/g);if(!t)return;t.forEach((t=>{const r=t.replace(/.*\'(.*?)\'/,"$1");e.push(r)}));const r=document.querySelector(\'.dl_button[href*="preview"]\').href.split("?")[1];e.includes(r)&&(e=e.filter((e=>e!==r)));document.querySelectorAll(".dl_button[href]").forEach((t=>{let r=t.cloneNode(!0);r.href=t.href.replace(/\\?.*/,`?${e[0]}`),t.after(r);let o=t.cloneNode(!0);o.href=t.href.replace(/\\?.*/,`?${e[1]}`),t.after(o)}))}))})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.dd2ab3ea1b069f5b262d0c2924b695ca === e) return;
            (() => {
                let e = [];
                document.addEventListener("DOMContentLoaded", (() => {
                    const t = document.querySelector("body script").textContent.match(/"] = '(.*?)'/g);
                    if (!t) return;
                    t.forEach((t => {
                        const r = t.replace(/.*'(.*?)'/, "$1");
                        e.push(r);
                    }));
                    const r = document.querySelector('.dl_button[href*="preview"]').href.split("?")[1];
                    e.includes(r) && (e = e.filter((e => e !== r)));
                    document.querySelectorAll(".dl_button[href]").forEach((t => {
                        let r = t.cloneNode(!0);
                        r.href = t.href.replace(/\?.*/, `?${e[0]}`), t.after(r);
                        let o = t.cloneNode(!0);
                        o.href = t.href.replace(/\?.*/, `?${e[1]}`), t.after(o);
                    }));
                }));
            })();
            Object.defineProperty(Window.prototype.toString, "dd2ab3ea1b069f5b262d0c2924b695ca", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "dd2ab3ea1b069f5b262d0c2924b695ca" due to: ' + e);
        }
    },
    '(function(){const a=Function.prototype.toString;window.EventTarget.prototype.addEventListener=new Proxy(window.EventTarget.prototype.addEventListener,{apply:(b,c,d)=>{const e=d[1],f=/detail.adblockDetected|handleAdblockDetect|Flags.autoRecov/;return e&&"function"==typeof e&&(f.test(a.call(e))||f.test(e.toString()))&&(d[1]=function(){}),Reflect.apply(b,c,d)}});Function.prototype.bind=new Proxy(Function.prototype.bind,{apply:(b,c,d)=>{const e=a.call(c),f=Reflect.apply(b,c,d);return f.toString=function(){return e},f}})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e33ef1a5a53f3c2f5bbed2ef8c665146 === e) return;
            !function() {
                const e = Function.prototype.toString;
                window.EventTarget.prototype.addEventListener = new Proxy(window.EventTarget.prototype.addEventListener, {
                    apply: (t, n, o) => {
                        const r = o[1], c = /detail.adblockDetected|handleAdblockDetect|Flags.autoRecov/;
                        return r && "function" == typeof r && (c.test(e.call(r)) || c.test(r.toString())) && (o[1] = function() {}), 
                        Reflect.apply(t, n, o);
                    }
                });
                Function.prototype.bind = new Proxy(Function.prototype.bind, {
                    apply: (t, n, o) => {
                        const r = e.call(n), c = Reflect.apply(t, n, o);
                        return c.toString = function() {
                            return r;
                        }, c;
                    }
                });
            }();
            Object.defineProperty(Window.prototype.toString, "e33ef1a5a53f3c2f5bbed2ef8c665146", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e33ef1a5a53f3c2f5bbed2ef8c665146" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,n)=>{try{if((new Error).stack.includes("Popup"))return Reflect.apply(t,e,n);"function"==typeof e&&e.toString().includes(".offsetHeight||0===")&&(e=()=>new Promise((t=>t(!1))))}catch(t){}return Reflect.apply(t,e,n)}};window.Function.prototype.apply=new Proxy(window.Function.prototype.apply,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b63c5cffdd3d07d24388045672104422 === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            if ((new Error).stack.includes("Popup")) return Reflect.apply(e, t, o);
                            "function" == typeof t && t.toString().includes(".offsetHeight||0===") && (t = () => new Promise((e => e(!1))));
                        } catch (e) {}
                        return Reflect.apply(e, t, o);
                    }
                };
                window.Function.prototype.apply = new Proxy(window.Function.prototype.apply, e);
            })();
            Object.defineProperty(Window.prototype.toString, "b63c5cffdd3d07d24388045672104422", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b63c5cffdd3d07d24388045672104422" due to: ' + e);
        }
    },
    '(()=>{const o={apply:(o,e,t)=>{try{const o=t[0];if(o?.src?.includes?.("imasdk.googleapis.com/js/sdkloader/ima")){const e=document.createElement("script");t[0]=e,setTimeout((()=>{if("function"==typeof o?.onload)try{o.onload()}catch(o){}}),1e3)}}catch(o){}return Reflect.apply(o,e,t)}};window.Node.prototype.appendChild=new Proxy(window.Node.prototype.appendChild,o)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1898836430be91f5fd6d4c0c6cfd2d7c"] === e) return;
            (() => {
                const e = {
                    apply: (e, o, t) => {
                        try {
                            const e = t[0];
                            if (e?.src?.includes?.("imasdk.googleapis.com/js/sdkloader/ima")) {
                                const o = document.createElement("script");
                                t[0] = o, setTimeout((() => {
                                    if ("function" == typeof e?.onload) try {
                                        e.onload();
                                    } catch (e) {}
                                }), 1e3);
                            }
                        } catch (e) {}
                        return Reflect.apply(e, o, t);
                    }
                };
                window.Node.prototype.appendChild = new Proxy(window.Node.prototype.appendChild, e);
            })();
            Object.defineProperty(Window.prototype.toString, "1898836430be91f5fd6d4c0c6cfd2d7c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1898836430be91f5fd6d4c0c6cfd2d7c" due to: ' + e);
        }
    },
    '!function(){var t={cmd:[],public:{getVideoAdUrl:function(){},createNewPosition:function(){},refreshAds:function(){},setTargetingOnPosition:function(){},getDailymotionAdsParamsForScript:function(t,n){if("function"==typeof n)try{if(1===n.length){const o=t[0];n({[o]:o})}}catch(n){console.debug(n)}}}};t.cmd.push=function(t){let n=function(){try{"function"==typeof t&&t()}catch(t){}};"complete"===document.readyState?n():window.addEventListener("load",(()=>{n()}))},window.jad=t}();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["4b02efce565c43abd97593b12856ccd8"] === t) return;
            !function() {
                var t = {
                    cmd: [],
                    public: {
                        getVideoAdUrl: function() {},
                        createNewPosition: function() {},
                        refreshAds: function() {},
                        setTargetingOnPosition: function() {},
                        getDailymotionAdsParamsForScript: function(t, e) {
                            if ("function" == typeof e) try {
                                if (1 === e.length) {
                                    const n = t[0];
                                    e({
                                        [n]: n
                                    });
                                }
                            } catch (e) {
                                console.debug(e);
                            }
                        }
                    }
                };
                t.cmd.push = function(t) {
                    let e = function() {
                        try {
                            "function" == typeof t && t();
                        } catch (t) {}
                    };
                    "complete" === document.readyState ? e() : window.addEventListener("load", (() => {
                        e();
                    }));
                }, window.jad = t;
            }();
            Object.defineProperty(Window.prototype.toString, "4b02efce565c43abd97593b12856ccd8", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "4b02efce565c43abd97593b12856ccd8" due to: ' + t);
        }
    },
    '(function(){var b=XMLHttpRequest.prototype.open,c=/pagead2\\.googlesyndication\\.com/i;XMLHttpRequest.prototype.open=function(d,a){if("GET"===d&&c.test(a))this.send=function(){return null},this.setRequestHeader=function(){return null},console.log("AG has blocked request: ",a);else return b.apply(this,arguments)}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b56615f06c5a4f3d6dbd34cd41a23997 === e) return;
            !function() {
                var e = XMLHttpRequest.prototype.open, t = /pagead2\.googlesyndication\.com/i;
                XMLHttpRequest.prototype.open = function(o, n) {
                    if ("GET" !== o || !t.test(n)) return e.apply(this, arguments);
                    this.send = function() {
                        return null;
                    }, this.setRequestHeader = function() {
                        return null;
                    }, console.log("AG has blocked request: ", n);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "b56615f06c5a4f3d6dbd34cd41a23997", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b56615f06c5a4f3d6dbd34cd41a23997" due to: ' + e);
        }
    },
    '(()=>{let e="";const t={adsbygoogle:{url:"//pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",value:"google_plmetrics"},outbrain:{url:"//widgets.outbrain.com/outbrain.js",value:"outbrain"},cdnpcStyleMin:{url:"//s4.cdnpc.net/front/css/style.min.css",value:"slider--features"},cdnpcMain:{url:"//s4.cdnpc.net/vite-bundle/main.css",value:"data-v-d23a26c8"},taboola:{url:"//cdn.taboola.com/libtrc/san1go-network/loader.js",value:"feOffset"}},n=n=>{try{const o=n;if(!o.responseText){const n=(e=>{const n=Object.values(t).find((t=>e.includes(t.url)));return n?n.value:""})(e);Object.defineProperty(o,"responseText",{value:n})}"function"==typeof o.onload&&o.onload(),"function"==typeof o.onreadystatechange&&(Object.defineProperty(o,"status",{value:200}),Object.defineProperty(o,"readyState",{value:4}),o.onreadystatechange())}catch(e){console.trace(e)}},o={apply:(n,o,a)=>{const r=a[1];return r&&(e=>Object.values(t).some((t=>e.includes(t.url))))(r)&&(o.prevent=!0,e=r),Reflect.apply(n,o,a)}};window.XMLHttpRequest.prototype.open=new Proxy(window.XMLHttpRequest.prototype.open,o);const a={apply:async(t,o,a)=>{if(!o.prevent)return Reflect.apply(t,o,a);try{const t=await fetch(e);if((await t.text()).length<2e3)return n(o)}catch(e){return console.trace(e),n(o)}return Reflect.apply(t,o,a)}};window.XMLHttpRequest.prototype.send=new Proxy(window.XMLHttpRequest.prototype.send,a)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["999651d762087524799a382abaeba96f"] === e) return;
            (() => {
                let e = "";
                const t = {
                    adsbygoogle: {
                        url: "//pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
                        value: "google_plmetrics"
                    },
                    outbrain: {
                        url: "//widgets.outbrain.com/outbrain.js",
                        value: "outbrain"
                    },
                    cdnpcStyleMin: {
                        url: "//s4.cdnpc.net/front/css/style.min.css",
                        value: "slider--features"
                    },
                    cdnpcMain: {
                        url: "//s4.cdnpc.net/vite-bundle/main.css",
                        value: "data-v-d23a26c8"
                    },
                    taboola: {
                        url: "//cdn.taboola.com/libtrc/san1go-network/loader.js",
                        value: "feOffset"
                    }
                }, o = o => {
                    try {
                        const n = o;
                        if (!n.responseText) {
                            const o = (e => {
                                const o = Object.values(t).find((t => e.includes(t.url)));
                                return o ? o.value : "";
                            })(e);
                            Object.defineProperty(n, "responseText", {
                                value: o
                            });
                        }
                        "function" == typeof n.onload && n.onload(), "function" == typeof n.onreadystatechange && (Object.defineProperty(n, "status", {
                            value: 200
                        }), Object.defineProperty(n, "readyState", {
                            value: 4
                        }), n.onreadystatechange());
                    } catch (e) {
                        console.trace(e);
                    }
                }, n = {
                    apply: (o, n, a) => {
                        const r = a[1];
                        return r && (e => Object.values(t).some((t => e.includes(t.url))))(r) && (n.prevent = !0, 
                        e = r), Reflect.apply(o, n, a);
                    }
                };
                window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, n);
                const a = {
                    apply: async (t, n, a) => {
                        if (!n.prevent) return Reflect.apply(t, n, a);
                        try {
                            const t = await fetch(e);
                            if ((await t.text()).length < 2e3) return o(n);
                        } catch (e) {
                            return console.trace(e), o(n);
                        }
                        return Reflect.apply(t, n, a);
                    }
                };
                window.XMLHttpRequest.prototype.send = new Proxy(window.XMLHttpRequest.prototype.send, a);
            })();
            Object.defineProperty(Window.prototype.toString, "999651d762087524799a382abaeba96f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "999651d762087524799a382abaeba96f" due to: ' + e);
        }
    },
    "window.loadingAds = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["92cb1336a3ae04946fb7472ef921e5a2"] === e) return;
            window.loadingAds = !0;
            Object.defineProperty(Window.prototype.toString, "92cb1336a3ae04946fb7472ef921e5a2", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "92cb1336a3ae04946fb7472ef921e5a2" due to: ' + e);
        }
    },
    "window.N3CanRunAds = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.bf2528e3820489391dd14ff4e676bf77 === e) return;
            window.N3CanRunAds = !0;
            Object.defineProperty(Window.prototype.toString, "bf2528e3820489391dd14ff4e676bf77", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "bf2528e3820489391dd14ff4e676bf77" due to: ' + e);
        }
    },
    "window.UFads = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6f1638cef962ca7bcf9ae1cd4762f141"] === e) return;
            window.UFads = !0;
            Object.defineProperty(Window.prototype.toString, "6f1638cef962ca7bcf9ae1cd4762f141", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6f1638cef962ca7bcf9ae1cd4762f141" due to: ' + e);
        }
    },
    "window.pr_okvalida=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["9cea5435efc0d37e874e0db2f82cafe5"] === e) return;
            window.pr_okvalida = !0;
            Object.defineProperty(Window.prototype.toString, "9cea5435efc0d37e874e0db2f82cafe5", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "9cea5435efc0d37e874e0db2f82cafe5" due to: ' + e);
        }
    },
    "window.pr_okAd = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a20a9b76443176de1d59662b7bec69ac === e) return;
            window.pr_okAd = !0;
            Object.defineProperty(Window.prototype.toString, "a20a9b76443176de1d59662b7bec69ac", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a20a9b76443176de1d59662b7bec69ac" due to: ' + e);
        }
    },
    "window.adblockDetecter = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["077ad96f9724037e5e50572b0e1dad20"] === e) return;
            window.adblockDetecter = !0;
            Object.defineProperty(Window.prototype.toString, "077ad96f9724037e5e50572b0e1dad20", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "077ad96f9724037e5e50572b0e1dad20" due to: ' + e);
        }
    },
    "window.isAdsDisplayed = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6fdd528c721ed150a4988b0a7c6d81fb"] === e) return;
            window.isAdsDisplayed = !0;
            Object.defineProperty(Window.prototype.toString, "6fdd528c721ed150a4988b0a7c6d81fb", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6fdd528c721ed150a4988b0a7c6d81fb" due to: ' + e);
        }
    },
    "window.pr_okvalida = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["61d8c36d64bce12eddcaa6d5227fb569"] === e) return;
            window.pr_okvalida = !0;
            Object.defineProperty(Window.prototype.toString, "61d8c36d64bce12eddcaa6d5227fb569", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "61d8c36d64bce12eddcaa6d5227fb569" due to: ' + e);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",()=>{try{let t;if("function"==typeof decode_link&&"string"==typeof link_out){const e=decode_link(atob(link_out));if("string"==typeof e){const o=new URL(e,location.href);"https:"!==o.protocol&&"http:"!==o.protocol||(t=o.href,location.assign(t))}}"string"==typeof api_key&&/^[a-zA-Z0-9_-]+$/.test(api_key)&&(document.cookie=`${api_key}=Wn275; path=/`);const e=document.querySelector("* > .button#contador");e&&t&&setTimeout(()=>{if(!e.parentNode)return;const o=e.cloneNode(!0);e.parentNode.replaceChild(o,e),o.addEventListener("click",()=>{location.assign(t)},!1)},500)}catch{}});})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["196008984a7a065b008f7a09f89ed71e"] === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                try {
                    let e;
                    if ("function" == typeof decode_link && "string" == typeof link_out) {
                        const t = decode_link(atob(link_out));
                        if ("string" == typeof t) {
                            const o = new URL(t, location.href);
                            "https:" !== o.protocol && "http:" !== o.protocol || (e = o.href, location.assign(e));
                        }
                    }
                    "string" == typeof api_key && /^[a-zA-Z0-9_-]+$/.test(api_key) && (document.cookie = `${api_key}=Wn275; path=/`);
                    const t = document.querySelector("* > .button#contador");
                    t && e && setTimeout((() => {
                        if (!t.parentNode) return;
                        const o = t.cloneNode(!0);
                        t.parentNode.replaceChild(o, t), o.addEventListener("click", (() => {
                            location.assign(e);
                        }), !1);
                    }), 500);
                } catch {}
            }));
            Object.defineProperty(Window.prototype.toString, "196008984a7a065b008f7a09f89ed71e", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "196008984a7a065b008f7a09f89ed71e" due to: ' + e);
        }
    },
    "(()=>{document.addEventListener('click',e=>{const b=e.target.closest('#popupCaptchaButton');if(!b)return;setTimeout(()=>{window.dispatchEvent(new Event('blur'));window.dispatchEvent(new Event('focus'));},50);},true);})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.e8f6443e3de5c5892fc6110d66455a4d === e) return;
            document.addEventListener("click", (e => {
                e.target.closest("#popupCaptchaButton") && setTimeout((() => {
                    window.dispatchEvent(new Event("blur"));
                    window.dispatchEvent(new Event("focus"));
                }), 50);
            }), !0);
            Object.defineProperty(Window.prototype.toString, "e8f6443e3de5c5892fc6110d66455a4d", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "e8f6443e3de5c5892fc6110d66455a4d" due to: ' + e);
        }
    },
    '(()=>{const t=t=>{const e=t.match(/^P(?:(\\d+(?:\\.\\d+)?)D)?(?:T(?:(\\d+(?:\\.\\d+)?)H)?(?:(\\d+(?:\\.\\d+)?)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$/);return e?86400*Number(e[1]||0)+3600*Number(e[2]||0)+60*Number(e[3]||0)+Number(e[4]||0):null},e=t=>`PT${Math.round(1e9*t)/1e9}S`,r={apply:(r,n,o)=>{try{o[0]instanceof Node&&(r=>{const n=r.nodeType===Node.DOCUMENT_NODE?r.documentElement:r;if(!n||"MPD"!==n.localName)return;const o=n.getAttribute("type");if(o&&"static"!==o)return;const i=Array.from(n.children).filter(t=>"Period"===t.localName);if(0===i.length)return;const u=[];for(const e of i){const r=e.getAttribute("duration"),n=null===r?null:t(r);if(null===n)return;u.push(n)}let a=0;for(const[t,r]of i.entries())r.setAttribute("start",e(a)),a+=u[t];n.getAttribute("mediaPresentationDuration");const l=e(a);n.setAttribute("mediaPresentationDuration",l)})(o[0])}catch{}return Reflect.apply(r,n,o)}};window.XMLSerializer.prototype.serializeToString=new Proxy(window.XMLSerializer.prototype.serializeToString,r)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["57dafc37de023b2fd1b3e2a5fe039153"] === e) return;
            (() => {
                const e = e => {
                    const t = e.match(/^P(?:(\d+(?:\.\d+)?)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?)?$/);
                    return t ? 86400 * Number(t[1] || 0) + 3600 * Number(t[2] || 0) + 60 * Number(t[3] || 0) + Number(t[4] || 0) : null;
                }, t = e => `PT${Math.round(1e9 * e) / 1e9}S`, r = {
                    apply: (r, o, n) => {
                        try {
                            n[0] instanceof Node && (r => {
                                const o = r.nodeType === Node.DOCUMENT_NODE ? r.documentElement : r;
                                if (!o || "MPD" !== o.localName) return;
                                const n = o.getAttribute("type");
                                if (n && "static" !== n) return;
                                const i = Array.from(o.children).filter((e => "Period" === e.localName));
                                if (0 === i.length) return;
                                const a = [];
                                for (const t of i) {
                                    const r = t.getAttribute("duration"), o = null === r ? null : e(r);
                                    if (null === o) return;
                                    a.push(o);
                                }
                                let d = 0;
                                for (const [e, r] of i.entries()) r.setAttribute("start", t(d)), d += a[e];
                                o.getAttribute("mediaPresentationDuration");
                                const u = t(d);
                                o.setAttribute("mediaPresentationDuration", u);
                            })(n[0]);
                        } catch {}
                        return Reflect.apply(r, o, n);
                    }
                };
                window.XMLSerializer.prototype.serializeToString = new Proxy(window.XMLSerializer.prototype.serializeToString, r);
            })();
            Object.defineProperty(Window.prototype.toString, "57dafc37de023b2fd1b3e2a5fe039153", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "57dafc37de023b2fd1b3e2a5fe039153" due to: ' + e);
        }
    },
    '(()=>{window.addEventListener("load",(()=>{document.querySelectorAll(\'.count > li > a[href*="/#!"]\').forEach((t=>{const e=(t=>{let e=t;for(let t=0;t<10;t++)try{e=atob(e)}catch(t){break}return decodeURIComponent(e)})(t.href.split("/#!")[1]);(t=>{let e=t;try{e=new URL(t)}catch(t){return!1}return"http:"===e.protocol||"https:"===e.protocol})(e)&&t.setAttribute("href",e)}))}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["96e43c3e77d12216cc72163eb5a036f3"] === e) return;
            window.addEventListener("load", (() => {
                document.querySelectorAll('.count > li > a[href*="/#!"]').forEach((e => {
                    const t = (e => {
                        let t = e;
                        for (let r = 0; r < 10; r++) try {
                            t = atob(t);
                        } catch (e) {
                            break;
                        }
                        return decodeURIComponent(t);
                    })(e.href.split("/#!")[1]);
                    (e => {
                        let t = e;
                        try {
                            t = new URL(e);
                        } catch (e) {
                            return !1;
                        }
                        return "http:" === t.protocol || "https:" === t.protocol;
                    })(t) && e.setAttribute("href", t);
                }));
            }));
            Object.defineProperty(Window.prototype.toString, "96e43c3e77d12216cc72163eb5a036f3", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "96e43c3e77d12216cc72163eb5a036f3" due to: ' + e);
        }
    },
    '!function(){if(window.location.href.includes(".php?")&&window.location.href.includes("=")){const o=location.href.split("=");if(o&&o[1]){let t=o[1];for(let o=0;o<10;o++)try{t=atob(t)}catch(o){const n=decodeURIComponent(t);let c=!1,u;try{u=new URL(n),c=u.protocol==="http:"||u.protocol==="https:"}catch(o){c=!1}if(c){location.assign(u.href);break}}}}}();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString["070a112c386821ba65e12429dc1c83a6"] === o) return;
            !function() {
                if (window.location.href.includes(".php?") && window.location.href.includes("=")) {
                    const o = location.href.split("=");
                    if (o && o[1]) {
                        let t = o[1];
                        for (let o = 0; o < 10; o++) try {
                            t = atob(t);
                        } catch (o) {
                            const e = decodeURIComponent(t);
                            let c, n = !1;
                            try {
                                c = new URL(e), n = "http:" === c.protocol || "https:" === c.protocol;
                            } catch (o) {
                                n = !1;
                            }
                            if (n) {
                                location.assign(c.href);
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "070a112c386821ba65e12429dc1c83a6", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "070a112c386821ba65e12429dc1c83a6" due to: ' + o);
        }
    },
    '(function(){if(-1<window.location.href.indexOf("/#")){var b=location.href.split("/#");if(b&&b[1]){b=b[1];for(var f=0;10>f;f++)try{b=atob(b)}catch(a){var g=decodeURIComponent(b);g=g.split("&url=")[1];try{var u=new URL(g);var h=u.protocol==="http:"||u.protocol==="https:"}catch(a){h=!1}if(h){location.assign(u.href);break}}}}})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString["722da10457378478db82d4e5110adfc7"] === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("/#")) {
                    var o = location.href.split("/#");
                    if (o && o[1]) {
                        o = o[1];
                        for (var t = 0; 10 > t; t++) try {
                            o = atob(o);
                        } catch (t) {
                            var e = decodeURIComponent(o);
                            e = e.split("&url=")[1];
                            try {
                                var r = new URL(e), n = "http:" === r.protocol || "https:" === r.protocol;
                            } catch (o) {
                                n = !1;
                            }
                            if (n) {
                                location.assign(r.href);
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "722da10457378478db82d4e5110adfc7", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "722da10457378478db82d4e5110adfc7" due to: ' + o);
        }
    },
    '(function(){if(-1<window.location.href.indexOf("/#")){var b=location.href.split("/#");if(b&&b[1]){b=b[1];for(var f=0;10>f;f++)try{b=atob(b)}catch(a){var g=decodeURIComponent(b);try{var u=new URL(g);var h=u.protocol==="http:"||u.protocol==="https:"}catch(a){h=!1}if(h){location.assign(u.href);break}}}}})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString.c2b25920a22df03742e997623a4df5ad === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("/#")) {
                    var o = location.href.split("/#");
                    if (o && o[1]) {
                        o = o[1];
                        for (var t = 0; 10 > t; t++) try {
                            o = atob(o);
                        } catch (t) {
                            var e = decodeURIComponent(o);
                            try {
                                var r = new URL(e), a = "http:" === r.protocol || "https:" === r.protocol;
                            } catch (o) {
                                a = !1;
                            }
                            if (a) {
                                location.assign(r.href);
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "c2b25920a22df03742e997623a4df5ad", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "c2b25920a22df03742e997623a4df5ad" due to: ' + o);
        }
    },
    '(function(){if(-1<window.location.href.indexOf("/#!")){var b=location.href.split("/#!");if(b&&b[1]){b=b[1];for(var f=0;10>f;f++)try{b=atob(b)}catch(a){var g=decodeURIComponent(b);try{var u=new URL(g);var h=u.protocol==="http:"||u.protocol==="https:"}catch(a){h=!1}if(h){location.assign(u.href);break}}}}})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString.eb047a349788662f96f28021d5c90fa7 === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("/#!")) {
                    var o = location.href.split("/#!");
                    if (o && o[1]) {
                        o = o[1];
                        for (var t = 0; 10 > t; t++) try {
                            o = atob(o);
                        } catch (t) {
                            var e = decodeURIComponent(o);
                            try {
                                var r = new URL(e), n = "http:" === r.protocol || "https:" === r.protocol;
                            } catch (o) {
                                n = !1;
                            }
                            if (n) {
                                location.assign(r.href);
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "eb047a349788662f96f28021d5c90fa7", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "eb047a349788662f96f28021d5c90fa7" due to: ' + o);
        }
    },
    '(function(){if(-1<window.location.href.indexOf("o.php?l=")){var b=location.href.split("o.php?l=");if(b&&b[1]){b=b[1].replace(/\\|\\d/,\'\');for(var f=0;10>f;f++)try{b=atob(b)}catch(a){var g=decodeURIComponent(b);try{var u=new URL(g);var h=u.protocol==="http:"||u.protocol==="https:"}catch(a){h=!1}if(h){location.assign(u.href);break}}}}})();': () => {
        try {
            const o = "done";
            if (Window.prototype.toString["51dd12770074518ab94887884ddded15"] === o) return;
            !function() {
                if (-1 < window.location.href.indexOf("o.php?l=")) {
                    var o = location.href.split("o.php?l=");
                    if (o && o[1]) {
                        o = o[1].replace(/\|\d/, "");
                        for (var e = 0; 10 > e; e++) try {
                            o = atob(o);
                        } catch (e) {
                            var t = decodeURIComponent(o);
                            try {
                                var r = new URL(t), d = "http:" === r.protocol || "https:" === r.protocol;
                            } catch (o) {
                                d = !1;
                            }
                            if (d) {
                                location.assign(r.href);
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "51dd12770074518ab94887884ddded15", {
                value: o,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (o) {
            console.error('Error executing AG js rule with uniqueId "51dd12770074518ab94887884ddded15" due to: ' + o);
        }
    },
    '(()=>{document.addEventListener("DOMContentLoaded",(()=>{try{"function"==typeof window.noobBypass&&noobBypass()}catch(b){}}));})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cf094940c140bb6a8015c9e1f15490f1 === e) return;
            document.addEventListener("DOMContentLoaded", (() => {
                try {
                    "function" == typeof window.noobBypass && noobBypass();
                } catch (e) {}
            }));
            Object.defineProperty(Window.prototype.toString, "cf094940c140bb6a8015c9e1f15490f1", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cf094940c140bb6a8015c9e1f15490f1" due to: ' + e);
        }
    },
    '(()=>{const t={apply:(t,e,o)=>{try{return o[1]&&o[1].includes("tab2")&&(o[1]=o[1].replace(/window\\[.\\[\\d+\\]\\](\\(\\("")/,"location.assign$1"),o[1]=o[1].replace(/(openPopup\\(\\){(this.*?)= )window.*?(;const)/,\'$1document.createElement("iframe");$2.style.display="none";document.body.appendChild($2)$3\'),o[1]=o[1].replace(/(this\\[.\\[\\d+\\]\\]).{1,20}(\\(.\\)\\} checkPopupStatus\\(\\)\\{)/,"$1.contentWindow.document.write$2$1=window;postMessage(\'_clicked_b\', location.origin);return;")),Reflect.apply(t,e,o)}catch(n){return Reflect.apply(t,e,o)}}};window.Function.prototype.constructor=new Proxy(window.Function.prototype.constructor,t)})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.cc1451a3253dfa9862cb5daaea0f974b === e) return;
            (() => {
                const e = {
                    apply: (e, t, o) => {
                        try {
                            return o[1] && o[1].includes("tab2") && (o[1] = o[1].replace(/window\[.\[\d+\]\](\(\("")/, "location.assign$1"), 
                            o[1] = o[1].replace(/(openPopup\(\){(this.*?)= )window.*?(;const)/, '$1document.createElement("iframe");$2.style.display="none";document.body.appendChild($2)$3'), 
                            o[1] = o[1].replace(/(this\[.\[\d+\]\]).{1,20}(\(.\)\} checkPopupStatus\(\)\{)/, "$1.contentWindow.document.write$2$1=window;postMessage('_clicked_b', location.origin);return;")), 
                            Reflect.apply(e, t, o);
                        } catch (n) {
                            return Reflect.apply(e, t, o);
                        }
                    }
                };
                window.Function.prototype.constructor = new Proxy(window.Function.prototype.constructor, e);
            })();
            Object.defineProperty(Window.prototype.toString, "cc1451a3253dfa9862cb5daaea0f974b", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "cc1451a3253dfa9862cb5daaea0f974b" due to: ' + e);
        }
    },
    '(()=>{try{const o=location.href.split("/#");if(o[1]){let t=o[1];for(let o=0;o<10;o++)try{t=atob(t)}catch(o){break}const c=decodeURIComponent(t).split("&url=")[1];if(c){const u=new URL(c);if(u.protocol==="http:"||u.protocol==="https:")location.assign(u.href)}}}catch(o){console.error(o)}})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["3ba3663b0b3d65a9a764d9fb1edae43b"] === t) return;
            (() => {
                try {
                    const t = location.href.split("/#");
                    if (t[1]) {
                        let e = t[1];
                        for (let t = 0; t < 10; t++) try {
                            e = atob(e);
                        } catch (t) {
                            break;
                        }
                        const o = decodeURIComponent(e).split("&url=")[1];
                        if (o) {
                            const t = new URL(o);
                            "http:" !== t.protocol && "https:" !== t.protocol || location.assign(t.href);
                        }
                    }
                } catch (t) {
                    console.error(t);
                }
            })();
            Object.defineProperty(Window.prototype.toString, "3ba3663b0b3d65a9a764d9fb1edae43b", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "3ba3663b0b3d65a9a764d9fb1edae43b" due to: ' + t);
        }
    },
    '(function(){try{var a=location.href.split("out#!");if(a[1]){a=a[1];for(var b=0;10>b;b++){a=atob(a);try{var u=new URL(decodeURIComponent(a));var c=u.protocol==="http:"||u.protocol==="https:"}catch(d){c=!1}if(c)try{location.assign(u.href);break}catch(d){}}}}catch(d){}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8b57812ece69ba6e60c3b85c34edeb8f"] === e) return;
            !function() {
                try {
                    var e = location.href.split("out#!");
                    if (e[1]) {
                        e = e[1];
                        for (var t = 0; 10 > t; t++) {
                            e = atob(e);
                            try {
                                var o = new URL(decodeURIComponent(e)), r = "http:" === o.protocol || "https:" === o.protocol;
                            } catch (e) {
                                r = !1;
                            }
                            if (r) try {
                                location.assign(o.href);
                                break;
                            } catch (e) {}
                        }
                    }
                } catch (e) {}
            }();
            Object.defineProperty(Window.prototype.toString, "8b57812ece69ba6e60c3b85c34edeb8f", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8b57812ece69ba6e60c3b85c34edeb8f" due to: ' + e);
        }
    },
    "(()=>{document.addEventListener('DOMContentLoaded',function(){if(window.deco_url_b64&&typeof deco_url_b64==='string'&&deco_url_b64.startsWith('http')){location.assign(deco_url_b64);}});})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["370c2e67375d1730dbabcd4586b41c96"] === e) return;
            document.addEventListener("DOMContentLoaded", (function() {
                window.deco_url_b64 && "string" == typeof deco_url_b64 && deco_url_b64.startsWith("http") && location.assign(deco_url_b64);
            }));
            Object.defineProperty(Window.prototype.toString, "370c2e67375d1730dbabcd4586b41c96", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "370c2e67375d1730dbabcd4586b41c96" due to: ' + e);
        }
    },
    '(function(){try{var a=location.href.split("#");if(a[1]){a=a[1];for(var b=0;10>b;b++){a=atob(a);try{var u=new URL(decodeURIComponent(a));var c=u.protocol==="http:"||u.protocol==="https:"}catch(d){c=!1}if(c)try{location.assign(u.href);break}catch(d){}}}}catch(d){}})();': () => {
        try {
            const t = "done";
            if (Window.prototype.toString["94f86a3c4ab3a1ba890995a2bf5b795c"] === t) return;
            !function() {
                try {
                    var t = location.href.split("#");
                    if (t[1]) {
                        t = t[1];
                        for (var o = 0; 10 > o; o++) {
                            t = atob(t);
                            try {
                                var a = new URL(decodeURIComponent(t)), r = "http:" === a.protocol || "https:" === a.protocol;
                            } catch (t) {
                                r = !1;
                            }
                            if (r) try {
                                location.assign(a.href);
                                break;
                            } catch (t) {}
                        }
                    }
                } catch (t) {}
            }();
            Object.defineProperty(Window.prototype.toString, "94f86a3c4ab3a1ba890995a2bf5b795c", {
                value: t,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (t) {
            console.error('Error executing AG js rule with uniqueId "94f86a3c4ab3a1ba890995a2bf5b795c" due to: ' + t);
        }
    },
    '(()=>{window.addEventListener("message",(e=>{e?.data?.includes("__done__")&&e?.data?.length<9&&Object.defineProperty(e,"source",{value:""})}),!0);const e=new MutationObserver((()=>{document.querySelector("a.button#contador")&&(e.disconnect(),setTimeout((()=>{postMessage("__done__")}),100))}));e.observe(document,{childList:!0,subtree:!0})})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["340e5298fafdd8b74113e0fea4af6efa"] === e) return;
            (() => {
                window.addEventListener("message", (e => {
                    e?.data?.includes("__done__") && e?.data?.length < 9 && Object.defineProperty(e, "source", {
                        value: ""
                    });
                }), !0);
                const e = new MutationObserver((() => {
                    document.querySelector("a.button#contador") && (e.disconnect(), setTimeout((() => {
                        postMessage("__done__");
                    }), 100));
                }));
                e.observe(document, {
                    childList: !0,
                    subtree: !0
                });
            })();
            Object.defineProperty(Window.prototype.toString, "340e5298fafdd8b74113e0fea4af6efa", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "340e5298fafdd8b74113e0fea4af6efa" due to: ' + e);
        }
    },
    '(function(){if(-1<window.location.href.indexOf("s.php?i=")){var a=location.href.split("s.php?i=");if(a&&a[1]){a=a[1];for(var c=0;10>c;c++)try{a=atob(a)}catch(f){var d=a.replace(/[a-zA-Z]/g,function(b){return String.fromCharCode(("Z">=b?90:122)>=(b=b.charCodeAt(0)+13)?b:b-26)});try{var u=new URL(d);var e=u.protocol==="http:"||u.protocol==="https:"}catch(b){e=!1}if(e){window.location=u.href;break}}}}})();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["7bff52e212dae1508801623c7ffc5e81"] === e) return;
            !function() {
                if (-1 < window.location.href.indexOf("s.php?i=")) {
                    var e = location.href.split("s.php?i=");
                    if (e && e[1]) {
                        e = e[1];
                        for (var r = 0; 10 > r; r++) try {
                            e = atob(e);
                        } catch (r) {
                            var o = e.replace(/[a-zA-Z]/g, (function(e) {
                                return String.fromCharCode(("Z" >= e ? 90 : 122) >= (e = e.charCodeAt(0) + 13) ? e : e - 26);
                            }));
                            try {
                                var t = new URL(o), c = "http:" === t.protocol || "https:" === t.protocol;
                            } catch (e) {
                                c = !1;
                            }
                            if (c) {
                                window.location = t.href;
                                break;
                            }
                        }
                    }
                }
            }();
            Object.defineProperty(Window.prototype.toString, "7bff52e212dae1508801623c7ffc5e81", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "7bff52e212dae1508801623c7ffc5e81" due to: ' + e);
        }
    },
    "(function(){var b=window.setTimeout;window.setTimeout=function(a,c){if(!/\\(\\)>0x0\\)\\{fA=setTimeout\\(/.test(a.toString()))return b(a,c)};})();": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.acb1e5048f2d6e4f5da7f33333aa8ad4 === e) return;
            !function() {
                var e = window.setTimeout;
                window.setTimeout = function(t, o) {
                    if (!/\(\)>0x0\)\{fA=setTimeout\(/.test(t.toString())) return e(t, o);
                };
            }();
            Object.defineProperty(Window.prototype.toString, "acb1e5048f2d6e4f5da7f33333aa8ad4", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "acb1e5048f2d6e4f5da7f33333aa8ad4" due to: ' + e);
        }
    },
    'console.log(Date.now(), "default registered script")': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["50d42f5d75309544cd581b726c33ba20"] === e) return;
            console.log(Date.now(), "default registered script");
            Object.defineProperty(Window.prototype.toString, "50d42f5d75309544cd581b726c33ba20", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "50d42f5d75309544cd581b726c33ba20" due to: ' + e);
        }
    },
    '!function(){let e=()=>{document.querySelector("#case-1-generichide > .test-banner1").style.width="200px"};"complete"===document.readyState?e():window.document.addEventListener("readystatechange",e)}();': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["08d18a5e02e0ff3dfa7a775c5b3836b8"] === e) return;
            !function() {
                let e = () => {
                    document.querySelector("#case-1-generichide > .test-banner1").style.width = "200px";
                };
                "complete" === document.readyState ? e() : window.document.addEventListener("readystatechange", e);
            }();
            Object.defineProperty(Window.prototype.toString, "08d18a5e02e0ff3dfa7a775c5b3836b8", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "08d18a5e02e0ff3dfa7a775c5b3836b8" due to: ' + e);
        }
    },
    "window.__testCase1 = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["8a8aa6a230159f083731d3a062edeb18"] === e) return;
            window.__testCase1 = !0;
            Object.defineProperty(Window.prototype.toString, "8a8aa6a230159f083731d3a062edeb18", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "8a8aa6a230159f083731d3a062edeb18" due to: ' + e);
        }
    },
    "window.adg_test=true;": () => {
        try {
            const a = "done";
            if (Window.prototype.toString.c136fa853777f29ac17a0c1a894aa2f3 === a) return;
            window.adg_test = !0;
            Object.defineProperty(Window.prototype.toString, "c136fa853777f29ac17a0c1a894aa2f3", {
                value: a,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (a) {
            console.error('Error executing AG js rule with uniqueId "c136fa853777f29ac17a0c1a894aa2f3" due to: ' + a);
        }
    },
    "window.adg_test=false;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["6f8ed085dee34ed45bfb71045a0616a9"] === e) return;
            window.adg_test = !1;
            Object.defineProperty(Window.prototype.toString, "6f8ed085dee34ed45bfb71045a0616a9", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "6f8ed085dee34ed45bfb71045a0616a9" due to: ' + e);
        }
    },
    'window.orderTest = ""': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a0403a559be05ba0de5bdb80c0325e94 === e) return;
            window.orderTest = "";
            Object.defineProperty(Window.prototype.toString, "a0403a559be05ba0de5bdb80c0325e94", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a0403a559be05ba0de5bdb80c0325e94" due to: ' + e);
        }
    },
    'window.orderTest += "1"': () => {
        try {
            const e = "done";
            if (Window.prototype.toString["3f403bbf69b850dbf46515c5c7615709"] === e) return;
            window.orderTest += "1";
            Object.defineProperty(Window.prototype.toString, "3f403bbf69b850dbf46515c5c7615709", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "3f403bbf69b850dbf46515c5c7615709" due to: ' + e);
        }
    },
    'window.orderTest += "2"': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.a7190718bfca59dadb30d33bebaff55c === e) return;
            window.orderTest += "2";
            Object.defineProperty(Window.prototype.toString, "a7190718bfca59dadb30d33bebaff55c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "a7190718bfca59dadb30d33bebaff55c" due to: ' + e);
        }
    },
    'window.orderTest += "3"': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c26870644e508dfd86b557896eb3c2d0 === e) return;
            window.orderTest += "3";
            Object.defineProperty(Window.prototype.toString, "c26870644e508dfd86b557896eb3c2d0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c26870644e508dfd86b557896eb3c2d0" due to: ' + e);
        }
    },
    'window.orderTest += "4"': () => {
        try {
            const f = "done";
            if (Window.prototype.toString["2475fffcdfcd248879bffb6f21a8c8b2"] === f) return;
            window.orderTest += "4";
            Object.defineProperty(Window.prototype.toString, "2475fffcdfcd248879bffb6f21a8c8b2", {
                value: f,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (f) {
            console.error('Error executing AG js rule with uniqueId "2475fffcdfcd248879bffb6f21a8c8b2" due to: ' + f);
        }
    },
    "window.__firefoxTest1 = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d04ddcada5b00fa7230c05e03bd1d894 === e) return;
            window.__firefoxTest1 = !0;
            Object.defineProperty(Window.prototype.toString, "d04ddcada5b00fa7230c05e03bd1d894", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d04ddcada5b00fa7230c05e03bd1d894" due to: ' + e);
        }
    },
    'document.cookie = "adg_test";': () => {
        try {
            const e = "done";
            if (Window.prototype.toString.f66f0ad97a0cae5ed2b26ce553b41e6c === e) return;
            document.cookie = "adg_test";
            Object.defineProperty(Window.prototype.toString, "f66f0ad97a0cae5ed2b26ce553b41e6c", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "f66f0ad97a0cae5ed2b26ce553b41e6c" due to: ' + e);
        }
    },
    "document.__jsinjectTest = true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.b07c84c23738051113848eafa1e44cef === e) return;
            document.__jsinjectTest = !0;
            Object.defineProperty(Window.prototype.toString, "b07c84c23738051113848eafa1e44cef", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "b07c84c23738051113848eafa1e44cef" due to: ' + e);
        }
    },
    "window.__case13=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["92d00c167835bf53559f945369ec23ae"] === e) return;
            window.__case13 = !0;
            Object.defineProperty(Window.prototype.toString, "92d00c167835bf53559f945369ec23ae", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "92d00c167835bf53559f945369ec23ae" due to: ' + e);
        }
    },
    "window.__case14=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.c52a0d4da064c7de432600ef235faf29 === e) return;
            window.__case14 = !0;
            Object.defineProperty(Window.prototype.toString, "c52a0d4da064c7de432600ef235faf29", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "c52a0d4da064c7de432600ef235faf29" due to: ' + e);
        }
    },
    "window.__case15=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["272eefde36401a0eb3838b86f16eead5"] === e) return;
            window.__case15 = !0;
            Object.defineProperty(Window.prototype.toString, "272eefde36401a0eb3838b86f16eead5", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "272eefde36401a0eb3838b86f16eead5" due to: ' + e);
        }
    },
    "window.__case16=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.d64311307f8ae03b7fbc0de8b3ae5923 === e) return;
            window.__case16 = !0;
            Object.defineProperty(Window.prototype.toString, "d64311307f8ae03b7fbc0de8b3ae5923", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "d64311307f8ae03b7fbc0de8b3ae5923" due to: ' + e);
        }
    },
    "window.__case5=true;": () => {
        try {
            const e = "done";
            if (Window.prototype.toString["1502d8f3f87366a37f6bee28282bb902"] === e) return;
            window.__case5 = !0;
            Object.defineProperty(Window.prototype.toString, "1502d8f3f87366a37f6bee28282bb902", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "1502d8f3f87366a37f6bee28282bb902" due to: ' + e);
        }
    },
    "console.log('script rule')": () => {
        try {
            const e = "done";
            if (Window.prototype.toString.fdc3a65c3b049da967420c0a8f3e07f0 === e) return;
            console.log("script rule");
            Object.defineProperty(Window.prototype.toString, "fdc3a65c3b049da967420c0a8f3e07f0", {
                value: e,
                enumerable: !1,
                writable: !1,
                configurable: !1
            });
        } catch (e) {
            console.error('Error executing AG js rule with uniqueId "fdc3a65c3b049da967420c0a8f3e07f0" due to: ' + e);
        }
    }
};