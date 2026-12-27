var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var w=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function T(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function E(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,E(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(w,`$&/`)+`/`),E(o,r,i,``,function(e){return e})):o!=null&&(C(o)&&(o=function(e,t){return S(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(w,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=E(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=E(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return E(T(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ae(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function oe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function D(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,se)}catch(e){se(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function ce(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else D(ce.bind(null,e))}var le={map:ae,forEach:function(e,t,n){ae(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ae(e,function(){t++}),t},toArray:function(e){return ae(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=le,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=ce,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:oe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=D,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,w());else{var t=n(l);t!==null&&E(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function S(){return g?!0:!(e.unstable_now()-re<x)}function C(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&E(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?w():te=!1}}}var w;if(typeof y==`function`)w=function(){y(C)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,T=ie.port2;ie.port1.onmessage=C,w=function(){T.postMessage(null)}}else w=function(){_(C,0)};function E(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,E(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,w()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`),l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},e.flushSync=function(e){var t=l.T,n=a.p;try{if(l.T=null,a.p=2,e)return e()}finally{l.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function l(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function u(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function d(e){if(c(e)!==e)throw Error(s(188))}function f(e){var t=e.alternate;if(!t){if((t=c(e))===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return d(i),e;if(a===r)return d(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=p(e))!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,C=Symbol.for(`react.element`),w=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),T=Symbol.for(`react.fragment`),E=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),oe=Symbol.for(`react.consumer`),se=Symbol.for(`react.context`),D=Symbol.for(`react.forward_ref`),ce=Symbol.for(`react.suspense`),le=Symbol.for(`react.suspense_list`),ue=Symbol.for(`react.memo`),de=Symbol.for(`react.lazy`),fe=Symbol.for(`react.activity`),pe=Symbol.for(`react.legacy_hidden`),me=Symbol.for(`react.memo_cache_sentinel`),he=Symbol.for(`react.view_transition`),ge=Symbol.for(`react.recoverable`),_e=Symbol.iterator;function ve(e){return typeof e!=`object`||!e?null:typeof(e=_e&&e[_e]||e[`@@iterator`])==`function`?e:null}var ye=Symbol.for(`react.client.reference`);function be(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case T:return`Fragment`;case ae:return`Profiler`;case E:return`StrictMode`;case ce:return`Suspense`;case le:return`SuspenseList`;case fe:return`Activity`;case he:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case se:return e.displayName||`Context`;case oe:return(e._context.displayName||`Context`)+`.Consumer`;case D:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ue:return(t=e.displayName||null)===null?be(e.type)||`Memo`:t;case de:t=e._payload,e=e._init;try{return be(e(t))}catch{}}return null}var xe=Array.isArray,O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Se={pending:!1,data:null,method:null,action:null},Ce=[],we=-1;function Te(e){return{current:e}}function Ee(e){0>we||(e.current=Ce[we],Ce[we]=null,we--)}function A(e,t){we++,Ce[we]=e.current,e.current=t}var et=Te(null),tt=Te(null),nt=Te(null),rt=Te(null);function it(e,t){switch(A(nt,t),A(tt,e),A(et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ee(et),A(et,e)}function at(){Ee(et),Ee(tt),Ee(nt)}function ot(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,A(rt,e)),t=et.current;var n=ab(t,e.type);t!==n&&(A(tt,e),A(et,n))}function st(e){tt.current===e&&(Ee(et),Ee(tt)),rt.current===e&&(Ee(rt),_5._currentValue=Se)}var ct,lt;function ut(e){if(ct===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ct=t&&t[1]||``,lt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ct+e+lt}var dt=!1;function ft(e,t){if(!e||dt)return``;dt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{dt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ut(n):``}function pt(e,t){switch(e.tag){case 26:case 27:case 5:return ut(e.type);case 16:return ut(`Lazy`);case 13:return e.child!==t&&t!==null?ut(`Suspense Fallback`):ut(`Suspense`);case 19:return ut(`SuspenseList`);case 0:case 15:return ft(e.type,!1);case 11:return ft(e.type.render,!1);case 1:return ft(e.type,!0);case 31:return ut(`Activity`);case 30:return ut(`ViewTransition`);default:return``}}function mt(e){try{var t=``,n=null;do t+=pt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ht=Object.prototype.hasOwnProperty,gt=t.unstable_scheduleCallback,_t=t.unstable_cancelCallback,vt=t.unstable_shouldYield,yt=t.unstable_requestPaint,bt=t.unstable_now,xt=t.unstable_getCurrentPriorityLevel,St=t.unstable_ImmediatePriority,Ct=t.unstable_UserBlockingPriority,wt=t.unstable_NormalPriority,Tt=t.unstable_LowPriority,Et=t.unstable_IdlePriority,en=t.log,tn=t.unstable_setDisableYieldValue,nn=null,rn=null;function an(e){if(typeof en==`function`&&tn(e),rn&&typeof rn.setStrictMode==`function`)try{rn.setStrictMode(nn,e)}catch{}}var on=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(sn(e)/cn|0)|0},sn=Math.log,cn=Math.LN2,ln=256,un=262144,dn=4194304;function fn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function pn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=fn(n)):i=fn(o):i=fn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=fn(n)):i=fn(o):i=fn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function mn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function hn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-on(n),i=1<<r;t|=e[r],n&=~i}return t}function gn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function _n(){var e=dn;return!((dn<<=1)&62914560)&&(dn=4194304),e}function vn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function yn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-on(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&xn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function xn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-on(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Sn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-on(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Cn(e,t){var n=t&-t;return((n=n&42?1:wn(n))&(e.suspendedLanes|t))===0?n:0}function wn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Tn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function En(){var e=k.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function er(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var tr=Math.random().toString(36).slice(2),nr=`__reactFiber$`+tr,rr=`__reactProps$`+tr,ir=`__reactContainer$`+tr,ar=`__reactEvents$`+tr,or=`__reactListeners$`+tr,sr=`__reactHandles$`+tr,cr=`__reactResources$`+tr,lr=`__reactMarker$`+tr,ur=`__reactLoad$`+tr;function dr(e){delete e[nr],delete e[rr],delete e[or],delete e[sr]}function fr(e){var t;if(t=e[nr])return t;for(var n=e.parentNode;n;){if(t=n[ir]||n[nr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[nr])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function pr(e){if(e=e[nr]||e[ir]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function mr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function hr(e){var t=e[cr];return t||=e[cr]={hoistableStyles:new Map,hoistableScripts:new Map}}function gr(e){e[lr]=!0}function _r(e){e[ur]=void 0}var vr=new Set,yr={};function br(e,t){xr(e,t),xr(e+`Capture`,t)}function xr(e,t){for(yr[e]=t,e=0;e<t.length;e++)vr.add(t[e])}var Sr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Cr={},wr={};function Tr(e){return ht.call(wr,e)?!0:ht.call(Cr,e)?!1:Sr.test(e)?wr[e]=!0:(Cr[e]=!0,!1)}var j=!1;function Er(){var e=j;return j=!1,e}function ei(e,t,n){if(Tr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ti(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ni(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ri(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ii(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ai(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function oi(e){if(!e._valueTracker){var t=ii(e)?`checked`:`value`;e._valueTracker=ai(e,t,``+e[t])}}function si(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ii(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ci=/[\n"\\]/g;function li(e){return e.replace(ci,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ui(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ri(t)):e.value!==``+ri(t)&&(e.value=``+ri(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fi(e,ri(n)):o===`number`&&e.value==t?fi(e,ri(e.value)):fi(e,ri(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ri(s):e.removeAttribute(`name`)}function di(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){oi(e);return}n=n==null?``:``+ri(n),t=t==null?n:``+ri(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),oi(e)}function fi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pi(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ri(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mi(e,t,n){t!=null&&((t=``+ri(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ri(n)}function hi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(xe(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}t=n??=``}n=ri(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),oi(e)}function gi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _i=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function vi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||_i.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function yi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,j=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(vi(e,i,r),j=!0)}else for(var a in t)t.hasOwnProperty(a)&&vi(e,a,t[a])}function bi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var xi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Si=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ci(e){return Si.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function wi(){}var Ti=null;function Ei(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ea=null,ta=null;function na(e){var t=pr(e);if(t&&(e=t.stateNode)){var n=e[rr]||null;switch(e=t.stateNode,t.type){case`input`:if(ui(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+li(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[rr]||null;if(!i)throw Error(s(90));ui(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&si(r)}break;case`textarea`:mi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&pi(e,!!n.multiple,t,!1)}}}var ra=!1;function ia(e,t,n){if(ra)return e(t,n);ra=!0;try{return e(t)}finally{if(ra=!1,(ea!==null||ta!==null)&&(l4(),ea&&(t=ea,e=ta,ta=ea=null,na(t),e)))for(t=0;t<e.length;t++)na(e[t])}}function aa(e,t){var n=e.stateNode;if(n===null)return null;var r=n[rr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var oa=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,sa=!1;if(oa)try{var ca={};Object.defineProperty(ca,"passive",{get:function(){sa=!0}}),window.addEventListener(`test`,ca,ca),window.removeEventListener(`test`,ca,ca)}catch{sa=!1}var la=null,ua=null,da=null;function fa(){if(da)return da;var e,t=ua,n=t.length,r,i=`value`in la?la.value:la.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return da=i.slice(e,1<r?1-r:void 0)}function pa(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ma(){return!0}function ha(){return!1}function ga(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ma:ha,this.isPropagationStopped=ha,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ma)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ma)},persist:function(){},isPersistent:ma}),t}var _a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},va=ga(_a),ya=S({},_a,{view:0,detail:0}),ba=ga(ya),xa,Sa,Ca,wa=S({},ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:co,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ca&&(Ca&&e.type===`mousemove`?(xa=e.screenX-Ca.screenX,Sa=e.screenY-Ca.screenY):Sa=xa=0,Ca=e),xa)},movementY:function(e){return`movementY`in e?e.movementY:Sa}}),Ta=ga(wa),Ea=ga(S({},wa,{dataTransfer:0})),eo=ga(S({},ya,{relatedTarget:0})),to=ga(S({},_a,{animationName:0,elapsedTime:0,pseudoElement:0})),no=ga(S({},_a,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ro=ga(S({},_a,{data:0})),io={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ao={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},oo={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function so(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oo[e])?!!t[e]:!1}function co(){return so}var lo=ga(S({},ya,{key:function(e){if(e.key){var t=io[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=pa(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?ao[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:co,charCode:function(e){return e.type===`keypress`?pa(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?pa(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),uo=ga(S({},wa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),fo=ga(S({},_a,{submitter:0})),po=ga(S({},ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:co})),mo=ga(S({},_a,{propertyName:0,elapsedTime:0,pseudoElement:0})),ho=ga(S({},wa,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),go=ga(S({},_a,{newState:0,oldState:0,source:0})),_o=[9,13,27,32],vo=oa&&`CompositionEvent`in window,yo=null;oa&&`documentMode`in document&&(yo=document.documentMode);var bo=oa&&`TextEvent`in window&&!yo,xo=oa&&(!vo||yo&&8<yo&&11>=yo),So=` `,Co=!1;function wo(e,t){switch(e){case`keyup`:return _o.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function To(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var Eo=!1;function es(e,t){switch(e){case`compositionend`:return To(t);case`keypress`:return t.which===32?(Co=!0,So):null;case`textInput`:return(e=t.data)===So&&Co?null:e;default:return null}}function ts(e,t){if(Eo)return e===`compositionend`||!vo&&wo(e,t)?(e=fa(),da=ua=la=null,Eo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return xo&&t.locale!==`ko`?null:t.data;default:return null}}var ns={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ns[e.type]:t===`textarea`}function is(e,t,n,r){ea?ta?ta.push(r):ta=[r]:ea=r,t=h6(t,`onChange`),0<t.length&&(n=new va(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var as=null,os=null;function ss(e){c6(e,0)}function cs(e){if(si(mr(e)))return e}function ls(e,t){if(e===`change`)return t}var us=!1;if(oa){var ds;if(oa){var fs=`oninput`in document;if(!fs){var ps=document.createElement(`div`);ps.setAttribute(`oninput`,`return;`),fs=typeof ps.oninput==`function`}ds=fs}else ds=!1;us=ds&&(!document.documentMode||9<document.documentMode)}function ms(){as&&(as.detachEvent(`onpropertychange`,hs),os=as=null)}function hs(e){if(e.propertyName===`value`&&cs(os)){var t=[];is(t,os,e,Ei(e)),ia(ss,t)}}function gs(e,t,n){e===`focusin`?(ms(),as=t,os=n,as.attachEvent(`onpropertychange`,hs)):e===`focusout`&&ms()}function _s(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return cs(os)}function vs(e,t){if(e===`click`)return cs(t)}function ys(e,t){if(e===`input`||e===`change`)return cs(t)}var bs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function xs(e,t){if(bs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ht.call(t,i)||!bs(e[i],t[i]))return!1}return!0}function Ss(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Cs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ws(e,t){var n=Cs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cs(n)}}function Ts(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ts(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Es(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ss(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ss(e.document)}return t}function ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var tc=oa&&`documentMode`in document&&11>=document.documentMode,nc=null,rc=null,ic=null,ac=!1;function oc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ac||nc==null||nc!==Ss(r)||(r=nc,`selectionStart`in r&&ec(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ic&&xs(ic,r)||(ic=r,r=h6(rc,`onSelect`),0<r.length&&(t=new va(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=nc)))}function sc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var cc={animationend:sc(`Animation`,`AnimationEnd`),animationiteration:sc(`Animation`,`AnimationIteration`),animationstart:sc(`Animation`,`AnimationStart`),transitionrun:sc(`Transition`,`TransitionRun`),transitionstart:sc(`Transition`,`TransitionStart`),transitioncancel:sc(`Transition`,`TransitionCancel`),transitionend:sc(`Transition`,`TransitionEnd`)},lc={},uc={};oa&&(uc=document.createElement(`div`).style,`AnimationEvent`in window||(delete cc.animationend.animation,delete cc.animationiteration.animation,delete cc.animationstart.animation),`TransitionEvent`in window||delete cc.transitionend.transition);function dc(e){if(lc[e])return lc[e];if(!cc[e])return e;var t=cc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uc)return lc[e]=t[n];return e}var fc=dc(`animationend`),pc=dc(`animationiteration`),mc=dc(`animationstart`),hc=dc(`transitionrun`),gc=dc(`transitionstart`),_c=dc(`transitioncancel`),vc=dc(`transitionend`),yc=new Map,bc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);bc.push(`scrollEnd`);function xc(e,t){yc.set(e,t),br(t,[e])}var Sc=0;function Cc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=Sc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function wc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Tc(e,t){return e=wc(e),(t=wc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Ec=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},el=[],tl=0,nl=0;function rl(){for(var e=tl,t=nl=tl=0;t<e;){var n=el[t];el[t++]=null;var r=el[t];el[t++]=null;var i=el[t];el[t++]=null;var a=el[t];if(el[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&sl(n,i,a)}}function il(e,t,n,r){el[tl++]=e,el[tl++]=t,el[tl++]=n,el[tl++]=r,nl|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function al(e,t,n,r){return il(e,t,n,r),cl(e)}function ol(e,t){return il(e,null,null,t),cl(e)}function sl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-on(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function cl(e){if(50<E2)throw E2=0,e4=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ll={};function ul(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dl(e,t,n,r){return new ul(e,t,n,r)}function fl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function pl(e,t){var n=e.alternate;return n===null?(n=dl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ml(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function hl(e,t,n,r,i,a){var o=0;if(typeof(r=e)==`function`)fl(r)&&(o=1);else if(typeof r==`string`)o=r5(e,n,et.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case fe:return e=dl(31,n,t,i),e.elementType=fe,e.lanes=a,e;case T:return gl(n.children,i,a,t);case E:o=8,i|=24;break;case ae:return e=dl(12,n,t,i|2),e.elementType=ae,e.lanes=a,e;case ce:return e=dl(13,n,t,i),e.elementType=ce,e.lanes=a,e;case le:return e=dl(19,n,t,i),e.elementType=le,e.lanes=a,e;case pe:case he:return e=i|32,e=dl(30,n,t,e),e.elementType=he,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case se:o=10;break e;case oe:o=9;break e;case D:o=11;break e;case ue:o=14;break e;case de:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=dl(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function gl(e,t,n,r){return e=dl(7,e,r,t),e.lanes=n,e}function _l(e,t,n){return e=dl(6,e,null,t),e.lanes=n,e}function vl(e){var t=dl(18,null,null,0);return t.stateNode=e,t}function yl(e,t,n){return t=dl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var bl=new WeakMap;function xl(e,t){if(typeof e==`object`&&e){var n=bl.get(e);return n===void 0?(t={value:e,source:t,stack:mt(t)},bl.set(e,t),t):n}return{value:e,source:t,stack:mt(t)}}var Sl=[],Cl=0,wl=null,Tl=0,El=[],eu=0,tu=null,nu=1,ru=``;function iu(e,t){Sl[Cl++]=Tl,Sl[Cl++]=wl,wl=e,Tl=t}function au(e,t,n){El[eu++]=nu,El[eu++]=ru,El[eu++]=tu,tu=e;var r=nu;e=ru;var i=32-on(r)-1;r&=~(1<<i),n+=1;var a=32-on(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,nu=1<<32-on(t)+i|n<<i|r,ru=a+e}else nu=1<<a|n<<i|r,ru=e}function ou(e){e.return!==null&&(iu(e,1),au(e,1,0))}function su(e){for(;e===wl;)wl=Sl[--Cl],Sl[Cl]=null,Tl=Sl[--Cl],Sl[Cl]=null;for(;e===tu;)tu=El[--eu],El[eu]=null,ru=El[--eu],El[eu]=null,nu=El[--eu],El[eu]=null}function cu(e,t){El[eu++]=nu,El[eu++]=ru,El[eu++]=tu,nu=t.id,ru=t.overflow,tu=e}var lu=null,M=null,N=!1,uu=null,du=!1,fu=Error(s(519));function pu(e){throw yu(xl(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),fu}function mu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[nr]=e,t[rr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),di(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),hi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=wi),t=!0):t=!1,t||pu(e,!0)}function hu(e){for(lu=e.return;lu;)switch(lu.tag){case 5:case 31:case 13:du=!1;return;case 27:case 3:du=!0;return;default:lu=lu.return}}function gu(e){if(e!==lu)return!1;if(!N)return hu(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&M&&pu(e),hu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));M=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));M=ix(e)}else t===27?(t=M,hb(e.type)?(e=rx,rx=null,M=e):M=t):M=lu?nx(e.stateNode.nextSibling):null;return!0}function _u(){M=lu=null,N=!1}function vu(){var e=uu;return e!==null&&(u2===null?u2=e:u2.push.apply(u2,e),uu=null),e}function yu(e){uu===null?uu=[e]:uu.push(e)}var bu=Te(null),xu=null,Su=null;function Cu(e,t,n){A(bu,t._currentValue),t._currentValue=n}function wu(e){e._currentValue=bu.current,Ee(bu)}function Tu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Eu(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,(c=a.alternate)!==null&&(c.lanes|=n),Tu(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if((o=i.return)===null)throw Error(s(341));o.lanes|=n,(a=o.alternate)!==null&&(a.lanes|=n),Tu(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(o=i.alternate)!==null&&(o.lanes|=n),Tu(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if((i=o.sibling)!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ed(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if((o=o.memoizedProps)!==null){var c=i.type;bs(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===rt.current){if((o=i.alternate)===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}i=i.return}return e!==null&&Eu(t,e,n,r),t.flags|=262144,e!==null}function td(e){for(e=e.firstContext;e!==null;){if(!bs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function nd(e){xu=e,Su=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function rd(e){return ad(xu,e)}function id(e,t){return xu===null&&nd(e),ad(e,t)}function ad(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Su===null){if(e===null)throw Error(s(308));Su=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Su=Su.next=t;return n}var od=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},sd=t.unstable_scheduleCallback,cd=t.unstable_NormalPriority,P={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ld(){return{controller:new od,data:new Map,refCount:0}}function ud(e){e.refCount--,e.refCount===0&&sd(cd,function(){e.controller.abort()})}function dd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var fd=null,pd=null,md=0,hd=0,gd=null;function _d(e,t){if(pd===null){var n=pd=[];md=0,hd=t6(),gd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return md++,t.then(vd,vd),t}function vd(){if(--md===0&&(fd=null,pd!==null)){gd!==null&&(gd.status=`fulfilled`);var e=pd;pd=null,hd=0,gd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function yd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var bd=O.S;O.S=function(e,t){if(p2=bt(),typeof t==`object`&&t&&typeof t.then==`function`&&_d(e,t),fd!==null)for(var n=h3;n!==null;)dd(n,fd),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)dd(r,n),r=r.next;if(hd!==0){(r=fd)===null&&(r=fd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}bd!==null&&bd(e,t)};var xd=Te(null);function Sd(){var e=xd.current;return e===null?G.pooledCache:e}function Cd(e,t){t===null?A(xd,xd.current):A(xd,t.pool)}function wd(){var e=Sd();return e===null?null:{parent:P._currentValue,pool:e}}var Td=Error(s(460)),Ed=Error(s(474)),ef=Error(s(542)),tf={then:function(){}};function nf(e){return(e=e.status)===`fulfilled`||e===`rejected`}function rf(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(wi,wi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,cf(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(wi,wi);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,cf(e),e}throw of=t,Td}}function af(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(of=e,Td):e}}var of=null;function sf(){if(of===null)throw Error(s(459));var e=of;return of=null,e}function cf(e){if(e===Td||e===ef)throw Error(s(483))}var lf=null,uf=0;function df(e){var t=uf;return uf+=1,lf===null&&(lf=[]),rf(lf,e,t)}function ff(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function pf(e,t){throw t.$$typeof===C?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function mf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=pl(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=_l(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===T?(e=d(e,t,n.props.children,r,n.key),ff(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===de&&af(a)===t.type)?(t=i(t,n.props),ff(t,n),t.return=e,t):(t=hl(n.type,n.key,n.props,null,e.mode,r),ff(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=yl(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=gl(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=_l(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case w:return n=hl(t.type,t.key,t.props,null,e.mode,n),ff(n,t),n.return=e,n;case ie:return t=yl(t,e.mode,n),t.return=e,t;case de:return t=af(t),f(e,t,n)}if(xe(t)||ve(t))return t=gl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,df(t),n);if(t.$$typeof===se)return f(e,id(e,t),n);pf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case w:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case de:return n=af(n),p(e,t,n,r)}if(xe(n)||ve(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,df(n),r);if(n.$$typeof===se)return p(e,t,id(e,n),r);pf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case w:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case de:return r=af(r),m(e,t,n,r,i)}if(xe(r)||ve(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,df(r),i);if(r.$$typeof===se)return m(e,t,n,id(t,r),i);pf(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&iu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return N&&iu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&iu(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),N&&iu(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return N&&iu(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),N&&iu(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===T&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case w:e:{for(var l=a.key;r!==null;){if(r.key===l){if((l=a.type)===T){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),ff(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===de&&af(l)===r.type){n(e,r.sibling),c=i(r,a.props),ff(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===T?(c=gl(a.props.children,e.mode,c,a.key),ff(c,a),c.return=e,e=c):(c=hl(a.type,a.key,a.props,null,e.mode,c),ff(c,a),c.return=e,e=c)}return o(e);case ie:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=yl(a,e.mode,c),c.return=e,e=c}return o(e);case de:return a=af(a),_(e,r,a,c)}if(xe(a))return h(e,r,a,c);if(ve(a)){if(typeof(l=ve(a))!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,df(a),c);if(a.$$typeof===se)return _(e,r,id(e,a),c);pf(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=_l(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{uf=0;var i=_(e,t,n,r);return lf=null,i}catch(t){if(t===Td||t===ef)throw t;var a=dl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var hf=mf(!0),gf=mf(!1),_f=!1;function vf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=cl(e),sl(e,null,n),t}return il(e,r,t,n),cl(e)}function Sf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Sn(e,n)}}function Cf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wf=!1;function Tf(){if(wf){var e=gd;if(e!==null)throw e}}function Ef(e,t,n,r){wf=!1;var i=e.updateQueue;_f=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===hd&&(wf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:_f=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),i2|=o,e.lanes=o,e.memoizedState=d}}function ep(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function tp(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ep(n[e],t)}var np=Te(null),rp=Te(0);function ip(e,t){e=r2,A(rp,e),A(np,t),r2=e|t.baseLanes}function ap(){A(rp,r2),A(np,np.current)}function op(){r2=rp.current,Ee(np),Ee(rp)}var sp=Te(null),cp=null;function lp(e){var t=e.alternate;A(mp,mp.current&1),A(sp,e),cp===null&&(t===null||np.current!==null||t.memoizedState!==null)&&(cp=e)}function up(e){A(mp,mp.current),A(sp,e),cp===null&&(cp=e)}function dp(e){e.tag===22?(A(mp,mp.current),A(sp,e),cp===null&&(cp=e)):fp()}function fp(){A(mp,mp.current),A(sp,sp.current)}function pp(e){Ee(sp),cp===e&&(cp=null),Ee(mp)}var mp=Te(0);function hp(e,t){A(sp,sp.current),A(mp,t)}function gp(e){Ee(mp),Ee(sp),cp===e&&(cp=null)}function _p(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var vp=0,F=null,I=null,L=null,yp=!1,bp=!1,xp=!1,Sp=0,Cp=0,wp=null,Tp=0;function R(){throw Error(s(321))}function Ep(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!bs(e[n],t[n]))return!1;return!0}function em(e,t,n,r,i,a){return vp=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?gg:_g,xp=!1,a=n(r,i),xp=!1,bp&&(a=nm(t,n,r,i)),tm(e),a}function tm(e){O.H=hg;var t=I!==null&&I.next!==null;if(vp=0,L=I=F=null,yp=!1,Cp=0,wp=null,t)throw Error(s(300));e===null||B||(e=e.dependencies)!==null&&td(e)&&(B=!0)}function nm(e,t,n,r){F=e;var i=0;do{if(bp&&(wp=null),Cp=0,bp=!1,25<=i)throw Error(s(301));if(i+=1,L=I=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}O.H=vg,a=t(n,r)}while(bp);return a}function rm(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?lm(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function im(){var e=Sp!==0;return Sp=0,e}function am(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function om(e){if(yp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}yp=!1}vp=0,L=I=F=null,bp=!1,Cp=Sp=0,wp=null}function sm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(s(467)):Error(s(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function cm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lm(e){var t=Cp;return Cp+=1,wp===null&&(wp=[]),e=rf(wp,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?gg:_g),e}function um(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return lm(e);if(e.$$typeof===ge)return;if(e.$$typeof===se)return rd(e)}throw Error(s(438,String(e)))}function dm(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=cm(),F.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=me;return t.index++,n}function fm(e,t){return typeof t==`function`?t(e):t}function pm(e){return mm(z(),I,e)}function mm(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(vp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===hd&&(d=!0);else if((vp&p)===p){u=u.next,p===hd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,F.lanes|=p,i2|=p;f=u.action,xp&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,F.lanes|=f,i2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!bs(a,e.memoizedState)&&(B=!0,d&&(n=gd)!==null))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function hm(e){var t=z(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);bs(a,t.memoizedState)||(B=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function gm(e,t,n){var r=F,i=z(),a=N;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!bs((I||i).memoizedState,n);if(o&&(i.memoizedState=n,B=!0),i=i.queue,mh(ym.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||L!==null&&!!(L.memoizedState.tag&1),lh(e?9:8,{destroy:void 0},vm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||vp&127||_m(r,t,n)}return n}function _m(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=F.updateQueue)===null?(t=cm(),F.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function vm(e,t,n,r){t.value=n,t.getSnapshot=r,bm(t)&&xm(e)}function ym(e,t,n){return n(function(){bm(t)&&xm(e)})}function bm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!bs(e,n)}catch{return!0}}function xm(e){var t=ol(e,2);t!==null&&i4(t,e,2)}function Sm(e){var t=sm();if(typeof e==`function`){var n=e;if(e=n(),xp){an(!0);try{n()}finally{an(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:e},t}function Cm(e,t,n,r){return e.baseState=n,mm(e,I,typeof r==`function`?r:fm)}function wm(e,t,n,r,i){if(fg(e))throw Error(s(485));if((e=t.action)!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};O.T===null?a.isTransition=!1:n(!0),r(a),(n=t.pending)===null?(a.next=t.pending=a,Tm(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Tm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};o.types=a===null?null:a.types,O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),Em(e,t,s)}catch(n){th(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),Em(e,t,a)}catch(n){th(e,t,n)}}function Em(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){eh(e,t,n)},function(n){return th(e,t,n)}):eh(e,t,n)}function eh(e,t,n){t.status=`fulfilled`,t.value=n,nh(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,Tm(e,n)))}function th(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,nh(t),t=t.next;while(t!==r)}e.action=null}function nh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function rh(e,t){return t}function ih(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=du;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=nx(i.nextSibling),r=i.data===`F!`;break e}}pu(r)}r=!1}r&&(t=n[0])}}return n=sm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rh,lastRenderedState:t},n.queue=r,n=lg.bind(null,F,r),r.dispatch=n,r=Sm(!1),a=dg.bind(null,F,!1,r.queue),r=sm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=wm.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ah(e){return oh(z(),I,e)}function oh(e,t,n){if(t=mm(e,t,rh)[0],e=pm(fm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=lm(t)}catch(e){throw e===Td?ef:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,lh(9,{destroy:void 0},sh.bind(null,i,n),null)),[r,a,e]}function sh(e,t){e.action=t}function ch(e){var t=z(),n=I;if(n!==null)return oh(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function lh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=F.updateQueue)===null&&(t=cm(),F.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function uh(){return z().memoizedState}function dh(e,t,n,r){var i=sm();F.flags|=e,i.memoizedState=lh(1|t,{destroy:void 0},n,r===void 0?null:r)}function fh(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&Ep(r,I.memoizedState.deps)?i.memoizedState=lh(t,a,n,r):(F.flags|=e,i.memoizedState=lh(1|t,a,n,r))}function ph(e,t){dh(8390656,8,e,t)}function mh(e,t){fh(2048,8,e,t)}function hh(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=cm(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function gh(e){var t=z().memoizedState;return hh({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function _h(e,t){return fh(4,2,e,t)}function vh(e,t){return fh(4,4,e,t)}function yh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bh(e,t,n){n=n==null?null:n.concat([e]),fh(4,4,yh.bind(null,t,e),n)}function xh(){}function Sh(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ep(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ch(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ep(t,r[1]))return r[0];if(r=e(),xp){an(!0);try{e()}finally{an(!1)}}return n.memoizedState=[r,t],r}function wh(e,t,n){return n===void 0||vp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),F.lanes|=e,i2|=e,n)}function Th(e,t,n,r){return bs(n,t)?n:np.current===null?!(vp&106)||vp&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=n4(),F.lanes|=e,i2|=e,t):(e=wh(e,n,r),bs(e,t)||(B=!0),e)}function Eh(e,t,n,r,i){var a=k.p;k.p=a!==0&&8>a?a:8;var o=O.T,s={};s.types=o===null?null:o.types,O.T=s,dg(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ug(e,t,yd(c,r),t4(e)):ug(e,t,r,t4(e))}catch(n){ug(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{k.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function eg(){}function tg(e,t,n,r){if(e.tag!==5)throw Error(s(476));Eh(e,ng(e).queue,t,Se,n===null?eg:function(){return rg(e),n(r)})}function ng(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Se,baseState:Se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:Se},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function rg(e){var t=ng(e);t.next===null&&(t=e.alternate.memoizedState),ug(e,t.next.queue,{},t4())}function ig(){return rd(_5)}function ag(){return z().memoizedState}function og(){return z().memoizedState}function sg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=bf(n);var r=xf(t,e,n);r!==null&&(i4(r,t,n),Sf(r,t,n)),t={cache:ld()},e.payload=t;return}t=t.return}}function cg(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fg(e)?pg(t,n):(n=al(e,t,n,r))!==null&&(i4(n,e,r),mg(n,t,r))}function lg(e,t,n){ug(e,t,n,t4())}function ug(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fg(e))pg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,bs(s,o))return il(e,t,i,0),G===null&&rl(),!1}catch{}if((n=al(e,t,i,r))!==null)return i4(n,e,r),mg(n,t,r),!0}return!1}function dg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fg(e)){if(t)throw Error(s(479))}else(t=al(e,n,r,2))!==null&&i4(t,e,2)}function fg(e){var t=e.alternate;return e===F||t!==null&&t===F}function pg(e,t){bp=yp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Sn(e,n)}}var hg={readContext:rd,use:um,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},gg={readContext:rd,use:um,useCallback:function(e,t){return sm().memoizedState=[e,t===void 0?null:t],e},useContext:rd,useEffect:ph,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),dh(4194308,4,yh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return dh(4194308,4,e,t)},useInsertionEffect:function(e,t){dh(4,2,e,t)},useMemo:function(e,t){var n=sm();t=t===void 0?null:t;var r=e();if(xp){an(!0);try{e()}finally{an(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=sm();if(n!==void 0){var i=n(t);if(xp){an(!0);try{n(t)}finally{an(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=cg.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=sm();return e={current:e},t.memoizedState=e},useState:function(e){e=Sm(e);var t=e.queue,n=lg.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xh,useDeferredValue:function(e,t){return wh(sm(),e,t)},useTransition:function(){var e=Sm(!1);return e=Eh.bind(null,F,e.queue,!0,!1),sm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,i=sm();if(N){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||_m(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,ph(ym.bind(null,r,a,e),[e]),r.flags|=2048,lh(9,{destroy:void 0},vm.bind(null,r,a,n,t),null),n},useId:function(){var e=sm(),t=G.identifierPrefix;if(N){var n=ru,r=nu;n=(r&~(1<<32-on(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Sp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Tp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ig,useFormState:ih,useActionState:ih,useOptimistic:function(e){var t=sm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=dg.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:dm,useCacheRefresh:function(){return sm().memoizedState=sg.bind(null,F)},useEffectEvent:function(e){var t=sm(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},_g={readContext:rd,use:um,useCallback:Sh,useContext:rd,useEffect:mh,useImperativeHandle:bh,useInsertionEffect:_h,useLayoutEffect:vh,useMemo:Ch,useReducer:pm,useRef:uh,useState:function(){return pm(fm)},useDebugValue:xh,useDeferredValue:function(e,t){return Th(z(),I.memoizedState,e,t)},useTransition:function(){var e=pm(fm)[0],t=z().memoizedState;return[typeof e==`boolean`?e:lm(e),t]},useSyncExternalStore:gm,useId:ag,useHostTransitionStatus:ig,useFormState:ah,useActionState:ah,useOptimistic:function(e,t){return Cm(z(),I,e,t)},useMemoCache:dm,useCacheRefresh:og,useEffectEvent:gh},vg={readContext:rd,use:um,useCallback:Sh,useContext:rd,useEffect:mh,useImperativeHandle:bh,useInsertionEffect:_h,useLayoutEffect:vh,useMemo:Ch,useReducer:hm,useRef:uh,useState:function(){return hm(fm)},useDebugValue:xh,useDeferredValue:function(e,t){var n=z();return I===null?wh(n,e,t):Th(n,I.memoizedState,e,t)},useTransition:function(){var e=hm(fm)[0],t=z().memoizedState;return[typeof e==`boolean`?e:lm(e),t]},useSyncExternalStore:gm,useId:ag,useHostTransitionStatus:ig,useFormState:ch,useActionState:ch,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Cm(n,I,e,t)},useMemoCache:dm,useCacheRefresh:og,useEffectEvent:gh};function yg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=bf(r);i.payload=t,n!=null&&(i.callback=n),(t=xf(e,i,r))!==null&&(i4(t,e,r),Sf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=bf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=xf(e,i,r))!==null&&(i4(t,e,r),Sf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=bf(n);r.tag=2,t!=null&&(r.callback=t),(t=xf(e,r,n))!==null&&(i4(t,e,n),Sf(t,e,n))}};function xg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xs(n,r)||!xs(i,a):!0}function Sg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&bg.enqueueReplaceState(t,t.state,null)}function Cg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function wg(e){Ec(e)}function Tg(e){console.error(e)}function Eg(e){Ec(e)}function e_(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function t_(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function n_(e,t,n){return n=bf(n),n.tag=3,n.payload={element:null},n.callback=function(){e_(e,t)},n}function r_(e){return e=bf(e),e.tag=3,e}function i_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){t_(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){t_(t,n,r),typeof i!=`function`&&(g2===null?g2=new Set([this]):g2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function a_(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&ed(t,n,i,!0),(n=sp.current)!==null){switch(n.tag){case 31:case 13:case 19:return cp===null?g4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===tf?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,i)),!1;case 22:return n.flags|=65536,r===tf?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,i)),!1}throw Error(s(435,n.tag))}return u3(e,r,i),g4(),!1}if(N)return(t=sp.current)===null?(r!==fu&&(t=Error(s(423),{cause:r}),yu(xl(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=xl(r,n),i=n_(e.stateNode,r,i),Cf(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==fu&&(e=Error(s(422),{cause:r}),yu(xl(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=xl(a,n),l2===null?l2=[a]:l2.push(a),Y!==4&&(Y=2),t===null)return!0;r=xl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=n_(n.stateNode,r,e),Cf(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(g2===null||!g2.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=r_(i),i_(i,e,n,r),Cf(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var o_=Error(s(461)),B=!1;function s_(e,t,n,r){t.child=e===null?gf(t,null,n,r):hf(t,e.child,n,r)}function c_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return nd(t),r=em(e,t,n,o,a,i),s=im(),e!==null&&!B?(am(e,t,i),l1(e,t,i)):(N&&s&&ou(t),t.flags|=1,s_(e,t,r,i),t.child)}function l_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!fl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,u_(e,t,a,r,i)):(e=hl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!u1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xs:n,n(o,r)&&e.ref===t.ref)return l1(e,t,i)}return t.flags|=1,e=pl(a,r),e.ref=t.ref,e.return=t,t.child=e}function u_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xs(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,u1(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,l1(e,t,i)}}return v_(e,t,n,r,i)}function d_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return p_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cd(t,a===null?null:a.cachePool),a===null?ap():ip(t,a),dp(t);else return r=t.lanes=536870912,p_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Cd(t,null),ap(),fp()):(Cd(t,a.cachePool),ip(t,a),fp(),t.memoizedState=null);return s_(e,t,i,n),t.child}function f_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function p_(e,t,n,r,i){var a=Sd();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Cd(t,null),ap(),dp(t),e!==null&&ed(e,t,r,!0),t.childLanes=i,null}function m_(e,t){return t=e1({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function h_(e,t,n){return hf(t,e.child,null,n),e=m_(t,t.pendingProps),e.flags|=2,pp(t),t.memoizedState=null,e}function g_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=m_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},f_(null,e);if(up(t),(e=M)?(e=T8(e,du),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:tu===null?null:{id:nu,overflow:ru},retryLane:536870912,hydrationErrors:null},n=vl(e),n.return=t,t.child=n,lu=t,M=null)):e=null,e===null)throw pu(t);return t.lanes=536870912,null}return m_(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(up(t),i){if(t.flags&256)t.flags&=-257,t=h_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(B||ed(e,t,n,!1),i=(n&e.childLanes)!==0,B||i){if(np.current===null){if((r=G)!==null&&(o=Cn(r,n))!==0&&o!==a.retryLane)throw a.retryLane=o,ol(e,o),i4(r,e,o),o_;g4()}t=h_(e,t,n)}else e=a.treeContext,M=nx(o.nextSibling),lu=t,N=!0,uu=null,du=!1,e!==null&&cu(t,e),t=m_(t,r),t.flags|=0x8001000;return t}return e=pl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function __(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function v_(e,t,n,r,i){return nd(t),n=em(e,t,n,r,void 0,i),r=im(),e!==null&&!B?(am(e,t,i),l1(e,t,i)):(N&&r&&ou(t),t.flags|=1,s_(e,t,n,i),t.child)}function y_(e,t,n,r,i,a){return nd(t),t.updateQueue=null,n=nm(t,r,n,i),tm(e),r=im(),e!==null&&!B?(am(e,t,a),l1(e,t,a)):(N&&r&&ou(t),t.flags|=1,s_(e,t,n,a),t.child)}function b_(e,t,n,r,i){if(nd(t),t.stateNode===null){var a=ll,o=n.contextType;typeof o==`object`&&o&&(a=rd(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},vf(t),o=n.contextType,a.context=typeof o==`object`&&o?rd(o):ll,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(yg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&bg.enqueueReplaceState(a,a.state,null),Ef(t,r,a,i),Tf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Cg(n,s);a.props=c;var l=a.context,u=n.contextType;o=ll,typeof u==`object`&&u&&(o=rd(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Sg(t,a,r,o),_f=!1;var f=t.memoizedState;a.state=f,Ef(t,r,a,i),Tf(),l=t.memoizedState,s||f!==l||_f?(typeof d==`function`&&(yg(t,n,d,r),l=t.memoizedState),(c=_f||xg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,yf(e,t),o=t.memoizedProps,u=Cg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ll,typeof l==`object`&&l&&(c=rd(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Sg(t,a,r,c),_f=!1,f=t.memoizedState,a.state=f,Ef(t,r,a,i),Tf();var p=t.memoizedState;o!==d||f!==p||_f||e!==null&&e.dependencies!==null&&td(e.dependencies)?(typeof s==`function`&&(yg(t,n,s,r),p=t.memoizedState),(u=_f||xg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&td(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,__(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=hf(t,e.child,null,i),t.child=hf(t,null,n,i)):s_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=l1(e,t,i),e}function x_(e,t,n,r){return _u(),t.flags|=256,s_(e,t,n,r),t.child}var S_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function C_(e){return{baseLanes:e,cachePool:wd()}}function w_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=s2),e}function T_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(mp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?lp(t):fp(),(e=M)?(e=T8(e,du),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:tu===null?null:{id:nu,overflow:ru},retryLane:536870912,hydrationErrors:null},n=vl(e),n.return=t,t.child=n,lu=t,M=null)):e=null,e===null)throw pu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(fp(),i=t.mode,a=e1({mode:`hidden`,children:a},i),r=gl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=C_(n),r.childLanes=w_(e,o,n),t.memoizedState=S_,f_(null,r)):(lp(t),E_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return n1(e,t,a,o,r,c,s,n)}return i?(fp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=pl(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=gl(i,a,n,null),i.flags|=2):i=pl(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,f_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=C_(n):((a=i.cachePool)===null?a=wd():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=w_(e,o,n),t.memoizedState=S_,f_(e.child,r)):(lp(t),n=e.child,e=n.sibling,n=pl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function E_(e,t){return t=e1({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function e1(e,t){return e=dl(22,e,null,t),e.lanes=0,e}function t1(e,t,n){return hf(t,e.child,null,n),e=E_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function n1(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(lp(t),t.flags&=-257,t1(e,t,c)):t.memoizedState===null?(fp(),a=i.fallback,o=t.mode,i=e1({mode:`visible`,children:i.children},o),a=gl(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,hf(t,e.child,null,c),i=t.child,i.memoizedState=C_(c),i.childLanes=w_(e,r,c),t.memoizedState=S_,f_(null,i)):(fp(),t.child=e.child,t.flags|=128,null);if(lp(t),ex(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,yu({value:i,source:null,stack:null})),t1(e,t,c)}if(B||ed(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(np.current!==null)return t1(e,t,c);if((r=G)!==null&&(i=Cn(r,c))!==0&&i!==o.retryLane)throw o.retryLane=i,ol(e,i),i4(r,e,i),o_;return E8(a)||g4(),t1(e,t,c)}return E8(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,M=nx(a.nextSibling),lu=t,N=!0,uu=null,du=!1,e!==null&&cu(t,e),t=E_(t,i.children),t.flags|=0x8001000,t)}function r1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Tu(e.return,t,n)}function i1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&_p(n)===null&&(t=e),e=e.sibling}return t}function a1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function o1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function s1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=mp.current;if(t.flags&128)return hp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,hp(t,o),i===`backwards`&&e!==null?(o1(e),s_(e,t,r,n),o1(e)):s_(e,t,r,n),r=N?Tl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&r1(e,n,t);else if(e.tag===19)r1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,o1(t)),a1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&_p(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}a1(t,!0,n,null,a,r);break;case`together`:a1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),a1(t,!1,i,n,a,r)}return t.child}function c1(e,t,n){var r=t.pendingProps;return Cu(t,t.type,r.value),s_(e,t,r.children,n),t.child}function l1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),i2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ed(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=pl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function u1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&td(e))}function d1(e,t,n){switch(t.tag){case 3:it(t,t.stateNode.containerInfo),Cu(t,P,e.memoizedState.cache),_u();break;case 27:case 5:ot(t);break;case 4:it(t,t.stateNode.containerInfo);break;case 10:Cu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,up(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return lp(t),t.flags|=128,null;r=ed(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?T_(e,t,n):(lp(t),(e=l1(e,t,n))===null?null:e.sibling)}lp(t);break;case 19:if(t.flags&128)return s1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ed(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return s1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),hp(t,mp.current),r)break;return null;case 22:return t.lanes=0,d_(e,t,n,t.pendingProps);case 24:Cu(t,P,e.memoizedState.cache)}return l1(e,t,n)}function f1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!u1(e,n)&&!(t.flags&128))return B=!1,d1(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&au(t,Tl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=af(t.elementType),t.type=e,typeof e==`function`)fl(e)?(r=Cg(e,r),t.tag=1,t=b_(null,t,e,r,n)):(t.tag=0,t=v_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===D){t.tag=11,t=c_(null,t,e,r,n);break e}if(i===ue){t.tag=14,t=l_(null,t,e,r,n);break e}if(i===se){t.tag=10,t.type=e,t=c1(null,t,n);break e}}throw t=be(e)||e,Error(s(306,t,``))}}return t;case 0:return v_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Cg(r,t.pendingProps),b_(e,t,r,i,n);case 3:e:{if(it(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,yf(e,t),Ef(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Cu(t,P,r),r!==a.cache&&Eu(t,[P],n,!0),Tf(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=x_(e,t,r,n);break e}if(r!==i){i=xl(Error(s(424)),t),yu(i),t=x_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=nx(e.firstChild),lu=t,N=!0,uu=null,du=!0,n=gf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(_u(),r===i){t=l1(e,t,n);break e}s_(e,t,r,n)}t=t.child}return t;case 26:return __(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=ob(t.type,t.pendingProps,nt.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ot(t),e===null&&N&&(r=t.stateNode=sx(t.type,t.pendingProps,nt.current),lu=t,du=!0,i=M,hb(t.type)?(rx=i,M=nx(r.firstChild)):M=i),s_(e,t,t.pendingProps.children,n),__(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((i=r=M)&&((r=C8(r,t.type,t.pendingProps,du))===null?i=!1:(t.stateNode=r,lu=t,M=nx(r.firstChild),du=!1,i=!0)),i||pu(t)),ot(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,sb(i,a)?r=null:o!==null&&sb(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=em(e,t,rm,null,null,n),_5._currentValue=i),__(e,t),s_(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&((n=w8(n,t.pendingProps,du))===null?e=!1:(t.stateNode=n,lu=t,M=null,e=!0)),e||pu(t)),null;case 13:return T_(e,t,n);case 4:return it(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=hf(t,null,r,n):s_(e,t,r,n),t.child;case 11:return c_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,__(e,t),s_(e,t,r,n),t.child;case 8:case 12:return s_(e,t,t.pendingProps.children,n),t.child;case 10:return c1(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,nd(t),i=rd(i),r=r(i),t.flags|=1,s_(e,t,r,n),t.child;case 14:return l_(e,t,t.type,t.pendingProps,n);case 15:return u_(e,t,t.type,t.pendingProps,n);case 19:return s1(e,t,n);case 31:return g_(e,t,n);case 22:return d_(e,t,n,t.pendingProps);case 24:return nd(t),r=rd(P),e===null?((i=Sd())===null&&(i=G,a=ld(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},vf(t),Cu(t,P,i)):((e.lanes&n)!==0&&(yf(e,t),Ef(t,null,null,n),Tf()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Cu(t,P,r),r!==i.cache&&Eu(t,[P],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Cu(t,P,r))),s_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ou(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:__(e,t),s_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function p1(e){e.flags|=4}function m1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw of=tf,Ed}}else e.flags&=-16777217}function h1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw of=tf,Ed}}function g1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:_n(),e.lanes|=t,c2|=t)}function _1(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function v1(e,t,n){var r=t.pendingProps;switch(su(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),wu(P),at(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(gu(t)?p1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,vu())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(p1(t),a===null?(V(t),m1(t,i,null,r,n)):(V(t),h1(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(p1(t),V(t),h1(t,a)):((e=e.memoizedProps)!==r&&p1(t),V(t),m1(t,i,e,r,n)),null;case 27:if(st(t),n=nt.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=et.current,gu(t)?mu(t,e):(e=sx(i,r,n),t.stateNode=e,p1(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(st(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=et.current,gu(t))mu(t,a);else{var o=rb(nt.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[nr]=t,a[rr]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,C6(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&p1(t)}}return V(t),t.subtreeFlags&=-33554433,m1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=nt.current,gu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=lu)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[nr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||pu(t,!0)}else e=rb(e).createTextNode(r),e[nr]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=gu(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(557));e[nr]=t}else _u(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(pp(t),t):(pp(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=gu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(s(317));i[nr]=t}else _u(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(pp(t),t):(pp(t),null)}return pp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),g1(t,t.updateQueue),V(t),null);case 4:return at(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return wu(t.type),V(t),null;case 19:if(gp(t),(r=t.memoizedState)===null)return V(t),null;if(i=!!(t.flags&128),(a=r.rendering)===null){if(i)_1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((a=_p(e))!==null){for(t.flags|=128,_1(r,!1),e=a.updateQueue,t.updateQueue=e,g1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ml(n,e),n=n.sibling;return hp(t,mp.current&1|2),N&&iu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&bt()>m2&&(t.flags|=128,i=!0,_1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=_p(a))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,g1(t,e),_1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!N)return V(t),null}else 2*bt()-r.renderingStartTime>m2&&n!==536870912&&(t.flags|=128,i=!0,_1(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):((e=r.last)===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=bt(),e.sibling=null,a=mp.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?hp(t,a):(n=a,A(sp,t),A(mp,n),cp===null&&(cp=t)),N&&iu(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return pp(t),op(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),(n=t.updateQueue)!==null&&g1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ee(xd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),wu(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function y1(e,t){switch(su(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return wu(P),at(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return st(t),null;case 31:if(t.memoizedState!==null){if(pp(t),t.alternate===null)throw Error(s(340));_u()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(pp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));_u()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return gp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return at(),null;case 10:return wu(t.type),null;case 22:case 23:return pp(t),op(),e!==null&&Ee(xd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return wu(P),null;default:return null}}function b1(e,t){switch(su(t),t.tag){case 3:wu(P),at();break;case 26:case 27:case 5:st(t);break;case 4:at();break;case 31:t.memoizedState!==null&&pp(t);break;case 13:pp(t);break;case 19:gp(t);break;case 10:wu(t.type);break;case 22:case 23:pp(t),op(),e!==null&&Ee(xd);break;case 24:wu(P)}}function x1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function S1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function C1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{tp(t,n)}catch(t){Z(e,e.return,t)}}}function w1(e,t,n){n.props=Cg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function T1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Cc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);m(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function E1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function e0(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function t0(e){for(var t=e.return;t!==null&&(i0(t)&&b8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function n0(e){for(var t=e.return;t!==null&&(i0(t)&&x8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function r0(e){return e.tag===5||e.tag===3||e.tag===27}function i0(e){return e&&e.tag===7&&e.stateNode!==null}function a0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function o0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[rr]=t}catch(t){Z(e,e.return,t)}}function s0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function c0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||s0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function l0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=wi)),e0(e,r),j=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(l0(e,t,n,r),e=e.sibling;e!==null;)l0(e,t,n,r),e=e.sibling}function u0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),e0(e,r),j=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(u0(e,t,n,r),e=e.sibling;e!==null;)u0(e,t,n,r),e=e.sibling}function d0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[nr]=e,t[rr]=n}catch(t){Z(e,e.return,t)}}var f0=!1,p0=null;function m0(e){(e.tag===30||e.subtreeFlags&33554432)&&(f0=!0)}var h0=null;function g0(){var e=h0;return h0=null,e}var _0=0;function v0(e,t,n,r,i){return _0=0,y0(e.child,t,n,r,i)}function y0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);f0=!0,vb(o,_0===0?t:t+`_`+_0,n),_0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||y0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function b0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||b0(e.child,t),e=e.sibling}function x0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(x0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;(t=Tc(t.default,t.share))!==`none`&&(v0(e,n,t,null,!1)||b0(e.child,!1))}e=e.sibling}}function S0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Cc(r,n),a=Tc(r.default,n.paired?r.share:r.enter);a===`none`?x0(e):v0(e,i,a,null,!1)?(x0(e),n.paired||t||r4(e,r.onEnter)):b0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)S0(e,t),e=e.sibling;else x0(e)}function C0(e){if(p0!==null&&p0.size!==0){var t=p0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Tc(n.default,n.share);if(a!==`none`&&(v0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):b0(e.child,!1)),t.delete(r),t.size===0)break}}}C0(e)}e=e.sibling}}}function w0(e){if(e.tag===30){var t=e.memoizedProps,n=Cc(t,e.stateNode),r=p0===null?void 0:p0.get(n),i=Tc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(v0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,p0.delete(n),r4(e,t.onShare)):b0(e.child,!1)),p0!==null&&C0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else p0!==null&&C0(e)}function T0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Cc(t,e.stateNode);t=Tc(t.default,t.update),e.flags&=-5,t!==`none`&&v0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&T0(e);e=e.sibling}}function E0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,b0(e.child,!1))}E0(e)}e=e.sibling}}function ev(e){if(e.tag===30)e.stateNode.paired=null,b0(e.child,!1),E0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ev(e),e=e.sibling;else E0(e)}function tv(e){for(e=e.child;e!==null;)e.tag===30?b0(e.child,!1):e.subtreeFlags&33554432&&tv(e),e=e.sibling}function nv(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&_0<a.length){var l=a[_0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,_0===0?n:n+`_`+_0,i),s&&e.flags&4||(h0===null&&(h0=[]),h0.push(c,_0===0?r:r+`_`+_0,t.memoizedProps)),_0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nv(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function rv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Cc(n,r),a=Tc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;_0=0,i=nv(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&rv(e,t);e=e.sibling}}var iv=!1,H=!1,av=!1,ov=!1,sv=typeof WeakSet==`function`?WeakSet:Set,cv=null,lv=!1,uv=!1,dv=!1,fv=!1;function pv(e,t,n){if(e=e.containerInfo,tb=T5,e=Es(e),ec(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,cv=t,t=n?9270:1024;cv!==null;){if(e=cv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&w0(r[a]);if(e.alternate===null&&e.flags&2)n&&m0(e),mv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&w0(r),mv(n);continue}if(r!==null&&r.memoizedState!==null){n&&m0(e),mv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cv=r):(n&&T0(e),mv(n))}}p0=null}function mv(e){for(;cv!==null;){var t=cv,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Cg(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Cc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=Tc(i.default,i.update))!==`none`&&v0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if((r=t.sibling)!==null){r.return=t.return,cv=r;break}cv=t.return}}function hv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:sy(e,n),r&4&&x1(5,n);break;case 1:if(sy(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Cg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&C1(n),r&512&&T1(n,n.return);break;case 3:if(sy(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{tp(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&d0(n);case 26:case 5:sy(e,n),t===null&&r&4&&a0(n),r&512&&T1(n,n.return);break;case 12:sy(e,n);break;case 31:sy(e,n),r&4&&Cv(e,n);break;case 13:sy(e,n),r&4&&wv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||iv)){var a=t!==null&&t.memoizedState!==null||H;t=iv,i=H,iv=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ly(e,n,r)):sy(e,n),iv=t,H=i}break;case 30:sy(e,n),r&512&&T1(n,n.return);break;case 7:r&512&&T1(n,n.return);default:sy(e,n)}}function gv(e,t){for(e=e.child;e!==null;)_v(e,t),e=e.sibling}function _v(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,j=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gv(e,t);break;default:gv(e,t)}}function vv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_v(n,r);break e;case 22:n.memoizedState===null&&vv(n,r);break e;default:vv(n,r)}}e=e.sibling}}function yv(e){var t=e.alternate;t!==null&&(e.alternate=null,yv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&dr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,bv=!1;function xv(e,t,n){for(n=n.child;n!==null;)Sv(e,t,n),n=n.sibling}function Sv(e,t,n){if(rn&&typeof rn.onCommitFiberUnmount==`function`)try{rn.onCommitFiberUnmount(nn,n)}catch{}switch(n.tag){case 26:H||E1(n,t),xv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:H||E1(n,t),n0(n);var r=U,i=bv;hb(n.type)&&(U=n.stateNode,bv=!1),xv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),U=r,bv=i;break;case 5:H||E1(n,t),n0(n);case 6:if(n.tag===6&&n0(n),r=U,i=bv,U=null,xv(e,t,n),U=r,bv=i,U!==null){if(bv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),j=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),j=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(bv?(e=U,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(U,n.stateNode));break;case 4:r=U,i=bv,U=n.stateNode.containerInfo,bv=!0,xv(e,t,n),U=r,bv=i;break;case 0:case 11:case 14:case 15:S1(2,n,t),H||S1(4,n,t),xv(e,t,n);break;case 1:H||(E1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&w1(n,t,r)),xv(e,t,n);break;case 21:xv(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,xv(e,t,n),H=r;break;case 30:E1(n,t),xv(e,t,n);break;case 7:H||E1(n,t),xv(e,t,n);break;default:xv(e,t,n)}}function Cv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function wv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Tv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new sv),t;default:throw Error(s(435,e.tag))}}function Ev(e,t){var n=Tv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function ey(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){U=l.stateNode,bv=!1;break e}break;case 5:U=l.stateNode,bv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,bv=!0;break e}l=l.return}if(U===null)throw Error(s(160));Sv(o,c,a),U=null,bv=!1,(o=a.alternate)!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ny(t,e,n),t=t.sibling}var ty=null;function ny(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}ey(t,e,n),ry(e),i&4&&(S1(3,e,e.return),x1(3,e),S1(5,e,e.return));break;case 1:ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),i&64&&iv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(a=ty,ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[lr]||r[nr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),C6(r,t,n),r[nr]=e,gr(r),t=r;break e;case`link`:if(a=t5(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=t5(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[nr]=e,gr(r),t=r}e.stateNode=t}}else iv||n5(a,e.type,e.stateNode)}else e.stateNode=Cx(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&o0(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||H||t.parentNode.removeChild(t):i.count--,n===null?iv||n5(a,e.type,e.stateNode):Cx(a,n,e.memoizedProps))}break;case 27:ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),r!==null&&i&4&&o0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=av,av=!1,ey(t,e,n),av=a,ry(e),i&512&&(H||r===null||E1(r,r.return)),e.flags&32){t=e.stateNode;try{gi(t,``),j=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,o0(e,t,r===null?t:r.memoizedProps)),i&1024&&(ov=!0);break;case 6:if(ey(t,e,n),ry(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,j=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(j=!1,e5=null,a=ty,ty=fx(t.containerInfo),ey(t,e,n),ty=a,ry(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}ov&&(ov=!1,iy(e)),j=!1;break;case 4:i=av,av=iv,r=Er(),a=ty,ty=fx(e.stateNode.containerInfo),ey(t,e,n),ry(e),ty=a,j&&uv&&(dv=!0),j=r,av=i;break;case 12:ey(t,e,n),ry(e);break;case 31:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 13:ey(t,e,n),ry(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(f2=bt()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=iv,l=H,u=av;iv=c||a,av=u||a,H=l||o,ey(t,e,n),H=l,av=u,iv=c,ry(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||iv||H||(t=o||H,n=iv,r=H,iv=a||iv,H=t,cy(e,2),iv=n,H=r),!a&&av||gv(e,a)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,Ev(e,n));break;case 19:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 30:i&512&&(H||r===null||E1(r,r.return)),i=Er(),a=uv,o=(n&335544064)===n,c=e.memoizedProps,uv=o&&Tc(c.default,c.update)!==`none`,ey(t,e,n),ry(e),o&&r!==null&&j&&(e.flags|=4),uv=a,j=i;break;case 21:break;case 7:i&512&&(H||r===null||E1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ey(t,e,n),ry(e)}}function ry(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(s0(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(i0(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(r0(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;u0(e,c0(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(gi(l,``),n.flags&=-33),u0(e,c0(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;l0(e,c0(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function iy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;iy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ay(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)oy(t,e),t=t.sibling;else rv(t,!1)}function oy(e,t){var n=e.alternate;if(n===null)S0(e,!1);else switch(e.tag){case 3:if(fv=lv=!1,g0(),ay(t,e),!lv&&!dv){if((e=h0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fv=!0}h0=null;break;case 5:ay(t,e);break;case 4:r=lv,lv=!1,ay(t,e),lv&&(dv=!0),lv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ay(t,e):S0(e,!1));break;case 30:r=lv,i=g0(),lv=!1,ay(t,e),lv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Cc(a,o),o=Cc(n.memoizedProps,o);var s=Tc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,_0=0,t=nv(e,n,t,o,s,a,!0),_0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),h0=i):i!==null&&(i.push.apply(i,h0),h0=i),lv=e.flags&32?!0:r;break;default:ay(t,e)}}function sy(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hv(e,t.alternate,t),t=t.sibling}function cy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:S1(4,n,n.return),cy(n,r);break;case 1:E1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&w1(n,n.return,i),cy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:E1(n,n.return),n.tag!==5&&n.tag!==27||n0(n),cy(n,r);break;case 6:n0(n);break;case 26:E1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),cy(n,r);break;case 22:n.memoizedState===null&&cy(n,r);break;case 30:E1(n,n.return),cy(n,r);break;case 7:E1(n,n.return);default:cy(n,r)}e=e.sibling}}function ly(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ly(i,a,n),x1(4,a);break;case 1:if(ly(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ep(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&C1(a),T1(a,a.return);break;case 27:n&2&&d0(a);case 5:a.tag!==5&&a.tag!==27||t0(a),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 6:t0(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iv||n5(fx(c.ownerDocument),a.type,c),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 12:ly(i,a,n);break;case 31:ly(i,a,n),s&&o&4&&Cv(i,a);break;case 13:ly(i,a,n),s&&o&4&&wv(i,a);break;case 22:a.memoizedState===null&&ly(i,a,n),T1(a,a.return);break;case 30:ly(i,a,n),T1(a,a.return);break;case 7:T1(a,a.return);default:ly(i,a,n)}t=t.sibling}}function uy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ud(n))}function dy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ud(e))}function fy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)py(e,t,n,r),t=t.sibling;else i&&tv(t)}function py(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ev(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:fy(e,t,n,r),a&2048&&x1(9,t);break;case 1:fy(e,t,n,r);break;case 3:fy(e,t,n,r),i&&fv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ud(a)));break;case 12:if(a&2048){fy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else fy(e,t,n,r);break;case 31:case 13:fy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ev(t),o._visibility&2?fy(e,t,n,r):(o._visibility|=2,my(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ev(s),o._visibility&2?fy(e,t,n,r):hy(e,t)),a&2048&&uy(s,t);break;case 24:fy(e,t,n,r),a&2048&&dy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(b0(a.child,!0),b0(t.child,!0)),fy(e,t,n,r);break;default:fy(e,t,n,r)}}function my(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:my(a,o,s,c,i),x1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,my(a,o,s,c,i)):u._visibility&2?my(a,o,s,c,i):hy(a,o),i&&l&2048&&uy(o.alternate,o);break;case 24:my(a,o,s,c,i),i&&l&2048&&dy(o.alternate,o);break;default:my(a,o,s,c,i)}t=t.sibling}}function hy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:hy(n,r),i&2048&&uy(r.alternate,r);break;case 24:hy(n,r),i&2048&&dy(r.alternate,r);break;default:hy(n,r)}t=t.sibling}}var gy=8192;function _y(e,t,n){if(e.subtreeFlags&gy)for(e=e.child;e!==null;)vy(e,t,n),e=e.sibling}function vy(e,t,n){switch(e.tag){case 26:_y(e,t,n),e.flags&gy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,ty,e.memoizedState,e.memoizedProps));break;case 5:_y(e,t,n),e.flags&gy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=ty;ty=fx(e.stateNode.containerInfo),_y(e,t,n),ty=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=gy,gy=16777216,_y(e,t,n),gy=r):_y(e,t,n));break;case 30:if((e.flags&gy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,p0===null&&(p0=new Map),p0.set(r,i)}_y(e,t,n);break;default:_y(e,t,n)}}function yy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xy(e),e=e.sibling}function xy(e){switch(e.tag){case 0:case 11:case 15:by(e),e.flags&2048&&S1(9,e,e.return);break;case 3:case 12:by(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sy(e)):by(e);break;default:by(e)}}function Sy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:S1(8,t,t.return),Sy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,Sy(t));break;default:Sy(t)}e=e.sibling}}function Cy(e,t){for(;cv!==null;){var n=cv;switch(n.tag){case 0:case 11:case 15:S1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ud(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,cv=r;else for(n=e;cv!==null;){r=cv;var i=r.sibling,a=r.return;if(yv(r),r===n){cv=null;break}if(i!==null){i.return=a,cv=i;break}cv=a}}}var wy={getCacheForType:function(e){var t=rd(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return rd(P).controller.signal}},Ty=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Ey=null,e2=!1,t2=!1,n2=!1,r2=0,Y=0,i2=0,a2=0,o2=0,s2=0,c2=0,l2=null,u2=null,d2=!1,f2=0,p2=0,m2=1/0,h2=null,g2=null,X=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return W&2&&q!==0?q&-q:O.T===null?En():t6()}function n4(){if(s2===0){if(!(q&536870912)||N){var e=un;!((un<<=1)&3932160)&&(un=262144),s2=e}else s2=536870912}return(e=sp.current)!==null&&(e.flags|=32),s2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(Cc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,q,s2,!1)),yn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(a2|=n),Y===4&&c4(e,q,s2,!1)),x3(e))}function a4(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||mn(e,t),i=r?y4(e,t):_4(e,t,!0),a=r;do{if(i===0){t2&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,a&&!s4(n))i=_4(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=l2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,o).flags|=256),(o=_4(c,o,!1))!==2&&o!==6){if(n2&&!l){c.errorRecoveryDisabledLanes|=a,a2|=a,i=4;break e}a=u2,u2=i,a!==null&&(u2===null?u2=a:u2.push.apply(u2,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,s2,!e2);break e;case 2:u2=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=f2+300-bt(),10<i)){if(c4(r,t,s2,!e2),pn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,u2,h2,d2,t,s2,a2,c2,e2,a,`Throttled`,-0,0),i);break e}o4(r,n,u2,h2,d2,t,s2,a2,c2,e2,a,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wi},p0=null,vy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?f2-bt():(a&4194048)===a?p2-bt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!bs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=hn(e,t),t&=~o2,t&=~a2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-on(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&xn(e,n,t)}function l4(){return W&6?!0:(S3(0,!1),!1)}function u4(){if(K!==null){if(J===0)var e=K.return;else e=K,Su=xu=null,om(e),lf=null,uf=0,e=K;for(;e!==null;)b1(e.alternate,e),e=e.return;K=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),G=e,K=n=pl(e.current,null),q=t,J=0,Ey=null,e2=!1,t2=mn(e,t),n2=!1,c2=s2=o2=a2=i2=Y=0,u2=l2=null,d2=!1,r2=hn(e,t),rl(),n}function f4(e,t){F=null,O.H=hg,t===Td||t===ef?(t=sf(),J=3):t===Ed?(t=sf(),J=4):J=t===o_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Ey=t,K===null&&(Y=1,e_(e,xl(t,e.current)))}function p4(){var e=sp.current;return e===null?!0:(q&4194048)===q?cp===null:(q&62914560)===q||q&536870912?e===cp:!1}function m4(){var e=O.H;return O.H=hg,e===null?hg:e}function h4(){var e=O.A;return O.A=wy,e}function g4(){Y=4,e2||(q&4194048)!==q&&sp.current!==null||(t2=!0),!(i2&0x7ffffff)&&!(a2&0x7ffffff)||G===null||c4(G,q,s2,!1)}function _4(e,t,n){var r=W;W|=2;var i=m4(),a=h4();(G!==e||q!==t)&&(h2=null,d4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=Ey;switch(J){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:sp.current===null&&(t=!0);var l=J;if(J=0,Ey=null,C4(e,s,c,l),n&&t2){o=0;break e}break;default:l=J,J=0,Ey=null,C4(e,s,c,l)}}v4(),o=Y;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,Su=xu=null,W=r,O.H=i,O.A=a,K===null&&(G=null,q=0,rl()),o}function v4(){for(;K!==null;)x4(K)}function y4(e,t){var n=W;W|=2;var r=m4(),i=h4();G!==e||q!==t?(h2=null,m2=bt()+500,d4(e,t)):t2=mn(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=Ey;t:switch(J){case 1:J=0,Ey=null,C4(e,t,a,1);break;case 2:case 9:if(nf(a)){J=0,Ey=null,S4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),x3(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:nf(a)?(J=0,Ey=null,S4(t)):(J=0,Ey=null,C4(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?a5(o):c.stateNode.complete){J=0,Ey=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,w4(u))}break t}}J=0,Ey=null,C4(e,t,a,5);break;case 6:J=0,Ey=null,C4(e,t,a,6);break;case 8:u4(),Y=6;break e;default:throw Error(s(462))}}b4();break}catch(t){f4(e,t)}while(1);return Su=xu=null,O.H=r,O.A=i,W=n,K===null?(G=null,q=0,rl(),Y):0}function b4(){for(;K!==null&&!vt();)x4(K)}function x4(e){var t=f1(e.alternate,e,r2);e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=y_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=y_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:om(t);var r=t;r===lu&&(N?(hu(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(hu(r),N=!0));default:b1(n,t),t=K=ml(t,r2),t=f1(n,t,r2)}e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function C4(e,t,n,r){Su=xu=null,om(t),lf=null,uf=0;var i=t.return;try{if(a_(e,i,t,n,q)){Y=1,e_(e,xl(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,e_(e,xl(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:t2||q&536870912?e=!1:(e2=e=!0,(r===2||r===9||r===3||r===6)&&(r=sp.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,e2);return}e=t.return;var n=v1(t.alternate,t,r2);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function T4(e,t){do{var n=y1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function E4(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),v2=t,_2=e,y2=n,x2=i,S2=r,e3(e,t,n,o,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=nl,bn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return gt(e,t)}(wt,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),f0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=O.T,O.T=null,i=k.p,k.p=2,a=W,W|=4;try{pv(e,t,n)}finally{W=a,k.p=i,O.T=r}}X=1,f0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){X!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){X===3&&(X=0,oy(v2,_2),X=4)}function r3(){if(X===1){X=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=O.T,O.T=null;var i=k.p;k.p=2;var a=W;W|=4;try{uv=dv=!1,ny(t,e,n),n=nb;var o=Es(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ts(s.ownerDocument.documentElement,s)){if(c!==null&&ec(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ws(s,h),v=ws(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{W=a,k.p=i,O.T=r}}e.current=t,X=2}}function i3(){if(X===2){X=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=W;W|=4;try{hv(e,t.alternate,t)}finally{W=i,k.p=r,O.T=n}}X=3}}function a3(){if(X===4||X===3){X=0;var e=C2;C2=null,yt();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(g2=null),Tn(r),n=n.stateNode,rn&&typeof rn.onCommitFiberRoot==`function`)try{rn.onCommitFiberRoot(nn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=O.T,a=k.p,k.p=2,O.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{O.T=n,k.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ud(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(X!==5)return!1;var e=_2,t=b2;b2=0;var n=Tn(y2),r=O.T,i=k.p;try{k.p=32>n?32:n,O.T=null,n=x2,x2=null;var a=_2,o=y2;if(X=0,v2=_2=null,y2=0,W&6)throw Error(s(331));var c=W;if(W|=4,xy(a.current),py(a,a.current,o,n),W=c,S3(0,!1),rn&&typeof rn.onPostCommitFiberRoot==`function`)try{rn.onPostCommitFiberRoot(nn,a)}catch{}return!0}finally{k.p=i,O.T=r,o3(e,t)}}function l3(e,t,n){t=xl(n,t),t=n_(e.stateNode,t,2),(e=xf(e,t,2))!==null&&(yn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(g2===null||!g2.has(r))){e=xl(n,e),n=r_(2),(r=xf(t,n,2))!==null&&(i_(n,r,t,e),yn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ty;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(n2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>bt()-f2?W&2?o2|=n:d4(e,0):o2|=n,c2===q&&(c2=0)),x3(e)}function f3(e,t){t===0&&(t=_n()),(e=ol(e,t))!==null&&(yn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){W&6?gt(St,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-on(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=q,!((a=pn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||mn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=bt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}X!==0&&X!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-on(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=gn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=pn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&_t(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||mn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&_t(r),Tn(n)){case 2:case 8:n=Ct;break;case 32:n=wt;break;case 268435456:n=Et;break;default:n=wt}return r=E3.bind(null,e),n=gt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&_t(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=q;return(r=pn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,bt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=hd;e===0&&(e=ln,!((ln<<=1)&261888)&&(ln=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Ci(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[rr]||null).action),o=r.submitter;o&&(t=(t=o[rr]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new va(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);tg(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),tg(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<bc.length;i6++){var a6=bc[i6];xc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}xc(fc,`onAnimationEnd`),xc(pc,`onAnimationIteration`),xc(mc,`onAnimationStart`),xc(`dblclick`,`onDoubleClick`),xc(`focusin`,`onFocus`),xc(`focusout`,`onBlur`),xc(hc,`onTransitionRun`),xc(gc,`onTransitionStart`),xc(_c,`onTransitionCancel`),xc(vc,`onTransitionEnd`),xr(`onMouseEnter`,[`mouseout`,`mouseover`]),xr(`onMouseLeave`,[`mouseout`,`mouseover`]),xr(`onPointerEnter`,[`pointerout`,`pointerover`]),xr(`onPointerLeave`,[`pointerout`,`pointerover`]),br(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),br(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),br(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),br(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),br(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),br(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ec(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ec(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ar];n===void 0&&(n=t[ar]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,vr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!sa||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if((o=fr(s))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}s=s.parentNode}}r=r.return}ia(function(){var r=a,i=Ei(n),o=[];e:{var s=yc.get(e);if(s!==void 0){var l=va,u=e;switch(e){case`keypress`:if(pa(n)===0)break e;case`keydown`:case`keyup`:l=lo;break;case`focusin`:u=`focus`,l=eo;break;case`focusout`:u=`blur`,l=eo;break;case`beforeblur`:case`afterblur`:l=eo;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Ta;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ea;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=po;break;case fc:case pc:case mc:l=to;break;case vc:l=mo;break;case`scroll`:case`scrollend`:l=ba;break;case`wheel`:l=ho;break;case`copy`:case`cut`:case`paste`:l=no;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=uo;break;case`submit`:l=fo;break;case`toggle`:case`beforetoggle`:l=go}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=aa(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(s=new l(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,l&&n!==Ti&&(u=n.relatedTarget||n.fromElement)&&(fr(u)||u[ir]))break e;(s||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,s?(l=n.relatedTarget||n.toElement,s=r,(l=l?fr(l):null)!==null&&(f=c(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(s=null,l=r),s!==l&&(d=Ta,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=uo,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:mr(s),h=l==null?u:mr(l),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,fr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&l?re(s,l,g6):null,s!==null&&_6(o,u,s,d,!1),l!==null&&f!==null&&_6(o,f,l,d,!0)))}e:{if(s=r?mr(r):window,(l=s.nodeName&&s.nodeName.toLowerCase())===`select`||l===`input`&&s.type===`file`)var _=ls;else if(rs(s)){if(us)_=ys;else{_=_s;var v=gs}}else!(l=s.nodeName)||l.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&bi(r.elementType)&&(_=ls):_=vs;if(_&&=_(e,r)){is(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?mr(r):window,e){case`focusin`:(rs(v)||v.contentEditable===`true`)&&(nc=v,rc=r,ic=null);break;case`focusout`:ic=rc=nc=null;break;case`mousedown`:ac=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ac=!1,oc(o,n,i);break;case`selectionchange`:if(tc)break;case`keydown`:case`keyup`:oc(o,n,i)}var y;if(vo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Eo?wo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(xo&&n.locale!==`ko`&&(Eo||b!==`onCompositionStart`?b===`onCompositionEnd`&&Eo&&(y=fa()):(la=i,ua=`value`in la?la.value:la.textContent,Eo=!0)),v=h6(r,b),0<v.length&&(b=new ro(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=To(n))!==null)&&(b.data=y))),(y=bo?es(e,n):ts(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new ro(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),r6(o,e,r,n,i)}c6(o,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=aa(e,n))!=null&&r.unshift(m6(e,i,a)),(i=aa(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=aa(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=aa(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||gi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&gi(e,``+r);else return;break;case`className`:ti(e,`class`,r);break;case`tabIndex`:ti(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ti(e,n,r);break;case`style`:yi(e,r,a);return;case`data`:if(t!==`object`){ti(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ci(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ci(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=wi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Ci(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ei(e,`popover`,r);break;case`xlinkActuate`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ei(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=xi.get(n)||n,ei(e,n,r);else return}j=!0}function S6(e,t,n,r,i,a){switch(n){case`style`:yi(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)gi(e,r);else if(typeof r==`number`||typeof r==`bigint`)gi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=wi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!yr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[rr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}j=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ei(e,n,r)}return}j=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}di(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&pi(e,!!r,n,!0):pi(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o])!=null)switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}hi(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(bi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(j=!0),a=m;break;case`name`:m!==f&&(j=!0),i=m;break;case`checked`:m!==f&&(j=!0),u=m;break;case`defaultChecked`:m!==f&&(j=!0),d=m;break;case`value`:m!==f&&(j=!0),o=m;break;case`defaultValue`:m!==f&&(j=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ui(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(j=!0),p=a;break;case`defaultValue`:a!==l&&(j=!0),c=a;break;case`multiple`:a!==l&&(j=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?pi(e,!!n,n?[]:``,!1):pi(e,!!n,t,!0)):pi(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(j=!0),p=i;break;case`defaultValue`:i!==a&&(j=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}mi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(j=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(bi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[nr]=r,n[rr]=t,C6(n,e,t),gr(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[lr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){m(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&m(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=fr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=re(n,a,x))===null?t=!1:(m(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=re(r,a,x))===null?t=!1:(m(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];m(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=y(i),_8(i,n)):y(i).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),dr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[lr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(s(452));return e;case`head`:if(!(e=t.head))throw Error(s(453));return e;case`body`:if(!(e=t.body))throw Error(s(454));return e;default:throw Error(s(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===wi&&(e.onclick=null),dr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=k.d;k.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=pr(e);t!==null&&t.tag===5&&t.type===`form`?rg(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+li(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+li(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+li(n.imageSizes)+`"]`)):i+=`[href="`+li(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[ur]=!0,o.onload=o.onerror=function(){_r(o)}),gr(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+li(r)+`"][href="`+li(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=S({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),gr(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=hr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),gr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=hr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);gr(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=hr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),gr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=li(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),gr(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var i=(i=nt.current)?fx(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=hr(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var a=hr(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(vx(e)))?a._p||(o.instance=a,o.state.loading=5):((a=ux.get(e))||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,a)),bx(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=hr(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function _x(e){return`href="`+li(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[ur]){r.loading=1;return}}else t=e.createElement(`link`),t[ur]=!0,t.onload=t.onerror=_r.bind(null,t),C6(t,`link`,n),gr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+li(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+li(n.href)+`"]`);if(r)return t.instance=r,gr(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),gr(r),C6(r,`style`,i),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:i=_x(n.href);var a=e.querySelector(vx(i));if(a)return t.state.loading|=4,t.instance=a,gr(a),a;r=yx(n),(i=ux.get(i))&&Tx(r,i),a=(e.ownerDocument||e).createElement(`link`),gr(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),t.state.loading|=4,wx(a,n.precedence,e),t.instance=a;case`script`:return a=xx(n.src),(i=e.querySelector(Sx(a)))?(t.instance=i,gr(i),i):(r=n,(i=ux.get(a))&&(r=S({},n),Ex(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),gr(i),C6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[lr]||a[nr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gr(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),gr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:se,Provider:null,Consumer:null,_currentValue:Se,_currentValue2:Se,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vn(0),this.hiddenUpdates=vn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=dl(3,null,null,t),e.current=a,a.stateNode=e,t=ld(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},vf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=ll:ll}(i),r.context===null?r.context=i:r.pendingContext=i,r=bf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=xf(e,r,t))!==null&&(i4(n,e,t),Sf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=ol(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=wn(t);var n=ol(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=2,t7(e,t,n,r)}finally{k.p=a,O.T=i}}function e7(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=8,t7(e,t,n,r)}finally{k.p=a,O.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=pr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=fn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-on(o);s.entanglements[1]|=c,o&=~c}x3(a),!(W&6)&&(m2=bt()+500,S3(0,!1))}}break;case 31:case 13:(s=ol(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=Ei(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=fr(e))!==null){var t=c(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=l(t))!==null)return e;e=null}else if(n===31){if((e=u(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(xt()){case St:return 2;case Ct:return 8;case wt:case Tt:return 32;case Et:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=pr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=fr(e.target);if(t!==null){var n=c(t);if(n!==null){if((t=n.tag)===13){if((t=l(n))!==null){e.blockedOn=t,er(e.priority,function(){w5(n)});return}}else if(t===31){if((t=u(n))!==null){e.blockedOn=t,er(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ti=r,n.target.dispatchEvent(r),Ti=null}else return(t=pr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=pr(n);a!==null&&(e.splice(t,3),t-=3,tg(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[rr]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[rr]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[ir]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=En();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=r.version;if(t9!==`19.3.1`)throw Error(s(527,t9,`19.3.1`));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=f(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{nn=r9.inject(n9),rn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(s(299));var n=!1,r=``,i=wg,a=Tg,o=Eg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,i,a,o,T7),e[ir]=t.current,d6(e),new E7(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d=`/city-letters/assets/checkpoints-W_96nZ-t.f32`,f={names:7083,parameters:3760,losses:[2.6159464399917156,2.488930648263174,2.4667461652919753,2.454473484120996,2.4456849828931486,2.439608838457661,2.4338194199051326,2.4305353483336347,2.4273511098489275,2.4246256564746855]},p=`$ abcdefghijklmnopqrstuvwxyz`,m=8,h=1/Math.sqrt(m);function g(e){return e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``)}function _(e){let t=p.indexOf(e);if(t<0||e.length!==1)throw Error(`Unknown token: ${e}`);return t}function v(e){if(e.includes(`$`))throw Error(`A name cannot contain the start/stop marker.`);return Array.from(e,_)}function y(e,t){let n=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r];return n}function b(e,t,n){for(let r=0;r<e.length;r++)e[r]+=n*t[r]}function ee(e){let t=Math.max(...e),n=0;for(let r=0;r<e.length;r++)e[r]=Math.exp(e[r]-t),n+=e[r];for(let t=0;t<e.length;t++)e[t]/=n;return e}function te(e,t){if(!Number.isFinite(t)||t<=0)throw Error(`Temperature must be positive.`);return ee(e.map(e=>e/t))}function ne(e=42){function t(){return(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}let n=[];function r(e,r=m){return Array.from({length:e},()=>{let e={weight:Float32Array.from({length:r},()=>(t()*2-1)*h),grad:new Float32Array(r),mean:new Float32Array(r),variance:new Float32Array(r)};return n.push(e),e})}let i=p.length,a=r(i,i),o=Array.from({length:3},()=>({query:r(i),key:r(i),distance:r(12),value:r(i),output:r(i)})),s=n.reduce((e,t)=>e+t.weight.length,0);function c(e,t){let n=e[e.length-1],r=Float64Array.from(a[n].weight);return{cache:o.map((a,o)=>{let s=a.query[n].weight,c=ee(Float64Array.from(e,(t,n)=>h*(y(s,a.key[t].weight)+y(s,a.distance[e.length-n-1].weight)))),l=new Float64Array(m);for(let t=0;t<e.length;t++)b(l,a.value[e[t]].weight,c[t]);let u=!!(t&1<<o);if(u)for(let e=0;e<i;e++)r[e]+=y(l,a.output[e].weight);return{attention:c,mix:l,query:s,head:a,active:u}}),last:n,logits:r}}function l(e,t){let{cache:n,last:r,logits:o}=c(e,7),s=ee(o),l=-Math.log(s[t]);s[t]--,b(a[r].grad,s,1);for(let{attention:t,mix:a,query:o,head:c}of n){let n=new Float64Array(m);for(let e=0;e<i;e++)b(c.output[e].grad,a,s[e]),b(n,c.output[e].weight,s[e]);let l=y(n,a);for(let i=0;i<e.length;i++){let a=e[i],s=e.length-1-i;b(c.value[a].grad,n,t[i]);let u=h*t[i]*(y(n,c.value[a].weight)-l);b(c.key[a].grad,o,u),b(c.distance[s].grad,o,u),b(c.query[r].grad,c.key[a].weight,u),b(c.query[r].grad,c.distance[s].weight,u)}}return l}let u=0;function d(e){u++;let t=.01*Math.sqrt(1-.999**u)/(1-.9**u);for(let{weight:r,grad:i,mean:a,variance:o}of n)for(let n=0;n<r.length;n++){let s=i[n]/e;a[n]=.9*a[n]+.1*s,o[n]=.999*o[n]+.001*s*s,r[n]-=t*a[n]/(Math.sqrt(o[n])+1e-8),i[n]=0}}return{parameterCount:s,snapshot:function(){let e=new Float32Array(s),t=0;for(let{weight:r}of n)e.set(r,t),t+=r.length;return e},load:function(e){if(e.length!==s||!e.every(Number.isFinite))throw Error(`Invalid City Letters checkpoint. Reload to get the current weights.`);let t=0;for(let{weight:r}of n)r.set(e.subarray(t,t+r.length)),t+=r.length},predict:function(e,t=7){let n=[0,...v(e)].slice(-12),{cache:r,last:i,logits:o}=c(n,t),s=te(o,1);return{letters:Array.from(p,(e,t)=>({token:e,probability:s[t]})).sort((e,t)=>t.probability-e.probability),logits:o,compare:function(e,t){let s=_(e),c=_(t);return{shortcut:a[i].weight[s]-a[i].weight[c],positions:n.map((e,t)=>({token:p[e],contributions:r.map(({head:n,attention:r,active:i})=>{let a=n.value[e].weight;return i?r[t]*(y(a,n.output[s].weight)-y(a,n.output[c].weight)):0})})),margin:o[s]-o[c]}},attention:r.map(e=>e.attention)}},score:function(e,t,n=7){if(!t.startsWith(e))throw Error(`Name must start with the supplied prefix.`);let r=[0,...v(e)].slice(-12),i=[],a=0;for(let o of[...v(t.slice(e.length)),0]){let e=ee(c(r,n).logits)[o];a+=Math.log(e),i.push({token:p[o],probability:e}),r.push(o),r.length>12&&r.shift()}return{name:t,steps:i,logProbability:a}},sample:function(e,t,n=7,r=Math.random){let a=e,o=[0,...v(e)].slice(-12);for(let e=0;e<24&&a.length<64;e++){let e=te(c(o,n).logits,t),s=r(),l=0;for(;l<i-1&&s>=e[l];)s-=e[l++];if(l===0)return{name:a,stopped:!0};a+=p[l],o.push(l),o.length>12&&o.shift()}return{name:a,stopped:!1}},trainEpoch:function(e){if(!e.length)throw Error(`Training requires place names.`);let n=e.map(e=>[0,...v(e),0]);for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}let r=0,i=0,a=0;for(let e of n)for(let t=1;t<e.length;t++)r+=l(e.slice(Math.max(0,t-12),t),e[t]),i++,++a===128&&(d(a),a=0);return a&&d(a),r/i}}}var x=function(e){let t=e.split(/\r?\n/).map(e=>g(e).replace(/[^a-z]+/g,` `).trim());return[...new Set(t.filter(Boolean))].sort()}(`Colonia del Sacramento\r
Trinidad\r
Fray Bentos\r
Canelones\r
Florida\r
Bassar\r
Sotouboua\r
Medenine\r
Kebili\r
Tataouine\r
L'Ariana\r
Jendouba\r
Kasserine\r
Sdid Bouzid\r
Siliana\r
Mahdia\r
Monastir\r
Zaghouan\r
Tay Ninh\r
Luan Chau\r
Bac Kan\r
Lang Son\r
Son La\r
Tuyen Quang\r
Yen Bai\r
Hai Duong\r
Thai Binh\r
Tuy Hoa\r
Thu Dau Mot\r
Dong Ha\r
Cao Lanh\r
Truc Giang\r
Tra Vinh\r
Vinh Long\r
Cao Bang\r
Yoro\r
La Esperanza\r
La Paz\r
Santa Barbara\r
Gracias\r
Nueva Ocotepeque\r
Yuscaran\r
Jeremie\r
Port-De-Paix\r
Hinche\r
Fort-Liberte\r
Jacmel\r
Kirklareli\r
Bilecik\r
Sakarya\r
Kastamonu\r
Burdur\r
Kirsehir\r
Nevsehir\r
Antakya\r
Giresun\r
Sinop\r
Tokat\r
Artvin\r
Bingol\r
Bitlis\r
Kalangala\r
Cankiri\r
Nigde\r
Yozgat\r
Gumushane\r
Siirt\r
Tunceli\r
Kumi\r
Kaberamaido\r
Kayunga\r
Iganga\r
Kamuli\r
Pallisa\r
Mpigi\r
Adjumani\r
Nebbi\r
Kiboga\r
Nakasongola\r
Bombo\r
Masindi\r
Fort Portal\r
Kibale\r
Sironko\r
Busia\r
Katakwi\r
Veszprem\r
Zalaegerszeg\r
Tatabanya\r
Szekszard\r
Salgotarjan\r
Bekescsaba\r
Eger\r
Ntungamo\r
Kisoro\r
Gikongoro\r
Kibuye\r
Kibungo\r
Targu Jiu\r
Slatina\r
Alexandria\r
Targoviste\r
Giurgiu\r
Slobozia\r
Dar'a\r
Delemont\r
Neuchatel\r
Aarau\r
Stans\r
Sion\r
Herisau\r
Saint Gallen\r
Bellinzona\r
Glarus\r
Schaffhausen\r
Schwyz\r
Frauenfeld\r
Altdorf\r
Zug\r
Falun\r
Nykoping\r
Harnosand\r
Karlskrona\r
Alba Lulia\r
Bistrita\r
Deva\r
Zalau\r
Satu Mare\r
Rimnicu Vilcea\r
Sfintu-Gheorghe\r
Miercurea Cuic\r
Piatra-Neamt\r
Braila\r
Vaslui\r
Salyan\r
Mae Hong Son\r
Phangnga\r
Ranong\r
Krabi\r
Phatthalung\r
Satun\r
Lamphun\r
Kamphaeng Phet\r
Phichit\r
Phetchabun\r
Supham Buri\r
Ang Thong\r
Chainat\r
Nakhon Nayok\r
Sing Buri\r
Nakhon Pathom\r
Prachuap Khiri Khan\r
Samut Sakhon\r
Samut Songkhram\r
Yasothon\r
Chachoengsao\r
Trat\r
Kalasin\r
Maha Sarakham\r
Roi Et\r
Pattani\r
Piggs Peak\r
Siteki\r
Manzini\r
Hlatikulu\r
Somoto\r
Ocotal\r
Aveiro\r
Leiria\r
Viana Do Castelo\r
Merida\r
Beja\r
Evora\r
Portalegre\r
Santarem\r
Braganca\r
Castelo Branco\r
Guarda\r
Viseu\r
Vila Real\r
Fatick\r
An Nabk\r
Assen\r
Arnhem\r
Maastricht\r
Zwolle\r
Middelburg\r
's-Hertogenbosch\r
Arendal\r
Vossavangen\r
Leikanger\r
Baerum\r
Hamar\r
Tonsberg\r
Baglung\r
Jumla\r
Bhairawa\r
Dandeldhura\r
Dhangarhi\r
Ramechhap\r
Bhimphedi\r
Rajbiraj\r
Ilam\r
Wabag\r
Vanimo\r
Kundiawa\r
Kerema\r
Arawa\r
Lorengau\r
Kimbe\r
Dubasari\r
Qacha's Nek\r
Hudur\r
Garbahaarey\r
Bu'aale\r
Dhuusa Mareeb\r
Trincomalee\r
Puttalan\r
Ratnapura\r
Umuahia\r
Uyo\r
Owerri\r
Sariwon\r
Sin-Ni\r
Suchboatar\r
Dzuunmod\r
Omaruru\r
Karibib\r
Otavi\r
Gobabis\r
Wete\r
Kibaha\r
Mkokotoni\r
Fribourg\r
Liestal\r
Solothurn\r
Sarnen\r
Mariestad\r
Vannersborg\r
Appenzell\r
Ros Comain\r
Cacheu\r
Farim\r
Fulacunda\r
Gabu\r
Catio\r
Barclayville\r
Voinjama\r
Bensonville\r
Kakata\r
Sanniquellie\r
Rivercess\r
Potenza\r
Campobasso\r
Al Mafraq\r
At Tafilah\r
Ma'an\r
Aosta\r
Diekirch\r
Grevenmacher\r
Kangar\r
Kuala Lipis\r
Shah Alam\r
Nyeri\r
Teyateyaneng\r
Mohales Hoek\r
Moyeni\r
Hlotse\r
Butha-Buthe\r
Mokhotlong\r
Ahuachapan\r
Cojutepeque\r
Nueva San Salvador\r
Zacatecoluca\r
La Union\r
San Francisco Gotera\r
San Vicente\r
Usulutan\r
Chalatenango\r
Lucea\r
Mandeville\r
Black River\r
Falmouth\r
Savanna-la-Mar\r
Port Antonio\r
St. Ann's Bay\r
Port Maria\r
Half Way Tree\r
Port Morant\r
Sabaneta\r
Mao\r
Cotui\r
Evinayong\r
Luba\r
Sibenik\r
Shibin el Kom\r
Benha\r
Zagazig\r
Kafr el Sheikh\r
Dikhil\r
Tadjoura\r
Haapsalu\r
Hawalli\r
Buluko\r
Mzimba\r
Machinga\r
Dedza\r
Mchinji\r
Ntcheu\r
Chiradzulu\r
Nsanje\r
Mwanza\r
Mulanje\r
Salama\r
Retalhuleu\r
San Marcos\r
Chimaltenango\r
Antigua Guatemala\r
Solola\r
Totonicapan\r
El Progreso\r
Cuilapa\r
Chiquimula\r
Jalapa\r
Zacapa\r
Puerto Plata\r
Dajabon\r
Moca\r
Salcedo\r
Jimani\r
Comendador\r
Pedernales\r
Azua\r
Bonao\r
Bani\r
Hato Mayor\r
Monte Plata\r
Nagua\r
Samana\r
San Cristobal\r
El Seibo\r
Higuey\r
Georgetown\r
Basse Santa Su\r
Kerewan\r
Mansa Konko\r
Sunyani\r
Ebebiyin\r
Viljandi\r
Tchibanga\r
Madingou\r
Lamia\r
Polygyros\r
Komatini\r
B'abda\r
Ramla\r
Nabatiye et Tahta\r
Mariehamn\r
Hameenlinna\r
Kouvola\r
Mikkeli\r
Ban Houayxay\r
Louang Namtha\r
Champasak\r
Saravan\r
Xam Nua\r
Phongsali\r
Attapu\r
Kinkala\r
Muineachan\r
Vejle\r
Hillerod\r
Soro\r
Mali\r
Tongue\r
Kouroussa\r
Pita\r
Dalaba\r
Boffa\r
Koundara\r
Gaoual\r
Telimele\r
Forecariah\r
Beyla\r
Gueckedou\r
Dinguiraye\r
Dabola\r
Touba\r
Bouafle\r
Divo\r
Toumodi\r
Aboisso\r
Santa Cruz Del Quiche\r
Buea\r
Kruje\r
Fier\r
Lushnje\r
Puke\r
Bajram Curri\r
Kukes\r
Sarande\r
Erseke\r
Pogradec\r
Korce\r
Berat\r
Corovode\r
Gramsh\r
Librazhd\r
Tepelene\r
Permet\r
Gjirokaster\r
Peshkopi\r
Burrel\r
Lezhe\r
Rreshen\r
Ashtarak\r
Mons\r
Hasselt\r
Ijevan\r
Artashat\r
Gavarr\r
Gadabay\r
Goranboy\r
Tovuz\r
Agdam\r
Qabala\r
Oguz\r
Yeghegnadzor\r
Qala i Naw\r
Chaghcharan\r
Lashkar Gah\r
Zaranj\r
Tarin Kowt\r
Zareh Sharan\r
Asadabad\r
Taloqan\r
Mahmud-E Eraqi\r
Mehtar Lam\r
Baraki Barak\r
Aybak\r
Mayda Shahr\r
Kampong Spoe\r
Kampong Thum\r
Prey Veng\r
Phnum Tbeng Meanchey\r
Stoeng Treng\r
Kracheh\r
Senmonorom\r
Lumphat\r
Svay Rieng\r
Jijel\r
Lokossa\r
Fada Ngourma\r
Tizi-Ouzou\r
Bordj Bou Arreridj\r
M'sila\r
Guelma\r
Oum el Bouaghi\r
Lovec\r
Montana\r
Razgrad\r
Arlon\r
Bregenz\r
Eisenstadt\r
Paro\r
Punakha\r
Loikaw\r
Wangdue Prodrang\r
Cankuzo\r
Karusi\r
Rutana\r
Ruyigi\r
Bubanza\r
Kayanza\r
Makamba\r
Ngozi\r
Kirundo\r
Orodara\r
Solenzo\r
Nouna\r
Dedougou\r
Gorom Gorom\r
Djibo\r
Tougan\r
Kombissiri\r
Ziniare\r
Yako\r
Reo\r
Leo\r
Sapouy\r
Boulsa\r
Zorgo\r
Koupela\r
Po\r
Manga\r
Diebougou\r
Gaoua\r
Bogande\r
Dori\r
Sebba\r
Diapaga\r
Pa-an\r
Hakha\r
Taunggyi\r
Sagaing\r
Muramvya\r
Larnaka\r
Paphos\r
Laascaanood\r
Ceerigaabo\r
Santo Antonio\r
Daru\r
Ramallah\r
Kyrenia\r
San Carlos\r
San Felipe\r
San Juan De Los Morros\r
La Asuncion\r
Al Bayda\r
'Ataq\r
Marib\r
Roatan\r
Borgarnes\r
San Carlos\r
Onverwacht\r
Groningen\r
Leninobod\r
Mariscal Estigarribia\r
Caacupe\r
Jinotepe\r
Jinotega\r
Masaya\r
Sakakah\r
Bentiu\r
El Porvenir\r
Nazran\r
Ust' Ordynskiy\r
Dutse\r
Damaturu\r
Puyo\r
Heredia\r
Tulcan\r
Yopal\r
Klaksvik\r
Lai\r
Mainz\r
Usti Nad Labem\r
Hradec Kralove\r
Fderik\r
Aleg\r
Akjoujt\r
Dahuk\r
Samarra\r
Awasa\r
Gore\r
Schwerin\r
Turgay\r
Yasuj\r
Shar e Kord\r
Mangyshlak\r
Panaji\r
Mobaye\r
El Cayo\r
Corozal\r
Mochudi\r
San Andres\r
Bade\r
Pingzhen\r
Taibao\r
Taoyuan\r
Yangmei\r
Yilan\r
Zhubei\r
Greymouth\r
Artigas\r
Baltasar Brum\r
Tranqueras\r
Tacuarembo\r
Paso de los Toros\r
Vergara\r
Treinta y Tres\r
Santa Lucia\r
Jose Batlle y Ordonez\r
Minas\r
Maldonado\r
Punta del Este\r
Aigua\r
La Paloma\r
Faribault\r
Mankato\r
Albert Lea\r
Willmar\r
Brainerd\r
Crookston\r
Hardin\r
Glendive\r
Dillon\r
Polson\r
Devils Lake\r
Burley\r
Wallace\r
Kennewick\r
Centralia\r
Glendale\r
Safford\r
Casa Grande\r
Mesa\r
Lake Havasu City\r
Berkeley\r
National City\r
Mendocino\r
Paso Robles\r
Riverside\r
Delano\r
San Mateo\r
Vallejo\r
Glenwood Springs\r
Aurora\r
Greeley\r
Tonopah\r
Deming\r
Truth or Consequences\r
Las Vegas\r
Farmington\r
Springfield\r
Tillamook\r
Ontario\r
La Grande\r
Richfield\r
Nephi\r
Lander\r
Powell\r
Paragould\r
Iowa City\r
Ottumwa\r
Spencer\r
Ft. Dodge\r
Hutchinson\r
Kansas City\r
Lawrence\r
Garden City\r
Manhattan\r
Hays\r
Goodland\r
Independence\r
Kirksville\r
Kearney\r
Grand Island\r
Alliance\r
Bartlesville\r
Enid\r
Ardmore\r
McAlester\r
Stillwater\r
Lead\r
Slidell\r
Lake Charles\r
Metairie\r
New Iberia\r
Bryan\r
San Marcos\r
Longview\r
McAllen\r
Harlingen\r
Alice\r
New Braunfels\r
Cleburne\r
Brownwood\r
Alpine\r
Van Horn\r
Big Spring\r
Vernon\r
Childress\r
Hereford\r
Dalhart\r
Texas City\r
Pasadena\r
Baytown\r
Arlington\r
Guasdualito\r
Barinas\r
Valera\r
Cabimas\r
Carora\r
Guanare\r
New London\r
Stamford\r
Waterbury\r
New Bedford\r
Springfield\r
Salem\r
Pittsfield\r
Montpelier\r
Auburn\r
Florence\r
Winter Haven\r
Melbourne\r
Homestead\r
Sanford\r
Miami Beach\r
Coral Springs\r
Port Charlotte\r
Spring Hill\r
Palm Coast\r
Palatka\r
Leesburg\r
Lake City\r
Crestview\r
Panama City\r
Dalton\r
Marietta\r
Waycross\r
La Grange\r
Southaven\r
Meridian\r
Laurel\r
Spartanburg\r
Orangeburg\r
Galesburg\r
Joliet\r
Cape Girardeau\r
Rockford\r
Evanston\r
Rock Island\r
Elgin\r
Richmond\r
Terre Haute\r
Lafayette\r
Marion\r
South Bend\r
New Albany\r
Elkhart\r
Hopkinsville\r
London\r
Madisonville\r
Rocky Mount\r
Salisbury\r
Durham\r
Lumberton\r
Zanesville\r
Mansfield\r
Bowling Green\r
Springfield\r
Lancaster\r
Johnson City\r
Kingsport\r
Columbia\r
Barlett\r
Blacksburg\r
Harrisonburg\r
Petersburg\r
Hampton\r
Sheboygan\r
Waukesha\r
La Crosse\r
Eau Claire\r
Tomah\r
Janesville\r
Appleton\r
Parkersburg\r
White Sulphur Springs\r
Clarksburg\r
Dover\r
St. Charles\r
Annapolis\r
Hagerstown\r
Paterson\r
Saratoga Springs\r
Poughkeepsie\r
Plattsburgh\r
Beaver Falls\r
Altoona\r
Williamsport\r
Lancaster\r
Allentown\r
Puerto la Cruz\r
Anaco\r
Los Teques\r
Valle de la Pascua\r
Ocumare del Tuy\r
Carupano\r
San Fernando\r
Brownsweg\r
Moengo\r
Nieuw Amsterdam\r
Waterville\r
Calais\r
Houlton\r
Benton Harbor\r
Battle Creek\r
Bay City\r
Alpena\r
Iron Mountain\r
Ironwood\r
Marbella\r
Linares\r
Algeciras\r
Leon\r
Mataro\r
Al Ladhiqiyah\r
Madinat ath Thawrah\r
Izaz\r
Manbij\r
Idlib\r
Al Qamishli\r
Al Hasakah\r
Douma\r
Dhamar\r
Ibb\r
Chur\r
Sand Point\r
Hydaburg\r
Mekoryuk\r
Atqasuk\r
Port Heiden\r
Perryville\r
Dillingham\r
Goodnews Bay\r
Nyac\r
Tununak\r
Mountain Village\r
Emmonak\r
Kaltag\r
Teller\r
Koyukuk\r
Kobuk\r
Selawik\r
Talkeetna\r
Whittier\r
Montana\r
Lake Minchumina\r
Cantwell\r
Gulkana\r
Eagle\r
Nenana\r
Big Delta\r
Allakaket\r
Tanana\r
Borlange\r
Vasteraas\r
Mykolayiv\r
Chernihiv\r
Khmelnytskyy\r
Kamyanets-Podilskyy\r
Drohobych\r
Uzhgorod\r
Uman\r
Brovary\r
Bila Tserkva\r
Illichivsk\r
Konotop\r
Kryvyy Rih\r
Makiyivka\r
Horlivka\r
Kramatorsk\r
Berdyansk\r
Ash Shihr\r
Umm al Qaywayn\r
Sharjah\r
Serdar\r
Celeken\r
Tejen\r
Buzmeyin\r
Koneurgench\r
Khujayli\r
Urgut\r
Kattaqorgon\r
Denow\r
Qurghonteppa\r
Konibodom\r
Guliston\r
Iskandar\r
Chirchiq\r
Nacaome\r
Santa Rosa de Copan\r
Corriverton\r
Ituni\r
Lethem\r
Gijon\r
Vitoria\r
Vatican City\r
Greenock\r
Sunderland\r
Southampton\r
Bristol\r
Bournemouth\r
Omagh\r
Chester\r
Swansea\r
Carlisle\r
Aydin\r
Luleburgaz\r
Isparta\r
Kutahya\r
Mugla\r
Elazig\r
Kahramanmaras\r
Icel\r
Corum\r
Rize\r
Tatvan\r
Eumseong\r
Cheongju\r
Wonju\r
Chuncheon\r
Ansan\r
Iksan\r
Gyeongju\r
Changwon\r
Southend-on-Sea\r
Reading\r
Leicester\r
Bradford\r
Sheffield\r
Polatli\r
Karabuk\r
Nusaybin\r
Hakkari\r
Szombathely\r
Kecskemet\r
Szekesfehervar\r
Nyiregyhaza\r
Biel\r
San Juan del Sur\r
Drobeta-Turnu Severin\r
Tulcea\r
Arad\r
Oradea\r
Sibiu\r
Suceava\r
Buzau\r
Galati\r
Focsani\r
Ferrenafe\r
Motupe\r
Mollendo\r
Urubamba\r
Santo Tomas\r
Putina\r
Casma\r
Tournavista\r
Huamachuco\r
Otuzco\r
Lamas\r
Nauta\r
Puquio\r
Chosica\r
Satipo\r
Tarma\r
La Oroya\r
Huaura\r
Huacho\r
General Eugenio Alejandrino Garay\r
Arroyos y Esteros\r
Villa Hayes\r
Fortin Falcon\r
Puerto Pinasco\r
Pozo Colorado\r
San Pedro\r
San Lorenzo\r
Ypacarai\r
San Juan Bautista\r
Paraguari\r
Nacunday\r
Coronel Oviedo\r
Caazapa\r
Ype Jhu\r
Encarnacion\r
Coronel Bogado\r
Esteli\r
Boaco\r
Juigalpa\r
Braga\r
Covilha\r
Yanbu al Bahr\r
Dawmat al Jandal\r
Qal at Bishah\r
At Taif\r
Finnsnes\r
Eindhoven\r
Gjovik\r
Rorvik\r
Banska Bystrica\r
Trnava\r
Rezekne\r
Panevezys\r
Siauliai\r
Najran\r
Al Quwayiyah\r
Al Hillah\r
Al Mubarraz\r
Al-Qatif\r
Az Zahran\r
Parachinar\r
Sialkote\r
Sheikhu Pura\r
Gujrat\r
Sahiwal\r
Chiniot\r
Rahim Yar Khan\r
Tokmak\r
Kara Balta\r
Cholpon Ata\r
Naryn\r
Kok Yangak\r
Mansehra\r
Kohat\r
Abbottabad\r
Mardan\r
Lalitpur\r
Hetauda\r
Penonome\r
Chitre\r
Jaque\r
Prizren\r
Al Ahmadi\r
Al Jahra\r
Bocas del Toro\r
Almirante\r
Maykop\r
Mozdok\r
Georgievsk\r
Pyatigorsk\r
Kislovodsk\r
Nevinnomyssk\r
Enurmino\r
Lavrentiya\r
Zvezdnyj\r
Mikhalkino\r
Chernyakhovsk\r
Severomorsk\r
Apatity\r
Polyarnyy\r
Slantsy\r
Kolpino\r
Novozybkov\r
Dyatkovo\r
Shuya\r
Kineshma\r
Balakhna\r
Arzamas\r
Rzhev\r
Vyshnniy Volochek\r
Uglich\r
Yelets\r
Orekhovo-Zuevo\r
Klin\r
Sergiyev Posad\r
Kolomna\r
Bataysk\r
Taganrog\r
Novocherkassk\r
Kamensk Shakhtinskiy\r
Novoshakhtinsk\r
Aleksin\r
Novomoskovsk\r
Shchekino\r
Nikolayevsk\r
Shebekino\r
Gubkin\r
Apsheronsk\r
Kropotkin\r
Ruzayevka\r
Kirsanov\r
Michurinsk\r
Borisoglebsk\r
Oktyabrskiy\r
Plast\r
Bakal\r
Verkhniy Ufaley\r
Severnyy\r
Kirovo-Chepetsk\r
Krasnoturinsk\r
Asbest\r
Alapayevsk\r
Krasnouralsk\r
Severouralsk\r
Novotroitsk\r
Buguruslan\r
Chapayevsk\r
Syzran\r
Novokuybishevsk\r
Naberezhnyye Chelny\r
Zelenodolsk\r
Leninogorsk\r
Bugulma\r
Nefteyugansk\r
Leninsk Kuznetsky\r
Anzhero Sudzhensk\r
Kiselevsk\r
Mundybash\r
Chernogorsk\r
Abaza\r
Iskitim\r
Toguchin\r
Kupina\r
Alayat Samail\r
Zaozernyy\r
Bogotol\r
Shilka\r
Sherlovaya Gora\r
Petrovsk Zabaykalskiy\r
Arsenyev\r
Partizansk\r
Dalnerechensk\r
Zemlya Bunge\r
Khorgo\r
Put Lenina\r
Obluchye\r
Vanino\r
Omchak\r
Uglegorsk\r
Kholmsk\r
Vicente Guerrero\r
Loreto\r
Ciudad Constitucion\r
Allende\r
Nueva Rosita\r
Hidalgo del Parral\r
Ascension\r
Gomez Palacio\r
Canatlan\r
Villa Union\r
Altata\r
Esperanza\r
Magdalena\r
Nacozari de Garcia\r
Villanueva\r
Montemorelos\r
Sabinas Hidalgo\r
Cardenas\r
Ciudad Valles\r
Rio Verde\r
Ciudad Mante\r
Reynosa\r
Ciudad Madero\r
Autlan\r
Ciudad Hidalgo\r
Apatzingan\r
Santiago Ixcuintla\r
Juchitan\r
Miahuatlan\r
Atlixco\r
Acatlan\r
Paraiso\r
Balancan\r
Tlaxcala\r
Irapuato\r
Celaya\r
Chilpancingo\r
Iguala\r
Tecpan\r
Atoyac\r
Nezahualcoyotl\r
San Juan del Rio\r
Jaltipan\r
Orizaba\r
Xalapa\r
Nautla\r
San Cristobal de Las Casas\r
Escuintla\r
Motul\r
Tekax\r
Peto\r
Halacho\r
Iwo\r
Iseyin\r
Tetovo\r
Saida\r
Olsztyn\r
Elblag\r
Inowroclaw\r
Bytom\r
Opole\r
Maqat\r
Solikamsk\r
Kizel\r
Bestobe\r
Osakarovka\r
Aqadyr\r
Sharbaqty\r
Shemonaikha\r
Serebryansk\r
Boralday\r
Zharkent\r
Esik\r
Lenger\r
Kentau\r
Changyon\r
Anbyon\r
Munchon\r
Kaesong\r
Chosan\r
Manpo\r
Sunchon\r
Kimhyonggwon\r
Tsetserleg\r
Pakhachi\r
Shannon\r
Waterford\r
Tralee\r
Donegal\r
Modena\r
Crotone\r
Vibo Valentia\r
Reggio di Calabria\r
Caserta\r
Barletta\r
Ragusa\r
Irbid\r
As Salt\r
Az Zarqa\r
Asti\r
Novara\r
Como\r
Udine\r
Treviso\r
Yumen\r
Linxia\r
Zhuozhou\r
Sanming\r
Huizhou\r
Chaozhou\r
Annecy\r
Roanne\r
Pinas\r
Puerto Villamil\r
Puerto Baquerizo Moreno\r
Guaranda\r
Azogues\r
Salinas\r
Alausi\r
Sangolqui\r
Sonson\r
Sogamoso\r
Barrancabermeja\r
Cartago\r
Golfito\r
Alajuela\r
Canas\r
Muisne\r
Sensuntepeque\r
Sonsonate\r
San Miguel\r
Ciego de Avila\r
Palma Soriano\r
May Pen\r
Spanish Town\r
Girardot\r
Campoalegre\r
Tuquerres\r
Mocoa\r
Cartago\r
San Gabriel\r
Soledad\r
Sabanalarga\r
Arjona\r
Magangue\r
Valledupar\r
San Jose del Guaviare\r
Puerto Lopez\r
San Antonio de los Banos\r
Guines\r
Caibarien\r
Placetas\r
Bielefeld\r
Dortmund\r
Duisburg\r
Wuppertal\r
Essen\r
Karlsruhe\r
Heidelberg\r
Kassel\r
Oldenburg\r
Emden\r
Braunschweig\r
Erfurt\r
Karlovac\r
Rijeka\r
Coburg\r
Augsburg\r
Furth\r
Ceske Budejovice\r
Liberec\r
Chemnitz\r
Slavonski Brod\r
Olomouc\r
Kohtla-Jarve\r
Gyangze\r
Dali\r
Yangquan\r
Shiyan\r
Danjiangkou\r
Jingzhou\r
Anlu\r
Zixing\r
Deyang\r
Tengchong\r
Mengzi\r
Chuxiong\r
Hengshui\r
Xuanhua\r
Luohe\r
Beipiao\r
Wafangdian\r
Zhucheng\r
Hangu\r
Xinyi\r
Yangzhou\r
Linhai\r
Huangyan\r
Okayama\r
Shimonoseki\r
Daan\r
Changling\r
Tonghua\r
Baishan\r
Yanji\r
Kanoya\r
Takamatsu\r
Tokushima\r
Genhe\r
Shangdu\r
Orongen Zizhiqi\r
Zalantun\r
Wuchuan\r
Hanggin Houqi\r
Anda\r
Qinggang\r
Angangxi\r
Hulan Ergi\r
Qingan\r
Baiquan\r
Suileng\r
Linkou\r
Toyama\r
Takaoka\r
Otsu\r
Maebashi\r
Kawasaki\r
Kawagoe\r
Utsunomiya\r
Hachioji\r
Koriyama\r
San Luis\r
Coban\r
Livingston\r
Jutiapa\r
Neiba\r
La Vega\r
San Francisco de Macoris\r
Roura\r
Sinnamary\r
Simla\r
Gurgaon\r
Sonipat\r
Rohtak\r
Hisar\r
Bhiwani\r
Ambala\r
Sopore\r
Silvassa\r
Kalyan\r
Bhusawal\r
Jorhat\r
St.-Brieuc\r
Poitier\r
Angers\r
Biarritz\r
Aix-en-Provence\r
Perpignan\r
Tarbes\r
Clermont-Ferrand\r
Melun\r
Arras\r
Besancon\r
Rio Verde\r
Cuya\r
Chuquicamata\r
Maria Elena\r
Tierra Amarilla\r
Combarbala\r
San Bernardo\r
San Felipe\r
Vina del Mar\r
La Ligua\r
Quillota\r
Nueva Imperial\r
Loncoche\r
Villarica\r
Tolten\r
Lonquimay\r
Angol\r
Collipulli\r
La Union\r
Rio Bueno\r
Coronel\r
Talcahuano\r
Quirihue\r
Curanilahue\r
Santa Barbara\r
Pichilemu\r
San Fernando\r
Puerto Varas\r
Calbuco\r
Castro\r
Chonchi\r
Linares\r
Cauquenes\r
Piraievs\r
Volos\r
Hania\r
Kavala\r
Alexandroupoli\r
Kutaisi\r
Tskhinvali\r
Beer Sheva\r
Savonlinna\r
Pori\r
Zhosaly\r
Marv Dasht\r
Shahrud\r
Varamin\r
Masjed Soleyman\r
Borujerd\r
Az Aubayr\r
Ad Diwaniyah\r
Ash Shatrah\r
Malayer\r
Zanjan\r
Urmia\r
Ahar\r
Sanandaj\r
Mandali\r
Neyshabur\r
Bojnurd\r
Sirjan\r
Hoshiarpur\r
Ajmer\r
Hathras\r
Sitapur\r
Pilibhit\r
Budaun\r
Firozabad\r
Mathura\r
Bulandshahr\r
Hapur\r
Muzaffarnagar\r
Gangtok\r
Viborg\r
Roskilde\r
Ar Ramadi\r
Al Musayyib\r
Subotica\r
Grajau\r
Presidente Dutra\r
Itapecuru Mirim\r
Sao Jose de Ribamar\r
Santa Ines\r
Rosario\r
Timon\r
Capanema\r
Portel\r
Itupiranga\r
Pimenta Bueno\r
Ponta Pora\r
Maracaju\r
Jardim\r
Tres Lagoas\r
Guanhaes\r
Leopoldina\r
Nova Lima\r
Pouso Alegre\r
Itauna\r
Caratinga\r
Diamantina\r
Nanuque\r
Barbacena\r
Pocos de Caldas\r
Guaxupe\r
Sao Joao del Rei\r
Muriae\r
Passos\r
Conselheiro Lafaiete\r
Formiga\r
Frutal\r
Iturama\r
Ituiutaba\r
Araguari\r
Almenara\r
Varzea Grande\r
Caceres\r
Santana do Livramento\r
Canoas\r
Quarai\r
Santa Vitoria do Palmar\r
Sao Lourenco do Sul\r
Canela\r
Sao Gabriel\r
Rosario do Sul\r
Cachoeira do Sul\r
Osorio\r
Santa Cruz do Sul\r
Sao Luiz Gonzaga\r
Santo Angelo\r
Carazinho\r
Erechim\r
Guaira\r
Palmas\r
Arapongas\r
Paranagua\r
Sao Jose dos Pinhais\r
Guarapuava\r
Rio Negro\r
Apucarana\r
Lapa\r
Irati\r
Castro\r
Telemaco Borba\r
Jacarezinho\r
Concordia\r
Blumenau\r
Brusque\r
Ararangua\r
Jaragua do Sul\r
Tubarao\r
Laguna\r
Joacaba\r
Cacador\r
Canoinhas\r
Camocim\r
Russas\r
Sobral\r
Iguatu\r
Quixada\r
Caninde\r
Campo Maior\r
Barras\r
Rio Largo\r
Palmeira dos Indios\r
Santa Cruz Cabralia\r
Paulo Afonso\r
Brumado\r
Jaguaquara\r
Itapetinga\r
Ubaitaba\r
Cachoeiro de Itapemirim\r
Barra Mansa\r
Nova Iguacu\r
Duque de Caxias\r
Niteroi\r
Cabo Frio\r
Macae\r
Miracema\r
Apodi\r
Santa Cruz\r
Selkirk\r
Berens River\r
Pukatawagan\r
Gimli\r
Island Lake\r
Melville\r
Weyburn\r
La Ronge\r
Stony Rapids\r
Camrose\r
Hinton\r
Vegreville\r
Stettler\r
Lac La Biche\r
Wetaskiwin\r
Meander River\r
Creston\r
Cranbrook\r
Terrace\r
Chilliwack\r
Hall Beach\r
Lutselke\r
Hay River\r
Doline\r
Paulatuk\r
Tsiigehtchic\r
Owen Sound\r
Orillia\r
Kapuskasing\r
Thessalon\r
Geraldton\r
Belleville\r
Sarnia\r
Peterborough\r
Oshawa\r
London\r
Kitchener\r
New Liskeard\r
Brockville\r
Big Beaver House\r
Port-Menier\r
Riviere-du-Loup\r
Drummondville\r
Sherbrooke\r
Cap-Chat\r
Baie-Comeau\r
Natashquan\r
Eastmain\r
Schefferville\r
Salluit\r
Amos\r
Joliette\r
St.-Jerome\r
St-Augustin\r
Rouyn-Noranda\r
La Sarre\r
New Glasgow\r
Liverpool\r
Amherst\r
Baddeck\r
Deer Lake\r
La Scie\r
Hopedale\r
Happy Valley - Goose Bay\r
Port Hope Simpson\r
Kragujevac\r
Zrenjanin\r
28 de Noviembre\r
Gobernador Gregores\r
Comondante Luis Piedrabuena\r
Paso Rio Mayo\r
Alto Rio Sanguer\r
El Maiten\r
Puerto Madryn\r
Trelew\r
Las Heras\r
San Martin\r
Uspallata\r
Cutral Co\r
Punata\r
Cliza\r
Quillacollo\r
Puerto Villarroel\r
Tarabuco\r
Guayaramerin\r
Santa Ana\r
Baures\r
Morrinhos\r
Ceres\r
Catalao\r
Cristalina\r
Trindade\r
Ipora\r
Inhumas\r
Itaberai\r
Punta Alta\r
San Nicolas\r
Campana\r
Chacabuco\r
Mercedes\r
Lincoln\r
Chivilcoy\r
Veinticinco de Mayo\r
Nueve de Julio\r
Dolores\r
Pedro Luro\r
Tres Arroyos\r
Coronel Suarez\r
Balcarce\r
25 de Mayo\r
General Roca\r
Comallo\r
Ingeniero Jacobacci\r
General Conesa\r
Choele Choel\r
San Francisco\r
Alta Gracia\r
Villa Maria\r
Bell Ville\r
Villa Rumipal\r
Villa Carlos Paz\r
Chumbicha\r
Tinogasta\r
Abra Pampa\r
Humahuaca\r
Susques\r
Chepes\r
Yacuiba\r
Tartagal\r
Joaquin V. Gonzalez\r
General Guemes\r
Trancas\r
Presidencia Roque Saenz Pena\r
Pampa del Infierno\r
Villa Angela\r
Ingeniero Guillermo N. Juarez\r
Comandante Fontana\r
Doctor Pedro P. Pena\r
San Lorenzo\r
Corrientes\r
Concepcion del Uruguay\r
Victoria\r
Gualeguay\r
Parana\r
Villa Constitucion\r
Rafaela\r
Santo Andre\r
Pindamonhangaba\r
Rio Claro\r
Ourinhos\r
Itanhaem\r
Jaboticabal\r
Braganca Paulista\r
Jundiai\r
Sao Jose dos Campos\r
Guaratingueta\r
Pirassununga\r
Americana\r
Piracicaba\r
Sao Joao da Boa Vista\r
Sao Carlos\r
Tupa\r
Penapolis\r
Presidente Prudente\r
Registro\r
Tatui\r
Avare\r
Garca\r
Catanduva\r
Batatais\r
Barretos\r
Marilia\r
Itu\r
Itapetininga\r
Eldorado\r
Jaboatao\r
Olinda\r
Cabo de Santo Agostinho\r
Carpina\r
Arcoverde\r
Dangriga\r
Vlore\r
Elbasan\r
Gyumri\r
Gent\r
Vanadzor\r
Ganca\r
Yevlax\r
Sumqayt\r
Karokh\r
Sheberghan\r
Pol-e Khomri\r
Tangail\r
Sica Sica\r
Rurrenabaque\r
Sorata\r
Achacachi\r
Viacha\r
Quime\r
Llallagua\r
Uncia\r
Uyuni\r
Villa Martin\r
Betanzos\r
Portachuelo\r
Samaipata\r
Cuevo\r
San Carlos\r
San Lorenzo\r
Entre Rios\r
Sliven\r
Plovdiv\r
Pernik\r
Vratsa\r
Shumen\r
Wiener Neustadt\r
Baranavichy\r
Polatsk\r
Maladzyechna\r
Sylhet\r
Central Coast\r
Sunshine Coast\r
Zenica\r
Liege\r
Diu\r
Jabal Ali\r
Hilf\r
Al Khalil\r
Famagusta\r
Bourke\r
Tofino\r
Fort William\r
Koszalin\r
Oymyakon\r
Artigas Base\r
Douliou\r
Zhongli\r
Keelung\r
Nantou\r
Puzi\r
Lower Hutt\r
Paraparaumu\r
Porirua\r
Thames\r
Pukekohe\r
Hawera\r
Kaitaia\r
Kaikoura\r
Gore\r
Te Anau\r
Oban\r
Tokoroa\r
Wanaka\r
Picton\r
Waitangi\r
Atafu\r
Alofi\r
Raoul Island Station\r
Cambridge\r
Kerikeri\r
Turangi\r
Carmelo\r
Bella Union\r
Mercedes\r
Melo\r
Rivera\r
Lascano\r
Castillos\r
Virginia\r
Winona\r
Rochester\r
Lakeville\r
Ely\r
Moorhead\r
St. Cloud\r
Miles City\r
Bozeman\r
Glasgow\r
Dickinson\r
Jamestown\r
Williston\r
Lihue\r
Wahiawa\r
Wailuku\r
Montpelier\r
Twin Falls\r
Caldwell\r
Salmon\r
Coeur d'Alene\r
Richland\r
Bellingham\r
Longview\r
Walla Walla\r
Aberdeen\r
Bremerton\r
Everett\r
Bullhead City\r
Winslow\r
Gila Bend\r
Tombstone\r
Willcox\r
Scottsdale\r
Kingman\r
Grand Canyon\r
Arcata\r
Stockton\r
Barstow\r
Victorville\r
Pasadena\r
Visalia\r
El Centro\r
San Luis Obispo\r
Merced\r
Yuba City\r
Redding\r
Santa Rosa\r
Oceanside\r
Modesto\r
Irvine\r
Ukiah\r
Needles\r
Bishop\r
Palm Springs\r
Santa Maria\r
Tulare\r
Mt. Shasta\r
Crescent City\r
Fort Collins\r
Pueblo\r
Lamar\r
Trinidad\r
Gunnison\r
Durango\r
Montrose\r
Craig\r
Boulder\r
Boulder City\r
Winnemucca\r
Roswell\r
Clovis\r
Las Cruces\r
Hobbs\r
Socorro\r
Gallup\r
Raton\r
Tucumcari\r
Roseburg\r
Pendleton\r
John Day\r
Grants Pass\r
Corvallis\r
Albany\r
Astoria\r
Logan\r
Parowan\r
Kanab\r
Monticello\r
Moab\r
Price\r
Cedar City\r
Vernal\r
Ogden\r
Green River\r
Rawlins\r
Douglas\r
Riverton\r
Thermopolis\r
Gillette\r
Jonesboro\r
Texarkana\r
Pine Bluff\r
Hot Springs\r
Fort Smith\r
Fayetteville\r
Conway\r
El Dorado\r
Davenport\r
Burlington\r
Dubuque\r
Waterloo\r
Sioux City\r
Council Bluffs\r
Ames\r
Mason City\r
Emporia\r
Salina\r
Dodge City\r
Coffeyville\r
St. Charles\r
Poplar Bluff\r
Joplin\r
Columbia\r
St. Joseph\r
McCook\r
Norfolk\r
North Platte\r
Sidney\r
Scottsbluff\r
Chadron\r
Lawton\r
Norman\r
Muskogee\r
Ponca City\r
Shawnee\r
Woodward\r
Guymon\r
Yankton\r
Brookings\r
Mitchell\r
Aberdeen\r
Mobridge\r
Houma\r
Monroe\r
Conroe\r
Nacogdoches\r
Eagle Pass\r
Edinburg\r
Kingsville\r
Port Arthur\r
Huntsville\r
Killeen\r
Lufkin\r
Del Rio\r
San Angelo\r
Sherman\r
Beaumont\r
Bay City\r
Port Lavaca\r
Falfurrias\r
Beeville\r
Fort Stockton\r
Pecos\r
Dumas\r
Denton\r
Midland\r
Temple\r
Trujillo\r
Santa Rita\r
Machiques\r
San Carlos del Zulia\r
Puerto Cabello\r
Acarigua\r
New Haven\r
Lowell\r
Worcester\r
Manchester\r
Newport\r
Dothan\r
Tuscaloosa\r
Gadsden\r
Enterprise\r
Selma\r
Coral Gables\r
Cape Coral\r
Naples\r
Fort Pierce\r
Kissimmee\r
Titusville\r
St. Augustine\r
Ocala\r
Fort Lauderdale\r
Apalachicola\r
Vero Beach\r
Valdosta\r
Albany\r
Athens\r
Macon\r
Columbus\r
Douglas\r
Dublin\r
Gulfport\r
Hattiesburg\r
Tupelo\r
Greenville\r
Natchez\r
Florence\r
Greenville\r
Sumter\r
Anderson\r
Aiken\r
Beaufort\r
Rock Hill\r
Decatur\r
Alton\r
Quincy\r
Urbana\r
Bloomington\r
Kankakee\r
Waukegan\r
Aurora\r
Carbondale\r
Belleville\r
Bloomington\r
Muncie\r
Kokomo\r
Gary\r
Fort Wayne\r
Covington\r
Bowling Green\r
Paducah\r
Owensboro\r
Jacksonville\r
Goldsboro\r
Greenville\r
Fayetteville\r
Hickory\r
Asheville\r
Winston-Salem\r
Kitty Hawk\r
Akron\r
Lima\r
Oak Ridge\r
Murfreesboro\r
Clarksville\r
Jackson\r
Alexandria\r
Fredericksburg\r
Roanoke\r
Danville\r
Winchester\r
Bristol\r
Superior\r
West Bend\r
Fond du Lac\r
Oshkosh\r
Rhinelander\r
Racine\r
Marinette\r
Wheeling\r
Morgantown\r
Huntington\r
Beckley\r
Wilmington\r
Cumberland\r
Atlantic City\r
Newark\r
Schenectady\r
Binghamton\r
Utica\r
Watertown\r
Niagara Falls\r
Jamestown\r
Elmira\r
York\r
Johnstown\r
Scranton\r
State College\r
Erie\r
Wilkes Barre\r
Nieuw Nickerie\r
Upata\r
El Manteco\r
Chaguaramas\r
Barcelona\r
El Tigre\r
Maiquetia\r
Calabozo\r
Zaraza\r
Altagracia de Orituco\r
Tucupita\r
Porlamar\r
Brokopondo\r
Totness\r
Bar Harbor\r
Lewiston\r
Presque Isle\r
Ann Arbor\r
Kalamazoo\r
Muskegon\r
Flint\r
Grand Rapids\r
Pontiac\r
Cadillac\r
Traverse City\r
Petoskey\r
Escanaba\r
Marquette\r
Hancock\r
Almeria\r
Malaga\r
Jaen\r
Huelva\r
Albacete\r
Toledo\r
Guadalajara\r
Santander\r
Salamanca\r
Burgos\r
Kpalime\r
Sokode\r
Mango\r
Ben Gardane\r
Zarzis\r
Dehibat\r
Tarragona\r
Tozeur\r
Beja\r
Bizerte\r
Nabeul\r
El Kef\r
Qasserine\r
Gabes\r
Gafsa\r
Qairouan\r
Tartus\r
Ar Raqqah\r
Hamah\r
Tadmur\r
Abu Kamal\r
Dayr az Zawr\r
As Suwayda\r
Ad Nabk\r
Ad Damazin\r
Haiya\r
Zabid\r
Hajjah\r
Lahij\r
Luzern\r
Lugano\r
Wrangell\r
Shishmaref\r
Hoonah\r
Atka\r
Nikolski\r
Karluk\r
False Pass\r
Kivalina\r
Newhalen\r
Pilot Point\r
Chignik\r
King Salmon\r
Quinhagak\r
Aniak\r
Kotlit\r
Unalakleet\r
Koyuk\r
McGrath\r
Hughes\r
Ambler\r
Wales\r
Kotzebue\r
Wasilla\r
Circle\r
Denali Park\r
Yakutat\r
Homer\r
Tanacross\r
Wiseman\r
Bollnas\r
Gavle\r
Kalmar\r
Vaxjo\r
Orebro\r
Norrkoping\r
Halmstad\r
Karlstad\r
Skelleftea\r
Visby\r
Dzhankoy\r
Yevpatoriya\r
Kerch\r
Simferopol\r
Kherson\r
Voznesensk\r
Nizhyn\r
Rivne\r
Chernivtsi\r
Ivano-Frankivsk\r
Ternopil\r
Lutsk\r
Kovel\r
Cherkasy\r
Kirovohrad\r
Izmayil\r
Vinnytsya\r
Korosten\r
Shostka\r
Nikopol\r
Kupyansk\r
Lysychansk\r
Luhansk\r
Poltava\r
Kremenchuk\r
Melitopol\r
Al Ghaydah\r
Rida\r
Hadiboh\r
Saywun\r
Ras al Khaymah\r
Al Fujayrah\r
Al Ayn\r
Balkanabat\r
Kaka\r
Kogon\r
Khiwa\r
Chimboy\r
Qunghirot\r
Zarafshon\r
Navoi\r
Atamyrat\r
Shahrisabz\r
Qarshi\r
Qoqon\r
Kuybyshevskiy\r
Kulob\r
Uroteppa\r
Jizzax\r
Angren\r
Olmaliq\r
Chumphon\r
Thung Song\r
Trang\r
Yala\r
Chiang Rai\r
Lampang\r
Nan\r
Phayao\r
Phrae\r
Phitsanulok\r
Sukhothai\r
Uttaradit\r
Kanchanaburi\r
Mae Sot\r
Tak\r
Uthai Thani\r
Lop Buri\r
Prachin Buri\r
Ayutthaya\r
Pathum Thani\r
Saraburi\r
Nonthaburi\r
Phetchaburi\r
Hua Hin\r
Ratchaburi\r
Samut Prakan\r
Sisaket\r
Hong Gai\r
Cam Pha\r
Si Racha\r
Chon Buri\r
Chanthaburi\r
Aranyaprathet\r
Rayong\r
Buriram\r
Chaiyaphum\r
Bua Yai\r
Surin\r
Loei\r
Nong Khai\r
Sakhon Nakhon\r
Udon Thani\r
Lao Chi\r
Hoa Binh\r
Son Tay\r
Ninh Binh\r
Viet Tri\r
Bac Giang\r
Nakhon Phanom\r
Ha Tinh\r
Buon Me Thuot\r
Da Lat\r
Phan Rang\r
Hon Quan\r
Kon Tum\r
Quang Ngai\r
Quang Tri\r
Narathiwat\r
Vung Tau\r
Phan Thiet\r
Long Xuyen\r
Chau Doc\r
Rach Gia\r
Tan An\r
My Tho\r
Bac Lieu\r
Ca Mau\r
Soc Trang\r
Ha Giang\r
Kawambwa\r
Nchelenge\r
Chinsali\r
Kasama\r
Kapiri Mposhi\r
Mumbwa\r
Chingola\r
Chililabombwe\r
Nyimba\r
Lundazi\r
Chipata\r
Mwinilunga\r
Kasempa\r
Solwezi\r
Choma\r
Mongu\r
Kaoma\r
Sesheke\r
Lukulu\r
Kalabo\r
Senanga\r
Mazowe\r
Shamva\r
Victoria Falls\r
Zvishavane\r
Kwekwe\r
Plumtree\r
Beitbridge\r
Gwanda\r
Chiredzi\r
Masvingo\r
Karoi\r
Chinhoyi\r
Kariba\r
Golela\r
Luganville\r
Trujillo\r
Brus Laguna\r
Puerto Lempira\r
Juticalpa\r
Comayagua\r
Choluteca\r
Kumaka\r
Bartica\r
Anna Regina\r
Egilsstadir\r
Saudarkrokur\r
Selfoss\r
Lorca\r
Cartagena\r
Oviedo\r
Santiago de Compostela\r
Badajoz\r
Logrono\r
San Sebastian\r
Maridi\r
Yei\r
Melut\r
Nasir\r
Gogrial\r
El Manaqil\r
Shendi\r
Berber\r
Kerma\r
Ed Dueim\r
Umm Ruwaba\r
Kapoeta\r
Les Cayes\r
Gonaives\r
Ayr\r
Aberdeen\r
Perth\r
Dundee\r
Middlesbrough\r
Coventry\r
Bath\r
Exeter\r
Cambridge\r
Kingston upon Hull\r
Londonderry\r
Lisburn\r
Penzance\r
York\r
Blackpool\r
Dumfries\r
Scarborough\r
Plymouth\r
Soke\r
Balikesir\r
Canakkale\r
Edirne\r
Tekirdag\r
Izmit\r
Bolu\r
Afyon\r
Denizli\r
Manisa\r
Adiyaman\r
Malatya\r
Tarsus\r
Samandagi\r
Iskenderun\r
Amasya\r
Ordu\r
Sivas\r
Bafra\r
Erzurum\r
Erzincan\r
Agri\r
Diyarbakir\r
Mus\r
Ipswich\r
Norwich\r
Batticaloa\r
Kilinochchi\r
Matara\r
Badulla\r
Moratuwa\r
Yeosu\r
Andong\r
Jeju\r
Brighton\r
Kirkwall\r
Inverness\r
Oxford\r
Luton\r
Portsmouth\r
Peterborough\r
Nottingham\r
Stoke\r
Zonguldak\r
Eregli\r
Karaman\r
Usak\r
Kilis\r
Kirikkale\r
Kars\r
Mardin\r
Batman\r
Van\r
Al Qunaytirah\r
Jinja\r
Soroti\r
Arua\r
Pakwach\r
Moyo\r
Entebbe\r
Mubende\r
Mityana\r
Kitgum\r
Lira\r
Masindi-Port\r
Mbale\r
Tororo\r
Kaabong\r
Moroto\r
Pecs\r
Gyor\r
Kaposvar\r
Vac\r
Miskolc\r
Szeged\r
Debrecen\r
Szolnok\r
Tunduma\r
Tukuyu\r
Sumbawanga\r
Mpanda\r
Kipili\r
Karema\r
Geita\r
Nyahanga\r
Kahama\r
Shinyanga\r
Nzega\r
Sikonge\r
Biharamulo\r
Bukoba\r
Ngara\r
Masaka\r
Kakonko\r
Kasulu\r
Kanyato\r
Uvinza\r
Kigoma\r
Katwe\r
Mbarara\r
Kabale\r
Mikumi\r
Ifakara\r
Kilosa\r
Chake Chake\r
Kibiti\r
Bagamoyo\r
Kilindoni\r
Mpwapwa\r
Njombe\r
Iringa\r
Masasi\r
Mtwara\r
Tunduru\r
Mbamba Bay\r
Manyoni\r
Itigi\r
Singida\r
Ngorongoro\r
Oldeani\r
Mbulu\r
Babati\r
Same\r
Moshi\r
Musoma\r
Korogwe\r
Dover\r
Lausanne\r
Basel\r
Trollhattan\r
Boras\r
Kristianstad\r
Helsingborg\r
Alicante\r
Castello\r
En Nuhud\r
Muglad\r
Nyanza\r
Gitarama\r
Butare\r
Gisenyi\r
Cyangugu\r
Byumba\r
Ruhengeri\r
Rivas\r
San Juan de Nicaragua\r
Goure\r
Gaya\r
Tillaberi\r
Ayorou\r
Birni Nkonni\r
Madaoua\r
Craiova\r
Calarasi\r
Maribor\r
Resita\r
Timisoara\r
Botosani\r
Baia Mare\r
Tirgu Mures\r
Pitesti\r
Brasov\r
Ploiesti\r
Bacau\r
Pimentel\r
Olmos\r
Sechura\r
Chulucanas\r
Sullana\r
Abancay\r
Camana\r
Sicuani\r
Puno\r
Ayaviri\r
Ilave\r
Desaguadero\r
Huarmey\r
Cajabamba\r
Jaen\r
Chota\r
Tingo Maria\r
Moyobamba\r
Juanjui\r
Tocache\r
Chachapoyas\r
Caballococha\r
Puca Urco\r
Andoas\r
Soldado Bartra\r
Nuevo Rocafuerte\r
Requena\r
Huanta\r
Coracora\r
Chincha Alta\r
Santiago\r
San Ramon\r
Junin\r
Jauja\r
Pativilca\r
Chancay\r
Chilca\r
Fuerte Olimpo\r
Capitan Pablo Lagerenza\r
La Victoria\r
Horqueta\r
Belen\r
Rosario\r
Ita\r
Pilar\r
Pedro Juan Caballero\r
Bella Vista\r
Abai\r
Ygatimi\r
Hohenau\r
Granada\r
Chinandega\r
Matagalpa\r
Horta\r
Angra do Heroismo\r
Portimao\r
Faro\r
Coimbra\r
Makeni\r
Diourbel\r
Louga\r
Thies\r
Kolda\r
Tambacounda\r
Kedougou\r
Harper\r
Gbarnga\r
Koidu\r
Kenema\r
Zwedru\r
Diffa\r
Nguigmi\r
Pec\r
Buraydah\r
Hail\r
Arar\r
Rafha\r
Mwingi\r
Embu\r
Machakos\r
Nanyuki\r
Maralal\r
Konza\r
Lodwar\r
Eldama Ravine\r
Sotik\r
Namanga\r
Naivasha\r
Kericho\r
Kitale\r
Bungoma\r
Kakamega\r
Wajir\r
Garissa\r
Leeuwarden\r
Groningen\r
Harstad\r
Utrecht\r
Alesund\r
Sandnes\r
Drammen\r
Moss\r
Steinkjer\r
Ventspils\r
Klaipeda\r
Zvolen\r
Zilina\r
Kosice\r
Presov\r
Kaunas\r
Jelgava\r
Al Kharj\r
Ad Damman\r
Hafar al Batin\r
Al Jubayl\r
Gwadar\r
Zhob\r
Gilgit\r
Kasur\r
Kundian\r
Okara\r
Jhang\r
Sargodha\r
Dera Ghazi Khan\r
Sadiqabad\r
Nawabshah\r
Balykchy\r
At Bashy\r
Jalal Abad\r
Toktogul\r
Tash Komur\r
Talas\r
Osh\r
Bannu\r
Dera Ismail Khan\r
Nepalganj\r
Birganj\r
Biratnagar\r
Teluk Intan\r
Butterworth\r
Sungai Petani\r
Alor Setar\r
Muar\r
Batu Pahat\r
Keluang\r
Seremban\r
Raub\r
Chukai\r
Kuala Terengganu\r
Lahad Datu\r
Bintulu\r
Miri\r
Colesberg\r
Poffader\r
Carnarvon\r
Prieska\r
Kuruman\r
Knysna\r
Swellendam\r
Hermanus\r
Paarl\r
Bredasdorp\r
Beaufort West\r
Moatize\r
Luangwa\r
Manica\r
Espungabera\r
Witu\r
Tsavo\r
Voi\r
Kilifi\r
Karonga\r
Thika\r
Kendu Bay\r
Karungu\r
Kisii\r
Montepuez\r
Mocimboa\r
Marrupa\r
Cuamba\r
Ligonha\r
Brits\r
Bloemhof\r
Potchefstroom\r
Brandfort\r
Bethlehem\r
Macia\r
Massangena\r
Mapai\r
Springs\r
Volksrust\r
Mbombela\r
Komatipoort\r
Middelburg\r
Bethal\r
Standerton\r
Lebowakgomo\r
Tzaneen\r
Ulundi\r
Ladysmith\r
Port Shepstone\r
Ubomba\r
Sambava\r
Ambanja\r
Ihosy\r
Mandritsara\r
Besalampy\r
Marovoay\r
Antsohihy\r
Ambatondrazaka\r
Bekiy\r
Manja\r
Miandrivazo\r
Sohano\r
Kieta\r
Gizo\r
Mendi\r
Abau\r
Alotau\r
Popondetta\r
Hoskins\r
Haarlem\r
Las Tablas\r
Santiago\r
La Palma\r
Ksar El Kebir\r
Larache\r
Taza\r
Ouezzane\r
Kenitra\r
Settat\r
Er Rachidia\r
Meknes\r
Tiznit\r
El Jadida\r
Balti\r
Cahul\r
Tiraspol\r
Chitipa\r
Nkhata Bay\r
Nkhotakota\r
Dondo\r
Chiramba\r
Mocuba\r
Nicuadala\r
Mangochi\r
Salima\r
Maxixe\r
Panda\r
Quissico\r
Vilanculos\r
Cradock\r
Uitenhage\r
Port Alfred\r
Grahamstown\r
Port St. Johns\r
Aliwal North\r
Queenstown\r
Matola\r
Lata\r
Timiryazevskiy\r
Asino\r
Strezhevoy\r
Cherkessk\r
Vladikavkaz\r
Blagodarnyy\r
Zelenokumsk\r
Buurhakaba\r
Luuq\r
Mandera\r
Mukhomornoye\r
Beringovskiy\r
Bilibino\r
Mys Shmidta\r
Egvekinot\r
Sovetsk\r
Nikel\r
Monchegorsk\r
Kirovsk\r
Borovichi\r
Staraya Russa\r
Volkhov\r
Tikhvin\r
Svetogorsk\r
Gatchina\r
Luga\r
Klintsy\r
Roslavl\r
Safonovo\r
Vyazma\r
Segezha\r
Vichuga\r
Sharya\r
Buy\r
Dzerzhinsk\r
Vyska\r
Kimry\r
Bezhetsk\r
Nelidovo\r
Bologoye\r
Torzhok\r
Sokol\r
Cherepovets\r
Rybinsk\r
Rostov\r
Kaluga\r
Kirov\r
Obninsk\r
Lgov\r
Zheleznogorsk\r
Gryazi\r
Yegoryevsk\r
Podolsk\r
Solnechnogorsk\r
Noginsk\r
Serpukhov\r
Livny\r
Mtsensk\r
Salsk\r
Belaya Kalitva\r
Shakhty\r
Millerovo\r
Yefremov\r
Bogoroditsk\r
Kamyshin\r
Pallasovka\r
Frolovo\r
Volzhskiy\r
Mikhaylovka\r
Uryupinsk\r
Starsy Oskol\r
Alekseyevka\r
Valuyki\r
Tuapse\r
Gelendzhik\r
Labinsk\r
Armavir\r
Timashevsk\r
Tikhoretsk\r
Yeysk\r
Saransk\r
Kamenka\r
Kuznetsk\r
Serdobsk\r
Kasimov\r
Sasovo\r
Kotovsk\r
Morshansk\r
Kovrov\r
Murom\r
Rayevskiy\r
Sibay\r
Kumertau\r
Salavat\r
Belebey\r
Tuymazy\r
Neftekamsk\r
Troitsk\r
Yemanzhelinsk\r
Kartaly\r
Asha\r
Miass\r
Kyshtym\r
Kurtamysh\r
Shadrinsk\r
Varnek\r
Bugrino\r
Yamburg\r
Nakhodka\r
Sosnogorsk\r
Sovetsk\r
Slobodskoy\r
Kirs\r
Omutninsk\r
Kotelnich\r
Yoshkar Ola\r
Kamensk Uralskiy\r
Polevskoy\r
Tavda\r
Artemovskiy\r
Nevyansk\r
Verkhnyaya Salda\r
Nizhnyaya Tura\r
Karpinsk\r
Ivdel\r
Krasnoufimsk\r
Sarapul\r
Mozhga\r
Votkinsk\r
Glazov\r
Kanash\r
Shumerlya\r
Alatyr\r
Sol-lletsk\r
Dombarovskiy\r
Mednogorsk\r
Gay\r
Buzuluk\r
Otradnyy\r
Tolyatti\r
Engels\r
Pugachev\r
Volsk\r
Atkarsk\r
Balashov\r
Almetyevsk\r
Chistopol\r
Nizhnekamsk\r
Dimitrovgrad\r
Peregrebnoye\r
Saranpaul\r
Uray\r
Laryak\r
Kogalym\r
Megion\r
Cherlak\r
Kalachinsk\r
Nazyvayevsk\r
Isikul\r
Ishim\r
Golyshmanovo\r
Yalutorovsk\r
Biysk\r
Zmeinogorsk\r
Aleysk\r
Novoaltaysk\r
Kamenna Obi\r
Gornyak\r
Kulunda\r
Slavgorod\r
Tashtagol\r
Guryevsk\r
Yurga\r
Topki\r
Mariinsk\r
Shira\r
Cherepanovo\r
Kargat\r
Ob\r
Karasuk\r
Barabinsk\r
Tatarsk\r
Ferfer\r
Jawhar\r
Mirbat\r
Hurdiyo\r
Qardho\r
Caluula\r
Ibri\r
Kaspiysk\r
Derbent\r
Buynaksk\r
Gangneung\r
Sokcho\r
Jeonju\r
Gunsan\r
Mokpo\r
San Carlos\r
Cadiz\r
Pagadian\r
Ozamis\r
Tarlac\r
Cabanatuan\r
Olongapo\r
Dagupan\r
San Pablo\r
Quezon City\r
Pasay City\r
Iligan\r
Ormac\r
Tacloban\r
Butuan\r
Tagum\r
Surigao\r
Gingoog\r
Yessey\r
Ulkan\r
Kirensk\r
Zheleznogorsk Ilimskiy\r
Vikhorevka\r
Biryusinsk\r
Kodinskiy\r
Artemovsk\r
Uyar\r
Uzhur\r
Sayanogorsk\r
Podkamennaya\r
Igarka\r
Agapa\r
Boyarka\r
Nordvik\r
Chelyuskin\r
Taksimo\r
Gusinoozyorsk\r
Aginskoye\r
Progress\r
Belogorsk\r
Nyukzha\r
Nerchinsk\r
Kavalerovo\r
Spassk Dalniy\r
Shalaurova\r
Logashkino\r
Ust Kuyga\r
Pokrovsk\r
Verkhnevilyuysk\r
Vitim\r
Olyokminsk\r
Tunguskhaya\r
Natara\r
Zhilinda\r
Trofimovsk\r
Tukchi\r
Amursk\r
Bikin\r
Vyazemskiy\r
Chegdomyn\r
Siglan\r
Karamken\r
Strelka\r
Severo Kurilsk\r
Krasnogorsk\r
Poronaysk\r
Makarov\r
Dolinsk\r
Nevelsk\r
Buur Gaabo\r
Goundam\r
Aguelhok\r
Bourem\r
San Quintin\r
Punta Prieta\r
San Felipe\r
Santa Rosalia\r
Guerrero Negro\r
Piedras Negras\r
San Pedro de las Colonias\r
Sierra Mojada\r
Parras\r
Cuauhtemoc\r
Nuevo Casas Grandes\r
Ojinaga\r
Villa Ahumada\r
Santa Barbara\r
Ciudad Camargo\r
Cuencame\r
Papasquiaro\r
Escuinapa\r
Guamuchil\r
Guasave\r
El Fuerte\r
Eldorado\r
La Cruz\r
Agua Prieta\r
Ciudad Obregon\r
Navajoa\r
Caborca\r
Mazatlan\r
Cananea\r
Huatabampo\r
Zacatecas\r
Juan Aldama\r
Valparaiso\r
Fresnillo\r
Linares\r
Matehuala\r
Tamuin\r
Tamazunchale\r
Tula\r
Aldama\r
San Fernando\r
Tecoman\r
Puerto Vallarta\r
La Barca\r
Ciudad Guzman\r
Lagos de Moreno\r
Morelia\r
Lazaro Cardenas\r
Zamora\r
Coalcoman\r
Uruapan\r
Tuxpan\r
Tepic\r
Compostela\r
Tecuala\r
Ciudad del Carmen\r
Champoton\r
Salina Cruz\r
Puerto Escondido\r
Pochutla\r
Mitla\r
Tlaxiaco\r
Huajuapan de Leon\r
Tehuacan\r
Teziutlan\r
Frontera\r
Tenosique\r
Salamanca\r
Guanajuato\r
Taxco\r
Ayutla\r
Ciudad Altamirano\r
Petatlan\r
Pachuca\r
Toluca\r
Zumpango\r
Minatitlan\r
Coatzacoalcos\r
Poza Rica de Hidalgo\r
Cordoba\r
Santiago Tuxtla\r
Tuxpam\r
Panuco\r
Pijijiapan\r
Isla Mujeres\r
Felipe Carrillo Puerto\r
Tizimin\r
Valladolid\r
Izamal\r
Ticul\r
Zouirat\r
Chegga\r
Magta Lajar\r
Bogue\r
Boutilimit\r
Selibaby\r
Kati\r
Banamba\r
Kangaba\r
Nioro du Sahel\r
Bafoulabe\r
Satadougou\r
Yelimane\r
Kita\r
Koutiala\r
Sikasso\r
Bougouni\r
Timbedra\r
Nema\r
Markala\r
Sokolo\r
San\r
Biu\r
Bama\r
Aba\r
Opobo\r
Orlu\r
Oturkpo\r
Calabar\r
Wukari\r
Jalingo\r
Kontagora\r
Bida\r
Abeokuta\r
Ijebu Ode\r
Akure\r
Ikare\r
Owo\r
Ondo\r
Ado Ekiti\r
Ife\r
Oshogbo\r
Oyo\r
Awka\r
Onitsha\r
Azare\r
Bauchi\r
Gombe\r
Kumo\r
Sapele\r
Nsukka\r
Lokoja\r
Idah\r
Lafia\r
Keffi\r
Funtua\r
Katsina\r
Gusau\r
Nguru\r
Gashua\r
Potiskum\r
Birnin Kebbi\r
Koko\r
Mubi\r
Numan\r
Dirj\r
Nalut\r
Bitola\r
Zillah\r
Al Khums\r
Tajarhi\r
Umm al Abid\r
Az Zawiyah\r
Gharyan\r
Mizdah\r
Bani Walid\r
Al Marj\r
Al Bayda\r
Shahhat\r
El Agheila\r
Maradah\r
Qaminis\r
As Sidr\r
Al Jaghbub\r
Zahle\r
Elk\r
Gdynia\r
Wroclaw\r
Szczecin\r
Zielona Gora\r
Poznan\r
Grudziadz\r
Bydgoszcz\r
Katowice\r
Gliwice\r
Kielce\r
Bialystok\r
Lublin\r
Rzeszow\r
Kudymkar\r
Kungur\r
Krasnokamsk\r
Chusovoy\r
Gubakha\r
Olgiy\r
Xaignabouri\r
Pakxe\r
Phonsavan\r
Louangphrabang\r
Thakhek\r
Ulaan-Uul\r
Pyongsan\r
Ongjin\r
Haeju\r
Kilchu\r
Musan\r
Rason\r
Kanggye\r
Taedong\r
Chongju\r
Hyeson\r
Hodrogo\r
Karasburg\r
Bethanie\r
Oranjemund\r
Mariental\r
Rehoboth\r
Outjo\r
Opuwo\r
Usakos\r
Okahandja\r
Otjiwarongo\r
Oshikango\r
Cuangar\r
Katima Mulilo\r
Mucusso\r
Dawra\r
Lemsid\r
Tan Tan\r
Utkholok\r
Bol'sheretsk\r
Il'pyrskiy\r
Korf\r
Bir Anzarane\r
Binjai\r
Padangsidempuan\r
Tarutung\r
Tebingtinggi\r
Tidore\r
Bukittinggi\r
Sawahlunto\r
Padangpanjang\r
Amahai\r
Mataram\r
Praya\r
Baubau\r
Luwuk\r
Poso\r
Biak\r
Timika\r
Saint-Georges\r
Drogheda\r
Dundalk\r
Galway\r
Kilkenny\r
Killarney\r
Sligo\r
Bolama\r
Bafata\r
Mbaiki\r
Carnot\r
Bozoum\r
Kaga Bandoro\r
Parma\r
Ravenna\r
Ferrara\r
Bologna\r
Olbia\r
Cagliari\r
Pisa\r
Livorno\r
Siena\r
Arezzo\r
Catanzaro\r
Salerno\r
Benevento\r
Bari\r
Foggia\r
Lecce\r
Brindisi\r
Taranto\r
Messina\r
Marsala\r
Siracusa\r
Pescara\r
L'Aquila\r
Civitavecchia\r
Ancona\r
Perugia\r
Al Aqabah\r
Al Karak\r
Zemio\r
Yakossi\r
Bergamo\r
Trieste\r
Bolzano\r
Trento\r
Verona\r
Langsa\r
Longxi\r
Pingliang\r
Anxi\r
Minxian\r
Jinchang\r
Guide\r
Qinzhou\r
Pingxiang\r
Yishan\r
Beihai\r
Hechi\r
Tongren\r
Fengjie\r
Changping\r
Shaowu\r
Longyan\r
Zhangzhou\r
Putian\r
Fuan\r
Changting\r
Nanping\r
Ninde\r
Jieshou\r
Tongling\r
Maanshan\r
Fuyang\r
Yangjiang\r
Meizhou\r
Heyuan\r
Qingyuan\r
Zhaoqing\r
Lianxian\r
Jiangmen\r
Maoming\r
Indramayu\r
Sukabumi\r
Cilacap\r
Pati\r
Pakalongan\r
Tegal\r
Salatiga\r
Magelang\r
Serang\r
Bekasi\r
Singkawang\r
Bandar Lampung\r
Perabumulih\r
Kuta\r
Singaraja\r
Sumenep\r
Banyuwangi\r
Tuban\r
Probolinggo\r
Pasuruan\r
Mojokerto\r
Madiun\r
Kediri\r
Blitar\r
Waingapu\r
Maumere\r
Ende\r
Makale\r
Palopo\r
Watampone\r
Pinrang\r
Majene\r
Saint-Etienne\r
Grenoble\r
Macara\r
Zamora\r
Latacunga\r
Milagro\r
Babahoyo\r
Chone\r
Jipijapa\r
Yaupi\r
Macas\r
Cayambe\r
Ambato\r
Tena\r
Yarumal\r
Puerto Berrio\r
Turbo\r
Tunja\r
Chiquinquira\r
Duitama\r
Ayapel\r
Lorica\r
Socorro\r
Riohacha\r
Cienfuegos\r
Nueva Gerona\r
Sancti Spiritus\r
Sixaola\r
Puntarenas\r
Ciudad Cortes\r
Quesada\r
Liberia\r
La Cruz\r
Valdez\r
San Lorenzo\r
Esmeraldas\r
Santa Ana\r
Moron\r
Nuevitas\r
Manzanillo\r
Bayamo\r
Banes\r
Las Tunas\r
San Pedro de Macoris\r
Armenia\r
Pereira\r
Honda\r
San Vicente del Caguan\r
Florencia\r
Guapi\r
Neiva\r
Garzon\r
Ipiales\r
Buenaventura\r
Tulua\r
Ibarra\r
El Carmen de Bolivar\r
Jurado\r
Nuqui\r
Quibdo\r
El Banco\r
Cienaga\r
Sincelejo\r
Tolu\r
Arauca\r
Tame\r
Pamplona\r
Ocana\r
Orocue\r
Inirida\r
San Martin\r
Puerto Carreno\r
Artemisa\r
Matanzas\r
Colon\r
Sagua la Grande\r
Fort-de-France\r
Zongo\r
Libenge\r
Bongandanga\r
Ikela\r
Binga\r
Basankusu\r
Boende\r
Gbadolite\r
Businga\r
Bosobolo\r
Zouar\r
Bol\r
Calatrava\r
Mongomo\r
Ati\r
Oum Hadjer\r
Mongo\r
Doba\r
Pala\r
Bongor\r
Kelo\r
Dubrovnik\r
Split\r
Zadar\r
Tanta\r
Ismailia\r
El Mansura\r
Dumyat\r
Matruh\r
El Alamein\r
El Daba\r
Salum\r
Damanhur\r
Samalut\r
Mallawi\r
Beni Mazar\r
Beni Suef\r
Rashid\r
Qasr Farafra\r
El Qasr\r
Isna\r
Qena\r
Girga\r
Sohag\r
Berenice\r
Bur Safaga\r
El Tur\r
El Arish\r
Yangambi\r
Aketi\r
Mongbwalu\r
Bafwasende\r
Bunia\r
Wamba\r
Basoko\r
Tessenei\r
Agordat\r
Massawa\r
Keren\r
Mendefera\r
Ali Sabih\r
Obock\r
Bonn\r
Munster\r
Dusseldorf\r
Ulm\r
Mannheim\r
Freiburg\r
Giessen\r
Wiesbaden\r
Bremerhaven\r
Osnabruck\r
Hannover\r
Gottingen\r
Gera\r
Jena\r
Flensburg\r
Lubeck\r
Kiel\r
Koblenz\r
Saarbrucken\r
Pizen\r
Regensburg\r
Rosenheim\r
Hof\r
Wurzburg\r
Ingolstadt\r
Pula\r
Jihlava\r
Zlin\r
Brno\r
Pardubice\r
Cottbus\r
Potsdam\r
Magdeburg\r
Leipzig\r
Osijek\r
Ostrava\r
Narva\r
Gar\r
Turpan\r
Quiemo\r
Koktokay\r
Tanjungpinang\r
Telukbutun\r
Hancheng\r
Weinan\r
Shuozhou\r
Xinzhou\r
Jincheng\r
Jiexiu\r
Changzhi\r
Guangshui\r
Jingmen\r
Zicheng\r
Shishou\r
Xiaogan\r
Puqi\r
Yunxian\r
Jinshi\r
Chenzhou\r
Zhijiang\r
Xiangtan\r
Zigong\r
Yaan\r
Langzhong\r
Rongzhag\r
Simao\r
Wenshan\r
Zhanyi\r
Huize\r
Chengde\r
Cangzhou\r
Baoding\r
Huanghua\r
Dingzhou\r
Nangong\r
Linqing\r
Xiangtai\r
Puyang\r
Hebi\r
Xuchang\r
Zhoukou\r
Dengzhou\r
Tieling\r
Chaoyang\r
Huanren\r
Zhuanghe\r
Yishui\r
Shanxian\r
Pingyi\r
Pingdu\r
Laiwu\r
Buizhou\r
Liaocheng\r
Rizhao\r
Dezhou\r
Linchuan\r
Fengcheng\r
Jian\r
Shangrao\r
Jingdezhen\r
Taizhou\r
Shuyang\r
Lianyungang\r
Lishui\r
Jiaojing\r
Quzhou\r
Kure\r
Matsue\r
Tottori\r
Sasebo\r
Songyuan\r
Dunhua\r
Nongan\r
Taonan\r
Liuhe\r
Huinan\r
Panshi\r
Jiaohe\r
Linjiang\r
Wangqing\r
Helong\r
Shulan\r
Jiutai\r
Kitakyushu\r
Kumamoto\r
Oita\r
Alxa Zuoqi\r
Linxi\r
Kailu\r
Bairin Zuoqi\r
Yitulihe\r
Yakeshi\r
Bugt\r
Wuyuan\r
Bayan Obo\r
Fengzhen\r
Suihua\r
Shuangyashan\r
Shangzhi\r
Fujin\r
Yian\r
Tailai\r
Longjiang\r
Gannan\r
Hailun\r
Mishan\r
Tieli\r
Shuangcheng\r
Zhaodong\r
Lanxi\r
Keshan\r
Nancha\r
Xinqing\r
Hulin\r
Boli\r
Ningan\r
Gifu\r
Tsu\r
Matsumoto\r
Shizuoka\r
Hamamatsu\r
Obihiro\r
Tomakomai\r
Kitami\r
Otaru\r
Fukui\r
Maizuru\r
Wakayama\r
Mito\r
Kofu\r
Iwaki\r
Nagaoka\r
Yamagata\r
Tsuruoka\r
Kenge\r
Bolobo\r
Kahemba\r
Bulungu\r
Lusanga\r
Mangai\r
Kasongo-Lunda\r
Mushie\r
Dibaya\r
Mweka\r
Luebo\r
Demba\r
Ilebo\r
Moanda\r
Kimpese\r
Kasangulu\r
Mbanza-Ngungu\r
Tshela\r
Mwenga\r
Kampene\r
Kalima\r
Lubutu\r
Kabinda\r
Lubao\r
Lusambo\r
Gandajika\r
Lodja\r
Dilolo\r
Nyunzu\r
Kasaji\r
Luanza\r
Moba\r
Bukama\r
Kaniama\r
Kipushi\r
Kambove\r
Kongolo\r
Kabalo\r
Beni\r
Sungaipenuh\r
Sampit\r
Kualakapuas\r
Palangkaraya\r
Huehuetenango\r
Flores\r
La Libertad\r
San Jose\r
Escuintla\r
Mazatenango\r
Monte Cristi\r
Barahona\r
Bavaro\r
Saint-Laurent-du-Maroni\r
Iracoubo\r
Bansang\r
Brikama\r
Tamale\r
Yendi\r
Bolgatanga\r
Bawku\r
Wa\r
Obuasi\r
Berekum\r
Winneba\r
Cape Coast\r
Nkawkaw\r
Koforidua\r
Tema\r
Ho\r
Ewo\r
Mekambo\r
Makokou\r
Mitzik\r
Bitam\r
Pathankot\r
Sirsa\r
Panipat\r
Karnal\r
Baramula\r
Proddatur\r
Nandyal\r
Hindupur\r
Tirupati\r
Ongole\r
Vizianagaram\r
Rajahmundry\r
Machilipatnam\r
Khammam\r
Chirala\r
Karimnagar\r
Nizamabad\r
Kollam\r
Alappuzha\r
Puri\r
Sambalpur\r
Raurkela\r
Kavaratti\r
Mandya\r
Kolar\r
Shivamogga\r
Raichur\r
Hosapete\r
Bidar\r
Sangli\r
Parbhani\r
Malegaon\r
Port Blair\r
Tezpur\r
Silchar\r
Kohima\r
Shillong\r
Nandi\r
Lautoka\r
Lambarene\r
Bifoum\r
Ndende\r
Mouila\r
Omboue\r
Moanda\r
Okandja\r
Koulamoutou\r
Cherbourg\r
Caen\r
Lorient\r
Brest\r
Le Mans\r
Nantes\r
Agen\r
Ajaccio\r
Bastia\r
Toulon\r
Beziers\r
Montpellier\r
Nimes\r
Vichy\r
Nevers\r
Auxerre\r
Dijon\r
Bourges\r
Tours\r
Orleans\r
Dieppe\r
Rouen\r
Versailles\r
Brive\r
Troyes\r
Reims\r
Calais\r
Amiens\r
Mulhouse\r
Nancy\r
Metz\r
Cochrane\r
Lagunas\r
Pozo Almonte\r
Toconao\r
Huasco\r
Diego de Almagro\r
Caldera\r
Coquimbo\r
Vicuna\r
Illapel\r
Salamanca\r
Los Andes\r
San Antonio\r
Victoria\r
Carahue\r
Los Lagos\r
Lota\r
Lebu\r
Quellon\r
Constitucion\r
Qasigiannguit\r
Impfondo\r
Sembe\r
Moloundou\r
Kerkira\r
Tripoli\r
Sparti\r
Agrinio\r
Pirgos\r
Larissa\r
Ioanina\r
Mitilini\r
Hios\r
Chalkida\r
Sitia\r
Katerini\r
Seres\r
Xanthi\r
Ermoupoli\r
Kos\r
Rodos\r
Poti\r
Rustavi\r
Zakho\r
Tall Afar\r
Tikrit\r
Haifa\r
Nazareth\r
Karbala\r
Debre Birhan\r
Bati\r
Adigrat\r
Aksum\r
Yirga Alem\r
Hosaina\r
Dila\r
Giyon\r
Hagere Hiywet\r
Nekemte\r
Asela\r
Shashemene\r
Dembi Dolo\r
Gimbi\r
Asosa\r
Jijiga\r
Stralsund\r
Rostock\r
Sodankyla\r
Jyvaskyla\r
Kuopio\r
Lappeenranta\r
Porvoo\r
Oktyabrsk\r
Algha\r
Bayghanin\r
Embi\r
Zhetiqara\r
Komsomolets\r
Tobol\r
Qusmuryn\r
Shieli\r
Makhambet\r
Chapaev\r
Zhanibek\r
Aqsay\r
Esil\r
Derzhavinsk\r
Zhaltyr\r
Makinsk\r
Aqsu\r
Zholymbet\r
Erymentau\r
Saryshaghan\r
Qarazhal\r
Atasu\r
Kishkenekol\r
Tayynsha\r
Bulaevo\r
Ertis\r
Kachiry\r
Zaysan\r
Zyryanovsk\r
Ridder\r
Shar\r
Urzhar\r
Sarqan\r
Ushtobe\r
Shonzhy\r
Qapshaghay\r
Otar\r
Qomsheh\r
Kashan\r
Khomeini Shahr\r
Fasa\r
Gonbad-e Kavus\r
Gorgan\r
Amol\r
Sari\r
Semnan\r
Karaj\r
Behbehan\r
Dezful\r
Khorramabad\r
Ilam\r
As Samawah\r
An Nasiriyah\r
Al Amarah\r
Al Kut\r
Saveh\r
Arak\r
Fort Shevchenko\r
Zhangaozen\r
Mahabad\r
Khvoy\r
Maragheh\r
Qasr-e Shirin\r
Bijar\r
As Sulaymaniyah\r
Baqubah\r
Yazdan\r
Torbat-e Jam\r
Quchan\r
Chabahar\r
Abohar\r
Patiala\r
Bhilwara\r
Pali\r
Tonk\r
Sikar\r
Bikaner\r
Bharatpur\r
Alwar\r
Arys\r
Burylbaytal\r
Shu\r
Qulan\r
Oytal\r
Qaratau\r
Fatehpur\r
Faizabad\r
Bahraich\r
Mirzapur\r
Jhansi\r
Shahjahanpur\r
Rampur\r
Bareilly\r
Etawah\r
Dehra Dun\r
Haora\r
Alipur Duar\r
Haldia\r
Bhatpara\r
Medinipur\r
Siliguri\r
Purnia\r
Muzaffarpur\r
Aurangabad\r
Bilaspur\r
Burhanpur\r
Ujjain\r
Ratlam\r
Sagar\r
Vellore\r
Tiruvannamalai\r
Rajapalaiyam\r
Cuddalore\r
Karur\r
Kanchipuram\r
Tirunelveli\r
Nagercoil\r
Thanjavur\r
Kumbakonam\r
Valparai\r
Tiruppur\r
Daman\r
Navsari\r
Bhuj\r
Bhavnagar\r
Gandhinagar\r
Itanagar\r
Aizawl\r
Agartala\r
Owando\r
Makoua\r
Sibiti\r
Mossendjo\r
Loubomo\r
Gamboma\r
Djambala\r
Svendborg\r
Odense\r
Esbjerg\r
Frederikshavn\r
Aalborg\r
Ferkessedougou\r
Kerouane\r
Siguiri\r
Mamou\r
Kamsar\r
Fria\r
Odienne\r
Macenta\r
Yomou\r
Faranah\r
Kissidougou\r
Man\r
Seguela\r
Gagnoa\r
Soubre\r
San-Pedro\r
Sassandra\r
Bondoukou\r
Agboville\r
Dimbokro\r
Grand Bassam\r
Dabou\r
Guiglo\r
Abengourou\r
Ar Rutbah\r
Al Fallujah\r
Al Hillah\r
Pointe-a-Pitre\r
Basse-terre\r
St.-Benoit\r
Manacapuru\r
Maues\r
Pedreiras\r
Codo\r
Coroata\r
Chapadinha\r
Pinheiro\r
Barra do Corda\r
Viana\r
Colinas\r
Viseu\r
Capitao Poco\r
Castanhal\r
Salinopolis\r
Alenquer\r
Oriximina\r
Xinguara\r
Jacunda\r
Uruara\r
Altamira\r
Paragominas\r
Cameta\r
Rolim de Moura\r
Ariquemes\r
Abuna\r
Tocantinopolis\r
Gurupi\r
Aquidauana\r
Paranaiba\r
Sete Lagoas\r
Divinopolis\r
Ipatinga\r
Araxa\r
Lavras\r
Uba\r
Campo Belo\r
Ponte Nova\r
Curvelo\r
Paracatu\r
Bocaiuva\r
Aracuai\r
Janauba\r
Juina\r
Barra do Garcas\r
Pontes e Lacerda\r
Barra do Bugres\r
Rondonopolis\r
Uruguaiana\r
Sao Borja\r
Novo Hamburgo\r
Rio Grande\r
Camaqua\r
Bento Goncalves\r
Vacaria\r
Ijui\r
Santa Rosa\r
Maringa\r
Cascavel\r
Campo Murao\r
Foz do Iguacu\r
Sao Francisco do Sul\r
Porto Uniao\r
Itajai\r
Imbituba\r
Lajes\r
Granja\r
Crato\r
Itapipoca\r
Paracuru\r
Acarau\r
Taua\r
Crateus\r
Baturite\r
Ipu\r
Floriano\r
Piripiri\r
Penedo\r
Itabuna\r
Itamaraju\r
Guanambi\r
Porto Seguro\r
Valenca\r
Serrinha\r
Tucano\r
Senhor do Bonfim\r
Remanso\r
Itambe\r
Bom Jesus da Lapa\r
Itaberaba\r
Sao Mateus\r
Patos\r
Volta Redonda\r
Petropolis\r
Nova Cruz\r
Caico\r
Acu\r
Estancia\r
Steinbach\r
Nelson House\r
Shamattawa\r
Oxford House\r
Yorkton\r
Swift Current\r
Biggar\r
Kindersley\r
Meadow Lake\r
Hudson Bay\r
Lethbridge\r
Brooks\r
Lake Louise\r
Athabasca\r
Fort Chipewyan\r
Bella Bella\r
Sandspit\r
Campbell River\r
Port Hardy\r
Nanaimo\r
Quesnel\r
Abbotsford\r
Dawson Creek\r
Penticton\r
Nelson\r
Lillooet\r
Powell River\r
Revelstoke\r
Burns Lake\r
Dease Lake\r
Coral Harbour\r
Baker Lake\r
Norman Wells\r
Fort McPherson\r
Burwash Landing\r
Caracarai\r
Porto Santana\r
Orangeville\r
Little Current\r
Chapleau\r
Wawa\r
Hearst\r
Marathon\r
Sioux Lookout\r
Red Lake\r
Deer Lake\r
Cat Lake\r
Cornwall\r
Kingston\r
Barrie\r
Parry Sound\r
Wiarton\r
Cobalt\r
Cochrane\r
Nipigon\r
Atikokan\r
Rimouski\r
Saint-Georges\r
Victoriaville\r
Chevery\r
Mistassini\r
Kangirsuk\r
Shawinigan\r
Matagami\r
Mont-Laurier\r
Pembroke\r
Radisson\r
Saint John\r
Edmundston\r
Shelburne\r
Antigonish\r
Windsor\r
Digby\r
Stephenville\r
Argentia\r
St. Anthony\r
Channel-Port aux Basques\r
Buchans\r
Trout River\r
Churchill Falls\r
Forteau\r
Bafang\r
Foumban\r
Bafoussam\r
Kumba\r
Eyumojok\r
Limbe\r
Nola\r
Kribi\r
Sibut\r
Bossangoa\r
Birao\r
Cacak\r
Nis\r
Ouadda\r
Bangassou\r
Novi Sad\r
Ghanzi\r
Villa O'Higgins\r
Rodeo\r
Las Plumas\r
Gastre\r
Telsen\r
Malargue\r
Tunuyan\r
La Paz\r
Chos Malal\r
Las Lajas\r
Aiquile\r
Padilla\r
Camargo\r
Reyes\r
San Borja\r
Magdalena\r
San Ramon\r
Rio Verde\r
Pires do Rio\r
Anapolis\r
Goianesia\r
Niquelandia\r
Itumbiara\r
Jatai\r
Mineiros\r
Formosa\r
Zarate\r
Carhue\r
Darregueira\r
Juarez\r
Mar de Ajo\r
Lobos\r
Chascomus\r
Junin\r
La Plata\r
Pergamino\r
Lujan\r
Azul\r
Villalonga\r
Victorica\r
General Pico\r
San Antonio Oeste\r
Sierra Colorado\r
Mercedes\r
Rio Tercero\r
Belen\r
Rinconada\r
San Pedro\r
Libertador General San Martin\r
Chilecito\r
Chamical\r
Los Blancos\r
Cafayate\r
Cerrillos\r
San Antonio de los Cobres\r
Anatuya\r
Frias\r
Monte Quemado\r
Juan Jose Castelli\r
Charata\r
Las Lomitas\r
Mercedes\r
Concordia\r
Sunchales\r
San Justo\r
Vera\r
Reconquista\r
Venado Tuerto\r
Sao Jose do Rio Preto\r
Limeira\r
Taubate\r
Jau\r
Assis\r
Itapeva\r
Botucatu\r
Novo Horizonte\r
Andradina\r
Fernandopolis\r
Barreiros\r
Salgueiro\r
Goiana\r
Timbauba\r
Belize City\r
Orange Walk\r
Punta Gorda\r
Bossembele\r
Nkongsamba\r
Edea\r
Wum\r
Kumbo\r
Bafia\r
Mbalmayo\r
Eseka\r
Bertoua\r
Abong Mbang\r
Batouri\r
Belabo\r
Meiganga\r
Ngaoundere\r
Tibati\r
Kontcha\r
Guider\r
Mbe\r
Durres\r
Shkoder\r
Brugge\r
Namur\r
Charleroi\r
Shirvan\r
Goycay\r
Lankaran\r
Saki\r
Stepanakert\r
Kapan\r
Balkh\r
Meymaneh\r
Andkhvoy\r
Qalat\r
Ghazni\r
Feyzabad\r
Kondoz\r
Jalalabad\r
Charikar\r
Sisophon\r
Krong Koh Kong\r
Pursat\r
Kampong Cham\r
Kompong Chhnang\r
Kampot\r
Takeo\r
Mymensingh\r
Jamalpur\r
Narayanganj\r
Lucapa\r
Capenda-Camulemba\r
Saurimo\r
Muconda\r
Cacolo\r
Caxito\r
Camabatela\r
Ndalatando\r
Quibala\r
Calulo\r
Waku Kungo\r
Songo\r
Mbanza-Congo\r
Nzeto\r
Soyo\r
Cabinda\r
Calucinga\r
Camacupa\r
Cubal\r
Mavinga\r
Cuito Caunavale\r
Luiana\r
Ondjiva\r
Chitado\r
Chibemba\r
Chibia\r
Quipungo\r
Luau\r
Cangamba\r
Lumbala Nguimbo\r
Cazombo\r
Puerto Heath\r
Charana\r
Puerto Acosta\r
Apolo\r
Coroico\r
Coro Coro\r
Sabaya\r
Challapata\r
Llica\r
Potosi\r
Villazon\r
Tupiza\r
Montero\r
Piso Firme\r
Robore\r
Puerto Quijarro\r
San Ignacio\r
Ascension\r
San Javier\r
San Rafael\r
Vallegrande\r
Puerto Suarez\r
Charagua\r
Villamontes\r
Bermejo\r
Timimoun\r
Sidi bel Abbes\r
Tlimcen\r
Beni Ounif\r
Abadla\r
Sefra\r
Skikda\r
Kandi\r
Ouidah\r
Abomey\r
Natitingou\r
Djougou\r
Djanet\r
I-n-Amenas\r
In Amguel\r
El Bayadh\r
El Oued\r
Hassi Messaoud\r
Chlef\r
Mascara\r
Mostaganem\r
Saida\r
Tiarat\r
Bejaia\r
Blida\r
Bouira\r
Medea\r
Souk Ahras\r
Tebessa\r
Mostar\r
Khaskovo\r
Stara Zagora\r
Pleven\r
Turnovo\r
Kyustendil\r
Dobrich\r
Varna\r
Ruse\r
Graz\r
Klagenfurt\r
Linz\r
Passau\r
Salzburg\r
Innsbruck\r
Pinsk\r
Mazyr\r
Mahilyow\r
Babruysk\r
Orsha\r
Lida\r
Hrodna\r
Barysaw\r
Naxcivan\r
Jashore\r
Barishal\r
Comilla\r
Lokhwabe\r
Lehututu\r
Tshabong\r
Tsau\r
Nokaneng\r
Mohembo\r
Maun\r
Kasane\r
Nata\r
Mopipi\r
Palapye\r
Bururi\r
Muyinga\r
Lobatse\r
Kanye\r
Pine Creek\r
Adelaide River\r
McMinns Lagoon\r
Newcastle Waters\r
Ravensthorpe\r
Wagin\r
Roebourne\r
Pannawonica\r
Tom Price\r
Kalbarri\r
Mount Magnet\r
Morawa\r
Port Denison\r
Merredin\r
Mount Barker\r
Katanning\r
Narrogin\r
Gingin\r
Bunbury\r
Kwinana\r
Southern Cross\r
Kaltukatjara\r
Queanbeyan\r
Tweed Heads\r
Ivanhoe\r
Wilcannia\r
Merimbula\r
Echuca\r
Deniliquin\r
Nowra\r
Ulladulla\r
Batemans Bay\r
Cooma\r
Tumut\r
Leeton\r
Young\r
Cowra\r
Forbes\r
Goulburn\r
Kiama\r
Katoomba\r
Richmond\r
Lithgow\r
Parkes\r
Bathurst\r
Maitland\r
Singleton\r
Mudgee\r
Muswellbrook\r
Taree\r
Kempsey\r
Gunnedah\r
Coffs Harbour\r
Narrabri\r
Inverell\r
Yamba\r
Ballina\r
Wagga Wagga\r
Scone\r
Byron Bay\r
Berri\r
Peterborough\r
Wallaroo\r
Clare\r
Meningie\r
Kingston South East\r
Bordertown\r
Penola\r
Kingoonya\r
Kimba\r
Streaky Bay\r
Cowell\r
Tumby Bay\r
Andamooka\r
Woomera\r
Port Pirie\r
Gawler\r
Murray Bridge\r
Victor Harbor\r
Hamilton\r
Ouyen\r
Colac\r
Stawell\r
Horsham\r
Ararat\r
Maryborough\r
Bairnsdale\r
Sale\r
Traralgon\r
Wonthaggi\r
Cranbourne\r
Ballarat\r
Melton\r
Seymour\r
Shepparton\r
Cobram\r
Swan Hill\r
Sunbury\r
Proserpine\r
Theodore\r
Eidsvold\r
Barcaldine\r
Winton\r
Longreach\r
Caboolture\r
Warwick\r
Kingaroy\r
Dalby\r
Bongaree\r
Gympie\r
Ingham\r
Birdsville\r
Bedourie\r
Boulia\r
Richmond\r
Burketown\r
Hervey Bay\r
Biloela\r
Yeppoon\r
Emerald\r
Moranbah\r
Charters Towers\r
Ayr\r
Atherton\r
Port Douglas\r
Smithton\r
Scottsdale\r
Bicheno\r
Oatlands\r
Queenstown\r
Kingston\r
Koudougou\r
Ouahigouya\r
Kaya\r
Tenkodogo\r
Banfora\r
Tuzla\r
Prijedor\r
Banja Luka\r
Pabna\r
Nawabganj\r
Saidpur\r
Myingyan\r
Letpadan\r
Taungoo\r
Thongwa\r
Mudon\r
Ye\r
Mawlamyine\r
Kyaukphyu\r
Wakema\r
Labutta\r
Phyarpon\r
Yandoon\r
Hinthada\r
Pathein\r
Allanmyo\r
Yaynangyoung\r
Chauk\r
Pakokku\r
Namtu\r
Dawei\r
Shwebo\r
Gitega\r
Gardiz\r
Lemosos\r
Pokhara\r
Puch'on\r
Songnam\r
Goyang\r
Capitol Hill\r
Christiansted\r
Ponce\r
Mayaguez\r
Grytviken\r
Fox Bay\r
George Town\r
Grand Turk\r
Douglas\r
Neiafu\r
Arrecife\r
Boorama\r
Burco\r
Maydh\r
San Marino\r
Koror\r
Willemstad\r
Oranjestad\r
Curepipe\r
Vaduz\r
Nablus\r
Dzaoudzi\r
La Romana\r
Mindelo\r
Trepassey\r
Capitan Arturo Prat Station\r
Marambio Base\r
Zucchelli Station\r
Rothera Station\r
Palmer Station\r
Base Presidente Montalva\r
Carlini Base\r
King Sejong Station\r
Great Wall Station\r
Escudero Base\r
Elephant Island\r
Scott Base\r
McMurdo Station\r
Zhongshan Station\r
Vostok\r
Peter I Island\r
Mirny Station\r
Mawson Station\r
Davis Station\r
Concordia Research Station\r
Casey Station\r
AmundseniScott South Pole Station\r
Wasa Station\r
Troll Station\r
Svea Station\r
Novolazarevskaya Station\r
Neumayer Station III\r
Maitri Station\r
Halley Station\r
Belgrano II Base\r
Sobral Base\r
Aboa Station\r
San Martin Base\r
Gen. O'Higgins Base\r
Esperanza Station\r
Orcadas Station\r
Signy Research Station\r
Kullorsuaq\r
Tasiusaq\r
Kailua-Kona\r
Dumont d'Urville Station\r
Showa Station\r
Changhua\r
Chiayi\r
Hsinchu\r
Miaoli\r
Pingtung\r
Upper Hutt\r
Masterton\r
Levin\r
Waitakere\r
North Shore\r
Whakatane\r
Ashburton\r
Kaiapoi\r
New Plymouth\r
Westport\r
Hokitika\r
Oamaru\r
San Jose de Mayo\r
Rocha\r
Butte\r
Grand Forks\r
Pocatello\r
Tacoma\r
Yuma\r
Prescott\r
Long Beach\r
Grand Junction\r
Ely\r
Carson City\r
Carlsbad\r
Alamogordo\r
Medford\r
Klamath Falls\r
St. George\r
Provo\r
Laramie\r
Little Rock\r
Wichita\r
Jefferson City\r
Rapid City\r
Lafayette\r
Galveston\r
Freeport\r
Victoria\r
Odessa\r
Wichita Falls\r
Waco\r
Lubbock\r
San Fernando de Apure\r
Barquisimeto\r
Hartford\r
Providence\r
Birmingham\r
Mobile\r
Pensacola\r
St. Petersburg\r
Biloxi\r
Springfield\r
Frankfort\r
Greensboro\r
Dayton\r
Virginia Beach\r
Madison\r
Green Bay\r
Trenton\r
Maturin\r
Cumana\r
Lansing\r
Cadiz\r
Granada\r
Gibraltar\r
Gambell\r
Palmer\r
Seward\r
Jonkoping\r
Ornskoldsvik\r
Zaporizhzhya\r
Muynoq\r
Termiz\r
Fargona\r
Namangan\r
Khorugh\r
Khujand\r
Khon Kaen\r
Thai Nguyen\r
Thanh Hoa\r
Nam Dinh\r
Vinh\r
Dong Hoi\r
Lobamba\r
La Ceiba\r
San Pedro Sula\r
Linden\r
Hofn\r
Murcia\r
Ceuta\r
La Coruna\r
Ourense\r
Cap-Haitien\r
Edinburgh\r
Newcastle\r
Liverpool\r
Cardiff\r
Adapazari\r
Trabzon\r
Galle\r
Suwon\r
Wick\r
Leeds\r
Sanliurfa\r
Kasese\r
Pamplona\r
Svolvaer\r
Mo i Rana\r
Narvik\r
Bodo\r
Chiclayo\r
Juliaca\r
Cerro de Pasco\r
Tarapoto\r
Ayacucho\r
Callao\r
Concepcion\r
Villarrica\r
Puerto Cabezas\r
Leon\r
Setubal\r
Porto\r
Al Qunfudhah\r
Longyearbyen\r
Rotterdam\r
Luxembourg\r
Haugesund\r
Stavanger\r
Skien\r
Namsos\r
Liepaga\r
Alta\r
Vadso\r
Al Hufuf\r
Chaman\r
Turbat\r
Faisalabad\r
Rawalpindi\r
Bahawalpur\r
Mirput Khas\r
Sukkur\r
Karakol\r
Saidu\r
Johor Bahru\r
Kelang\r
Benoni\r
Vereeniging\r
Colon\r
Balboa\r
Kolpashevo\r
Omolon\r
Pevek\r
Umba\r
Kovda\r
Velikiy Novgorod\r
Velikiye Luki\r
Belomorsk\r
Kem\r
Krasino\r
Matochkin Shar\r
Severodvinsk\r
Kursk\r
Tula\r
Tambov\r
Sterlitamak\r
Kurgan\r
Indiga\r
Shoyna\r
Novy Port\r
Salekhard\r
Gyda\r
Tazovskiy\r
Novy Urengoy\r
Nadym\r
Noyabrsk\r
Syktyvkar\r
Ukhta\r
Serov\r
Cheboksary\r
Orsk\r
Balakovo\r
Igrim\r
Nyagan\r
Khanty Mansiysk\r
Nizhenvartovsk\r
Numto\r
Tara\r
Tobolsk\r
Rubtsovsk\r
Gorno Altaysk\r
Prokopyevsk\r
Salalah\r
Makhachkala\r
Suhar\r
As Sib\r
Pohang\r
Ulsan\r
Daegu\r
Legazpi\r
Tuguegarao\r
Vigan\r
Tura\r
Noginsk\r
Yerema\r
Tayshet\r
Usolye Sibirskoye\r
Slyudyanka\r
Cheremkhovo\r
Zima\r
Tulun\r
Nizhneudinsk\r
Ust Kut\r
Bodaybo\r
Komsa\r
Kansk\r
Achinsk\r
Yeniseysk\r
Lesosibirsk\r
Turukhansk\r
Vorontsovo\r
Starorybnoye\r
Mikhaylova\r
Dudinka\r
Teli\r
Novyy Uoyin\r
Bagdarin\r
Severobaykalsk\r
Kyakhta\r
Svobodnyy\r
Zeya\r
Magdagachi\r
Shimanovsk\r
Skovorodino\r
Tynda\r
Olovyannaya\r
Mogocha\r
Krasnokamensk\r
Borzya\r
Khilok\r
Nakhodka\r
Ussuriysk\r
Lesozavodsk\r
Kavache\r
Verkhoyansk\r
Cherskiy\r
Srednekolymsk\r
Zyryanka\r
Eldikan\r
Chagda\r
Khandyga\r
Ust Maya\r
Neryungri\r
Chernyshevskiy\r
Terbyas\r
Vilyuysk\r
Sangar\r
Menkere\r
Saskylakh\r
Govorovo\r
Sagastyr\r
Ust Olensk\r
Suntar\r
Olenek\r
Udachnyy\r
Birobidzhan\r
Khakhar\r
De Kastri\r
Chumikan\r
Komsomolsk na Amure\r
Ayan\r
Nikolayevsk na Amure\r
Sovetskaya Gavan\r
Evensk\r
Palatka\r
Omsukchan\r
Susuman\r
Nogliki\r
Aleksandrovsk Sakhalinskiy\r
Korsakov\r
Ensenada\r
Saltillo\r
Ciudad Juarez\r
Delicias\r
Durango\r
Los Mochis\r
Ciudad Victoria\r
Aguascalientes\r
Manzanillo\r
Tehuantepec\r
Villahermosa\r
Cuernavaca\r
Queretaro\r
Tapachula\r
Chetumal\r
Progreso\r
Savannakhet\r
Buyant-Uhaa\r
Nampo\r
Chongjin\r
Kimchaek\r
Hamhung\r
Ondorhaan\r
Bayankhongor\r
Uliastay\r
Altay\r
Moron\r
Ulaangom\r
Bulgan\r
Mandalgovi\r
Darhan\r
Dzuunharaa\r
Arvayheer\r
Baruun Urt\r
Manily\r
Oktyabrskiy\r
Klyuchi\r
Ust Kamchatsk\r
Cork\r
Sassari\r
Turin\r
Jyekundo\r
Liuzhou\r
Xingyi\r
Anshun\r
Zunyi\r
Wanzhou\r
Huaibei\r
Wuhu\r
Luan\r
Bengbu\r
Anqing\r
Foshan\r
Bontang\r
Denpasar\r
Noumea\r
Portoviejo\r
Bello\r
Monteria\r
Bucaramanga\r
Pinar del Rio\r
Camaguey\r
Guantanamo\r
Holguin\r
Montego Bay\r
Ibague\r
Popayan\r
Santa Marta\r
Cucuta\r
Villavicencio\r
Santa Clara\r
Torshavn\r
El Giza\r
Stuttgart\r
Bremen\r
Nurnberg\r
Nagchu\r
Nyingchi\r
Chamdo\r
Korla\r
Kuqa\r
Tacheng\r
Shihezi\r
Karamay\r
Aksu\r
Sanya\r
Haikou\r
Hanzhong\r
Baoji\r
Tongchuan\r
Linfen\r
Yuci\r
Datong\r
Jianmen\r
Yichang\r
Xiantao\r
Macheng\r
Huangshi\r
Zhuzhou\r
Yongzhou\r
Yiyang\r
Changde\r
Shaoyang\r
Leshan\r
Panzhihua\r
Fulin\r
Guangyuan\r
Luzhou\r
Yibin\r
Zhaotang\r
Lijiang\r
Yuxi\r
Dali\r
Qinhuangdao\r
Langfang\r
Zhangjiakou\r
Tangshan\r
Anyang\r
Jiaozuo\r
Kaifeng\r
Shangqiu\r
Pingdingshan\r
Xinyang\r
Xinxiang\r
Luoyang\r
Liaoyang\r
Dandong\r
Yingkow\r
Jinzhou\r
Fuxin\r
Benxi\r
Fushun\r
Jining\r
Weifang\r
Taian\r
Heze\r
Laiyang\r
Xinyu\r
Ganzhou\r
Jiujiang\r
Changzhou\r
Zhenjiang\r
Nantong\r
Jiaxing\r
Huzhou\r
Shaoxing\r
Jinhua\r
Liaoyuan\r
Tumen\r
Siping\r
Baicheng\r
Kagoshima\r
Matsuyama\r
Wuhai\r
Erenhot\r
Jining\r
Arxan\r
Manzhouli\r
Xilinhot\r
Heihe\r
Qitaihe\r
Yichun\r
Hegang\r
Nenjiang\r
Nehe\r
Mudangiang\r
Kanazawa\r
Muroran\r
Asahikawa\r
Kobe\r
Yokohama\r
Akita\r
Aomori\r
Hirosaki\r
Hachinohe\r
Fukushima\r
Morioka\r
Niigata\r
Sorong\r
Puerto Barrios\r
Kakinada\r
Warangal\r
Brahmapur\r
Vijayapura\r
Bhiwandi\r
Latur\r
Ahmednagar\r
Chandrapur\r
Amravati\r
Dhule\r
Dibrugarh\r
Imphal\r
Labasa\r
Rennes\r
Nice\r
Toulouse\r
Limoges\r
Lille\r
Strasbourg\r
Puerto Aisen\r
Puerto Natales\r
Puerto Williams\r
Temuco\r
Kulusuk\r
Paamiut\r
Ittoqqortoormiit\r
Timmiarmiut\r
Qaqortoq\r
Kangerlussuaq\r
Nord\r
Qeqertasuaq\r
Nuussuaq\r
Ilulissat\r
Patra\r
Batumi\r
Irbil\r
Kemijarvi\r
Kokkola\r
Lahti\r
Joensuu\r
Turku\r
Khromtau\r
Arqalyq\r
Oostanay\r
Baykonur\r
Balyqshy\r
Atbasar\r
Kokshetau\r
Temirtau\r
Zhezqazghan\r
Qarqaraly\r
Balqash\r
Petropavlovsk\r
Ayakoz\r
Taldyqorghan\r
Kashmar\r
Bam\r
Kerman\r
Udaipur\r
Turkistan\r
Gorakhpur\r
Barddhaman\r
Krishnanagar\r
Gaya\r
Porbandar\r
Paysandu\r
Salto\r
Duluth\r
Bemidji\r
Havre\r
Kalispell\r
Idaho Falls\r
Lewiston\r
Yakima\r
Wenatchee\r
Douglas\r
Bakersfield\r
Oakland\r
Lancaster\r
Chico\r
Monterey\r
Salinas\r
Los Alamos\r
Eugene\r
Coos Bay\r
Bend\r
Cody\r
Cedar Rapids\r
Springfield\r
Lincoln\r
Alexandria\r
Abilene\r
Brownsville\r
Tyler\r
Coro\r
Punto Fijo\r
Concord\r
Huntsville\r
Key West\r
West Palm Beach\r
Sarasota\r
Daytona Beach\r
Gainesville\r
Ft. Myers\r
Brunswick\r
Augusta\r
Vicksburg\r
Myrtle Beach\r
Charleston\r
Peoria\r
Evansville\r
Louisville\r
Lexington\r
Charlotte\r
Youngstown\r
Canton\r
Toledo\r
Columbus\r
Chattanooga\r
Charlottesville\r
Lynchburg\r
Wausau\r
Albany\r
Ithaca\r
Harrisburg\r
La Esmeralda\r
Ciudad Bolivar\r
El Dorado\r
Maracay\r
Bangor\r
Portland\r
Saginaw\r
Sfax\r
Sadah\r
Al Hudaydah\r
Ketchikan\r
Unalaska\r
Togiak\r
Red Devil\r
Hooper Bay\r
Wainwright\r
Galena\r
Kaktovik\r
Skagway\r
Cordova\r
Kenai\r
Fort Yukon\r
Yalta\r
Chernobyl\r
Sumy\r
Mariupol\r
Sayhut\r
Al Mukalla\r
Dasoguz\r
Urgentch\r
Phuket\r
Play Ku\r
Nha Trang\r
Cam Ranh\r
Qui Nhon\r
Hue\r
Bien Hoa\r
Can Tho\r
Mansa\r
Mpika\r
Mbala\r
Luanshya\r
Ndola\r
Zambezi\r
Kafue\r
Mazabuka\r
Hwange\r
Gweru\r
Mutare\r
Kadoma\r
Bacabal\r
Braganca\r
Obidos\r
Guajara-Miram\r
Porto Nacional\r
Dourados\r
Governador Valadares\r
Pirapora\r
Juiz de Fora\r
Santa Maria\r
Passo Fundo\r
Xapeco\r
Joinville\r
Juazeiro do Norte\r
Nova Vicosa\r
Alagoinhas\r
Juazeiro\r
Vitoria\r
Joao Pessoa\r
Campina Grande\r
Nova Friburgo\r
Brochet\r
Lynn Lake\r
Gillam\r
North Battleford\r
Prince Albert\r
Courtenay\r
Kelowna\r
Pangnirtung\r
Holman\r
Mabaruma\r
New Amsterdam\r
Dryden\r
Attawapiskat\r
Hamilton\r
Windsor\r
Trois Rivieres\r
Sept-Iles\r
Corner Brook\r
Isafjordur\r
Akureyri\r
Keflavik\r
Esquel\r
Zapala\r
Cochabamba\r
Olavarria\r
Tandil\r
Viedma\r
San Luis\r
Rio Cuarto\r
San Salvador de Jujuy\r
San Ramon de la Nueva Oran\r
Goya\r
Aracatuba\r
Antwerpen\r
Bamian\r
Baghlan\r
Oruro\r
Camiri\r
Eskisehir\r
Antalya\r
Kayseri\r
Homyel\r
Tennant Creek\r
Yulara\r
Erldunda\r
Norseman\r
Halls Creek\r
Kununurra\r
Derby\r
Onslow\r
Exmouth\r
Carnarvon\r
Newman\r
Meekatharra\r
Three Springs\r
Manjimup\r
Northam\r
Esperance\r
Leonara\r
Laverton\r
Wyndham\r
Albury\r
Forster-Tuncurry\r
Port Macquarie\r
Tamworth\r
Grafton\r
Moree\r
Goondiwindi\r
Lismore\r
Wollongong\r
Ceduna\r
Mount Gambier\r
Port Augusta\r
Warrnambool\r
Mildura\r
Geelong\r
Camooweal\r
Quilpie\r
Charleville\r
Hughenden\r
Caloundra\r
Roma\r
Toowoomba\r
Georgetown\r
Thargomindah\r
Weipa\r
Karumba\r
Cloncurry\r
Maryborough\r
Bundaberg\r
Gladstone\r
Bowen\r
Innisfail\r
Mackay\r
Burnie\r
Launceston\r
Lerwick\r
Gaziantep\r
Rangpur\r
Bago\r
Pyu\r
Pyay\r
Magway\r
Myitkyina\r
Monywa\r
Valladolid\r
Dosso\r
Hims\r
Aweil\r
Tokar\r
Linkoping\r
Ostersund\r
Kiruna\r
Umea\r
Uppsala\r
Cluj-Napoca\r
Nakhon Si Thammarat\r
Songkhla\r
Hat Yai\r
Nakhon Sawan\r
Ubon Ratchathani\r
Paita\r
Talara\r
Tumbes\r
Puerto Maldonado\r
Ilo\r
Moquegua\r
Huaraz\r
Cajamarca\r
Huanuco\r
Pacasmayo\r
Salaverry\r
Gueppi\r
Contamana\r
Huancavelica\r
Pisco\r
Nasca\r
Filadelfia\r
Bluefields\r
Melilla\r
Funchal\r
Bo\r
Ziguinchor\r
Arlit\r
Djado\r
Palma\r
Al Wajh\r
Rumbek\r
Yambio\r
Bor\r
Medani\r
Gedaref\r
EdDamer\r
Atbara\r
Wadi Halfa\r
Merowe\r
Kosti\r
Sennar\r
El Fasher\r
Kadugli\r
Abha\r
Jizan\r
Nimule\r
Molde\r
Lillehammer\r
Kirkenes\r
As Sulayyil\r
De Aar\r
Alexander Bay\r
Kimberley\r
Oudtshoorn\r
Vanhynsdorp\r
Saldanha\r
Mossel Bay\r
Chimoio\r
Lichinga\r
Angoche\r
Mocambique\r
Vryburg\r
Rustenburg\r
Mmabatho\r
Klerksdorp\r
Kroonstad\r
Polokwane\r
Thohoyandou\r
Musina\r
Vryheid\r
Pietermaritzburg\r
Wewak\r
Madang\r
Kavieng\r
Puerto Armuelles\r
Tangier\r
Agadir\r
Inhambane\r
Umtata\r
Graaff Reinet\r
Bhisho\r
Baydhabo\r
Marka\r
Provideniya\r
Uelen\r
Kandalaksha\r
Vyborg\r
Kondopoga\r
Rusanovo\r
Mezen\r
Velsk\r
Kotlas\r
Onega\r
Ivanovo\r
Kostroma\r
Velikiy Ustyug\r
Lipetsk\r
Orel\r
Volgodonsk\r
Belgorod\r
Novorossiysk\r
Vladimir\r
Birsk\r
Zlatoust\r
Amderma\r
Naryan Mar\r
Inta\r
Usinsk\r
Pechora\r
Pervouralsk\r
Izhevsk\r
Akhtubinsk\r
Elista\r
Krasnoarmeysk\r
Nizwa\r
Sur\r
Mereeg\r
Beledweyne\r
Boosaaso\r
Bandarbeyla\r
Gaalkacyo\r
Eyl\r
Garoowe\r
Anuradhapura\r
Jaffna\r
Bacolod\r
Roxas\r
Puerto Princesa\r
Naga\r
Angeles\r
Batangas\r
Cotabato\r
Calbayog\r
Cagayan de Oro\r
Jamaame\r
Kismaayo\r
Cabo San Lucas\r
Monclova\r
Ometepec\r
Cozumel\r
Saint-Louis\r
Tidjikdja\r
Ilorin\r
Minna\r
Zaria\r
Jos\r
Yola\r
Lodz\r
Berezniki\r
Keetmanshoop\r
Maltahohe\r
Swakopmund\r
Ongwediva\r
Rundu\r
Tsumeb\r
Tabora\r
Lindi\r
Songea\r
Tanga\r
Zaragoza\r
Goteborg\r
Goulimine\r
Smara\r
Ad Dakhla\r
Babanusa\r
Sibolga\r
Pematangsiantar\r
Pekanbaru\r
Manado\r
Yogyakarta\r
Kendari\r
Palu\r
Nabire\r
Merauke\r
Limerick\r
Greenville\r
Buchanan\r
Robertsport\r
Berberati\r
Genoa\r
Bria\r
Marsabit\r
Moyale\r
Nakuru\r
Daugavpils\r
Lhokseumawe\r
Taiping\r
Ipoh\r
Kota Baharu\r
Malacca\r
Kuantan\r
Xuanzhou\r
Zhuhai\r
Samarinda\r
Tawau\r
Sandakan\r
Kota Kinabalu\r
Sibu\r
Lamu\r
Malindi\r
Kisumu\r
Antsirabe\r
Antalaha\r
Andoany\r
Farafangana\r
Mananjary\r
Maintirano\r
Toamasina\r
Maroantsetra\r
Tolanaro\r
Morombe\r
Androka\r
Morondava\r
Cirebon\r
Tasikmalaya\r
Bogor\r
Bengkulu\r
Pontianak\r
Kotabumi\r
Lahat\r
Pangkalpinang\r
Jember\r
Martapura\r
Ruteng\r
Machala\r
Loja\r
Manta\r
Riobamba\r
San Juan\r
Tumaco\r
Lisala\r
Gemena\r
Fada\r
Faya Largeau\r
Mao\r
Bata\r
Biltine\r
Sarh\r
Am Timan\r
Siwa\r
El Minya\r
Kom Ombo\r
El Kharga\r
Hurghada\r
Buta\r
Watsa\r
Isiro\r
Bondo\r
Cologne\r
Tartu\r
Xianyang\r
Xiangyang\r
Suining\r
Lingyuan\r
Weihai\r
Yichun\r
Yancheng\r
Fuyang\r
Inongo\r
Tshikapa\r
Boma\r
Bukavu\r
Uvira\r
Kindu\r
Mwene-Ditu\r
Likasi\r
Manono\r
Kamina\r
Chiromo\r
Zomba\r
Jambi\r
Manokwari\r
Kourou\r
Kumasi\r
Sekondi\r
Oyem\r
Parnu\r
Nellore\r
Kurnool\r
Guntur\r
Tumakuru\r
Davangere\r
Ballari\r
Belagavi\r
Mayumba\r
Gamba\r
La Rochelle\r
Taoudenni\r
Araouane\r
Tessalit\r
Menaka\r
Tocopilla\r
Calama\r
Mejillones\r
Taltal\r
Vallenar\r
Chanaral\r
Ovalle\r
Chillan\r
Rancagua\r
Osorno\r
Ancud\r
Talca\r
Curico\r
Bir Mogrein\r
Rosso\r
Kiffa\r
Nara\r
Koulikoro\r
Mopti\r
Ouesso\r
Ghadamis\r
Kalamata\r
Hun\r
Birak\r
Ghat\r
Marzuq\r
Ajdabiya\r
Awjilah\r
Surt\r
Darnah\r
Tubruq\r
Iraklio\r
Sukhumi\r
Tarabulus\r
Debre Markos\r
Dese\r
Sodo\r
Arba Minch\r
Harar\r
Goba\r
Jima\r
Nazret\r
Nagele\r
Gode\r
Dolo Bay\r
Kemi\r
Oulu\r
Shalqar\r
Qazaly\r
Aral\r
Qulsary\r
Oral\r
Bandar-e Bushehr\r
Abadan\r
Ardabil\r
Qom\r
Qazvin\r
Beyneu\r
Aqtau\r
Kermanshah\r
Rasht\r
Birjand\r
Sabzewar\r
Zabol\r
Zahedan\r
Tuticorin\r
Dindigul\r
Aarhus\r
Korhogo\r
Labe\r
Boke\r
Kindia\r
Daloa\r
Mafetang\r
Cobija\r
Sena Madureira\r
Fonte Boa\r
Eirunepe\r
Manicore\r
Barcelos\r
Tonantins\r
Tefe\r
Coari\r
Sao Cabriel da Cachoeira\r
Novo Airao\r
Itacoatiara\r
Parintins\r
Natal\r
Crato\r
Imperatriz\r
Balsas\r
Breves\r
Jacareacanga\r
Tucurui\r
Itaituba\r
Conceicao do Araguaia\r
Abaetetuba\r
Principe da Beira\r
Araguaina\r
Palmas\r
Teofilo Otoni\r
Uberaba\r
Januaria\r
Santissima Trindade\r
Aripuana\r
Sinop\r
Jaguarao\r
Bage\r
Londrina\r
Criciuma\r
Aracati\r
Ico\r
Parnaiba\r
Picos\r
Arapiraca\r
Jequie\r
Ilheus\r
Canavieiras\r
Santa Maria da Vitoria\r
Irece\r
Xique-Xique\r
Linhares\r
Campos\r
Mossoro\r
Aracaju\r
Norway House\r
Flin Flon\r
Dauphin\r
The Pas\r
Uranium City\r
Moose Jaw\r
Jasper\r
Medicine Hat\r
Red Deer\r
Banff\r
Grand Prairie\r
Smithers\r
Kamloops\r
Williams Lake\r
Prince George\r
Fort Nelson\r
Pond Inlet\r
Cape Dorset\r
Kimmirut\r
Gjoa Haven\r
Grise Fiord\r
Alert\r
Ennadai\r
Rankin Inlet\r
Fort Resolution\r
Fort Simpson\r
Inuvik\r
Tuktoyaktuk\r
Watson Lake\r
Laranjal do Jari\r
Amapa\r
Vila Velha\r
Lansdowne House\r
Moosonee\r
Sudbury\r
Kenora\r
Gaspe\r
Mingan\r
Dolbeau\r
Val d'Or\r
Ivugivik\r
Inukjuak\r
Chicoutimi\r
Moncton\r
Fredericton\r
Bathurst\r
Yarmouth\r
Gander\r
Cartwright\r
Rigolet\r
Port Burwell\r
Bouar\r
Puerto San Julian\r
Perito Moreno\r
Rio Grande\r
Ushuaia\r
Sarmiento\r
San Rafael\r
Necochea\r
Rio Colorado\r
Catamarca\r
La Rioja\r
Santiago del Estero\r
Resistencia\r
Gualeguaychu\r
Santos\r
Bauru\r
Iguape\r
Franca\r
Garanhuns\r
Caruaru\r
Farah\r
Dundo\r
Ambriz\r
Dondo\r
Sumbe\r
Uige\r
Kuito\r
Lobito\r
Xangongo\r
Luena\r
Tombua\r
San Matias\r
San Jose\r
Adrar\r
Reggane\r
Bechar\r
Tindouf\r
Illizi\r
Arak\r
I-n-Salah\r
El Golea\r
Laghouat\r
Touggourt\r
Ouargla\r
Biskra\r
Djelfa\r
Setif\r
Batna\r
Burgas\r
Vitsyebsk\r
Molepolole\r
Myeik\r
Palikir\r
Majuro\r
Agana\r
Arecibo\r
Funafuti\r
Melekeok\r
Bir Lehlou\r
Monaco\r
Tarawa\r
Tasiilaq\r
Moroni\r
Macau\r
Andorra\r
Savissivik\r
Kangersuatsiaq\r
Uummannaq\r
Santa Cruz de Tenerife\r
Avarua\r
Santa Cruz\r
Hualien\r
New Taipei\r
Tainan\r
Taitung\r
Palmerston North\r
Whanganui\r
Hastings\r
Gisborne\r
Rotorua\r
Taupo\r
Tauranga\r
Timaru\r
Nelson\r
Whangarei\r
Queenstown\r
Invercargill\r
San Bernardino\r
Bridgeport\r
Rochester\r
Manchester\r
Gujranwala\r
Incheon\r
Benin City\r
Xiamen\r
Nanchong\r
Neijiang\r
Nanyang\r
Jinxi\r
Yantai\r
Zaozhuang\r
Suzhou\r
Xuzhou\r
Wuxi\r
Jilin\r
Chandigarh\r
Jammu\r
Sholapur\r
Aurangabad\r
Nasik\r
Dispur\r
Jullundur\r
Allahabad\r
Moradabad\r
Ghaziabad\r
Agra\r
Aligarh\r
Meerut\r
Dhanbad\r
Gwalior\r
Vadodara\r
Rajkot\r
Durazno\r
International Falls\r
St. Paul\r
Billings\r
Great Falls\r
Missoula\r
Minot\r
Fargo\r
Hilo\r
Olympia\r
Spokane\r
Vancouver\r
Flagstaff\r
Tucson\r
Santa Barbara\r
Fresno\r
Eureka\r
Colorado Springs\r
Reno\r
Elko\r
Albuquerque\r
Salem\r
Casper\r
Topeka\r
Kansas City\r
Tulsa\r
Sioux Falls\r
Shreveport\r
Baton Rouge\r
Ft. Worth\r
Corpus Christi\r
Austin\r
Amarillo\r
El Paso\r
Laredo\r
Merida\r
Burlington\r
Montgomery\r
Tallahassee\r
Orlando\r
Jacksonville\r
Savannah\r
Columbia\r
Indianapolis\r
Wilmington\r
Knoxville\r
Richmond\r
Charleston\r
Baltimore\r
Syracuse\r
Puerto Ayacucho\r
Port-of-Spain\r
Augusta\r
Sault Ste. Marie\r
Atakpame\r
Sousse\r
Taizz\r
Sitka\r
Lvov\r
Odessa\r
Zhytomyr\r
Dnipro\r
Donetsk\r
Kharkiv\r
Turkmenbasy\r
Bukhara\r
Nukus\r
Turkmenabat\r
Mary\r
Andijon\r
Haiphong\r
Da Nang\r
Kabwe\r
Mufulira\r
Kitwe\r
Livingstone\r
Chitungwiza\r
Douala\r
Birmingham\r
Belfast\r
Izmir\r
Bursa\r
Samsun\r
Konya\r
Adana\r
Gulu\r
Kigali\r
Cottica\r
Cordoba\r
Maradi\r
Tahoua\r
Constanta\r
Lulea\r
Sundsvall\r
Iasi\r
Surat Thani\r
Chiang Mai\r
Nakhon Ratchasima\r
Mbabane\r
Piura\r
Arequipa\r
Chimbote\r
Pucallpa\r
Iquitos\r
Huancayo\r
Ciudad del Este\r
Ponta Delgada\r
Vigo\r
Bilbao\r
Kaolack\r
Kaedi\r
Geneina\r
Medina\r
Tabuk\r
Juba\r
Malakal\r
Omdurman\r
El Obeid\r
The Hague\r
Kristiansand\r
Ljubljana\r
Bratislava\r
Hammerfest\r
Doha\r
Quetta\r
Larkana\r
Springbok\r
Upington\r
Worcester\r
George\r
Tete\r
Pemba\r
Nampula\r
Welkom\r
Xai-Xai\r
Goroka\r
Mt. Hagen\r
Rabaul\r
Lae\r
David\r
Oujda\r
Safi\r
Podgorica\r
Quelimane\r
East London\r
Middelburg\r
Naltchik\r
Stavropol\r
Ugolnye Kopi\r
Kaliningrad\r
Pskov\r
Bryansk\r
Smolensk\r
Petrozavodsk\r
Tver\r
Vologda\r
Yaroslavl\r
Rostov\r
Sochi\r
Krasnodar\r
Penza\r
Ryazan\r
Voronezh\r
Magnitogorsk\r
Chelyabinsk\r
Vorkuta\r
Kirov\r
Nizhny Tagil\r
Astrakhan\r
Orenburg\r
Saratov\r
Ulyanovsk\r
Omsk\r
Tyumen\r
Novokuznetsk\r
Kemerovo\r
Groznyy\r
Kandy\r
Sri Jawewardenepura Kotte\r
Daejeon\r
Gwangju\r
Busan\r
Zamboanga\r
Laoag\r
Baguio City\r
General Santos\r
Ust-Ulimsk\r
Angarsk\r
Abakan\r
Norilsk\r
Khatanga\r
Kyzyl\r
Ulan Ude\r
Blagoveshchensk\r
Bukachacha\r
Dalnegorsk\r
Ambarchik\r
Batagay\r
Chokurdakh\r
Ust Nera\r
Lensk\r
Aldan\r
Mirnyy\r
Zhigansk\r
Okhotsk\r
Khabarovsk\r
Okha\r
Yuzhno Sakhalinsk\r
Mexicali\r
La Paz\r
Torreon\r
Culiacan\r
Nogales\r
Hermosillo\r
Guaymas\r
San Luis Potosi\r
Matamoros\r
Nuevo Laredo\r
Colima\r
Campeche\r
Oaxaca\r
Leon\r
Maiduguri\r
Port Harcourt\r
Makurdi\r
Ibadan\r
Ogbomosho\r
Warri\r
Kaduna\r
Gdansk\r
Krakow\r
Dalandzadgad\r
Wonsan\r
Sinuiju\r
Dund-Us\r
Choybalsan\r
Luderitz\r
Walvis Bay\r
Mwanza\r
Morogoro\r
Dodoma\r
Arusha\r
Bern\r
Malmo\r
Laayoune\r
Ternate\r
Ambon\r
Raba\r
Jayapura\r
Florence\r
Catania\r
Pristina\r
Meru\r
Eldoret\r
Banda Aceh\r
George Town\r
Zhangye\r
Wuwei\r
Dunhuang\r
Tianshui\r
Dulan\r
Golmud\r
Yulin\r
Bose\r
Wuzhou\r
Liupanshui\r
Quanzhou\r
Hefei\r
Suzhou\r
Zhanjiang\r
Shaoguan\r
Balikpapan\r
Kuching\r
Antsiranana\r
Fianarantsoa\r
Mahajanga\r
Toliara\r
Surakarta\r
Bandar Lampung\r
Tanjungpandan\r
Malang\r
Kupang\r
Parepare\r
Cuenca\r
Santa Cruz\r
Puerto Limon\r
Santiago de Cuba\r
Santiago\r
Manizales\r
Pasto\r
Barranquilla\r
Roseau\r
Mbandaka\r
Moundou\r
Suez\r
Bur Said\r
El Faiyum\r
Aswan\r
Asyut\r
Kisangani\r
Assab\r
Djibouti\r
Dresden\r
Xigaze\r
Shache\r
Yining\r
Altay\r
Putrajaya\r
Shizuishan\r
Yulin\r
Ankang\r
Houma\r
Yueyang\r
Hengyang\r
Mianyang\r
Xichang\r
Baoshan\r
Gejiu\r
Shijiazhuang\r
Handan\r
Anshan\r
Dalian\r
Qingdao\r
Linyi\r
Huaiyin\r
Wenzhou\r
Ningbo\r
Fukuoka\r
Miyazaki\r
Naha\r
Kochi\r
Gorontalo\r
Tongliao\r
Hohhot\r
Chifeng\r
Ulanhot\r
Hailar\r
Jiamusi\r
Beian\r
Daqing\r
Jixi\r
Nagoya\r
Nagano\r
Kushiro\r
Hakodate\r
Kyoto\r
Sendai\r
Sakata\r
Bandundu\r
Kananga\r
Kasongo\r
Mbuji-Mayi\r
Kalemie\r
Butembo\r
Goma\r
Mzuzu\r
Blantyre\r
Quetzaltenango\r
Banjul\r
Faridabad\r
Srinagar\r
Vijayawada\r
Thiruvananthapuram\r
Kochi\r
Cuttack\r
Hubballi\r
Mangaluru\r
Mysuru\r
Kalaburagi\r
Kolhapur\r
Nanded\r
Akola\r
Guwahati\r
Kayes\r
Franceville\r
Bordeaux\r
Marseille\r
Le Havre\r
Gao\r
Coihaique\r
Arica\r
Copiapo\r
La Serena\r
Los Angeles\r
Narsarsuaq\r
Sisimiut\r
Upernavik\r
Qaanaaq\r
Nouadhibou\r
Kayes\r
Ayoun el Atrous\r
Segou\r
Skopje\r
Al Jawf\r
Tmassah\r
Misratah\r
Zuwarah\r
Kirkuk\r
Mosul\r
An Najaf\r
Bahir Dar\r
Mekele\r
Dire Dawa\r
Rovaniemi\r
Vaasa\r
Tampere\r
Aqtobe\r
Rudny\r
Qyzylorda\r
Atyrau\r
Ekibastuz\r
Pavlodar\r
Semey\r
Oskemen\r
Yazd\r
Ahvaz\r
Basra\r
Bandar-e-Abbas\r
Hamadan\r
Tabriz\r
Ludhiana\r
Kota\r
Jodhpur\r
Shymkent\r
Taraz\r
Lucknow\r
Saharanpur\r
Ranchi\r
Bhagalpur\r
Raipur\r
Jabalpur\r
Indore\r
Puducherry\r
Salem\r
Tiruchirappalli\r
Pointe-Noire\r
Kankan\r
Nzerekore\r
Bouake\r
St.-Denis\r
Rio Branco\r
Sao Luis\r
Porto Velho\r
Alvorada\r
Corumba\r
Belo Horizonte\r
Montes Claros\r
Uberlandia\r
Colider\r
Alta Floresta\r
Cuiaba\r
Pelotas\r
Caxias do Sul\r
Ponta Grossa\r
Teresina\r
Maceio\r
Vitoria da Conquista\r
Barreiras\r
Vila Velha\r
Natal\r
Thompson\r
Brandon\r
Fort Smith\r
Fort McMurray\r
Peace River\r
Fort St. John\r
Iqaluit\r
Cambridge Bay\r
Kugluktuk\r
Chesterfield Inlet\r
Arviat\r
Taloyoak\r
Igloolik\r
Dawson City\r
Timmins\r
North Bay\r
Kuujjuarapik\r
Kuujjuaq\r
Sydney\r
Labrador City\r
Ebolowa\r
Bambari\r
Venice\r
El Calafate\r
San Juan\r
Rawson\r
Neuquen\r
Trinidad\r
Santa Rosa\r
San Carlos de Bariloche\r
Salta\r
Tucuman\r
Formosa\r
Santa Fe\r
Rosario\r
Campinas\r
Sorocaba\r
Ribeirao Preto\r
Petrolina\r
Bamenda\r
Garoua\r
Herat\r
Mazar-e Sharif\r
Battambang\r
Siem Reap\r
Malanje\r
Benguela\r
Lubango\r
Namibe\r
Tarija\r
Bridgetown\r
Annaba\r
Parakou\r
Porto-Novo\r
Constantine\r
Brest\r
Khulna\r
Francistown\r
Mahalapye\r
Serowe\r
Katherine\r
Busselton\r
Mandurah\r
Broome\r
Kalgoorlie\r
Albany\r
Port Hedland\r
Karratha\r
Geraldton\r
Griffith\r
Orange\r
Dubbo\r
Armidale\r
Broken Hill\r
Port Lincoln\r
Whyalla\r
Portland\r
Bendigo\r
Wangaratta\r
Windorah\r
Mount Isa\r
Rockhampton\r
Cairns\r
Gold Coast\r
Devonport\r
Bobo Dioulasso\r
Rajshahi\r
Mandalay\r
Sittwe\r
Bujumbura\r
Pago Pago\r
Kingstown\r
Castries\r
Basseterre\r
Las Palmas\r
Berbera\r
Port Louis\r
Gaza\r
Saint George's\r
Papeete\r
Manama\r
Freeport\r
Saint John's\r
Magong\r
Taichung\r
Napier\r
Manukau\r
Hamilton\r
Blenheim\r
Dunedin\r
Leh\r
Amaravati\r
Kozhikode\r
Bhubaneshwar\r
Jamshedpur\r
Montevideo\r
Helena\r
Bismarck\r
Boise\r
San Jose\r
Sacramento\r
Las Vegas\r
Santa Fe\r
Portland\r
Salt Lake City\r
Cheyenne\r
Des Moines\r
Omaha\r
Oklahoma City\r
Pierre\r
San Antonio\r
San Cristobal\r
Valencia\r
Jackson\r
Raleigh\r
Cleveland\r
Cincinnati\r
Nashville\r
Memphis\r
Norfolk\r
Milwaukee\r
Buffalo\r
Pittsburgh\r
Ciudad Guayana\r
Lome\r
Tunis\r
Kodiak\r
Cold Bay\r
Bethel\r
Point Hope\r
Utqiaġvik\r
Nome\r
Valdez\r
Juneau\r
Fairbanks\r
Prudhoe Bay\r
Sevastapol\r
Abu Dhabi\r
Ashgabat\r
Samarqand\r
Lusaka\r
Harare\r
Bulawayo\r
Dili\r
Port Vila\r
Tegucigalpa\r
Georgetown\r
Reykjavik\r
Port-au-Prince\r
Glasgow\r
Kampala\r
Aden\r
Paramaribo\r
Seville\r
Zinder\r
Niamey\r
Port Sudan\r
Dushanbe\r
Cusco\r
Tacna\r
Trujillo\r
Ica\r
Asuncion\r
Managua\r
Freetown\r
Agadez\r
Niyala\r
Wau\r
Dongola\r
Kassala\r
Tromso\r
Trondheim\r
Bergen\r
Islamabad\r
Multan\r
Hyderabad\r
Peshawar\r
Kathmandu\r
Nacala\r
Bloemfontein\r
Pretoria\r
Port Moresby\r
Honiara\r
Panama City\r
Fez\r
Rabat\r
Marrakesh\r
Chisinau\r
Beira\r
Port Elizabeth\r
Maputo\r
Tomsk\r
Anadyr\r
Murmansk\r
Archangel\r
Nizhny Novgorod\r
Volgograd\r
Ufa\r
Yekaterinburg\r
Samara\r
Kazan\r
Surgut\r
Barnaul\r
Novosibirsk\r
Mogadishu\r
Muscat\r
Colombo\r
Cebu\r
Iloilo\r
Davao\r
Bratsk\r
Irkutsk\r
Krasnoyarsk\r
Dikson\r
Chita\r
Vladivostok\r
Nizhneyansk\r
Yakutsk\r
Tiksi\r
Magadan\r
Tijuana\r
Chihuahua\r
Mazatlan\r
Tampico\r
Acapulco\r
Veracruz\r
Tuxtla Gutierrez\r
Cancun\r
Merida\r
Enugu\r
Sokoto\r
Perm\r
Erdenet\r
Ulaanbaatar\r
Mbeya\r
Windhoek\r
Grootfontein\r
Zanzibar\r
Valencia\r
Palana\r
Petropavlovsk Kamchatskiy\r
Abuja\r
Padang\r
Bissau\r
Palermo\r
Amman\r
Vilnius\r
Riga\r
Bishkek\r
Jiayuguan\r
Xining\r
Guilin\r
Huainan\r
Shantou\r
Tarakan\r
Mombasa\r
Maseru\r
Antananarivo\r
Semarang\r
Palembang\r
Bandjarmasin\r
Makassar\r
Lyon\r
Quito\r
San Jose\r
San Salvador\r
Kingston\r
Cartagena\r
Mitu\r
Bumba\r
Ndjamena\r
Abeche\r
Malabo\r
Luxor\r
Asmara\r
Zagreb\r
Tallinn\r
Lhasa\r
Hami\r
Hotan\r
Kashgar\r
Yinchuan\r
Pingxiang\r
Nagasaki\r
Qiqihar\r
Kikwit\r
Matadi\r
Kolwezi\r
Lubumbashi\r
Lilongwe\r
Guatemala\r
Cayenne\r
Libreville\r
Vishakhapatnam\r
Suva\r
Port-Gentil\r
Timbuktu\r
Punta Arenas\r
Iquique\r
Antofagasta\r
Valparaiso\r
Valdivia\r
Concepcion\r
Puerto Montt\r
Nuuk\r
Nouakchott\r
Bamako\r
Atar\r
Djenne\r
Sabha\r
Banghazi\r
Thessaloniki\r
Beirut\r
Tbilisi\r
Gonder\r
Astana\r
Qaraghandy\r
Almaty\r
Isfahan\r
Shiraz\r
Amritsar\r
Varanasi\r
Asansol\r
Bhilai\r
Bhopal\r
Madurai\r
Coimbatore\r
Vientiane\r
Brazzaville\r
Conakry\r
Yamoussoukro\r
Cruzeiro do Sul\r
Leticia\r
Manaus\r
Caxias\r
Santarem\r
Maraba\r
Vilhena\r
Ji-Parana\r
Campo Grande\r
Florianopolis\r
Feira de Santana\r
Winnipeg\r
Churchill\r
Regina\r
Saskatoon\r
Calgary\r
Prince Rupert\r
Victoria\r
Arctic Bay\r
Resolute\r
Repulse Bay\r
Yellowknife\r
Fort Good Hope\r
Whitehorse\r
Boa Vista\r
Macapa\r
Ottawa\r
Fort Severn\r
Thunder Bay\r
Quebec\r
Halifax\r
St. John's\r
Nain\r
Charlottetown\r
Ndele\r
Belgrade\r
Obo\r
Bandar Seri Begawan\r
Puerto Deseado\r
Rio Gallegos\r
Comodoro Rivadavia\r
Mendoza\r
Sucre\r
Riberalta\r
Bahia Blanca\r
Mar del Plata\r
Cordoba\r
Posadas\r
Belmopan\r
Bangui\r
Maroua\r
Yaounde\r
Tirana\r
Yerevan\r
Baku\r
Kandahar\r
Phnom Penh\r
Menongue\r
Huambo\r
La Paz\r
Santa Cruz\r
Oran\r
Cotonou\r
Tamanrasset\r
Ghardaia\r
Sofia\r
Minsk\r
Thimphu\r
Gaborone\r
Darwin\r
Alice Springs\r
Canberra\r
Newcastle\r
Adelaide\r
Townsville\r
Brisbane\r
Hobart\r
Ouagadougou\r
Sarajevo\r
Naypyidaw\r
San Juan\r
Stanley\r
Hamilton\r
Nukualofa\r
Hargeysa\r
Victoria\r
Sao Tome\r
Apia\r
Valletta\r
Male\r
Jerusalem\r
Praia\r
Nassau\r
Nicosia\r
Kaohsiung\r
Wellington\r
Christchurch\r
Shenzhen\r
Zibo\r
Minneapolis\r
Honolulu\r
Seattle\r
Phoenix\r
San Diego\r
St. Louis\r
New Orleans\r
Dallas\r
Maracaibo\r
Boston\r
Tampa\r
Philadelphia\r
Detroit\r
Anchorage\r
Hanoi\r
Ho Chi Minh City\r
Ankara\r
Budapest\r
Sanaa\r
Barcelona\r
Bucharest\r
Aleppo\r
Damascus\r
Zurich\r
Lisbon\r
Khartoum\r
Jeddah\r
Makkah\r
Oslo\r
Lahore\r
Karachi\r
Durban\r
St. Petersburg\r
Guadalajara\r
Puebla\r
Kano\r
Warsaw\r
Pyongyang\r
Dar es Salaam\r
Medan\r
Dublin\r
Monrovia\r
Naples\r
Milan\r
Kuala Lumpur\r
Lanzhou\r
Nanning\r
Guiyang\r
Chongqing\r
Fuzhou\r
Guangzhou\r
Dongguan\r
Bandung\r
Surabaya\r
Guayaquil\r
Medellin\r
Cali\r
Havana\r
Alexandria\r
Frankfurt\r
Hamburg\r
Munich\r
Prague\r
Kuwait City\r
Xian\r
Taiyuan\r
Wuhan\r
Changsha\r
Kunming\r
Zhengzhou\r
Shenyeng\r
Jinan\r
Tianjin\r
Nanchang\r
Nanjing\r
Hangzhou\r
Hiroshima\r
Changchun\r
Baotou\r
Harbin\r
Sapporo\r
Santo Domingo\r
Accra\r
Delhi\r
Hyderabad\r
Pune\r
Nagpur\r
Tripoli\r
Tel Aviv-Yafo\r
Helsinki\r
Mashhad\r
Jaipur\r
Kanpur\r
Patna\r
Chennai\r
Ahmedabad\r
Surat\r
Kobenhavn\r
Abidjan\r
Belem\r
Brasilia\r
Porto Alegre\r
Curitiba\r
Fortaleza\r
Salvador\r
Edmonton\r
Montreal\r
Goiania\r
Recife\r
Brussels\r
Dhaka\r
Luanda\r
Algiers\r
Chattogram\r
Perth\r
Rangoon\r
San Francisco\r
Denver\r
Houston\r
Miami\r
Atlanta\r
Chicago\r
Caracas\r
Kiev\r
Dubai\r
Tashkent\r
Madrid\r
Geneva\r
Stockholm\r
Bangkok\r
Lima\r
Dakar\r
Johannesburg\r
Amsterdam\r
Casablanca\r
Seoul\r
Manila\r
Monterrey\r
Berlin\r
Urumqi\r
Chengdu\r
Osaka\r
Kinshasa\r
New Delhi\r
Bengaluru\r
Athens\r
Baghdad\r
Addis Ababa\r
Tehran\r
Vancouver\r
Toronto\r
Buenos Aires\r
Kabul\r
Vienna\r
Melbourne\r
Taipei\r
Auckland\r
Los Angeles\r
Washington, D.C.\r
New York\r
London\r
Istanbul\r
Riyadh\r
Cape Town\r
Moscow\r
Mexico City\r
Lagos\r
Rome\r
Beijing\r
Nairobi\r
Jakarta\r
Bogota\r
Cairo\r
Shanghai\r
Tokyo\r
Mumbai\r
Paris\r
Santiago\r
Kolkata\r
Rio de Janeiro\r
Sao Paulo\r
Sydney\r
Singapore\r
Hong Kong\r
`),re=new Set(x),S=f.losses,C=S.length;function w(){return new Worker(new URL(`/city-letters/assets/rank.worker-VPMbTeGr.js`,``+import.meta.url),{type:`module`})}var ie=new Intl.NumberFormat(`en-US`,{style:`percent`,maximumSignificantDigits:3});function T(e){return e>0&&e<1e-6?`${(e*100).toExponential(1)}%`:ie.format(e)}function E(e){return e===`$`?`Stop`:e===` `?`Space`:e}function ae(e){return e.replace(/\b[a-z]/g,e=>e.toUpperCase())}function oe(e){return`${e>=0?`+`:``}${e.toFixed(3)}`}var se=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),D=e(((e,t)=>{t.exports=se()}))();function ce({prefix:e,mask:t,model:n},r){let i=l.useRef(null),a=l.useRef(0),[o,s]=l.useState();if(l.useEffect(()=>{if(!r)return;let e=w();return i.current=e,()=>e.terminate()},[r]),l.useEffect(()=>{let o=i.current;if(!r||!e||!o)return;let c=++a.current,l=x.filter(t=>t.startsWith(e)),u=window.setTimeout(()=>{o.postMessage({id:c,prefix:e,mask:t,weights:n.snapshot(),matches:l})},l.length>100?80:0);return o.onmessage=({data:r})=>{r.id===c&&s({prefix:e,mask:t,model:n,ranking:r})},o.onerror=r=>s({prefix:e,mask:t,model:n,error:r.message||`Ranking stopped.`}),()=>window.clearTimeout(u)},[r,e,t,n]),r&&o?.model===n&&o.mask===t&&o.prefix===e)return o}function le({route:e,prefix:t,follow:n,letters:r}){let i=r.findIndex(t=>t.token===e.steps[0].token);return D.jsxs(`div`,{className:`journey`,"data-rank":i,children:[D.jsxs(`div`,{className:`destination`,children:[D.jsx(`strong`,{children:ae(e.name)}),D.jsx(`span`,{"aria-label":`Chance of the entire ending`,children:T(Math.exp(e.logProbability))})]}),D.jsxs(`div`,{className:`stops`,children:[D.jsx(`span`,{className:`route-start`,children:ae(t)}),e.steps.map(({token:r,probability:i},a)=>{let o=e.name.slice(0,t.length+a+1),s=r===`$`;return D.jsxs(`button`,{onClick:()=>n(o,s),"aria-label":`${s?`Stop at`:`Follow to`} ${ae(o)}, ${T(i)}`,children:[D.jsx(`span`,{children:E(r)}),D.jsx(`span`,{children:T(i)})]},a)})]})]})}function ue(e,t,n){if(!n)return`Only one name in the training list starts this way. The model can still generate other endings.`;if(n.steps[0].probability>t.steps[0].probability){let r=0;for(let i=0;i<n.steps.length;i++)if((r+=Math.log(n.steps[i].probability)-Math.log(t.steps[i]?.probability??1))<0){let t=ae(n.name.slice(0,e.length+i));return`“${E(n.steps[0].token)}” has the better start. But after “${t}”, the chance of “${E(n.steps[i].token)}” is just ${T(n.steps[i].probability)}. That’s where the lead changes.`}}return`The model doesn’t choose a destination first. It predicts one character, adds it to the input and predicts again.`}function de({prefix:e,mask:t,model:n,result:r,follow:i,letters:a,invent:o}){let[s,c]=l.useState(``);if(!e)return D.jsxs(`div`,{className:`message`,children:[D.jsx(`h2`,{children:`Start with a letter`}),D.jsx(`p`,{children:`Type a prefix above to compare places, or sample a first letter from the model.`})]});if(!r)return D.jsx(`div`,{className:`message`,role:`status`,children:`Scoring matching names…`});if(!r.ranking)return D.jsxs(`div`,{className:`message`,role:`alert`,children:[`Cannot rank names: `,r.error,` Reload the page to try again.`]});let[u,...d]=r.ranking.names;if(!u)return D.jsxs(`div`,{className:`message`,children:[D.jsx(`h2`,{children:`No matches in this list`}),D.jsx(`p`,{children:`The model still predicts letters. Its predictions aren’t limited to the names it saw in training.`}),D.jsx(`button`,{className:`text-button`,onClick:o,children:`Invent an ending →`})]});let f=d.includes(s)?s:d[0],p=n.score(e,u,t),m=f?n.score(e,f,t):void 0;return D.jsxs(`div`,{className:`lesson`,children:[D.jsxs(`div`,{className:`explanation`,children:[D.jsx(`h2`,{children:m?`${ae(u)} ranks first`:ae(u)}),D.jsx(`p`,{children:ue(e,p,m)}),D.jsxs(`p`,{children:[`We score `,d.length===0?`the matching name`:`all ${r.ranking.names.length} matches`,` by multiplying the chances of each remaining character and `,D.jsx(`b`,{children:`Stop`}),`. These are exact ending probabilities, not shares of the list.`]}),m&&D.jsxs(`label`,{className:`select-label`,children:[`Compare with`,D.jsx(`select`,{value:f,onChange:e=>c(e.target.value),children:d.map(e=>D.jsx(`option`,{value:e,children:ae(e)},e))})]})]}),D.jsxs(`div`,{className:`journeys`,children:[D.jsx(le,{route:p,prefix:e,follow:i,letters:a}),m&&D.jsx(le,{route:m,prefix:e,follow:i,letters:a}),D.jsx(`p`,{className:`hint`,children:`Each route keeps the color of its first branch. Choose a stop to move the model there.`})]})]})}function fe({prediction:e,mask:t,setMask:n}){let[r,i]=l.useState(!1),[a,o]=e.letters.map(e=>e.token),{positions:s,shortcut:c,margin:u}=e.compare(a,o),d=s[s.length-1].token,f=d===`$`?`Start`:E(d);return D.jsxs(`div`,{className:`lesson`,children:[D.jsxs(`div`,{className:`explanation`,children:[D.jsxs(`h2`,{children:[`Why “`,E(a),`” over “`,E(o),`”?`]}),D.jsx(`p`,{children:`A shortcut scores the next letter using only the last one. Three attention heads adjust those scores by looking across the input. Switch a head off to see what changes.`}),D.jsx(`p`,{children:t===0?`Only the shortcut from “${f}” remains. Try Lon and Con: they now give identical predictions.`:`Try turning all three off. Does the model still notice the difference between Lon and Con?`}),D.jsx(`button`,{className:`secondary`,onClick:()=>n(t?0:7),children:t?`Use last letter only`:`Enable all heads`})]}),D.jsxs(`div`,{className:`inside`,children:[D.jsxs(`div`,{className:`switcher`,role:`group`,"aria-label":`Attention view`,children:[D.jsx(`button`,{"aria-pressed":!r,onClick:()=>i(!1),children:`Attention weights`}),D.jsx(`button`,{"aria-pressed":r,onClick:()=>i(!0),children:`Score effects`})]}),D.jsx(`div`,{className:`table-scroll`,children:D.jsxs(`table`,{"aria-label":r?`Contributions to the score difference`:`Attention by input token`,children:[D.jsx(`thead`,{children:D.jsxs(`tr`,{children:[D.jsx(`th`,{scope:`col`,children:`Input`}),s.map(({token:e},t)=>D.jsx(`th`,{scope:`col`,children:e===`$`?`Start`:E(e)},t))]})}),D.jsx(`tbody`,{children:e.attention.map((e,i)=>{let a=!!(t&1<<i);return D.jsxs(`tr`,{children:[D.jsx(`th`,{scope:`row`,children:D.jsxs(`label`,{children:[D.jsx(`input`,{type:`checkbox`,checked:a,onChange:()=>n(t^1<<i)}),` Head `,i+1]})}),s.map(({contributions:t},n)=>{let o=r?t[i]:e[n];return D.jsx(`td`,{style:{backgroundColor:`rgb(${o<0?`255 171 152`:`114 222 189`} / ${a?.05+Math.min(1,Math.abs(o))*.34:0})`},children:a?r?oe(o):T(o):`off`},n)})]},i)})})]})}),r?D.jsxs(D.Fragment,{children:[D.jsxs(`p`,{className:`hint`,children:[`Positive numbers favor “`,E(a),`”; negative ones favor “`,E(o),`”. These are score differences, not percentages.`]}),D.jsxs(`p`,{className:`math-line`,children:[`Shortcut `,oe(c),` \xA0 Heads `,oe(u-c),` \xA0 `,D.jsxs(`b`,{children:[`Lead `,oe(u)]})]}),D.jsx(`p`,{className:`hint`,children:`Softmax converts all 28 scores into the chances above.`})]}):D.jsx(`p`,{className:`hint`,children:`Each active row adds to 100% before rounding. A large weight means the head reads that position more, not that it favors a particular output. See Score effects for that.`})]})]})}function pe({run:e,prefix:t,mask:n,pass:r,goTo:i}){let[a,o]=l.useState(``),s=a||e[C].predict(t,n).letters[0].token,c=e.map(e=>te(e.predict(t,n).logits,1)[p.indexOf(s)]),u=Math.max(...c),d=x.filter(e=>e.startsWith(t)),f=d.filter(e=>(e[t.length]??`$`)===s).length;return D.jsxs(`div`,{className:`lesson`,children:[D.jsxs(`div`,{className:`explanation`,children:[D.jsx(`h2`,{children:`Watch a prediction change`}),D.jsxs(`p`,{children:[`For London, the model saw `,D.jsx(`b`,{children:`Lon → d`}),`. For Longxi, it saw `,D.jsx(`b`,{children:`Lon → g`}),`. Each prediction error nudged its weights, one batch of examples at a time.`]}),D.jsx(`p`,{children:`Choose a bar to load that saved pass. Pass 0 is random. Each later pass covered the entire list again.`}),D.jsx(`p`,{className:`hint`,children:r?`Mean training loss on pass ${r}: ${S[r-1].toFixed(3)}. Lower means fewer surprises on the training data, not necessarily better guesses on new names.`:`No training yet. These probabilities come from random weights.`})]}),D.jsxs(`div`,{children:[D.jsxs(`div`,{className:`chart-header`,children:[D.jsxs(`label`,{className:`select-label`,children:[`Chance of`,D.jsx(`select`,{value:s,onChange:e=>o(e.target.value),children:Array.from(p,e=>D.jsx(`option`,{value:e,children:E(e)},e))})]}),D.jsx(`b`,{children:T(c[r])})]}),D.jsx(`div`,{className:`bars`,role:`group`,"aria-label":`Probability by training pass`,children:c.map((e,t)=>D.jsxs(`button`,{"aria-pressed":r===t,onClick:()=>i(t),"aria-label":`Pass ${t}: ${T(e)}`,title:`Pass ${t}: ${T(e)}`,children:[D.jsx(`span`,{children:D.jsx(`span`,{style:{height:`${e/u*100}%`}})}),t]},t))}),D.jsxs(`p`,{className:`hint`,children:[`Training pass · Same input, different learned weights. The tallest bar is `,T(u),`.`]}),D.jsx(`p`,{className:`observed`,children:d.length?D.jsxs(D.Fragment,{children:[`In the list, `,D.jsxs(`b`,{children:[f,` of `,d.length]}),` matching names have “`,E(s),`” next (`,T(f/d.length),`). The model learns shared patterns, not just these counts.`]}):D.jsx(D.Fragment,{children:`No training name begins this way. The model can still use patterns from other names to predict the next letter.`})})]})]})}function me(){return Array.from({length:4},()=>Array.from({length:24},()=>Math.random()))}function he({model:e,prefix:t,mask:n,follow:r}){let[i,a]=l.useState(1),[o,s]=l.useState(me),{logits:c,letters:u}=e.predict(t,n),d=u[0].token,f=te(c,i)[p.indexOf(d)];return D.jsxs(`div`,{className:`lesson`,children:[D.jsxs(`div`,{className:`explanation`,children:[D.jsx(`h2`,{children:`Let chance finish it`}),D.jsx(`p`,{children:`The model draws a character, adds it and repeats until Stop. Higher temperature gives less likely choices more chances. It changes these samples, not the weights.`}),D.jsxs(`label`,{className:`temperature`,htmlFor:`temperature`,children:[`Temperature `,D.jsx(`output`,{children:i.toFixed(1)})]}),D.jsx(`input`,{id:`temperature`,type:`range`,min:`0.2`,max:`2`,step:`0.1`,value:i,onChange:e=>a(e.target.valueAsNumber)}),D.jsxs(`div`,{className:`scale`,children:[D.jsx(`span`,{children:`Predictable`}),D.jsx(`span`,{children:`Adventurous`})]}),D.jsxs(`p`,{className:`hint`,children:[`At this temperature the first draw gives “`,E(d),`” a `,T(f),` chance. Drag to reuse the same random draws.`]})]}),D.jsxs(`div`,{className:`samples`,children:[D.jsxs(`div`,{className:`sample-heading`,children:[D.jsx(`h3`,{children:`Four possible endings`}),D.jsx(`button`,{className:`secondary`,onClick:()=>s(me()),children:`Draw again`})]}),o.map((a,o)=>{let s=0,{name:c,stopped:l}=e.sample(t,i,n,()=>a[s++]),u=ae(c);return D.jsxs(`button`,{className:`sample`,onClick:()=>r(c),children:[D.jsxs(`span`,{children:[u.slice(0,t.length),D.jsx(`b`,{children:u.slice(t.length)}),!c&&`Stop`]}),D.jsxs(`span`,{children:[l?re.has(c)?`In training list`:`Not in list`:`Length limit`,` ↗`]})]},o)}),D.jsxs(`p`,{className:`hint`,children:[`Choose a result to explore it. Samples stop after at most `,24,` new characters. “Not in list” doesn’t rule out a real place.`]})]})]})}var ge={nominal:`Nominal`,fair:`Fair`,serious:`Serious`,critical:`Critical`};function _e(){let e=window.isSecureContext&&typeof PressureObserver==`function`,[t,n]=l.useState(`No reading yet`);return l.useEffect(()=>{if(!e)return;let t=!0,r;return async function(){r=new PressureObserver(e=>{let r=e.at(-1);t&&r&&n(ge[r.state])}),await r.observe(`cpu`,{sampleInterval:1e3})}().catch(e=>{t&&(e instanceof DOMException&&e.name===`NotAllowedError`?n(`Blocked by policy`):e instanceof DOMException&&e.name===`NotSupportedError`?n(`Not supported`):n(e instanceof Error?`Unavailable: ${e.message}`:`Observation failed`))}),()=>{t=!1,r?.disconnect()}},[e]),e?t:`Not supported`}var ve=new Intl.NumberFormat(`en-US`,{maximumSignificantDigits:3}),ye=new Intl.NumberFormat(`en-US`),be=1e3;function xe(e){return e===0?`Below timer resolution`:e<1?`${ve.format(e*1e3)} µs`:`${ve.format(e)} ms`}function O({model:e,prefix:t,mask:n}){let[r,i]=l.useState(null),a=l.useRef(null);return l.useEffect(()=>()=>a.current?.terminate(),[]),D.jsxs(`div`,{className:`speed-test`,children:[D.jsx(`button`,{className:`secondary`,disabled:r===`running`,onClick:function(){i(`running`);try{let r=w();a.current=r,r.onmessage=({data:e})=>{r.terminate(),i(e)},r.onerror=e=>{r.terminate(),i(Error(e.message||`The speed test worker stopped.`))},r.postMessage({prefix:t,mask:n,repetitions:be,weights:e.snapshot()})}catch(e){a.current?.terminate(),i(e instanceof Error?e:Error(`Could not start the speed test.`))}},children:r===`running`?`Measuring…`:`Run speed test`}),D.jsxs(`div`,{role:`status`,children:[r instanceof Error&&D.jsx(`p`,{className:`error`,children:r.message}),r===0&&D.jsx(`p`,{children:`The full batch was below timer resolution. No rate available.`}),typeof r==`number`&&r>0&&D.jsxs(D.Fragment,{children:[D.jsxs(`p`,{children:[D.jsx(`strong`,{children:ye.format(Math.round(be*1e3/r))}),` predictions/s`]}),D.jsxs(`p`,{children:[xe(r/be),` average · `,xe(r),` total`]})]})]}),D.jsxs(`p`,{className:`hint`,children:[`A background worker warms up, then repeats this prediction `,ye.format(be),` times. Predictions/s measures how often it can score the same input, not how fast it writes a name.`]})]})}function k({model:e,prefix:t,mask:n,pass:r,elapsed:i,rankingActive:a,ranking:o,rankingError:s,close:c}){let u=_e(),d=l.useRef(null),f=(`$`+t).slice(-12),p=Array.from({length:3},(e,t)=>n&1<<t).filter(Boolean).length,m=e.parameterCount*Float32Array.BYTES_PER_ELEMENT;l.useEffect(()=>{d.current?.focus({preventScroll:!0}),window.matchMedia(`(min-width: 1280px)`).matches||d.current?.scrollIntoView({block:`start`})},[]);let h=`Idle`;return a&&(h=s?`Ranking failed`:o?o.names.length?xe(o.elapsed):`No matches`:`Scoring…`),D.jsxs(`aside`,{className:`runtime`,id:`runtime`,ref:d,"aria-labelledby":`runtime-title`,tabIndex:-1,onKeyDown:e=>{e.key===`Escape`&&c()},children:[D.jsxs(`div`,{className:`runtime-header`,children:[D.jsx(`h2`,{id:`runtime-title`,children:`Model runtime`}),D.jsx(`button`,{className:`quiet`,"aria-label":`Close runtime`,onClick:c,children:`×`})]}),D.jsx(`p`,{children:`Local JavaScript · CPU`}),D.jsxs(`div`,{className:`runtime-sections`,children:[D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`This device`}),D.jsxs(`dl`,{children:[D.jsx(`dt`,{children:`CPU pressure`}),D.jsx(`dd`,{className:`pressure`,"data-level":u,children:u}),D.jsx(`dt`,{children:`Logical processors`}),D.jsx(`dd`,{children:navigator.hardwareConcurrency||`Not reported`})]}),D.jsx(`p`,{className:`hint`,children:`CPU pressure describes demand across the device, including other apps. It isn’t the percentage of CPU used by this model.`}),D.jsxs(`details`,{children:[D.jsx(`summary`,{children:`What do the CPU readings mean?`}),D.jsxs(`p`,{className:`hint`,children:[D.jsx(`b`,{children:`Nominal`}),` means normal conditions. `,D.jsx(`b`,{children:`Fair`}),` means slightly elevated demand. At `,D.jsx(`b`,{children:`Serious`}),` or `,D.jsx(`b`,{children:`Critical`}),`, the device may slow down to cool off.`]}),D.jsx(`p`,{className:`hint`,children:`Some browsers only send readings to a focused tab. Missing or blocked readings don’t mean zero load. Predictions still work.`}),D.jsxs(`p`,{className:`hint`,children:[D.jsx(`b`,{children:`Logical processors`}),` is the number the browser reports as available, not the number this model is using.`]})]})]}),D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`Elapsed time`}),D.jsxs(`dl`,{children:[D.jsx(`dt`,{children:`Last prediction`}),D.jsx(`dd`,{children:xe(i)}),D.jsx(`dt`,{children:`Name ranking`}),D.jsx(`dd`,{children:h})]}),D.jsxs(`p`,{className:`hint`,children:[`The main thread scores the next character once. `,o?.names.length?`The ranking worker scored ${ye.format(o.steps)} tokens and sorted ${ye.format(o.names.length)} matches.`:`Ranking runs in the background when you enter a prefix in Whole names.`]}),D.jsxs(`details`,{children:[D.jsx(`summary`,{children:`How are these times measured?`}),D.jsx(`p`,{className:`hint`,children:`These are clock times, not CPU usage. One millisecond (ms) is 1,000 microseconds (µs). A prediction can finish before the browser’s timer ticks. The speed test averages many predictions to measure short calls.`}),D.jsxs(`p`,{className:`hint`,children:[`Ranking includes scoring every remaining letter and Stop, then sorting the names. It excludes worker startup, message delivery and drawing the page. Compare `,D.jsx(`b`,{children:`S`}),` with `,D.jsx(`b`,{children:`San`}),`: a longer prefix usually leaves fewer matches.`]})]}),D.jsx(O,{model:e,prefix:t,mask:n},`${r}:${n}:${t}`)]}),D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`Current input`}),D.jsx(`div`,{className:`context-strip`,role:`group`,"aria-label":`Tokens in the model window`,children:Array.from(f,(e,t)=>D.jsx(`span`,{children:e===`$`?`Start`:e===` `?`Space`:e},t))}),D.jsxs(`dl`,{children:[D.jsx(`dt`,{children:`Context`}),D.jsxs(`dd`,{children:[f.length,` / `,12,` tokens`]}),D.jsx(`dt`,{children:`Heads contributing`}),D.jsxs(`dd`,{children:[p,` / `,3]}),D.jsx(`dt`,{children:`Training pass`}),D.jsxs(`dd`,{children:[r,` / `,C]})]}),D.jsxs(`p`,{className:`hint`,children:[`Context is the last `,12,` tokens the model can see, including Start when it fits. Each enabled attention head uses this window to adjust the next-letter scores.`]})]}),D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`Weight storage`}),D.jsxs(`dl`,{children:[D.jsx(`dt`,{children:`Parameters`}),D.jsx(`dd`,{children:ye.format(e.parameterCount)}),D.jsx(`dt`,{children:`One checkpoint`}),D.jsxs(`dd`,{children:[ye.format(m),` B`]}),D.jsxs(`dt`,{children:[`All `,C+1,` checkpoints`]}),D.jsxs(`dd`,{children:[ye.format(m*(C+1)),` B`]})]}),D.jsx(`p`,{className:`hint`,children:`A checkpoint saves every parameter as a four-byte number. Pass 0 starts random. The slider loads saved weights without retraining. These sizes exclude the rest of the tab’s memory.`})]})]})]})}var Se=[`Whole names`,`Attention`,`Training`,`Invent names`],Ce=[`Lon`,`Con`,`Port`,`San`],we={reset:`M4 10a8 8 0 1 1 2 8M4 4v6h6`,undo:`m9 4-6 6 6 6M4 10h11a6 6 0 0 1 6 6v3`,play:`M6 4v16l13-8z`,pause:`M8 5v14m8-14v14`,plus:`M5 12h14m-7-7v14`,dice:`M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4ZM8 8h.2M12 12h.2M16 16h.2`,guide:`M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14`,runtime:`M2 12h5l3-8 4 16 3-8h5`};function Te({name:e}){return D.jsx(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:D.jsx(`path`,{d:we[e]})})}function Ee({item:e,choose:t}){return D.jsxs(`button`,{className:`choice`,onClick:()=>t(e.token),children:[D.jsx(`span`,{children:E(e.token)}),D.jsx(`span`,{children:T(e.probability)})]})}function A({letters:e,choose:t}){let[n,r]=l.useState(null),i=e.slice(0,5);return D.jsxs(D.Fragment,{children:[D.jsxs(`svg`,{"aria-hidden":`true`,className:`fork-lines`,viewBox:`0 0 180 260`,preserveAspectRatio:`none`,children:[i.map((e,t)=>{let r=t*52+26;return D.jsx(`path`,{d:`M 0 130 H 18 C 84 130 92 ${r} 158 ${r} H 180`,"data-rank":t,className:n===t?`lit`:``,strokeWidth:1.6+e.probability*6,vectorEffect:`non-scaling-stroke`},t)}),D.jsx(`path`,{className:`origin-dot`,d:`M 0 130 h .01`,strokeLinecap:`round`,strokeWidth:`9`,vectorEffect:`non-scaling-stroke`})]}),D.jsx(`div`,{className:`choices`,"aria-label":`Five most likely next tokens`,role:`group`,children:i.map(({token:e,probability:n},i)=>D.jsxs(`button`,{className:`branch`,"data-rank":i,type:`button`,"aria-label":`Choose ${E(e)}, ${T(n)}`,onFocus:()=>r(i),onBlur:()=>r(null),onPointerEnter:()=>r(i),onPointerLeave:()=>r(null),onClick:()=>t(e),children:[D.jsx(`span`,{className:`station${E(e).length>1?` special`:``}`,children:E(e)}),D.jsx(`span`,{className:`track`,children:D.jsx(`span`,{style:{transform:`scaleX(${n})`}})}),D.jsx(`span`,{className:`chance`,children:T(n)}),D.jsx(Te,{name:`plus`})]},i))})]})}function et({run:e}){let[t,n]=l.useState(`Lon`),[r,i]=l.useState(``),[a,o]=l.useState(!1),[s,c]=l.useState(!1),[u,d]=l.useState(0),[f,p]=l.useState(C),[m,h]=l.useState(!1),[_,v]=l.useState(7),[y,b]=l.useState(!1),ee=l.useRef(null),te=l.useRef(null),ne=l.useRef(null),S=e[f],w=g(t),{prediction:ie,elapsed:oe}=l.useMemo(()=>{let e=performance.now();return{prediction:S.predict(w,_),elapsed:performance.now()-e}},[S,w,_]),se=ce({prefix:w,mask:_,model:S},u===0),[le]=ie.letters,ue=y?`wrap with-runtime`:`wrap`;l.useEffect(()=>{if(!m)return;let e=window.setTimeout(()=>{p(f+1),f+1===C&&h(!1)},850);return()=>window.clearTimeout(e)},[f,m]);function me(e,t=!1){/^[a-z ]*$/.test(g(e))?e.length>64?i(`This playground fits 64 characters. Undo a letter to continue.`):(n(e),o(t),i(``)):i(`Use letters A–Z and spaces. Accents are read as plain letters.`)}function ge(e){e===`$`?me(t,!0):me(t+(t&&!t.endsWith(` `)?e:e.toUpperCase())),c(!1)}function _e(e,t=!1){me(ae(e),t),c(!1),ne.current?.focus()}let ve=x.length.toLocaleString(`en-US`);return D.jsxs(D.Fragment,{children:[D.jsx(`a`,{className:`skip`,href:`#name`,children:`Skip to the model`}),D.jsx(`header`,{children:D.jsxs(`div`,{className:`${ue} header-inner`,children:[D.jsxs(`div`,{className:`brand`,children:[D.jsx(`img`,{src:`/city-letters/route.svg`,width:`36`,height:`36`,alt:``}),`City Letters`]}),D.jsxs(`div`,{className:`tools`,children:[D.jsxs(`button`,{ref:ee,className:`quiet`,"aria-expanded":y,"aria-controls":y?`runtime`:void 0,onClick:()=>b(!y),children:[D.jsx(Te,{name:`runtime`}),` Runtime`]}),D.jsxs(`button`,{className:`quiet`,onClick:()=>{te.current&&(te.current.open=!0,te.current.querySelector(`summary`)?.focus(),te.current.scrollIntoView({block:`start`}))},children:[D.jsx(Te,{name:`guide`}),` Guide`]}),D.jsxs(`button`,{className:`quiet`,onClick:function(){me(`Lon`),p(C),h(!1),v(7),c(!1),d(0)},children:[D.jsx(Te,{name:`reset`}),` Reset`]})]})]})}),D.jsxs(`main`,{className:ue,children:[D.jsxs(`div`,{className:`intro`,children:[D.jsxs(`div`,{children:[D.jsx(`h1`,{children:`What comes next?`}),D.jsxs(`p`,{children:[`Trained on `,ve,` place names, this model predicts one character at a time. Type a few letters or follow a branch.`]})]}),D.jsxs(`div`,{className:`timeline`,children:[D.jsxs(`label`,{htmlFor:`pass`,children:[`Training pass `,D.jsxs(`output`,{children:[f,` / `,C]})]}),D.jsxs(`div`,{children:[D.jsx(`button`,{className:`replay`,"aria-label":m?`Pause training replay`:`Replay training`,title:m?`Pause`:`Replay the saved training passes`,onClick:()=>{f===C&&p(0),h(!m)},children:D.jsx(Te,{name:m?`pause`:`play`})}),D.jsx(`input`,{id:`pass`,type:`range`,"aria-label":`Training pass`,min:`0`,max:C,value:f,onChange:e=>{h(!1),p(e.target.valueAsNumber)}})]}),D.jsxs(`div`,{className:`scale`,children:[D.jsx(`span`,{children:`Random`}),D.jsx(`span`,{children:`Trained`})]})]})]}),D.jsxs(`div`,{className:`playground`,children:[D.jsxs(`div`,{className:`fan`,children:[D.jsxs(`div`,{className:`origin`,children:[D.jsx(`label`,{htmlFor:`name`,children:`Your starting letters`}),D.jsx(`input`,{id:`name`,ref:ne,value:t,autoComplete:`off`,spellCheck:!1,"data-length":t.length>10?`long`:t.length>5?`medium`:`short`,placeholder:`Type…`,"aria-describedby":`input-feedback`,onChange:e=>me(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&!a&&ge(le.token)}}),D.jsxs(`div`,{className:`edit-tools`,children:[D.jsxs(`button`,{className:`quiet`,disabled:!t&&!a,onClick:()=>me(a?t:t.slice(0,-1)),children:[D.jsx(Te,{name:`undo`}),` Undo`]}),!a&&D.jsxs(`button`,{className:`primary`,onClick:function(){let e=Math.random();for(let t of ie.letters)if((e-=t.probability)<0)return ge(t.token);ge(ie.letters[ie.letters.length-1].token)},children:[D.jsx(Te,{name:`dice`}),` Sample one`]})]})]}),a?D.jsxs(`div`,{className:`stopped`,role:`status`,children:[D.jsx(`h2`,{children:`Stop ends the name.`}),D.jsx(`p`,{children:t?re.has(w)?`This spelling is in the training list.`:`This spelling is not in the training list.`:`The model can stop before the first letter.`}),D.jsx(`button`,{className:`primary`,onClick:()=>me(t),children:`Keep exploring`})]}):D.jsx(A,{letters:ie.letters,choose:ge})]}),D.jsxs(`div`,{id:`input-feedback`,role:`status`,className:r?`error`:`feedback`,children:[r||(w===t.toLowerCase()?``:`The model reads “${w}”. `),!r&&w.length>12&&`Only the last 12 characters are visible to this model.`]}),D.jsxs(`div`,{className:`examples`,children:[D.jsxs(`div`,{children:[`Try `,Ce.map(e=>D.jsx(`button`,{className:`text-button`,onClick:()=>me(e),children:e},e))]}),!a&&D.jsxs(`button`,{className:`text-button`,"aria-expanded":s,"aria-controls":`alphabet`,onClick:()=>c(!s),children:[s?`Hide all choices`:`All 28 choices`,` `,s?`−`:`+`]})]}),D.jsx(`div`,{className:`alphabet`,id:`alphabet`,hidden:!s||a,children:ie.letters.map(e=>D.jsx(Ee,{item:e,choose:ge},e.token))}),_!==7&&D.jsxs(`div`,{className:`muted-heads`,children:[`Some attention heads are off. `,D.jsx(`button`,{className:`text-button`,onClick:()=>v(7),children:`Restore all heads`})]}),D.jsx(`div`,{className:`sr-only`,"aria-live":`polite`,children:!m&&!a&&`After ${t||`start`}, the leading choice is ${E(le.token)}, ${T(le.probability)}.`})]}),y&&D.jsx(k,{model:S,prefix:w,mask:_,pass:f,elapsed:oe,ranking:se?.ranking,rankingError:se?.error,rankingActive:u===0&&!!w,close:()=>{b(!1),ee.current?.focus()}}),D.jsx(`nav`,{className:`lessons`,"aria-label":`Experiments`,children:Se.map((e,t)=>D.jsx(`button`,{"aria-pressed":u===t,"aria-controls":`experiment`,onClick:()=>d(t),children:e},e))}),D.jsxs(`section`,{id:`experiment`,"aria-label":Se[u],children:[u===0&&D.jsx(de,{prefix:w,model:S,mask:_,result:se,letters:ie.letters,follow:_e,invent:()=>d(3)}),u===1&&D.jsx(fe,{prediction:ie,mask:_,setMask:v}),u===2&&D.jsx(pe,{run:e,prefix:w,mask:_,pass:f,goTo:e=>{h(!1),p(e)}}),u===3&&D.jsx(he,{prefix:w,model:S,mask:_,follow:_e},`${w}:${f}:${_}`)]}),D.jsxs(`details`,{className:`guide`,ref:te,children:[D.jsx(`summary`,{children:`How does this relate to an LLM?`}),D.jsxs(`div`,{children:[D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`Predict, append, repeat`}),D.jsx(`p`,{children:`A language model gives each possible next token a score. Softmax turns those scores into chances that add up to 100%. Pick one, append it, and the input changes. The model has no secret destination.`}),D.jsx(`p`,{children:`Here a token is a letter, a space, or a shared start/stop marker. Chat models often use pieces of words. Press Enter in the input to take the top choice, or use Sample one for a weighted draw.`})]}),D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`Small enough to inspect`}),D.jsxs(`p`,{children:[`This neural model was trained from scratch. It has `,S.parameterCount.toLocaleString(`en-US`),` learned numbers, three attention heads and a window of `,12,` tokens. It learns letter patterns, not geography. Full-size transformers add many layers and other operations.`]}),D.jsx(`p`,{children:`Try Lon and Con. Then turn off the heads under Attention and compare again. With only the last letter left, both end in n and give identical predictions.`})]}),D.jsxs(`section`,{children:[D.jsx(`h3`,{children:`What it learned from`}),D.jsxs(`p`,{children:[`Training used `,ve,` distinct spellings from Natural Earth. We folded accents, simplified punctuation and counted each spelling once. It is an incomplete list of towns and cities, not a population ranking.`]}),D.jsx(`p`,{children:`Whole names checks the list. Invent names never consults it until after generation. Finding a spelling missing from this dataset does not prove it is new.`})]})]}),D.jsxs(`p`,{children:[`Open `,D.jsx(`b`,{children:`Runtime`}),` to see the work behind a prediction. Try `,D.jsx(`b`,{children:`S`}),`, then `,D.jsx(`b`,{children:`San`}),`. The model still scores 28 choices for the next token, but fewer whole names need ranking. These calculations run in your browser, not on a server.`]}),D.jsx(`button`,{className:`text-button`,onClick:()=>ne.current?.focus(),children:`Back to the model ↑`})]})]}),D.jsxs(`footer`,{className:ue,children:[D.jsx(`span`,{children:`Runs in your browser. Your input stays here.`}),D.jsx(`a`,{href:`https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/`,children:`Natural Earth data`}),D.jsx(`a`,{href:`https://github.com/vineeththomasalex/city-letters`,children:`Source on GitHub ↗`})]})]})}var tt=u.createRoot(document.getElementById(`root`));(async function(){let e=await fetch(d);if(!e.ok)throw Error(`Unable to load weights (HTTP ${e.status}).`);let t=new Float32Array(await e.arrayBuffer());if(t.length!==(C+1)*f.parameters||x.length!==f.names)throw Error(`The training data and checkpoints do not match.`);return Array.from({length:C+1},(e,n)=>{let r=ne();return r.load(t.subarray(n*f.parameters,(n+1)*f.parameters)),r})})().then(e=>{tt.render(D.jsx(l.StrictMode,{children:D.jsx(et,{run:e})}))},e=>{tt.render(D.jsxs(`main`,{className:`wrap load-error`,role:`alert`,children:[D.jsx(`h1`,{children:`The model could not load.`}),D.jsx(`p`,{children:e.message}),D.jsx(`button`,{className:`primary`,onClick:()=>window.location.reload(),children:`Try again`})]}))});