(function(source, args) {
    const flag = "done";
    const uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
    if (source.uniqueId) {
        if (Window.prototype.toString[uniqueIdentifier] === flag) {
            return;
        }
    }
    function Cxense(source) {
        var w = window;
        var doc = w.document;
        var hasOwn = function hasOwn(obj, key) {
            return Object.prototype.hasOwnProperty.call(obj, key);
        };
        var isObject = function isObject(value) {
            return !!value && typeof value === "object";
        };
        var existing = w.cX;
        var cX = isObject(existing) || typeof existing === "function" ? existing : {};
        var installed = false;
        var requestWidget = null;
        var startWidgets = null;
        var queuedCommands = [];
        var setupQueue = function setupQueue(queue, methods) {
            var array = Array.isArray(queue) ? queue : [];
            var queued = array.splice(0, array.length);
            var isQueueRun = false;
            var processCommand = function processCommand(command) {
                if (!Array.isArray(command) || typeof command[0] !== "string" || command[0] === "invoke") {
                    return;
                }
                var name = command[0];
                if (hasOwn(methods, name) && typeof methods[name] === "function") {
                    try {
                        methods[name].apply(methods, command.slice(1));
                    } catch (e) {}
                }
            };
            Object.defineProperty(array, "push", {
                configurable: true,
                writable: true,
                value() {
                    for (var _len = arguments.length, commands = new Array(_len), _key = 0; _key < _len; _key++) {
                        commands[_key] = arguments[_key];
                    }
                    commands.forEach((function(command) {
                        if (isQueueRun) {
                            processCommand(command);
                        } else {
                            queued.push(command);
                        }
                    }));
                    return array.length;
                }
            });
            var runQueued = function runQueued() {
                while (queued.length > 0) {
                    processCommand(queued.shift());
                }
                isQueueRun = true;
            };
            return {
                array: array,
                runQueued: runQueued
            };
        };
        if (typeof cX.getUserId !== "function") {
            installed = true;
            var api = {};
            var METHODS = [ "initializePage", "initCampaignReporting", "requireConsent", "isConsentRequired", "setConsent", "allUserConsents", "hasConsent", "ignoreConsentCache", "isConsentCacheIgnored", "setupIabCmp", "setAllConsentsTo", "setupTcfApi", "requireTcf20", "setRestrictionsToConsentClasses", "getSiteId", "getAccountId", "setSiteId", "setAccountId", "setGeoPosition", "requireOnlyFirstPartyIds", "requireSecureCookies", "makeUrlEndpoint", "addExternalId", "setCustomParameters", "clearCustomParameters", "setRetargetingParameters", "setUserProfileParameters", "startSessionAnnotation", "stopSessionAnnotation", "stopAllSessionAnnotations", "isRecsDestination", "isCompatModeActive", "setCompatMode", "isSafari", "isFirefox", "isIE6Or7", "isEdge", "isTopWindow", "isArray", "isObject", "hasPostMessage", "hasLocalStorage", "hasHistory", "hasSessionStorage", "hasPassiveEventListeners", "isPageViewReported", "sendPageViewEvent", "sendActivityEvent", "sendARIEvent", "getSessionId", "getUserId", "getCxenseUserId", "clearIds", "onClearIds", "getPageContext", "getRandomString", "getRandomId", "setRandomId", "getNowSeconds", "setEventAttributes", "sendEvent", "getUserSegmentIds", "getSegments", "getTimezoneOffset", "setCookie", "getCookie", "deleteCookie", "getTopLevelDomain", "renderTemplate", "isTextNode", "getNodeValue", "setNodeValue", "loadScript", "jsonpRequest", "getAllText", "createDelegate", "combineKeywordsIntoArray", "combineArgs", "trim", "parseMargins", "getHashFragment", "parseHashArgs", "parseUrlArgs", "sendSpaRecsClick", "clickTracker", "renderContainedImage", "addEventListener", "removeEventListener", "decodeUrlEncodedNameValuePairs", "postMessageToParent", "calculateAdSpaceSize", "insertWidget", "insertAdSpace", "insertMultipleAdSpaces", "trackElement", "isAmpIFrame", "trackAmpIFrame", "getElementPosition", "getWindowSize", "getDocumentSize", "getScrollPos", "reportActivity", "requireActivityEvents", "shouldPollActivity", "setupPolling", "stopPolling", "cint", "prebid", "sync", "decrypt", "invoke", "getClientStorageVariable", "setClientStorageVariable", "removeClientStorageVariable", "startLocalStats", "getLocalStats", "defaultAdRenderer" ];
            METHODS.forEach((function(name) {
                api[name] = noopFunc;
            }));
            var siteId = "";
            var accountId = "";
            var consentRequired = false;
            var consents = {};
            api.setSiteId = function(id) {
                siteId = String(id);
            };
            api.getSiteId = function() {
                return siteId;
            };
            api.setAccountId = function(id) {
                accountId = String(id);
            };
            api.getAccountId = function() {
                return accountId;
            };
            api.getUserId = noopNull;
            api.getCxenseUserId = noopNull;
            api.getSessionId = noopStr;
            api.getRandomString = noopStr;
            api.getRandomId = noopStr;
            api.getPageContext = function() {
                return {
                    pageViewRandom: "",
                    userId: "",
                    location: w.location.href
                };
            };
            api.getLocalStats = function() {
                return {
                    prevSessionStartTime: new Date,
                    currSessionStartTime: new Date
                };
            };
            var decodePairs = function decodePairs(value) {
                var result = {};
                if (typeof value !== "string") {
                    return result;
                }
                value.replace(/\?/, "").replace(/#/, "").split("&").forEach((function(pair) {
                    var parts = pair.split("=");
                    if (parts.length !== 2) {
                        return;
                    }
                    var key;
                    var pairValue;
                    try {
                        key = decodeURIComponent(parts[0]);
                        pairValue = decodeURIComponent(parts[1]);
                    } catch (e) {
                        return;
                    }
                    if (!hasOwn(result, key)) {
                        result[key] = pairValue;
                    } else {
                        if (!Array.isArray(result[key])) {
                            result[key] = [ result[key] ];
                        }
                        result[key].push(pairValue);
                    }
                }));
                return result;
            };
            var getHashFragment = function getHashFragment(url) {
                var value = typeof url === "string" && url !== "" ? url : w.location.href;
                var index = value.indexOf("#");
                return index > -1 ? value.slice(index + 1) : "";
            };
            api.decodeUrlEncodedNameValuePairs = decodePairs;
            api.getHashFragment = getHashFragment;
            api.parseUrlArgs = function(search) {
                return decodePairs(typeof search === "string" && search !== "" ? search : w.location.search);
            };
            api.parseHashArgs = function(url) {
                return decodePairs(getHashFragment(url));
            };
            api.combineArgs = noopObject;
            api.combineKeywordsIntoArray = noopArray;
            api.getAllText = noopStr;
            api.getDocumentSize = function() {
                return {
                    width: 0,
                    height: 0
                };
            };
            api.getElementPosition = function() {
                return {
                    left: 0,
                    top: 0
                };
            };
            api.trim = function(value) {
                return typeof value === "string" ? value.trim() : "";
            };
            api.createDelegate = function(thisArg, fn) {
                for (var _len2 = arguments.length, bound = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
                    bound[_key2 - 2] = arguments[_key2];
                }
                return function delegate() {
                    for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
                        args[_key3] = arguments[_key3];
                    }
                    return typeof fn === "function" ? fn.apply(thisArg, args.concat(bound)) : undefined;
                };
            };
            api.isArray = function(value) {
                return Array.isArray(value);
            };
            api.isObject = function(value) {
                return isObject(value) && !Array.isArray(value);
            };
            api.isTopWindow = function() {
                return w.top === w.self;
            };
            api.getNowSeconds = function() {
                return Math.round(Date.now() / 1e3);
            };
            api.getTimezoneOffset = function() {
                return (new Date).getTimezoneOffset();
            };
            api.getWindowSize = function() {
                return {
                    width: w.innerWidth,
                    height: w.innerHeight
                };
            };
            api.getScrollPos = function() {
                return {
                    left: w.scrollX,
                    top: w.scrollY
                };
            };
            api.requireConsent = function(value) {
                consentRequired = value !== false;
            };
            api.isConsentRequired = function() {
                return consentRequired;
            };
            api.setConsent = function(values) {
                if (isObject(values)) {
                    Object.keys(values).forEach((function(key) {
                        consents[key] = !!values[key];
                    }));
                }
            };
            api.allUserConsents = function() {
                var copy = {};
                Object.keys(consents).forEach((function(key) {
                    copy[key] = consents[key];
                }));
                return copy;
            };
            api.hasConsent = function(purpose) {
                return consents[String(purpose)] === true;
            };
            api.isPageViewReported = falseFunc;
            api.isRecsDestination = falseFunc;
            api.isCompatModeActive = falseFunc;
            api.getCookie = function(name) {
                var cookies = [];
                try {
                    cookies = doc.cookie ? doc.cookie.split("; ") : [];
                } catch (e) {}
                for (var i = 0; i < cookies.length; i += 1) {
                    var index = cookies[i].indexOf("=");
                    if (index !== -1 && cookies[i].slice(0, index) === String(name)) {
                        var _value = cookies[i].slice(index + 1);
                        try {
                            return decodeURIComponent(_value);
                        } catch (e) {
                            return _value;
                        }
                    }
                }
                return null;
            };
            api.getUserSegmentIds = function(options) {
                if (isObject(options)) {
                    var {defaultValue: defaultValue} = options;
                    var segments = Array.isArray(defaultValue) ? defaultValue : [];
                    if (typeof options.callback === "function") {
                        runProtected((function() {
                            return options.callback(segments);
                        }), []);
                    }
                }
                return [];
            };
            api.getSegments = function(query, callback) {
                var onSegments = isObject(query) ? query.callback : callback;
                if (typeof onSegments === "function") {
                    w.setTimeout((function() {
                        return runProtected((function() {
                            return onSegments([]);
                        }), []);
                    }), 0);
                }
            };
            var jsonpCounter = 0;
            api.jsonpRequest = function(url, callback, options) {
                var settings = isObject(options) ? options : {};
                jsonpCounter += 1;
                var name = `cXJsonpCB${jsonpCounter}`;
                var requestUrl = typeof url === "string" ? url.replace(/\{\{callback\}\}/, encodeURIComponent(name)) : "";
                var timeoutId;
                var onResponse = function onResponse() {
                    if (timeoutId !== undefined) {
                        w.clearTimeout(timeoutId);
                    }
                    w[name] = noopFunc;
                    for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
                        args[_key4] = arguments[_key4];
                    }
                    runProtected(callback, args, w);
                };
                w[name] = onResponse;
                if (settings.timeout) {
                    timeoutId = w.setTimeout((function() {
                        return onResponse();
                    }), settings.timeout);
                }
                var request = getCxenseSearchRequest(requestUrl);
                if (!request || typeof w.fetch !== "function") {
                    return;
                }
                var {callbackName: callbackName} = request;
                var logFailure = function logFailure(e) {
                    if (!source.verbose) {
                        return;
                    }
                    try {
                        logMessage(source, `Search request failed: ${getThrownValueMessage(e)}`);
                    } catch (error) {}
                };
                try {
                    w.fetch(request.url, {
                        credentials: "omit",
                        referrerPolicy: "no-referrer",
                        redirect: "error"
                    }).then((function(response) {
                        return response.text().then((function(text) {
                            var data = {
                                httpStatus: response.status,
                                response: JSON.parse(text)
                            };
                            var respond = w[callbackName];
                            runProtected((function() {
                                return respond(data);
                            }), []);
                        }));
                    })).catch(logFailure);
                } catch (e) {
                    logFailure(e);
                }
            };
            var WIDGET_ID_REGEXP = /^[0-9a-f]{40}$/;
            var WIDGET_CONTAINER_ID_REGEXP = /^(?:cx_|cxense-)([0-9a-f]{40})$/;
            var WIDGET_CONTAINER_SELECTOR = '[id^="cx_"], [id^="cxense-"]';
            var WIDGET_STYLE = ":host{display:block;margin:0;padding:0;font-size:14px;font-style:normal;" + "font-weight:normal;line-height:1.4;letter-spacing:normal;text-align:start;text-indent:0;" + "text-transform:none;white-space:normal;word-spacing:normal}" + "ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));" + "gap:12px 20px;margin:0;padding:0;list-style:none}" + "li{margin:0;padding:0;min-width:0}" + "a{display:flex;align-items:flex-start;gap:10px;color:inherit;text-decoration:none}" + "a:hover span,a:focus-visible span{text-decoration:underline}" + "img{flex:none;width:96px;height:64px;border-radius:4px;object-fit:cover;" + "background:rgba(128,128,128,.15)}" + "span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;" + "overflow-wrap:anywhere}";
            var NOT_WIDGET_CONTAINERS = [ "SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "TITLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "BUTTON", "IMG", "IFRAME", "OBJECT", "EMBED", "VIDEO", "AUDIO", "CANVAS", "SVG", "BR", "HR", "META", "LINK" ];
            var MAX_PAGE_IMAGES = 500;
            var IMAGE_TYPES = [ "image/jpeg", "image/png", "image/webp", "image/avif", "image/gif" ];
            var MAX_IMAGE_BYTES = 5 * 1024 * 1024;
            var IMAGE_ROOT_MARGIN = "200px";
            var MAX_PENDING_WIDGETS = 50;
            var WIDGET_SEARCH_DELAY_MS = 50;
            var WIDGET_WATCH_AFTER_LOAD_MS = 1e4;
            var widgetsOfElements = new WeakMap;
            var widgetResponses = new Map;
            var failedElements = new WeakSet;
            var pendingWidgets = [];
            var isWatchingWidgets = typeof w.fetch === "function" && typeof w.MutationObserver === "function";
            var widgetStyleSheet;
            var imagesOfLinks = new WeakMap;
            var imageObserver;
            var imageHosts = {};
            var getPageImageHosts = function getPageImageHosts() {
                var hosts = [];
                var images = doc.images;
                for (var i = 0; i < images.length && i < MAX_PAGE_IMAGES; i += 1) {
                    try {
                        var {hostname: hostname} = new URL(images[i].currentSrc || images[i].src);
                        if (hostname !== "" && hosts.indexOf(hostname) === -1) {
                            hosts.push(hostname);
                        }
                    } catch (e) {}
                }
                return hosts;
            };
            var requestImage = function requestImage(link, url, onResult) {
                var isReported = false;
                var report = function report(isAnswered) {
                    if (!isReported) {
                        isReported = true;
                        onResult(isAnswered);
                    }
                };
                try {
                    w.fetch(url, {
                        credentials: "omit",
                        referrerPolicy: "no-referrer",
                        redirect: "error"
                    }).then((function(response) {
                        report(true);
                        var length = Number(response.headers.get("content-length"));
                        return response.ok && !(length > MAX_IMAGE_BYTES) ? response.blob() : null;
                    })).then((function(blob) {
                        if (!blob || blob.size === 0 || blob.size > MAX_IMAGE_BYTES || IMAGE_TYPES.indexOf(blob.type.split(";")[0].trim().toLowerCase()) === -1) {
                            return;
                        }
                        var objectUrl = w.URL.createObjectURL(blob);
                        var image = doc.createElement("img");
                        image.alt = "";
                        image.decoding = "async";
                        image.addEventListener("load", (function() {
                            w.URL.revokeObjectURL(objectUrl);
                            link.insertBefore(image, link.firstChild);
                        }));
                        image.addEventListener("error", (function() {
                            return w.URL.revokeObjectURL(objectUrl);
                        }));
                        image.src = objectUrl;
                    })).catch((function() {
                        return report(false);
                    }));
                } catch (e) {
                    report(false);
                }
            };
            var loadImage = function loadImage(link, url) {
                var origin = "";
                try {
                    origin = new URL(url).origin;
                } catch (e) {
                    return;
                }
                if (origin === w.location.origin) {
                    requestImage(link, url, noopFunc);
                    return;
                }
                var host = hasOwn(imageHosts, origin) ? imageHosts[origin] : {
                    state: "new",
                    waiting: []
                };
                imageHosts[origin] = host;
                if (host.state === "allowed") {
                    requestImage(link, url, noopFunc);
                } else if (host.state === "pending") {
                    host.waiting.push({
                        link: link,
                        url: url
                    });
                } else if (host.state === "new") {
                    host.state = "pending";
                    requestImage(link, url, (function(isAnswered) {
                        host.state = isAnswered ? "allowed" : "refused";
                        var waiting = host.waiting.splice(0, host.waiting.length);
                        if (isAnswered) {
                            waiting.forEach((function(image) {
                                return requestImage(image.link, image.url, noopFunc);
                            }));
                        }
                    }));
                }
            };
            var showImageWhenVisible = function showImageWhenVisible(link, url) {
                if (imageObserver === undefined) {
                    try {
                        imageObserver = new w.IntersectionObserver((function(entries) {
                            entries.forEach((function(entry) {
                                var imageUrl = imagesOfLinks.get(entry.target);
                                if (entry.isIntersecting && imageUrl !== undefined) {
                                    imagesOfLinks.delete(entry.target);
                                    imageObserver.unobserve(entry.target);
                                    loadImage(entry.target, imageUrl);
                                }
                            }));
                        }), {
                            rootMargin: IMAGE_ROOT_MARGIN
                        });
                    } catch (e) {
                        imageObserver = null;
                    }
                }
                if (imageObserver) {
                    imagesOfLinks.set(link, url);
                    imageObserver.observe(link);
                } else {
                    loadImage(link, url);
                }
            };
            var canContainWidget = function canContainWidget(element) {
                return !!element && element.namespaceURI === "http://www.w3.org/1999/xhtml" && NOT_WIDGET_CONTAINERS.indexOf(element.tagName.toUpperCase()) === -1 && (!doc.contains(element) || !!doc.body && doc.body.contains(element));
            };
            var getWidgetContainer = function getWidgetContainer(target, place) {
                var container = place === "before" ? target.parentElement : target;
                return canContainWidget(container) ? container : null;
            };
            var releaseWidget = function releaseWidget(record) {
                record.host = null;
                record.node = null;
                record.replaced = [];
                record.seen = [];
                record.seenValues = [];
            };
            var setSeenContent = function setSeenContent(record, nodes) {
                record.seen = Array.prototype.slice.call(nodes);
                record.seenValues = record.seen.map((function(node) {
                    return node.nodeValue;
                }));
            };
            var hasSeenContent = function hasSeenContent(target, record) {
                var nodes = target.childNodes;
                if (nodes.length !== record.seen.length) {
                    return false;
                }
                for (var i = 0; i < nodes.length; i += 1) {
                    if (nodes[i] !== record.seen[i] || nodes[i].nodeValue !== record.seenValues[i]) {
                        return false;
                    }
                }
                return true;
            };
            var isFoundElement = function isFoundElement(target, record) {
                var match = WIDGET_CONTAINER_ID_REGEXP.exec(target.id);
                var records = widgetsOfElements.get(target) || [];
                return !!match && match[1] === record.widgetId && hasSeenContent(target, record) && !records.some((function(other) {
                    return other.isRequested;
                })) && !pendingWidgets.some((function(pending) {
                    return pending.targetId === target.id;
                }));
            };
            var placeWidget = function placeWidget(target, record) {
                var {host: host, place: place} = record;
                if (!host || !record.isRequested && !isFoundElement(target, record)) {
                    return;
                }
                var container = getWidgetContainer(target, place);
                if (!container) {
                    return;
                }
                if (place === "into") {
                    while (target.firstChild) {
                        var child = target.removeChild(target.firstChild);
                        if (!record.isRequested) {
                            record.replaced.push(child);
                        }
                    }
                }
                var widget = host;
                if (container.tagName === "UL" || container.tagName === "OL") {
                    var wrapper = doc.createElement("li");
                    wrapper.style.listStyle = "none";
                    wrapper.appendChild(host);
                    widget = wrapper;
                }
                container.insertBefore(widget, place === "before" ? target : null);
                record.node = widget;
                if (record.isRequested) {
                    releaseWidget(record);
                } else {
                    setSeenContent(record, [ widget ]);
                }
            };
            var moveWidget = function moveWidget(target, record, place) {
                record.place = place;
                var {node: node, replaced: replaced} = record;
                var isUnchanged = !!node && hasSeenContent(target, record);
                record.node = null;
                record.replaced = [];
                record.seen = [];
                record.seenValues = [];
                if (!record.host) {
                    return;
                }
                if (node && node.parentNode) {
                    node.parentNode.removeChild(node);
                }
                if (isUnchanged) {
                    replaced.forEach((function(child) {
                        return target.appendChild(child);
                    }));
                }
                placeWidget(target, record);
            };
            var createWidget = function createWidget(items) {
                var host = doc.createElement("div");
                var root = host.attachShadow({
                    mode: "open"
                });
                if (widgetStyleSheet === undefined) {
                    try {
                        widgetStyleSheet = new w.CSSStyleSheet;
                        widgetStyleSheet.replaceSync(WIDGET_STYLE);
                    } catch (e) {
                        widgetStyleSheet = null;
                    }
                }
                var isStyled = false;
                if (widgetStyleSheet) {
                    try {
                        root.adoptedStyleSheets = [ widgetStyleSheet ];
                        isStyled = true;
                    } catch (e) {}
                }
                if (!isStyled) {
                    var style = doc.createElement("style");
                    style.textContent = WIDGET_STYLE;
                    root.appendChild(style);
                }
                var list = doc.createElement("ul");
                items.forEach((function(item) {
                    var listItem = doc.createElement("li");
                    var link = doc.createElement("a");
                    link.href = item.url;
                    var title = doc.createElement("span");
                    title.textContent = item.title;
                    link.appendChild(title);
                    listItem.appendChild(link);
                    list.appendChild(listItem);
                    if (item.image !== null) {
                        showImageWhenVisible(link, item.image);
                    }
                }));
                root.appendChild(list);
                return host;
            };
            var fetchWidget = function fetchWidget(widgetId) {
                if (widgetResponses.has(widgetId)) {
                    return widgetResponses.get(widgetId) || null;
                }
                var onError = function onError(e) {
                    logMessage(source, `Widget ${widgetId} is not shown: ${getThrownValueMessage(e)}`);
                    return null;
                };
                var response = null;
                try {
                    var json = encodeURIComponent(`{"widgetId":"${widgetId}"}`);
                    response = w.fetch(`https://api.cxense.com/public/widget/data?json=${json}`, {
                        credentials: "omit",
                        referrerPolicy: "no-referrer",
                        redirect: "error"
                    }).then((function(result) {
                        if (!result.ok) {
                            logMessage(source, `Widget ${widgetId} is not shown: status ${result.status}`);
                            return null;
                        }
                        return result.json();
                    })).then((function(data) {
                        return data === null ? null : getCxenseWidgetData(data);
                    })).catch(onError);
                } catch (e) {
                    onError(e);
                }
                widgetResponses.set(widgetId, response);
                return response;
            };
            var showWidget = function showWidget(widgetId, target, place, isRequested) {
                var records = widgetsOfElements.get(target) || [];
                var shown = null;
                for (var i = 0; i < records.length && !shown; i += 1) {
                    if (records[i].widgetId === widgetId) {
                        shown = records[i];
                    }
                }
                var action = getCxenseWidgetAction(shown && {
                    isRequested: shown.isRequested,
                    place: shown.place,
                    isReceived: !!shown.host,
                    isPlaced: !!shown.node,
                    isInElement: !!shown.node && shown.node.parentNode === target
                }, isRequested, place);
                if (action !== "request") {
                    if (!shown) {
                        return;
                    }
                    if (action === "place") {
                        placeWidget(target, shown);
                    } else if (action === "release") {
                        shown.isRequested = true;
                        releaseWidget(shown);
                    } else if (action === "move") {
                        shown.isRequested = true;
                        moveWidget(target, shown, place);
                    } else if (action === "placeRequested") {
                        shown.place = place;
                        placeWidget(target, shown);
                    }
                    return;
                }
                var record = {
                    widgetId: widgetId,
                    place: place,
                    isRequested: isRequested,
                    host: null,
                    node: null,
                    replaced: [],
                    seen: [],
                    seenValues: []
                };
                if (!isRequested) {
                    setSeenContent(record, target.childNodes);
                }
                records.push(record);
                widgetsOfElements.set(target, records);
                if (!getWidgetContainer(target, place)) {
                    return;
                }
                var response = fetchWidget(widgetId);
                if (!response) {
                    return;
                }
                response.then((function(data) {
                    if (data === null) {
                        return;
                    }
                    var items = getCxenseWidgetItems(data, w.location.href, getPageImageHosts());
                    if (items.length > 0) {
                        record.host = createWidget(items);
                        placeWidget(target, record);
                    }
                })).catch((function(e) {
                    logMessage(source, `Widget ${widgetId} is not shown: ${getThrownValueMessage(e)}`);
                }));
            };
            var logElementError = function logElementError(element, e) {
                if (!failedElements.has(element)) {
                    failedElements.add(element);
                    logMessage(source, `Widget of #${element.id} is not shown: ${getThrownValueMessage(e)}`);
                }
            };
            var findWidgets = function findWidgets() {
                pendingWidgets = pendingWidgets.filter((function(pending) {
                    var target = doc.getElementById(pending.targetId);
                    if (!target) {
                        return true;
                    }
                    try {
                        showWidget(pending.widgetId, target, pending.place, true);
                    } catch (e) {
                        logElementError(target, e);
                    }
                    return false;
                }));
                var containers = doc.querySelectorAll(WIDGET_CONTAINER_SELECTOR);
                for (var i = 0; i < containers.length; i += 1) {
                    var container = containers[i];
                    try {
                        var match = WIDGET_CONTAINER_ID_REGEXP.exec(container.id);
                        if (!match || container.firstElementChild || !canContainWidget(container)) {
                            continue;
                        }
                        var records = widgetsOfElements.get(container);
                        if (!records || !records.some((function(record) {
                            return record.isRequested;
                        }))) {
                            showWidget(match[1], container, "into", false);
                        }
                    } catch (e) {
                        logElementError(container, e);
                    }
                }
            };
            var requestWidgetFor = function requestWidgetFor(widgetId, targetId, place) {
                if (typeof widgetId !== "string" || !WIDGET_ID_REGEXP.test(widgetId) || typeof targetId !== "string" || targetId === "") {
                    return;
                }
                var target = doc.getElementById(targetId);
                if (target) {
                    showWidget(widgetId, target, place, true);
                } else if (isWatchingWidgets && pendingWidgets.length < MAX_PENDING_WIDGETS && !pendingWidgets.some((function(pending) {
                    return pending.widgetId === widgetId && pending.targetId === targetId;
                }))) {
                    pendingWidgets.push({
                        widgetId: widgetId,
                        targetId: targetId,
                        place: place
                    });
                }
            };
            requestWidget = function requestWidget(params, elementId) {
                if (isObject(params)) {
                    var targetId = typeof elementId === "string" ? elementId : params.targetElementId;
                    requestWidgetFor(params.widgetId, targetId, "into");
                }
            };
            api.insertWidget = function(params) {
                if (!isObject(params)) {
                    return;
                }
                if (!params.renderTemplateUrl && !params.useMappedRenderTemplate) {
                    requestWidgetFor(params.widgetId, params.targetElementId, "into");
                } else if (params.appendToElementId) {
                    requestWidgetFor(params.widgetId, params.appendToElementId, "append");
                } else {
                    requestWidgetFor(params.widgetId, params.insertBeforeElementId || params.targetElementId, "before");
                }
            };
            var watchWidgets = function watchWidgets() {
                if (!isWatchingWidgets) {
                    return;
                }
                var isSearchScheduled = false;
                var search = function search() {
                    isSearchScheduled = false;
                    if (!isWatchingWidgets) {
                        return;
                    }
                    try {
                        findWidgets();
                    } catch (e) {
                        logMessage(source, `Widgets cannot be searched: ${getThrownValueMessage(e)}`);
                    }
                };
                var observer = new MutationObserver((function() {
                    if (!isSearchScheduled) {
                        isSearchScheduled = true;
                        w.setTimeout(search, WIDGET_SEARCH_DELAY_MS);
                    }
                }));
                observer.observe(doc, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: [ "id" ]
                });
                var stopLater = function stopLater() {
                    w.setTimeout((function() {
                        search();
                        isWatchingWidgets = false;
                        pendingWidgets = [];
                        observer.disconnect();
                    }), WIDGET_WATCH_AFTER_LOAD_MS);
                };
                if (doc.readyState === "complete") {
                    stopLater();
                } else {
                    w.addEventListener("load", stopLater, {
                        once: true
                    });
                }
                search();
            };
            api.JSON = {
                stringify: JSON.stringify,
                parse: JSON.parse
            };
            var arrayForEach = function arrayForEach(collection, fn, thisArg) {
                if (collection === null || collection === undefined || typeof fn !== "function") {
                    return;
                }
                for (var i = 0; i < collection.length; i += 1) {
                    fn.call(thisArg, collection[i], i, collection);
                }
            };
            var _some = function some(forEach, collection, fn, thisArg) {
                var result = false;
                if (typeof fn !== "function") {
                    return result;
                }
                forEach(collection, (function(value, key) {
                    result = result || fn.call(thisArg, value, key, collection);
                }));
                return result;
            };
            api.Array = {
                forEach: arrayForEach,
                some: function some(collection, fn, thisArg) {
                    return _some(arrayForEach, collection, fn, thisArg);
                },
                remove: function remove(array, item) {
                    if (array && typeof array.indexOf === "function" && typeof array.splice === "function") {
                        var index = array.indexOf(item);
                        if (index > -1) {
                            array.splice(index, 1);
                        }
                    }
                    return array;
                }
            };
            api.Object = {
                forEach: noopFunc,
                some: falseFunc,
                keys: noopArray
            };
            api.library = {
                m_rnd: "",
                m_atfr: null
            };
            api.consent = {
                get: noopObject,
                set: noopFunc,
                setByPreset: noopFunc,
                getByPurpose: noopObject,
                setByPurpose: noopFunc,
                setAllPurposes: noopFunc
            };
            api.loaded = true;
            var queue = setupQueue(cX.callQueue, api);
            Object.keys(api).forEach((function(key) {
                cX[key] = api[key];
            }));
            cX.callQueue = queue.array;
            w.cX = cX;
            queuedCommands.push(queue.runQueued);
            startWidgets = watchWidgets;
        }
        var existingCce = cX.CCE;
        if (!isObject(existingCce) || typeof existingCce.run !== "function") {
            installed = true;
            var cce = isObject(existingCce) ? existingCce : {};
            var cceApi = {};
            var CCE_METHODS = [ "sendPageViewEvent", "init", "setVisibilityField", "setSnapPoints", "getTestGroup", "reportTestImpression", "trackVisibility", "instrumentClickLinks", "sendFrequencyEvent", "updateRecsClickUrls", "cXClickTracker", "cXSendSpaRecsClick", "clickTracker", "getDivId", "processCxResult", "displayResult", "runCxVersion", "displayWidget", "runCtrlVersion", "runTest", "render", "run", "runMulti", "insertMaster", "setTestGroup", "invoke", "sendConversionEvent" ];
            CCE_METHODS.forEach((function(name) {
                cceApi[name] = noopFunc;
            }));
            cceApi.getDivId = noopNull;
            var showRequestedWidget = requestWidget;
            if (showRequestedWidget) {
                cceApi.run = function(params) {
                    return showRequestedWidget(params);
                };
                cceApi.runMulti = function(widgets) {
                    if (Array.isArray(widgets)) {
                        widgets.forEach((function(widget) {
                            if (isObject(widget)) {
                                showRequestedWidget(widget.widgetParams);
                            }
                        }));
                    }
                };
                cceApi.displayWidget = function(divId, params) {
                    return showRequestedWidget(params, divId);
                };
                cceApi.runCxVersion = function(testId, divId, params) {
                    showRequestedWidget(params, divId);
                };
            }
            var cceQueue = setupQueue(cce.callQueue, cceApi);
            Object.keys(cceApi).forEach((function(key) {
                cce[key] = cceApi[key];
            }));
            cce.callQueue = cceQueue.array;
            cX.CCE = cce;
            w.cX = cX;
            queuedCommands.push(cceQueue.runQueued);
        }
        queuedCommands.forEach((function(runQueued) {
            return runQueued();
        }));
        if (startWidgets) {
            startWidgets();
        }
        if (installed) {
            hit(source);
        }
    }
    function falseFunc() {
        return !1;
    }
    function getCxenseSearchRequest(e) {
        if ("string" != typeof e) return null;
        var l;
        try {
            l = new URL(e, window.location.href);
        } catch (e) {
            return null;
        }
        if (!(("https:" === l.protocol || "http:" === l.protocol) && "api.cxense.com" === l.hostname && "" === l.port && "" === l.username && "" === l.password && "/document/search" === l.pathname)) return null;
        for (var n = null, r = [], t = l.search.slice(1).split("&"), a = 0; a < t.length; a += 1) {
            var c = t[a];
            if ("" !== c) {
                var o = c.indexOf("=");
                if ("callback" === (-1 === o ? c : c.slice(0, o))) {
                    if (null === n) {
                        var s = -1 === o ? "" : c.slice(o + 1);
                        try {
                            s = decodeURIComponent(s);
                        } catch (e) {
                            return null;
                        }
                        n = s;
                    }
                } else r.push(c);
            }
        }
        return null !== n && /^[A-Za-z_$][\w$]*$/.test(n) ? (l.search = r.length > 0 ? `?${r.join("&")}` : "", 
        l.hash = "", {
            url: l.href,
            callbackName: n
        }) : null;
    }
    function getCxenseWidgetAction(e, n, i) {
        if (!e) return "request";
        var s = e.isReceived && !e.isPlaced;
        return n ? e.isRequested ? s ? "placeRequested" : "none" : e.place === i && e.isPlaced && e.isInElement ? "release" : "move" : s ? "place" : "none";
    }
    function getCxenseWidgetData(t) {
        var e = [ "slot", "type", "title", "recs-rawtitle", "url", "og-image", "dominantimage" ], r = {
            items: []
        }, n = t && "object" == typeof t ? t.items : null;
        if (!Array.isArray(n)) return r;
        for (var _loop = function() {
            var t = n[o];
            if (!t || "object" != typeof t) return 1;
            var a = Object.create(null);
            e.forEach((function(e) {
                if (Object.prototype.hasOwnProperty.call(t, e)) {
                    var r = t[e];
                    a[e] = null !== r && ("object" == typeof r || "function" == typeof r) || r;
                }
            })), r.items.push(a);
        }, o = 0; o < n.length; o += 1) _loop();
        return r;
    }
    function getCxenseWidgetItems(t, e) {
        var r, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [], l = [ "noImpact", "noVisual", "free", "abTest", "piano", "ctrl" ], o = [ "og-image", "dominantimage" ], i = /(^|\.)(cxense|cxpublic)\.com\.?$/, a = [];
        try {
            r = new URL(e);
        } catch (t) {
            return a;
        }
        var u = t && "object" == typeof t ? t.items : null;
        if (!Array.isArray(u)) return a;
        for (var c, s, f, withoutTrailingDot = function(t) {
            return "." === t.slice(-1) ? t.slice(0, -1) : t;
        }, p = 0 === (c = withoutTrailingDot(r.hostname)).indexOf("www.") && -1 !== c.indexOf(".", 4) ? c.slice(4) : c, h = n.map(withoutTrailingDot), isSameSite = function(t) {
            var e = withoutTrailingDot(t);
            return "" !== p && (e === p || e.slice(-p.length - 1) === `.${p}`);
        }, isImageHost = function(t) {
            return !i.test(t) && (isSameSite(t) || -1 !== h.indexOf(withoutTrailingDot(t)));
        }, getUrl = function(t, e, n) {
            if ("string" != typeof t || "" === t) return null;
            var l;
            try {
                l = new URL(t, r.href);
            } catch (t) {
                return null;
            }
            var o = "http:" === l.protocol && (!n || "http:" === r.protocol);
            return "https:" !== l.protocol && !o || "" !== l.username || "" !== l.password || "" === l.hostname || !e(l.hostname) ? null : l.href;
        }, getTitle = function(t) {
            var e = "string" == typeof t.title ? t.title.trim() : "";
            return "" !== e ? e : "string" == typeof t["recs-rawtitle"] ? t["recs-rawtitle"].trim() : "";
        }, m = 0; m < u.length && a.length < 30; m += 1) {
            var g = u[m];
            if (g && "object" == typeof g && (s = g, f = "slot", !(Object.prototype.hasOwnProperty.call(s, f) && void 0 !== g.slot && null !== g.slot || -1 !== l.indexOf(g.type)))) {
                var v = getTitle(g), y = getUrl(g.url, isSameSite, !1);
                if ("" !== v && null !== y) {
                    for (var d = null, w = 0; w < o.length && null === d; w += 1) d = getUrl(g[o[w]], isImageHost, !0);
                    a.push({
                        url: y,
                        title: v,
                        image: d
                    });
                }
            }
        }
        return a;
    }
    function getThrownValueMessage(t) {
        if (null === t || "object" != typeof t && "function" != typeof t) return String(t);
        try {
            var {message: e} = t;
            return "string" == typeof e ? e : "";
        } catch (t) {
            return "";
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
    function logMessage(e, o) {
        var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
        if (r || g) {
            var i = console.log;
            a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
        }
    }
    function noopArray() {
        return [];
    }
    function noopFunc() {}
    function noopNull() {
        return null;
    }
    function noopObject() {
        return {};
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
    const updatedArgs = args ? [].concat(source).concat(args) : [ source ];
    try {
        Cxense.apply(this, updatedArgs);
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
    name: "cxense",
    args: []
}, []);