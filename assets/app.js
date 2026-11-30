"use strict";(()=>{var QT=Object.create;var Nh=Object.defineProperty;var KT=Object.getOwnPropertyDescriptor;var jT=Object.getOwnPropertyNames;var $T=Object.getPrototypeOf,ew=Object.prototype.hasOwnProperty;var tw=(t,e,n)=>e in t?Nh(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var fn=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Es=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},Im=(t,e)=>{for(var n in e)Nh(t,n,{get:e[n],enumerable:!0})},nw=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of jT(e))!ew.call(t,s)&&s!==n&&Nh(t,s,{get:()=>e[s],enumerable:!(i=KT(e,s))||i.enumerable});return t};var vt=(t,e,n)=>(n=t!=null?QT($T(t)):{},nw(e||!t||!t.__esModule?Nh(n,"default",{value:t,enumerable:!0}):n,t));var Ft=(t,e,n)=>tw(t,typeof e!="symbol"?e+"":e,n);var fx=Es($e=>{"use strict";var Pm=Symbol.for("react.transitional.element"),iw=Symbol.for("react.portal"),sw=Symbol.for("react.fragment"),aw=Symbol.for("react.strict_mode"),rw=Symbol.for("react.profiler"),ow=Symbol.for("react.consumer"),lw=Symbol.for("react.context"),cw=Symbol.for("react.forward_ref"),uw=Symbol.for("react.suspense"),hw=Symbol.for("react.memo"),rx=Symbol.for("react.lazy"),fw=Symbol.for("react.activity"),nx=Symbol.iterator;function dw(t){return t===null||typeof t!="object"?null:(t=nx&&t[nx]||t["@@iterator"],typeof t=="function"?t:null)}var ox={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lx=Object.assign,cx={};function Mo(t,e,n){this.props=t,this.context=e,this.refs=cx,this.updater=n||ox}Mo.prototype.isReactComponent={};Mo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Mo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ux(){}ux.prototype=Mo.prototype;function Om(t,e,n){this.props=t,this.context=e,this.refs=cx,this.updater=n||ox}var Bm=Om.prototype=new ux;Bm.constructor=Om;lx(Bm,Mo.prototype);Bm.isPureReactComponent=!0;var ix=Array.isArray;function Um(){}var Ht={H:null,A:null,T:null,S:null},hx=Object.prototype.hasOwnProperty;function zm(t,e,n){var i=n.ref;return{$$typeof:Pm,type:t,key:e,ref:i!==void 0?i:null,props:n}}function pw(t,e){return zm(t.type,e,t.props)}function Fm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Pm}function mw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var sx=/\/+/g;function Lm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?mw(""+t.key):e.toString(36)}function gw(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Um,Um):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function So(t,e,n,i,s){var a=typeof t;(a==="undefined"||a==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Pm:case iw:r=!0;break;case rx:return r=t._init,So(r(t._payload),e,n,i,s)}}if(r)return s=s(t),r=i===""?"."+Lm(t,0):i,ix(s)?(n="",r!=null&&(n=r.replace(sx,"$&/")+"/"),So(s,e,n,"",function(c){return c})):s!=null&&(Fm(s)&&(s=pw(s,n+(s.key==null||t&&t.key===s.key?"":(""+s.key).replace(sx,"$&/")+"/")+r)),e.push(s)),1;r=0;var o=i===""?".":i+":";if(ix(t))for(var l=0;l<t.length;l++)i=t[l],a=o+Lm(i,l),r+=So(i,e,n,a,s);else if(l=dw(t),typeof l=="function")for(t=l.call(t),l=0;!(i=t.next()).done;)i=i.value,a=o+Lm(i,l++),r+=So(i,e,n,a,s);else if(a==="object"){if(typeof t.then=="function")return So(gw(t),e,n,i,s);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Dh(t,e,n){if(t==null)return t;var i=[],s=0;return So(t,i,"","",function(a){return e.call(n,a,s++)}),i}function vw(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ax=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yw={map:Dh,forEach:function(t,e,n){Dh(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Dh(t,function(){e++}),e},toArray:function(t){return Dh(t,function(e){return e})||[]},only:function(t){if(!Fm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};$e.Activity=fw;$e.Children=yw;$e.Component=Mo;$e.Fragment=sw;$e.Profiler=rw;$e.PureComponent=Om;$e.StrictMode=aw;$e.Suspense=uw;$e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ht;$e.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Ht.H.useMemoCache(t)}};$e.cache=function(t){return function(){return t.apply(null,arguments)}};$e.cacheSignal=function(){return null};$e.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=lx({},t.props),s=t.key;if(e!=null)for(a in e.key!==void 0&&(s=""+e.key),e)!hx.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(i[a]=e[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return zm(t.type,s,i)};$e.createContext=function(t){return t={$$typeof:lw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:ow,_context:t},t};$e.createElement=function(t,e,n){var i,s={},a=null;if(e!=null)for(i in e.key!==void 0&&(a=""+e.key),e)hx.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=e[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return zm(t,a,s)};$e.createRef=function(){return{current:null}};$e.forwardRef=function(t){return{$$typeof:cw,render:t}};$e.isValidElement=Fm;$e.lazy=function(t){return{$$typeof:rx,_payload:{_status:-1,_result:t},_init:vw}};$e.memo=function(t,e){return{$$typeof:hw,type:t,compare:e===void 0?null:e}};$e.startTransition=function(t){var e=Ht.T,n={};Ht.T=n;try{var i=t(),s=Ht.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Um,ax)}catch(a){ax(a)}finally{e!==null&&n.types!==null&&(e.types=n.types),Ht.T=e}};$e.unstable_useCacheRefresh=function(){return Ht.H.useCacheRefresh()};$e.use=function(t){return Ht.H.use(t)};$e.useActionState=function(t,e,n){return Ht.H.useActionState(t,e,n)};$e.useCallback=function(t,e){return Ht.H.useCallback(t,e)};$e.useContext=function(t){return Ht.H.useContext(t)};$e.useDebugValue=function(){};$e.useDeferredValue=function(t,e){return Ht.H.useDeferredValue(t,e)};$e.useEffect=function(t,e){return Ht.H.useEffect(t,e)};$e.useEffectEvent=function(t){return Ht.H.useEffectEvent(t)};$e.useId=function(){return Ht.H.useId()};$e.useImperativeHandle=function(t,e,n){return Ht.H.useImperativeHandle(t,e,n)};$e.useInsertionEffect=function(t,e){return Ht.H.useInsertionEffect(t,e)};$e.useLayoutEffect=function(t,e){return Ht.H.useLayoutEffect(t,e)};$e.useMemo=function(t,e){return Ht.H.useMemo(t,e)};$e.useOptimistic=function(t,e){return Ht.H.useOptimistic(t,e)};$e.useReducer=function(t,e,n){return Ht.H.useReducer(t,e,n)};$e.useRef=function(t){return Ht.H.useRef(t)};$e.useState=function(t){return Ht.H.useState(t)};$e.useSyncExternalStore=function(t,e,n){return Ht.H.useSyncExternalStore(t,e,n)};$e.useTransition=function(){return Ht.H.useTransition()};$e.version="19.2.8"});var Wi=Es((CL,dx)=>{"use strict";dx.exports=fx()});var Mx=Es(Yt=>{"use strict";function Vm(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,s=t[i];if(0<Ih(s,e))t[i]=e,t[n]=s,n=i;else break e}}function Ts(t){return t.length===0?null:t[0]}function Uh(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,s=t.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=t[r],l=r+1,c=t[l];if(0>Ih(o,n))l<s&&0>Ih(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[r]=n,i=r);else if(l<s&&0>Ih(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Ih(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}Yt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(px=performance,Yt.unstable_now=function(){return px.now()}):(Hm=Date,mx=Hm.now(),Yt.unstable_now=function(){return Hm.now()-mx});var px,Hm,mx,Xs=[],Da=[],xw=1,Xi=null,Wn=3,Wm=!1,gc=!1,vc=!1,Xm=!1,yx=typeof setTimeout=="function"?setTimeout:null,xx=typeof clearTimeout=="function"?clearTimeout:null,gx=typeof setImmediate!="undefined"?setImmediate:null;function Lh(t){for(var e=Ts(Da);e!==null;){if(e.callback===null)Uh(Da);else if(e.startTime<=t)Uh(Da),e.sortIndex=e.expirationTime,Vm(Xs,e);else break;e=Ts(Da)}}function qm(t){if(vc=!1,Lh(t),!gc)if(Ts(Xs)!==null)gc=!0,To||(To=!0,Eo());else{var e=Ts(Da);e!==null&&Ym(qm,e.startTime-t)}}var To=!1,yc=-1,_x=5,bx=-1;function Sx(){return Xm?!0:!(Yt.unstable_now()-bx<_x)}function km(){if(Xm=!1,To){var t=Yt.unstable_now();bx=t;var e=!0;try{e:{gc=!1,vc&&(vc=!1,xx(yc),yc=-1),Wm=!0;var n=Wn;try{t:{for(Lh(t),Xi=Ts(Xs);Xi!==null&&!(Xi.expirationTime>t&&Sx());){var i=Xi.callback;if(typeof i=="function"){Xi.callback=null,Wn=Xi.priorityLevel;var s=i(Xi.expirationTime<=t);if(t=Yt.unstable_now(),typeof s=="function"){Xi.callback=s,Lh(t),e=!0;break t}Xi===Ts(Xs)&&Uh(Xs),Lh(t)}else Uh(Xs);Xi=Ts(Xs)}if(Xi!==null)e=!0;else{var a=Ts(Da);a!==null&&Ym(qm,a.startTime-t),e=!1}}break e}finally{Xi=null,Wn=n,Wm=!1}e=void 0}}finally{e?Eo():To=!1}}}var Eo;typeof gx=="function"?Eo=function(){gx(km)}:typeof MessageChannel!="undefined"?(Gm=new MessageChannel,vx=Gm.port2,Gm.port1.onmessage=km,Eo=function(){vx.postMessage(null)}):Eo=function(){yx(km,0)};var Gm,vx;function Ym(t,e){yc=yx(function(){t(Yt.unstable_now())},e)}Yt.unstable_IdlePriority=5;Yt.unstable_ImmediatePriority=1;Yt.unstable_LowPriority=4;Yt.unstable_NormalPriority=3;Yt.unstable_Profiling=null;Yt.unstable_UserBlockingPriority=2;Yt.unstable_cancelCallback=function(t){t.callback=null};Yt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_x=0<t?Math.floor(1e3/t):5};Yt.unstable_getCurrentPriorityLevel=function(){return Wn};Yt.unstable_next=function(t){switch(Wn){case 1:case 2:case 3:var e=3;break;default:e=Wn}var n=Wn;Wn=e;try{return t()}finally{Wn=n}};Yt.unstable_requestPaint=function(){Xm=!0};Yt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Wn;Wn=t;try{return e()}finally{Wn=n}};Yt.unstable_scheduleCallback=function(t,e,n){var i=Yt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,t={id:xw++,callback:e,priorityLevel:t,startTime:n,expirationTime:s,sortIndex:-1},n>i?(t.sortIndex=n,Vm(Da,t),Ts(Xs)===null&&t===Ts(Da)&&(vc?(xx(yc),yc=-1):vc=!0,Ym(qm,n-i))):(t.sortIndex=s,Vm(Xs,t),gc||Wm||(gc=!0,To||(To=!0,Eo()))),t};Yt.unstable_shouldYield=Sx;Yt.unstable_wrapCallback=function(t){var e=Wn;return function(){var n=Wn;Wn=e;try{return t.apply(this,arguments)}finally{Wn=n}}}});var Tx=Es((DL,Ex)=>{"use strict";Ex.exports=Mx()});var Ax=Es(ni=>{"use strict";var _w=Wi();function wx(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ia(){}var ti={d:{f:Ia,r:function(){throw Error(wx(522))},D:Ia,C:Ia,L:Ia,m:Ia,X:Ia,S:Ia,M:Ia},p:0,findDOMNode:null},bw=Symbol.for("react.portal");function Sw(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:bw,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var xc=_w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ph(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}ni.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ti;ni.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(wx(299));return Sw(t,e,null,n)};ni.flushSync=function(t){var e=xc.T,n=ti.p;try{if(xc.T=null,ti.p=2,t)return t()}finally{xc.T=e,ti.p=n,ti.d.f()}};ni.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,ti.d.C(t,e))};ni.prefetchDNS=function(t){typeof t=="string"&&ti.d.D(t)};ni.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=Ph(n,e.crossOrigin),s=typeof e.integrity=="string"?e.integrity:void 0,a=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?ti.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&ti.d.X(t,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};ni.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Ph(e.as,e.crossOrigin);ti.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&ti.d.M(t)};ni.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=Ph(n,e.crossOrigin);ti.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};ni.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Ph(e.as,e.crossOrigin);ti.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else ti.d.m(t)};ni.requestFormReset=function(t){ti.d.r(t)};ni.unstable_batchedUpdates=function(t,e){return t(e)};ni.useFormState=function(t,e,n){return xc.H.useFormState(t,e,n)};ni.useFormStatus=function(){return xc.H.useHostTransitionStatus()};ni.version="19.2.8"});var Nx=Es((LL,Cx)=>{"use strict";function Rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rx)}catch(t){console.error(t)}}Rx(),Cx.exports=Ax()});var G1=Es(od=>{"use strict";var bn=Tx(),nb=Wi(),Mw=Nx();function ne(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ib(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function au(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function sb(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ab(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Dx(t){if(au(t)!==t)throw Error(ne(188))}function Ew(t){var e=t.alternate;if(!e){if(e=au(t),e===null)throw Error(ne(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Dx(s),t;if(a===i)return Dx(s),e;a=a.sibling}throw Error(ne(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(ne(189))}}if(n.alternate!==i)throw Error(ne(190))}if(n.tag!==3)throw Error(ne(188));return n.stateNode.current===n?t:e}function rb(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=rb(t),e!==null)return e;t=t.sibling}return null}var Vt=Object.assign,Tw=Symbol.for("react.element"),Oh=Symbol.for("react.transitional.element"),Ac=Symbol.for("react.portal"),Do=Symbol.for("react.fragment"),ob=Symbol.for("react.strict_mode"),Ag=Symbol.for("react.profiler"),lb=Symbol.for("react.consumer"),$s=Symbol.for("react.context"),S0=Symbol.for("react.forward_ref"),Rg=Symbol.for("react.suspense"),Cg=Symbol.for("react.suspense_list"),M0=Symbol.for("react.memo"),La=Symbol.for("react.lazy"),Ng=Symbol.for("react.activity"),ww=Symbol.for("react.memo_cache_sentinel"),Ix=Symbol.iterator;function _c(t){return t===null||typeof t!="object"?null:(t=Ix&&t[Ix]||t["@@iterator"],typeof t=="function"?t:null)}var Aw=Symbol.for("react.client.reference");function Dg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Aw?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Do:return"Fragment";case Ag:return"Profiler";case ob:return"StrictMode";case Rg:return"Suspense";case Cg:return"SuspenseList";case Ng:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Ac:return"Portal";case $s:return t.displayName||"Context";case lb:return(t._context.displayName||"Context")+".Consumer";case S0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case M0:return e=t.displayName||null,e!==null?e:Dg(t.type)||"Memo";case La:e=t._payload,t=t._init;try{return Dg(t(e))}catch{}}return null}var Rc=Array.isArray,Ve=nb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=Mw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pr={pending:!1,data:null,method:null,action:null},Ig=[],Io=-1;function Ns(t){return{current:t}}function Rn(t){0>Io||(t.current=Ig[Io],Ig[Io]=null,Io--)}function Ot(t,e){Io++,Ig[Io]=t.current,t.current=e}var Cs=Ns(null),Xc=Ns(null),Wa=Ns(null),gf=Ns(null);function vf(t,e){switch(Ot(Wa,e),Ot(Xc,t),Ot(Cs,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?F_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=F_(e),t=R1(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Rn(Cs),Ot(Cs,t)}function Qo(){Rn(Cs),Rn(Xc),Rn(Wa)}function Lg(t){t.memoizedState!==null&&Ot(gf,t);var e=Cs.current,n=R1(e,t.type);e!==n&&(Ot(Xc,t),Ot(Cs,n))}function yf(t){Xc.current===t&&(Rn(Cs),Rn(Xc)),gf.current===t&&(Rn(gf),nu._currentValue=Pr)}var Zm,Lx;function Dr(t){if(Zm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Zm=e&&e[1]||"",Lx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zm+t+Lx}var Jm=!1;function Qm(t,e){if(!t||Jm)return"";Jm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(f){var h=f}Reflect.construct(t,[],p)}else{try{p.call()}catch(f){h=f}t.call(p.prototype)}}else{try{throw Error()}catch(f){h=f}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(f){if(f&&h&&typeof f.stack=="string")return[f.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=i&&0<=s);break}}}finally{Jm=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Dr(n):""}function Rw(t,e){switch(t.tag){case 26:case 27:case 5:return Dr(t.type);case 16:return Dr("Lazy");case 13:return t.child!==e&&e!==null?Dr("Suspense Fallback"):Dr("Suspense");case 19:return Dr("SuspenseList");case 0:case 15:return Qm(t.type,!1);case 11:return Qm(t.type.render,!1);case 1:return Qm(t.type,!0);case 31:return Dr("Activity");default:return""}}function Ux(t){try{var e="",n=null;do e+=Rw(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Ug=Object.prototype.hasOwnProperty,E0=bn.unstable_scheduleCallback,Km=bn.unstable_cancelCallback,Cw=bn.unstable_shouldYield,Nw=bn.unstable_requestPaint,Ri=bn.unstable_now,Dw=bn.unstable_getCurrentPriorityLevel,cb=bn.unstable_ImmediatePriority,ub=bn.unstable_UserBlockingPriority,xf=bn.unstable_NormalPriority,Iw=bn.unstable_LowPriority,hb=bn.unstable_IdlePriority,Lw=bn.log,Uw=bn.unstable_setDisableYieldValue,ru=null,Ci=null;function Fa(t){if(typeof Lw=="function"&&Uw(t),Ci&&typeof Ci.setStrictMode=="function")try{Ci.setStrictMode(ru,t)}catch{}}var Ni=Math.clz32?Math.clz32:Bw,Pw=Math.log,Ow=Math.LN2;function Bw(t){return t>>>=0,t===0?32:31-(Pw(t)/Ow|0)|0}var Bh=256,zh=262144,Fh=4194304;function Ir(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Xf(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var s=0,a=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Ir(i):(r&=o,r!==0?s=Ir(r):n||(n=o&~t,n!==0&&(s=Ir(n))))):(o=i&~a,o!==0?s=Ir(o):r!==0?s=Ir(r):n||(n=i&~t,n!==0&&(s=Ir(n)))),s===0?0:e!==0&&e!==s&&(e&a)===0&&(a=s&-s,n=e&-e,a>=n||a===32&&(n&4194048)!==0)?e:s}function ou(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function zw(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fb(){var t=Fh;return Fh<<=1,(Fh&62914560)===0&&(Fh=4194304),t}function jm(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function lu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Fw(t,e,n,i,s,a){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var u=31-Ni(n),p=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~p}i!==0&&db(t,i,0),a!==0&&s===0&&t.tag!==0&&(t.suspendedLanes|=a&~(r&~e))}function db(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Ni(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function pb(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ni(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}function mb(t,e){var n=e&-e;return n=(n&42)!==0?1:T0(n),(n&(t.suspendedLanes|e))!==0?0:n}function T0(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function w0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function gb(){var t=bt.p;return t!==0?t:(t=window.event,t===void 0?32:F1(t.type))}function Px(t,e){var n=bt.p;try{return bt.p=t,e()}finally{bt.p=n}}var ir=Math.random().toString(36).slice(2),Ln="__reactFiber$"+ir,mi="__reactProps$"+ir,ol="__reactContainer$"+ir,Pg="__reactEvents$"+ir,Hw="__reactListeners$"+ir,kw="__reactHandles$"+ir,Ox="__reactResources$"+ir,cu="__reactMarker$"+ir;function A0(t){delete t[Ln],delete t[mi],delete t[Pg],delete t[Hw],delete t[kw]}function Lo(t){var e=t[Ln];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ol]||n[Ln]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=W_(t);t!==null;){if(n=t[Ln])return n;t=W_(t)}return e}t=n,n=t.parentNode}return null}function ll(t){if(t=t[Ln]||t[ol]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Cc(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ne(33))}function Vo(t){var e=t[Ox];return e||(e=t[Ox]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function An(t){t[cu]=!0}var vb=new Set,yb={};function Xr(t,e){Ko(t,e),Ko(t+"Capture",e)}function Ko(t,e){for(yb[t]=e,t=0;t<e.length;t++)vb.add(e[t])}var Gw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bx={},zx={};function Vw(t){return Ug.call(zx,t)?!0:Ug.call(Bx,t)?!1:Gw.test(t)?zx[t]=!0:(Bx[t]=!0,!1)}function ef(t,e,n){if(Vw(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Hh(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function qs(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Yi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xb(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ww(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Og(t){if(!t._valueTracker){var e=xb(t)?"checked":"value";t._valueTracker=Ww(t,e,""+t[e])}}function _b(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=xb(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function _f(t){if(t=t||(typeof document!="undefined"?document:void 0),typeof t=="undefined")return null;try{return t.activeElement||t.body}catch{return t.body}}var Xw=/[\n"\\]/g;function Qi(t){return t.replace(Xw,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Bg(t,e,n,i,s,a,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Yi(e)):t.value!==""+Yi(e)&&(t.value=""+Yi(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?zg(t,r,Yi(e)):n!=null?zg(t,r,Yi(n)):i!=null&&t.removeAttribute("value"),s==null&&a!=null&&(t.defaultChecked=!!a),s!=null&&(t.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Yi(o):t.removeAttribute("name")}function bb(t,e,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(t.type=a),e!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||e!=null)){Og(t);return}n=n!=null?""+Yi(n):"",e=e!=null?""+Yi(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i!=null?i:s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Og(t)}function zg(t,e,n){e==="number"&&_f(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Wo(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Yi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Sb(t,e,n){if(e!=null&&(e=""+Yi(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Yi(n):""}function Mb(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(ne(92));if(Rc(i)){if(1<i.length)throw Error(ne(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Yi(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),Og(t)}function jo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var qw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fx(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||qw.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Eb(t,e,n){if(e!=null&&typeof e!="object")throw Error(ne(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var s in e)i=e[s],e.hasOwnProperty(s)&&n[s]!==i&&Fx(t,s,i)}else for(var a in e)e.hasOwnProperty(a)&&Fx(t,a,e[a])}function R0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function tf(t){return Zw.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ea(){}var Fg=null;function C0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Uo=null,Xo=null;function Hx(t){var e=ll(t);if(e&&(t=e.stateNode)){var n=t[mi]||null;e:switch(t=e.stateNode,e.type){case"input":if(Bg(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qi(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=i[mi]||null;if(!s)throw Error(ne(90));Bg(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&_b(i)}break e;case"textarea":Sb(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&Wo(t,!!n.multiple,e,!1)}}}var $m=!1;function Tb(t,e,n){if($m)return t(e,n);$m=!0;try{var i=t(e);return i}finally{if($m=!1,(Uo!==null||Xo!==null)&&(id(),Uo&&(e=Uo,t=Xo,Xo=Uo=null,Hx(e),t)))for(e=0;e<t.length;e++)Hx(t[e])}}function qc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[mi]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ne(231,e,typeof n));return n}var aa=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),Hg=!1;if(aa)try{wo={},Object.defineProperty(wo,"passive",{get:function(){Hg=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{Hg=!1}var wo,Ha=null,N0=null,nf=null;function wb(){if(nf)return nf;var t,e=N0,n=e.length,i,s="value"in Ha?Ha.value:Ha.textContent,a=s.length;for(t=0;t<n&&e[t]===s[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===s[a-i];i++);return nf=s.slice(t,1<i?1-i:void 0)}function sf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kh(){return!0}function kx(){return!1}function gi(t){function e(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?kh:kx,this.isPropagationStopped=kx,this}return Vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=kh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=kh)},persist:function(){},isPersistent:kh}),e}var qr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qf=gi(qr),uu=Vt({},qr,{view:0,detail:0}),Jw=gi(uu),eg,tg,bc,Yf=Vt({},uu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:D0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bc&&(bc&&t.type==="mousemove"?(eg=t.screenX-bc.screenX,tg=t.screenY-bc.screenY):tg=eg=0,bc=t),eg)},movementY:function(t){return"movementY"in t?t.movementY:tg}}),Gx=gi(Yf),Qw=Vt({},Yf,{dataTransfer:0}),Kw=gi(Qw),jw=Vt({},uu,{relatedTarget:0}),ng=gi(jw),$w=Vt({},qr,{animationName:0,elapsedTime:0,pseudoElement:0}),eA=gi($w),tA=Vt({},qr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nA=gi(tA),iA=Vt({},qr,{data:0}),Vx=gi(iA),sA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},aA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=rA[t])?!!e[t]:!1}function D0(){return oA}var lA=Vt({},uu,{key:function(t){if(t.key){var e=sA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=sf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?aA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:D0,charCode:function(t){return t.type==="keypress"?sf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?sf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cA=gi(lA),uA=Vt({},Yf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wx=gi(uA),hA=Vt({},uu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:D0}),fA=gi(hA),dA=Vt({},qr,{propertyName:0,elapsedTime:0,pseudoElement:0}),pA=gi(dA),mA=Vt({},Yf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gA=gi(mA),vA=Vt({},qr,{newState:0,oldState:0}),yA=gi(vA),xA=[9,13,27,32],I0=aa&&"CompositionEvent"in window,Ic=null;aa&&"documentMode"in document&&(Ic=document.documentMode);var _A=aa&&"TextEvent"in window&&!Ic,Ab=aa&&(!I0||Ic&&8<Ic&&11>=Ic),Xx=" ",qx=!1;function Rb(t,e){switch(t){case"keyup":return xA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cb(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Po=!1;function bA(t,e){switch(t){case"compositionend":return Cb(e);case"keypress":return e.which!==32?null:(qx=!0,Xx);case"textInput":return t=e.data,t===Xx&&qx?null:t;default:return null}}function SA(t,e){if(Po)return t==="compositionend"||!I0&&Rb(t,e)?(t=wb(),nf=N0=Ha=null,Po=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ab&&e.locale!=="ko"?null:e.data;default:return null}}var MA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yx(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!MA[t.type]:e==="textarea"}function Nb(t,e,n,i){Uo?Xo?Xo.push(i):Xo=[i]:Uo=i,e=zf(e,"onChange"),0<e.length&&(n=new qf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Lc=null,Yc=null;function EA(t){T1(t,0)}function Zf(t){var e=Cc(t);if(_b(e))return t}function Zx(t,e){if(t==="change")return e}var Db=!1;aa&&(aa?(Vh="oninput"in document,Vh||(ig=document.createElement("div"),ig.setAttribute("oninput","return;"),Vh=typeof ig.oninput=="function"),Gh=Vh):Gh=!1,Db=Gh&&(!document.documentMode||9<document.documentMode));var Gh,Vh,ig;function Jx(){Lc&&(Lc.detachEvent("onpropertychange",Ib),Yc=Lc=null)}function Ib(t){if(t.propertyName==="value"&&Zf(Yc)){var e=[];Nb(e,Yc,t,C0(t)),Tb(EA,e)}}function TA(t,e,n){t==="focusin"?(Jx(),Lc=e,Yc=n,Lc.attachEvent("onpropertychange",Ib)):t==="focusout"&&Jx()}function wA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Zf(Yc)}function AA(t,e){if(t==="click")return Zf(e)}function RA(t,e){if(t==="input"||t==="change")return Zf(e)}function CA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ii=typeof Object.is=="function"?Object.is:CA;function Zc(t,e){if(Ii(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Ug.call(e,s)||!Ii(t[s],e[s]))return!1}return!0}function Qx(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Kx(t,e){var n=Qx(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qx(n)}}function Lb(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Lb(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ub(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=_f(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=_f(t.document)}return e}function L0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var NA=aa&&"documentMode"in document&&11>=document.documentMode,Oo=null,kg=null,Uc=null,Gg=!1;function jx(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gg||Oo==null||Oo!==_f(i)||(i=Oo,"selectionStart"in i&&L0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Uc&&Zc(Uc,i)||(Uc=i,i=zf(kg,"onSelect"),0<i.length&&(e=new qf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Oo)))}function Nr(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Bo={animationend:Nr("Animation","AnimationEnd"),animationiteration:Nr("Animation","AnimationIteration"),animationstart:Nr("Animation","AnimationStart"),transitionrun:Nr("Transition","TransitionRun"),transitionstart:Nr("Transition","TransitionStart"),transitioncancel:Nr("Transition","TransitionCancel"),transitionend:Nr("Transition","TransitionEnd")},sg={},Pb={};aa&&(Pb=document.createElement("div").style,"AnimationEvent"in window||(delete Bo.animationend.animation,delete Bo.animationiteration.animation,delete Bo.animationstart.animation),"TransitionEvent"in window||delete Bo.transitionend.transition);function Yr(t){if(sg[t])return sg[t];if(!Bo[t])return t;var e=Bo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Pb)return sg[t]=e[n];return t}var Ob=Yr("animationend"),Bb=Yr("animationiteration"),zb=Yr("animationstart"),DA=Yr("transitionrun"),IA=Yr("transitionstart"),LA=Yr("transitioncancel"),Fb=Yr("transitionend"),Hb=new Map,Vg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vg.push("scrollEnd");function ps(t,e){Hb.set(t,e),Xr(e,[t])}var bf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},qi=[],zo=0,U0=0;function Jf(){for(var t=zo,e=U0=zo=0;e<t;){var n=qi[e];qi[e++]=null;var i=qi[e];qi[e++]=null;var s=qi[e];qi[e++]=null;var a=qi[e];if(qi[e++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&kb(n,s,a)}}function Qf(t,e,n,i){qi[zo++]=t,qi[zo++]=e,qi[zo++]=n,qi[zo++]=i,U0|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function P0(t,e,n,i){return Qf(t,e,n,i),Sf(t)}function Zr(t,e){return Qf(t,null,null,e),Sf(t)}function kb(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=t.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(t=a.stateNode,t===null||t._visibility&1||(s=!0)),t=a,a=a.return;return t.tag===3?(a=t.stateNode,s&&e!==null&&(s=31-Ni(n),t=a.hiddenUpdates,i=t[s],i===null?t[s]=[e]:i.push(e),e.lane=n|536870912),a):null}function Sf(t){if(50<Vc)throw Vc=0,u0=null,Error(ne(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Fo={};function UA(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(t,e,n,i){return new UA(t,e,n,i)}function O0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,e){var n=t.alternate;return n===null?(n=wi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Gb(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function af(t,e,n,i,s,a){var r=0;if(i=t,typeof t=="function")O0(t)&&(r=1);else if(typeof t=="string")r=B2(t,n,Cs.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Ng:return t=wi(31,n,e,s),t.elementType=Ng,t.lanes=a,t;case Do:return Or(n.children,s,a,e);case ob:r=8,s|=24;break;case Ag:return t=wi(12,n,e,s|2),t.elementType=Ag,t.lanes=a,t;case Rg:return t=wi(13,n,e,s),t.elementType=Rg,t.lanes=a,t;case Cg:return t=wi(19,n,e,s),t.elementType=Cg,t.lanes=a,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case $s:r=10;break e;case lb:r=9;break e;case S0:r=11;break e;case M0:r=14;break e;case La:r=16,i=null;break e}r=29,n=Error(ne(130,t===null?"null":typeof t,"")),i=null}return e=wi(r,n,e,s),e.elementType=t,e.type=i,e.lanes=a,e}function Or(t,e,n,i){return t=wi(7,t,i,e),t.lanes=n,t}function ag(t,e,n){return t=wi(6,t,null,e),t.lanes=n,t}function Vb(t){var e=wi(18,null,null,0);return e.stateNode=t,e}function rg(t,e,n){return e=wi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var $x=new WeakMap;function Ki(t,e){if(typeof t=="object"&&t!==null){var n=$x.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Ux(e)},$x.set(t,e),e)}return{value:t,source:e,stack:Ux(e)}}var Ho=[],ko=0,Mf=null,Jc=0,Zi=[],Ji=0,$a=null,ws=1,As="";function Ks(t,e){Ho[ko++]=Jc,Ho[ko++]=Mf,Mf=t,Jc=e}function Wb(t,e,n){Zi[Ji++]=ws,Zi[Ji++]=As,Zi[Ji++]=$a,$a=t;var i=ws;t=As;var s=32-Ni(i)-1;i&=~(1<<s),n+=1;var a=32-Ni(e)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ws=1<<32-Ni(e)+s|n<<s|i,As=a+t}else ws=1<<a|n<<s|i,As=t}function B0(t){t.return!==null&&(Ks(t,1),Wb(t,1,0))}function z0(t){for(;t===Mf;)Mf=Ho[--ko],Ho[ko]=null,Jc=Ho[--ko],Ho[ko]=null;for(;t===$a;)$a=Zi[--Ji],Zi[Ji]=null,As=Zi[--Ji],Zi[Ji]=null,ws=Zi[--Ji],Zi[Ji]=null}function Xb(t,e){Zi[Ji++]=ws,Zi[Ji++]=As,Zi[Ji++]=$a,ws=e.id,As=e.overflow,$a=t}var Un=null,Gt=null,dt=!1,Xa=null,ji=!1,Wg=Error(ne(519));function er(t){var e=Error(ne(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qc(Ki(e,t)),Wg}function e_(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[Ln]=t,e[mi]=i,n){case"dialog":rt("cancel",e),rt("close",e);break;case"iframe":case"object":case"embed":rt("load",e);break;case"video":case"audio":for(n=0;n<eu.length;n++)rt(eu[n],e);break;case"source":rt("error",e);break;case"img":case"image":case"link":rt("error",e),rt("load",e);break;case"details":rt("toggle",e);break;case"input":rt("invalid",e),bb(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":rt("invalid",e);break;case"textarea":rt("invalid",e),Mb(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||A1(e.textContent,n)?(i.popover!=null&&(rt("beforetoggle",e),rt("toggle",e)),i.onScroll!=null&&rt("scroll",e),i.onScrollEnd!=null&&rt("scrollend",e),i.onClick!=null&&(e.onclick=ea),e=!0):e=!1,e||er(t,!0)}function t_(t){for(Un=t.return;Un;)switch(Un.tag){case 5:case 31:case 13:ji=!1;return;case 27:case 3:ji=!0;return;default:Un=Un.return}}function Ao(t){if(t!==Un)return!1;if(!dt)return t_(t),dt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||m0(t.type,t.memoizedProps)),n=!n),n&&Gt&&er(t),t_(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));Gt=V_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));Gt=V_(t)}else e===27?(e=Gt,sr(t.type)?(t=x0,x0=null,Gt=t):Gt=e):Gt=Un?es(t.stateNode.nextSibling):null;return!0}function Hr(){Gt=Un=null,dt=!1}function og(){var t=Xa;return t!==null&&(di===null?di=t:di.push.apply(di,t),Xa=null),t}function Qc(t){Xa===null?Xa=[t]:Xa.push(t)}var Xg=Ns(null),Jr=null,ta=null;function Pa(t,e,n){Ot(Xg,e._currentValue),e._currentValue=n}function ia(t){t._currentValue=Xg.current,Rn(Xg)}function qg(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Yg(t,e,n,i){var s=t.child;for(s!==null&&(s.return=t);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;e:for(;a!==null;){var o=a;a=s;for(var l=0;l<e.length;l++)if(o.context===e[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),qg(a.return,n,t),i||(r=null);break e}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(ne(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),qg(r,n,t),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function cl(t,e,n,i){t=null;for(var s=e,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(ne(387));if(r=r.memoizedProps,r!==null){var o=s.type;Ii(s.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(s===gf.current){if(r=s.alternate,r===null)throw Error(ne(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(t!==null?t.push(nu):t=[nu])}s=s.return}t!==null&&Yg(e,t,n,i),e.flags|=262144}function Ef(t){for(t=t.firstContext;t!==null;){if(!Ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function kr(t){Jr=t,ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Pn(t){return qb(Jr,t)}function Wh(t,e){return Jr===null&&kr(t),qb(t,e)}function qb(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},ta===null){if(t===null)throw Error(ne(308));ta=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ta=ta.next=e;return n}var PA=typeof AbortController!="undefined"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},OA=bn.unstable_scheduleCallback,BA=bn.unstable_NormalPriority,mn={$$typeof:$s,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function F0(){return{controller:new PA,data:new Map,refCount:0}}function hu(t){t.refCount--,t.refCount===0&&OA(BA,function(){t.controller.abort()})}var Pc=null,Zg=0,$o=0,qo=null;function zA(t,e){if(Pc===null){var n=Pc=[];Zg=0,$o=uv(),qo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Zg++,e.then(n_,n_),e}function n_(){if(--Zg===0&&Pc!==null){qo!==null&&(qo.status="fulfilled");var t=Pc;Pc=null,$o=0,qo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function FA(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var s=0;s<n.length;s++)(0,n[s])(e)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var i_=Ve.S;Ve.S=function(t,e){r1=Ri(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&zA(t,e),i_!==null&&i_(t,e)};var Br=Ns(null);function H0(){var t=Br.current;return t!==null?t:Lt.pooledCache}function rf(t,e){e===null?Ot(Br,Br.current):Ot(Br,e.pool)}function Yb(){var t=H0();return t===null?null:{parent:mn._currentValue,pool:t}}var ul=Error(ne(460)),k0=Error(ne(474)),Kf=Error(ne(542)),Tf={then:function(){}};function s_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Zb(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(ea,ea),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,r_(t),t;default:if(typeof e.status=="string")e.then(ea,ea);else{if(t=Lt,t!==null&&100<t.shellSuspendCounter)throw Error(ne(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var s=e;s.status="fulfilled",s.value=i}},function(i){if(e.status==="pending"){var s=e;s.status="rejected",s.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,r_(t),t}throw zr=e,ul}}function Lr(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(zr=n,ul):n}}var zr=null;function a_(){if(zr===null)throw Error(ne(459));var t=zr;return zr=null,t}function r_(t){if(t===ul||t===Kf)throw Error(ne(483))}var Yo=null,Kc=0;function Xh(t){var e=Kc;return Kc+=1,Yo===null&&(Yo=[]),Zb(Yo,t,e)}function Sc(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function qh(t,e){throw e.$$typeof===Tw?Error(ne(525)):(t=Object.prototype.toString.call(e),Error(ne(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Jb(t){function e(d,v){if(t){var _=d.deletions;_===null?(d.deletions=[v],d.flags|=16):_.push(v)}}function n(d,v){if(!t)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d){for(var v=new Map;d!==null;)d.key!==null?v.set(d.key,d):v.set(d.index,d),d=d.sibling;return v}function s(d,v){return d=na(d,v),d.index=0,d.sibling=null,d}function a(d,v,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<v?(d.flags|=67108866,v):_):(d.flags|=67108866,v)):(d.flags|=1048576,v)}function r(d){return t&&d.alternate===null&&(d.flags|=67108866),d}function o(d,v,_,b){return v===null||v.tag!==6?(v=ag(_,d.mode,b),v.return=d,v):(v=s(v,_),v.return=d,v)}function l(d,v,_,b){var T=_.type;return T===Do?u(d,v,_.props.children,b,_.key):v!==null&&(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===La&&Lr(T)===v.type)?(v=s(v,_.props),Sc(v,_),v.return=d,v):(v=af(_.type,_.key,_.props,null,d.mode,b),Sc(v,_),v.return=d,v)}function c(d,v,_,b){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=rg(_,d.mode,b),v.return=d,v):(v=s(v,_.children||[]),v.return=d,v)}function u(d,v,_,b,T){return v===null||v.tag!==7?(v=Or(_,d.mode,b,T),v.return=d,v):(v=s(v,_),v.return=d,v)}function p(d,v,_){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=ag(""+v,d.mode,_),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Oh:return _=af(v.type,v.key,v.props,null,d.mode,_),Sc(_,v),_.return=d,_;case Ac:return v=rg(v,d.mode,_),v.return=d,v;case La:return v=Lr(v),p(d,v,_)}if(Rc(v)||_c(v))return v=Or(v,d.mode,_,null),v.return=d,v;if(typeof v.then=="function")return p(d,Xh(v),_);if(v.$$typeof===$s)return p(d,Wh(d,v),_);qh(d,v)}return null}function h(d,v,_,b){var T=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return T!==null?null:o(d,v,""+_,b);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Oh:return _.key===T?l(d,v,_,b):null;case Ac:return _.key===T?c(d,v,_,b):null;case La:return _=Lr(_),h(d,v,_,b)}if(Rc(_)||_c(_))return T!==null?null:u(d,v,_,b,null);if(typeof _.then=="function")return h(d,v,Xh(_),b);if(_.$$typeof===$s)return h(d,v,Wh(d,_),b);qh(d,_)}return null}function f(d,v,_,b,T){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return d=d.get(_)||null,o(v,d,""+b,T);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Oh:return d=d.get(b.key===null?_:b.key)||null,l(v,d,b,T);case Ac:return d=d.get(b.key===null?_:b.key)||null,c(v,d,b,T);case La:return b=Lr(b),f(d,v,_,b,T)}if(Rc(b)||_c(b))return d=d.get(_)||null,u(v,d,b,T,null);if(typeof b.then=="function")return f(d,v,_,Xh(b),T);if(b.$$typeof===$s)return f(d,v,_,Wh(v,b),T);qh(v,b)}return null}function g(d,v,_,b){for(var T=null,w=null,y=v,E=v=0,D=null;y!==null&&E<_.length;E++){y.index>E?(D=y,y=null):D=y.sibling;var R=h(d,y,_[E],b);if(R===null){y===null&&(y=D);break}t&&y&&R.alternate===null&&e(d,y),v=a(R,v,E),w===null?T=R:w.sibling=R,w=R,y=D}if(E===_.length)return n(d,y),dt&&Ks(d,E),T;if(y===null){for(;E<_.length;E++)y=p(d,_[E],b),y!==null&&(v=a(y,v,E),w===null?T=y:w.sibling=y,w=y);return dt&&Ks(d,E),T}for(y=i(y);E<_.length;E++)D=f(y,d,E,_[E],b),D!==null&&(t&&D.alternate!==null&&y.delete(D.key===null?E:D.key),v=a(D,v,E),w===null?T=D:w.sibling=D,w=D);return t&&y.forEach(function(U){return e(d,U)}),dt&&Ks(d,E),T}function x(d,v,_,b){if(_==null)throw Error(ne(151));for(var T=null,w=null,y=v,E=v=0,D=null,R=_.next();y!==null&&!R.done;E++,R=_.next()){y.index>E?(D=y,y=null):D=y.sibling;var U=h(d,y,R.value,b);if(U===null){y===null&&(y=D);break}t&&y&&U.alternate===null&&e(d,y),v=a(U,v,E),w===null?T=U:w.sibling=U,w=U,y=D}if(R.done)return n(d,y),dt&&Ks(d,E),T;if(y===null){for(;!R.done;E++,R=_.next())R=p(d,R.value,b),R!==null&&(v=a(R,v,E),w===null?T=R:w.sibling=R,w=R);return dt&&Ks(d,E),T}for(y=i(y);!R.done;E++,R=_.next())R=f(y,d,E,R.value,b),R!==null&&(t&&R.alternate!==null&&y.delete(R.key===null?E:R.key),v=a(R,v,E),w===null?T=R:w.sibling=R,w=R);return t&&y.forEach(function(z){return e(d,z)}),dt&&Ks(d,E),T}function m(d,v,_,b){if(typeof _=="object"&&_!==null&&_.type===Do&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Oh:e:{for(var T=_.key;v!==null;){if(v.key===T){if(T=_.type,T===Do){if(v.tag===7){n(d,v.sibling),b=s(v,_.props.children),b.return=d,d=b;break e}}else if(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===La&&Lr(T)===v.type){n(d,v.sibling),b=s(v,_.props),Sc(b,_),b.return=d,d=b;break e}n(d,v);break}else e(d,v);v=v.sibling}_.type===Do?(b=Or(_.props.children,d.mode,b,_.key),b.return=d,d=b):(b=af(_.type,_.key,_.props,null,d.mode,b),Sc(b,_),b.return=d,d=b)}return r(d);case Ac:e:{for(T=_.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(d,v.sibling),b=s(v,_.children||[]),b.return=d,d=b;break e}else{n(d,v);break}else e(d,v);v=v.sibling}b=rg(_,d.mode,b),b.return=d,d=b}return r(d);case La:return _=Lr(_),m(d,v,_,b)}if(Rc(_))return g(d,v,_,b);if(_c(_)){if(T=_c(_),typeof T!="function")throw Error(ne(150));return _=T.call(_),x(d,v,_,b)}if(typeof _.then=="function")return m(d,v,Xh(_),b);if(_.$$typeof===$s)return m(d,v,Wh(d,_),b);qh(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,v!==null&&v.tag===6?(n(d,v.sibling),b=s(v,_),b.return=d,d=b):(n(d,v),b=ag(_,d.mode,b),b.return=d,d=b),r(d)):n(d,v)}return function(d,v,_,b){try{Kc=0;var T=m(d,v,_,b);return Yo=null,T}catch(y){if(y===ul||y===Kf)throw y;var w=wi(29,y,null,d.mode);return w.lanes=b,w.return=d,w}}}var Gr=Jb(!0),Qb=Jb(!1),Ua=!1;function G0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(_t&2)!==0){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,e=Sf(t),kb(t,null,n),e}return Qf(t,i,e,n),Sf(t)}function Oc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,pb(t,n)}}function lg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=e:a=a.next=e}else s=a=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Qg=!1;function Bc(){if(Qg){var t=qo;if(t!==null)throw t}}function zc(t,e,n,i){Qg=!1;var s=t.updateQueue;Ua=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,u=c=l=null,o=a;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(ft&h)===h:(i&h)===h){h!==0&&h===$o&&(Qg=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var g=t,x=o;h=e;var m=n;switch(x.tag){case 1:if(g=x.payload,typeof g=="function"){p=g.call(m,p,h);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,h=typeof g=="function"?g.call(m,p,h):g,h==null)break e;p=Vt({},p,h);break e;case 2:Ua=!0}}h=o.callback,h!==null&&(t.flags|=64,f&&(t.flags|=8192),f=s.callbacks,f===null?s.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=p):u=u.next=f,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);u===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),nr|=r,t.lanes=r,t.memoizedState=p}}function Kb(t,e){if(typeof t!="function")throw Error(ne(191,t));t.call(e)}function jb(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Kb(n[t],e)}var el=Ns(null),wf=Ns(0);function o_(t,e){t=ca,Ot(wf,t),Ot(el,e),ca=t|e.baseLanes}function Kg(){Ot(wf,ca),Ot(el,el.current)}function V0(){ca=wf.current,Rn(el),Rn(wf)}var Li=Ns(null),$i=null;function Oa(t){var e=t.alternate;Ot(on,on.current&1),Ot(Li,t),$i===null&&(e===null||el.current!==null||e.memoizedState!==null)&&($i=t)}function jg(t){Ot(on,on.current),Ot(Li,t),$i===null&&($i=t)}function $b(t){t.tag===22?(Ot(on,on.current),Ot(Li,t),$i===null&&($i=t)):Ba(t)}function Ba(){Ot(on,on.current),Ot(Li,Li.current)}function Ti(t){Rn(Li),$i===t&&($i=null),Rn(on)}var on=Ns(0);function Af(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||v0(n)||y0(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ra=0,tt=null,Rt=null,dn=null,Rf=!1,Zo=!1,Vr=!1,Cf=0,jc=0,Jo=null,HA=0;function nn(){throw Error(ne(321))}function W0(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ii(t[n],e[n]))return!1;return!0}function X0(t,e,n,i,s,a){return ra=a,tt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ve.H=t===null||t.memoizedState===null?NS:nv,Vr=!1,a=n(i,s),Vr=!1,Zo&&(a=tS(e,n,i,s)),eS(t),a}function eS(t){Ve.H=$c;var e=Rt!==null&&Rt.next!==null;if(ra=0,dn=Rt=tt=null,Rf=!1,jc=0,Jo=null,e)throw Error(ne(300));t===null||gn||(t=t.dependencies,t!==null&&Ef(t)&&(gn=!0))}function tS(t,e,n,i){tt=t;var s=0;do{if(Zo&&(Jo=null),jc=0,Zo=!1,25<=s)throw Error(ne(301));if(s+=1,dn=Rt=null,t.updateQueue!=null){var a=t.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ve.H=DS,a=e(n,i)}while(Zo);return a}function kA(){var t=Ve.H,e=t.useState()[0];return e=typeof e.then=="function"?fu(e):e,t=t.useState()[0],(Rt!==null?Rt.memoizedState:null)!==t&&(tt.flags|=1024),e}function q0(){var t=Cf!==0;return Cf=0,t}function Y0(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Z0(t){if(Rf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Rf=!1}ra=0,dn=Rt=tt=null,Zo=!1,jc=Cf=0,Jo=null}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?tt.memoizedState=dn=t:dn=dn.next=t,dn}function ln(){if(Rt===null){var t=tt.alternate;t=t!==null?t.memoizedState:null}else t=Rt.next;var e=dn===null?tt.memoizedState:dn.next;if(e!==null)dn=e,Rt=t;else{if(t===null)throw tt.alternate===null?Error(ne(467)):Error(ne(310));Rt=t,t={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},dn===null?tt.memoizedState=dn=t:dn=dn.next=t}return dn}function jf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fu(t){var e=jc;return jc+=1,Jo===null&&(Jo=[]),t=Zb(Jo,t,e),e=tt,(dn===null?e.memoizedState:dn.next)===null&&(e=e.alternate,Ve.H=e===null||e.memoizedState===null?NS:nv),t}function $f(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return fu(t);if(t.$$typeof===$s)return Pn(t)}throw Error(ne(438,String(t)))}function J0(t){var e=null,n=tt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=tt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(s){return s.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=jf(),tt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=ww;return e.index++,n}function oa(t,e){return typeof e=="function"?e(t):e}function of(t){var e=ln();return Q0(e,Rt,t)}function Q0(t,e,n){var i=t.queue;if(i===null)throw Error(ne(311));i.lastRenderedReducer=n;var s=t.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}e.baseQueue=s=a,i.pending=null}if(a=t.baseState,s===null)t.memoizedState=a;else{e=s.next;var o=r=null,l=null,c=e,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ft&p)===p:(ra&p)===p){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===$o&&(u=!0);else if((ra&h)===h){c=c.next,h===$o&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,tt.lanes|=h,nr|=h;p=c.action,Vr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else h={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,tt.lanes|=p,nr|=p;c=c.next}while(c!==null&&c!==e);if(l===null?r=a:l.next=o,!Ii(a,t.memoizedState)&&(gn=!0,u&&(n=qo,n!==null)))throw n;t.memoizedState=a,t.baseState=r,t.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function cg(t){var e=ln(),n=e.queue;if(n===null)throw Error(ne(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,a=e.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=t(a,r.action),r=r.next;while(r!==s);Ii(a,e.memoizedState)||(gn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function nS(t,e,n){var i=tt,s=ln(),a=dt;if(a){if(n===void 0)throw Error(ne(407));n=n()}else n=e();var r=!Ii((Rt||s).memoizedState,n);if(r&&(s.memoizedState=n,gn=!0),s=s.queue,K0(aS.bind(null,i,s,t),[t]),s.getSnapshot!==e||r||dn!==null&&dn.memoizedState.tag&1){if(i.flags|=2048,tl(9,{destroy:void 0},sS.bind(null,i,s,n,e),null),Lt===null)throw Error(ne(349));a||(ra&127)!==0||iS(i,e,n)}return n}function iS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=tt.updateQueue,e===null?(e=jf(),tt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function sS(t,e,n,i){e.value=n,e.getSnapshot=i,rS(e)&&oS(t)}function aS(t,e,n){return n(function(){rS(e)&&oS(t)})}function rS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ii(t,n)}catch{return!0}}function oS(t){var e=Zr(t,2);e!==null&&pi(e,t,2)}function $g(t){var e=ii();if(typeof t=="function"){var n=t;if(t=n(),Vr){Fa(!0);try{n()}finally{Fa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},e}function lS(t,e,n,i){return t.baseState=n,Q0(t,Rt,typeof i=="function"?i:oa)}function GA(t,e,n,i,s){if(td(t))throw Error(ne(485));if(t=e.action,t!==null){var a={payload:s,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ve.T!==null?n(!0):a.isTransition=!1,i(a),n=e.pending,n===null?(a.next=e.pending=a,cS(e,a)):(a.next=n.next,e.pending=n.next=a)}}function cS(t,e){var n=e.action,i=e.payload,s=t.state;if(e.isTransition){var a=Ve.T,r={};Ve.T=r;try{var o=n(s,i),l=Ve.S;l!==null&&l(r,o),l_(t,e,o)}catch(c){e0(t,e,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ve.T=a}}else try{a=n(s,i),l_(t,e,a)}catch(c){e0(t,e,c)}}function l_(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){c_(t,e,i)},function(i){return e0(t,e,i)}):c_(t,e,n)}function c_(t,e,n){e.status="fulfilled",e.value=n,uS(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,cS(t,n)))}function e0(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,uS(e),e=e.next;while(e!==i)}t.action=null}function uS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function hS(t,e){return e}function u_(t,e){if(dt){var n=Lt.formState;if(n!==null){e:{var i=tt;if(dt){if(Gt){t:{for(var s=Gt,a=ji;s.nodeType!==8;){if(!a){s=null;break t}if(s=es(s.nextSibling),s===null){s=null;break t}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Gt=es(s.nextSibling),i=s.data==="F!";break e}}er(i)}i=!1}i&&(e=n[0])}}return n=ii(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hS,lastRenderedState:e},n.queue=i,n=AS.bind(null,tt,i),i.dispatch=n,i=$g(!1),a=tv.bind(null,tt,!1,i.queue),i=ii(),s={state:e,dispatch:null,action:t,pending:null},i.queue=s,n=GA.bind(null,tt,s,a,n),s.dispatch=n,i.memoizedState=t,[e,n,!1]}function h_(t){var e=ln();return fS(e,Rt,t)}function fS(t,e,n){if(e=Q0(t,e,hS)[0],t=of(oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=fu(e)}catch(r){throw r===ul?Kf:r}else i=e;e=ln();var s=e.queue,a=s.dispatch;return n!==e.memoizedState&&(tt.flags|=2048,tl(9,{destroy:void 0},VA.bind(null,s,n),null)),[i,a,t]}function VA(t,e){t.action=e}function f_(t){var e=ln(),n=Rt;if(n!==null)return fS(e,n,t);ln(),e=e.memoizedState,n=ln();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function tl(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=tt.updateQueue,e===null&&(e=jf(),tt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function dS(){return ln().memoizedState}function lf(t,e,n,i){var s=ii();tt.flags|=t,s.memoizedState=tl(1|e,{destroy:void 0},n,i===void 0?null:i)}function ed(t,e,n,i){var s=ln();i=i===void 0?null:i;var a=s.memoizedState.inst;Rt!==null&&i!==null&&W0(i,Rt.memoizedState.deps)?s.memoizedState=tl(e,a,n,i):(tt.flags|=t,s.memoizedState=tl(1|e,a,n,i))}function d_(t,e){lf(8390656,8,t,e)}function K0(t,e){ed(2048,8,t,e)}function WA(t){tt.flags|=4;var e=tt.updateQueue;if(e===null)e=jf(),tt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function pS(t){var e=ln().memoizedState;return WA({ref:e,nextImpl:t}),function(){if((_t&2)!==0)throw Error(ne(440));return e.impl.apply(void 0,arguments)}}function mS(t,e){return ed(4,2,t,e)}function gS(t,e){return ed(4,4,t,e)}function vS(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function yS(t,e,n){n=n!=null?n.concat([t]):null,ed(4,4,vS.bind(null,e,t),n)}function j0(){}function xS(t,e){var n=ln();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&W0(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function _S(t,e){var n=ln();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&W0(e,i[1]))return i[0];if(i=t(),Vr){Fa(!0);try{t()}finally{Fa(!1)}}return n.memoizedState=[i,e],i}function $0(t,e,n){return n===void 0||(ra&1073741824)!==0&&(ft&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=l1(),tt.lanes|=t,nr|=t,n)}function bS(t,e,n,i){return Ii(n,e)?n:el.current!==null?(t=$0(t,n,i),Ii(t,e)||(gn=!0),t):(ra&42)===0||(ra&1073741824)!==0&&(ft&261930)===0?(gn=!0,t.memoizedState=n):(t=l1(),tt.lanes|=t,nr|=t,e)}function SS(t,e,n,i,s){var a=bt.p;bt.p=a!==0&&8>a?a:8;var r=Ve.T,o={};Ve.T=o,tv(t,!1,e,n);try{var l=s(),c=Ve.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=FA(l,i);Fc(t,e,u,Di(t))}else Fc(t,e,i,Di(t))}catch(p){Fc(t,e,{then:function(){},status:"rejected",reason:p},Di())}finally{bt.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ve.T=r}}function XA(){}function t0(t,e,n,i){if(t.tag!==5)throw Error(ne(476));var s=MS(t).queue;SS(t,s,e,Pr,n===null?XA:function(){return ES(t),n(i)})}function MS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Pr,baseState:Pr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:Pr},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ES(t){var e=MS(t);e.next===null&&(e=t.alternate.memoizedState),Fc(t,e.next.queue,{},Di())}function ev(){return Pn(nu)}function TS(){return ln().memoizedState}function wS(){return ln().memoizedState}function qA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Di();t=qa(n);var i=Ya(e,t,n);i!==null&&(pi(i,e,n),Oc(i,e,n)),e={cache:F0()},t.payload=e;return}e=e.return}}function YA(t,e,n){var i=Di();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},td(t)?RS(e,n):(n=P0(t,e,n,i),n!==null&&(pi(n,t,i),CS(n,e,i)))}function AS(t,e,n){var i=Di();Fc(t,e,n,i)}function Fc(t,e,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(td(t))RS(e,s);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var r=e.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Ii(o,r))return Qf(t,e,s,0),Lt===null&&Jf(),!1}catch{}if(n=P0(t,e,s,i),n!==null)return pi(n,t,i),CS(n,e,i),!0}return!1}function tv(t,e,n,i){if(i={lane:2,revertLane:uv(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},td(t)){if(e)throw Error(ne(479))}else e=P0(t,n,i,2),e!==null&&pi(e,t,2)}function td(t){var e=t.alternate;return t===tt||e!==null&&e===tt}function RS(t,e){Zo=Rf=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function CS(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,pb(t,n)}}var $c={readContext:Pn,use:$f,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn};$c.useEffectEvent=nn;var NS={readContext:Pn,use:$f,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:Pn,useEffect:d_,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,lf(4194308,4,vS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return lf(4194308,4,t,e)},useInsertionEffect:function(t,e){lf(4,2,t,e)},useMemo:function(t,e){var n=ii();e=e===void 0?null:e;var i=t();if(Vr){Fa(!0);try{t()}finally{Fa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=ii();if(n!==void 0){var s=n(e);if(Vr){Fa(!0);try{n(e)}finally{Fa(!1)}}}else s=e;return i.memoizedState=i.baseState=s,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},i.queue=t,t=t.dispatch=YA.bind(null,tt,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:function(t){t=$g(t);var e=t.queue,n=AS.bind(null,tt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:j0,useDeferredValue:function(t,e){var n=ii();return $0(n,t,e)},useTransition:function(){var t=$g(!1);return t=SS.bind(null,tt,t.queue,!0,!1),ii().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=tt,s=ii();if(dt){if(n===void 0)throw Error(ne(407));n=n()}else{if(n=e(),Lt===null)throw Error(ne(349));(ft&127)!==0||iS(i,e,n)}s.memoizedState=n;var a={value:n,getSnapshot:e};return s.queue=a,d_(aS.bind(null,i,a,t),[t]),i.flags|=2048,tl(9,{destroy:void 0},sS.bind(null,i,a,n,e),null),n},useId:function(){var t=ii(),e=Lt.identifierPrefix;if(dt){var n=As,i=ws;n=(i&~(1<<32-Ni(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Cf++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=HA++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:ev,useFormState:u_,useActionState:u_,useOptimistic:function(t){var e=ii();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=tv.bind(null,tt,!0,n),n.dispatch=e,[t,e]},useMemoCache:J0,useCacheRefresh:function(){return ii().memoizedState=qA.bind(null,tt)},useEffectEvent:function(t){var e=ii(),n={impl:t};return e.memoizedState=n,function(){if((_t&2)!==0)throw Error(ne(440));return n.impl.apply(void 0,arguments)}}},nv={readContext:Pn,use:$f,useCallback:xS,useContext:Pn,useEffect:K0,useImperativeHandle:yS,useInsertionEffect:mS,useLayoutEffect:gS,useMemo:_S,useReducer:of,useRef:dS,useState:function(){return of(oa)},useDebugValue:j0,useDeferredValue:function(t,e){var n=ln();return bS(n,Rt.memoizedState,t,e)},useTransition:function(){var t=of(oa)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:fu(t),e]},useSyncExternalStore:nS,useId:TS,useHostTransitionStatus:ev,useFormState:h_,useActionState:h_,useOptimistic:function(t,e){var n=ln();return lS(n,Rt,t,e)},useMemoCache:J0,useCacheRefresh:wS};nv.useEffectEvent=pS;var DS={readContext:Pn,use:$f,useCallback:xS,useContext:Pn,useEffect:K0,useImperativeHandle:yS,useInsertionEffect:mS,useLayoutEffect:gS,useMemo:_S,useReducer:cg,useRef:dS,useState:function(){return cg(oa)},useDebugValue:j0,useDeferredValue:function(t,e){var n=ln();return Rt===null?$0(n,t,e):bS(n,Rt.memoizedState,t,e)},useTransition:function(){var t=cg(oa)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:fu(t),e]},useSyncExternalStore:nS,useId:TS,useHostTransitionStatus:ev,useFormState:f_,useActionState:f_,useOptimistic:function(t,e){var n=ln();return Rt!==null?lS(n,Rt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:J0,useCacheRefresh:wS};DS.useEffectEvent=pS;function ug(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Vt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var n0={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Di(),s=qa(i);s.payload=e,n!=null&&(s.callback=n),e=Ya(t,s,i),e!==null&&(pi(e,t,i),Oc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Di(),s=qa(i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ya(t,s,i),e!==null&&(pi(e,t,i),Oc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Di(),i=qa(n);i.tag=2,e!=null&&(i.callback=e),e=Ya(t,i,n),e!==null&&(pi(e,t,n),Oc(e,t,n))}};function p_(t,e,n,i,s,a,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,a,r):e.prototype&&e.prototype.isPureReactComponent?!Zc(n,i)||!Zc(s,a):!0}function m_(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&n0.enqueueReplaceState(e,e.state,null)}function Wr(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Vt({},n));for(var s in t)n[s]===void 0&&(n[s]=t[s])}return n}function IS(t){bf(t)}function LS(t){console.error(t)}function US(t){bf(t)}function Nf(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function g_(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function i0(t,e,n){return n=qa(n),n.tag=3,n.payload={element:null},n.callback=function(){Nf(t,e)},n}function PS(t){return t=qa(t),t.tag=3,t}function OS(t,e,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;t.payload=function(){return s(a)},t.callback=function(){g_(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){g_(e,n,i),typeof s!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function ZA(t,e,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&cl(e,n,s,!0),n=Li.current,n!==null){switch(n.tag){case 31:case 13:return $i===null?Pf():n.alternate===null&&sn===0&&(sn=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Tf?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),bg(t,i,s)),!1;case 22:return n.flags|=65536,i===Tf?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),bg(t,i,s)),!1}throw Error(ne(435,n.tag))}return bg(t,i,s),Pf(),!1}if(dt)return e=Li.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=s,i!==Wg&&(t=Error(ne(422),{cause:i}),Qc(Ki(t,n)))):(i!==Wg&&(e=Error(ne(423),{cause:i}),Qc(Ki(e,n))),t=t.current.alternate,t.flags|=65536,s&=-s,t.lanes|=s,i=Ki(i,n),s=i0(t.stateNode,i,s),lg(t,s),sn!==4&&(sn=2)),!1;var a=Error(ne(520),{cause:i});if(a=Ki(a,n),Gc===null?Gc=[a]:Gc.push(a),sn!==4&&(sn=2),e===null)return!0;i=Ki(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=s&-s,n.lanes|=t,t=i0(n.stateNode,i,t),lg(n,t),!1;case 1:if(e=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Za===null||!Za.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=PS(s),OS(s,t,n,i),lg(n,s),!1}n=n.return}while(n!==null);return!1}var iv=Error(ne(461)),gn=!1;function In(t,e,n,i){e.child=t===null?Qb(e,null,n,i):Gr(e,t.child,n,i)}function v_(t,e,n,i,s){n=n.render;var a=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return kr(e),i=X0(t,e,n,r,a,s),o=q0(),t!==null&&!gn?(Y0(t,e,s),la(t,e,s)):(dt&&o&&B0(e),e.flags|=1,In(t,e,i,s),e.child)}function y_(t,e,n,i,s){if(t===null){var a=n.type;return typeof a=="function"&&!O0(a)&&a.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=a,BS(t,e,a,i,s)):(t=af(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(a=t.child,!sv(t,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Zc,n(r,i)&&t.ref===e.ref)return la(t,e,s)}return e.flags|=1,t=na(a,i),t.ref=e.ref,t.return=e,e.child=t}function BS(t,e,n,i,s){if(t!==null){var a=t.memoizedProps;if(Zc(a,i)&&t.ref===e.ref)if(gn=!1,e.pendingProps=i=a,sv(t,s))(t.flags&131072)!==0&&(gn=!0);else return e.lanes=t.lanes,la(t,e,s)}return s0(t,e,n,i,s)}function zS(t,e,n,i){var s=i.children,a=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,t!==null){for(i=e.child=t.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,e.child=null;return x_(t,e,a,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&rf(e,a!==null?a.cachePool:null),a!==null?o_(e,a):Kg(),$b(e);else return i=e.lanes=536870912,x_(t,e,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(rf(e,a.cachePool),o_(e,a),Ba(e),e.memoizedState=null):(t!==null&&rf(e,null),Kg(),Ba(e));return In(t,e,s,n),e.child}function Nc(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function x_(t,e,n,i,s){var a=H0();return a=a===null?null:{parent:mn._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&rf(e,null),Kg(),$b(e),t!==null&&cl(t,e,i,!0),e.childLanes=s,null}function cf(t,e){return e=Df({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function __(t,e,n){return Gr(e,t.child,null,n),t=cf(e,e.pendingProps),t.flags|=2,Ti(e),e.memoizedState=null,t}function JA(t,e,n){var i=e.pendingProps,s=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(dt){if(i.mode==="hidden")return t=cf(e,i),e.lanes=536870912,Nc(null,t);if(jg(e),(t=Gt)?(t=N1(t,ji),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$a!==null?{id:ws,overflow:As}:null,retryLane:536870912,hydrationErrors:null},n=Vb(t),n.return=e,e.child=n,Un=e,Gt=null)):t=null,t===null)throw er(e);return e.lanes=536870912,null}return cf(e,i)}var a=t.memoizedState;if(a!==null){var r=a.dehydrated;if(jg(e),s)if(e.flags&256)e.flags&=-257,e=__(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ne(558));else if(gn||cl(t,e,n,!1),s=(n&t.childLanes)!==0,gn||s){if(i=Lt,i!==null&&(r=mb(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Zr(t,r),pi(i,t,r),iv;Pf(),e=__(t,e,n)}else t=a.treeContext,Gt=es(r.nextSibling),Un=e,dt=!0,Xa=null,ji=!1,t!==null&&Xb(e,t),e=cf(e,i),e.flags|=4096;return e}return t=na(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function uf(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ne(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function s0(t,e,n,i,s){return kr(e),n=X0(t,e,n,i,void 0,s),i=q0(),t!==null&&!gn?(Y0(t,e,s),la(t,e,s)):(dt&&i&&B0(e),e.flags|=1,In(t,e,n,s),e.child)}function b_(t,e,n,i,s,a){return kr(e),e.updateQueue=null,n=tS(e,i,n,s),eS(t),i=q0(),t!==null&&!gn?(Y0(t,e,a),la(t,e,a)):(dt&&i&&B0(e),e.flags|=1,In(t,e,n,a),e.child)}function S_(t,e,n,i,s){if(kr(e),e.stateNode===null){var a=Fo,r=n.contextType;typeof r=="object"&&r!==null&&(a=Pn(r)),a=new n(i,a),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=n0,e.stateNode=a,a._reactInternals=e,a=e.stateNode,a.props=i,a.state=e.memoizedState,a.refs={},G0(e),r=n.contextType,a.context=typeof r=="object"&&r!==null?Pn(r):Fo,a.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(ug(e,n,r,i),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&n0.enqueueReplaceState(a,a.state,null),zc(e,i,a,s),Bc(),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){a=e.stateNode;var o=e.memoizedProps,l=Wr(n,o);a.props=l;var c=a.context,u=n.contextType;r=Fo,typeof u=="object"&&u!==null&&(r=Pn(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&m_(e,a,i,r),Ua=!1;var h=e.memoizedState;a.state=h,zc(e,i,a,s),Bc(),c=e.memoizedState,o||h!==c||Ua?(typeof p=="function"&&(ug(e,n,p,i),c=e.memoizedState),(l=Ua||p_(e,n,l,i,h,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Jg(t,e),r=e.memoizedProps,u=Wr(n,r),a.props=u,p=e.pendingProps,h=a.context,c=n.contextType,l=Fo,typeof c=="object"&&c!==null&&(l=Pn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||h!==l)&&m_(e,a,i,l),Ua=!1,h=e.memoizedState,a.state=h,zc(e,i,a,s),Bc();var f=e.memoizedState;r!==p||h!==f||Ua||t!==null&&t.dependencies!==null&&Ef(t.dependencies)?(typeof o=="function"&&(ug(e,n,o,i),f=e.memoizedState),(u=Ua||p_(e,n,u,i,h,f,l)||t!==null&&t.dependencies!==null&&Ef(t.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,f,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=f),a.props=i,a.state=f,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return a=i,uf(t,e),i=(e.flags&128)!==0,a||i?(a=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),e.flags|=1,t!==null&&i?(e.child=Gr(e,t.child,null,s),e.child=Gr(e,null,n,s)):In(t,e,n,s),e.memoizedState=a.state,t=e.child):t=la(t,e,s),t}function M_(t,e,n,i){return Hr(),e.flags|=256,In(t,e,n,i),e.child}var hg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fg(t){return{baseLanes:t,cachePool:Yb()}}function dg(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Ai),t}function FS(t,e,n){var i=e.pendingProps,s=!1,a=(e.flags&128)!==0,r;if((r=a)||(r=t!==null&&t.memoizedState===null?!1:(on.current&2)!==0),r&&(s=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(dt){if(s?Oa(e):Ba(e),(t=Gt)?(t=N1(t,ji),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$a!==null?{id:ws,overflow:As}:null,retryLane:536870912,hydrationErrors:null},n=Vb(t),n.return=e,e.child=n,Un=e,Gt=null)):t=null,t===null)throw er(e);return y0(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;return i=i.fallback,s?(Ba(e),s=e.mode,o=Df({mode:"hidden",children:o},s),i=Or(i,s,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=fg(n),i.childLanes=dg(t,r,n),e.memoizedState=hg,Nc(null,i)):(Oa(e),a0(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)e.flags&256?(Oa(e),e.flags&=-257,e=pg(t,e,n)):e.memoizedState!==null?(Ba(e),e.child=t.child,e.flags|=128,e=null):(Ba(e),o=i.fallback,s=e.mode,i=Df({mode:"visible",children:i.children},s),o=Or(o,s,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,Gr(e,t.child,null,n),i=e.child,i.memoizedState=fg(n),i.childLanes=dg(t,r,n),e.memoizedState=hg,e=Nc(null,i));else if(Oa(e),y0(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ne(419)),i.stack="",i.digest=r,Qc({value:i,source:null,stack:null}),e=pg(t,e,n)}else if(gn||cl(t,e,n,!1),r=(n&t.childLanes)!==0,gn||r){if(r=Lt,r!==null&&(i=mb(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Zr(t,i),pi(r,t,i),iv;v0(o)||Pf(),e=pg(t,e,n)}else v0(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,Gt=es(o.nextSibling),Un=e,dt=!0,Xa=null,ji=!1,t!==null&&Xb(e,t),e=a0(e,i.children),e.flags|=4096);return e}return s?(Ba(e),o=i.fallback,s=e.mode,l=t.child,c=l.sibling,i=na(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=na(c,o):(o=Or(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,Nc(null,i),i=e.child,o=t.child.memoizedState,o===null?o=fg(n):(s=o.cachePool,s!==null?(l=mn._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=Yb(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=dg(t,r,n),e.memoizedState=hg,Nc(t.child,i)):(Oa(e),n=t.child,t=n.sibling,n=na(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function a0(t,e){return e=Df({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Df(t,e){return t=wi(22,t,null,e),t.lanes=0,t}function pg(t,e,n){return Gr(e,t.child,null,n),t=a0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function E_(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),qg(t.return,e,n)}function mg(t,e,n,i,s,a){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function HS(t,e,n){var i=e.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=on.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Ot(on,r),In(t,e,i,n),i=dt?Jc:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E_(t,n,e);else if(t.tag===19)E_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Af(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),mg(e,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Af(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}mg(e,!0,n,null,a,i);break;case"together":mg(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function la(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),nr|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(cl(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ne(153));if(e.child!==null){for(t=e.child,n=na(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=na(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function sv(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Ef(t)))}function QA(t,e,n){switch(e.tag){case 3:vf(e,e.stateNode.containerInfo),Pa(e,mn,t.memoizedState.cache),Hr();break;case 27:case 5:Lg(e);break;case 4:vf(e,e.stateNode.containerInfo);break;case 10:Pa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,jg(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(Oa(e),e.flags|=128,null):(n&e.child.childLanes)!==0?FS(t,e,n):(Oa(e),t=la(t,e,n),t!==null?t.sibling:null);Oa(e);break;case 19:var s=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(cl(t,e,n,!1),i=(n&e.childLanes)!==0),s){if(i)return HS(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ot(on,on.current),i)break;return null;case 22:return e.lanes=0,zS(t,e,n,e.pendingProps);case 24:Pa(e,mn,t.memoizedState.cache)}return la(t,e,n)}function kS(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)gn=!0;else{if(!sv(t,n)&&(e.flags&128)===0)return gn=!1,QA(t,e,n);gn=(t.flags&131072)!==0}else gn=!1,dt&&(e.flags&1048576)!==0&&Wb(e,Jc,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=Lr(e.elementType),e.type=t,typeof t=="function")O0(t)?(i=Wr(t,i),e.tag=1,e=S_(null,e,t,i,n)):(e.tag=0,e=s0(null,e,t,i,n));else{if(t!=null){var s=t.$$typeof;if(s===S0){e.tag=11,e=v_(null,e,t,i,n);break e}else if(s===M0){e.tag=14,e=y_(null,e,t,i,n);break e}}throw e=Dg(t)||t,Error(ne(306,e,""))}}return e;case 0:return s0(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,s=Wr(i,e.pendingProps),S_(t,e,i,s,n);case 3:e:{if(vf(e,e.stateNode.containerInfo),t===null)throw Error(ne(387));i=e.pendingProps;var a=e.memoizedState;s=a.element,Jg(t,e),zc(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Pa(e,mn,i),i!==a.cache&&Yg(e,[mn],n,!0),Bc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=M_(t,e,i,n);break e}else if(i!==s){s=Ki(Error(ne(424)),e),Qc(s),e=M_(t,e,i,n);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Gt=es(t.firstChild),Un=e,dt=!0,Xa=null,ji=!0,n=Qb(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Hr(),i===s){e=la(t,e,n);break e}In(t,e,i,n)}e=e.child}return e;case 26:return uf(t,e),t===null?(n=q_(e.type,null,e.pendingProps,null))?e.memoizedState=n:dt||(n=e.type,t=e.pendingProps,i=Ff(Wa.current).createElement(n),i[Ln]=e,i[mi]=t,On(i,n,t),An(i),e.stateNode=i):e.memoizedState=q_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Lg(e),t===null&&dt&&(i=e.stateNode=D1(e.type,e.pendingProps,Wa.current),Un=e,ji=!0,s=Gt,sr(e.type)?(x0=s,Gt=es(i.firstChild)):Gt=s),In(t,e,e.pendingProps.children,n),uf(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&dt&&((s=i=Gt)&&(i=E2(i,e.type,e.pendingProps,ji),i!==null?(e.stateNode=i,Un=e,Gt=es(i.firstChild),ji=!1,s=!0):s=!1),s||er(e)),Lg(e),s=e.type,a=e.pendingProps,r=t!==null?t.memoizedProps:null,i=a.children,m0(s,a)?i=null:r!==null&&m0(s,r)&&(e.flags|=32),e.memoizedState!==null&&(s=X0(t,e,kA,null,null,n),nu._currentValue=s),uf(t,e),In(t,e,i,n),e.child;case 6:return t===null&&dt&&((t=n=Gt)&&(n=T2(n,e.pendingProps,ji),n!==null?(e.stateNode=n,Un=e,Gt=null,t=!0):t=!1),t||er(e)),null;case 13:return FS(t,e,n);case 4:return vf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Gr(e,null,i,n):In(t,e,i,n),e.child;case 11:return v_(t,e,e.type,e.pendingProps,n);case 7:return In(t,e,e.pendingProps,n),e.child;case 8:return In(t,e,e.pendingProps.children,n),e.child;case 12:return In(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Pa(e,e.type,i.value),In(t,e,i.children,n),e.child;case 9:return s=e.type._context,i=e.pendingProps.children,kr(e),s=Pn(s),i=i(s),e.flags|=1,In(t,e,i,n),e.child;case 14:return y_(t,e,e.type,e.pendingProps,n);case 15:return BS(t,e,e.type,e.pendingProps,n);case 19:return HS(t,e,n);case 31:return JA(t,e,n);case 22:return zS(t,e,n,e.pendingProps);case 24:return kr(e),i=Pn(mn),t===null?(s=H0(),s===null&&(s=Lt,a=F0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),e.memoizedState={parent:i,cache:s},G0(e),Pa(e,mn,s)):((t.lanes&n)!==0&&(Jg(t,e),zc(e,null,null,n),Bc()),s=t.memoizedState,a=e.memoizedState,s.parent!==i?(s={parent:i,cache:i},e.memoizedState=s,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=s),Pa(e,mn,i)):(i=a.cache,Pa(e,mn,i),i!==s.cache&&Yg(e,[mn],n,!0))),In(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(ne(156,e.tag))}function Ys(t){t.flags|=4}function gg(t,e,n,i,s){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(s&335544128)===s)if(t.stateNode.complete)t.flags|=8192;else if(h1())t.flags|=8192;else throw zr=Tf,k0}else t.flags&=-16777217}function T_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!U1(e))if(h1())t.flags|=8192;else throw zr=Tf,k0}function Yh(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?fb():536870912,t.lanes|=e,nl|=e)}function Mc(t,e){if(!dt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function KA(t,e,n){var i=e.pendingProps;switch(z0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(e),null;case 1:return kt(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ia(mn),Qo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ao(e)?Ys(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,og())),kt(e),null;case 26:var s=e.type,a=e.memoizedState;return t===null?(Ys(e),a!==null?(kt(e),T_(e,a)):(kt(e),gg(e,s,null,i,n))):a?a!==t.memoizedState?(Ys(e),kt(e),T_(e,a)):(kt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ys(e),kt(e),gg(e,s,t,i,n)),null;case 27:if(yf(e),n=Wa.current,s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ys(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return kt(e),null}t=Cs.current,Ao(e)?e_(e,t):(t=D1(s,i,n),e.stateNode=t,Ys(e))}return kt(e),null;case 5:if(yf(e),s=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ys(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return kt(e),null}if(a=Cs.current,Ao(e))e_(e,a);else{var r=Ff(Wa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Ln]=e,a[mi]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=a;e:switch(On(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ys(e)}}return kt(e),gg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ys(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ne(166));if(t=Wa.current,Ao(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,s=Un,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}t[Ln]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||A1(t.nodeValue,n)),t||er(e,!0)}else t=Ff(t).createTextNode(i),t[Ln]=e,e.stateNode=t}return kt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Ao(e),n!==null){if(t===null){if(!i)throw Error(ne(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(557));t[Ln]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;kt(e),t=!1}else n=og(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Ti(e),e):(Ti(e),null);if((e.flags&128)!==0)throw Error(ne(558))}return kt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(s=Ao(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ne(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ne(317));s[Ln]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;kt(e),s=!1}else s=og(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),s=!0;if(!s)return e.flags&256?(Ti(e),e):(Ti(e),null)}return Ti(e),(e.flags&128)!==0?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Yh(e,e.updateQueue),kt(e),null);case 4:return Qo(),t===null&&hv(e.stateNode.containerInfo),kt(e),null;case 10:return ia(e.type),kt(e),null;case 19:if(Rn(on),i=e.memoizedState,i===null)return kt(e),null;if(s=(e.flags&128)!==0,a=i.rendering,a===null)if(s)Mc(i,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=Af(t),a!==null){for(e.flags|=128,Mc(i,!1),t=a.updateQueue,e.updateQueue=t,Yh(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)Gb(n,t),n=n.sibling;return Ot(on,on.current&1|2),dt&&Ks(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Ri()>Lf&&(e.flags|=128,s=!0,Mc(i,!1),e.lanes=4194304)}else{if(!s)if(t=Af(a),t!==null){if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,Yh(e,t),Mc(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!dt)return kt(e),null}else 2*Ri()-i.renderingStartTime>Lf&&n!==536870912&&(e.flags|=128,s=!0,Mc(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(t=i.last,t!==null?t.sibling=a:e.child=a,i.last=a)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ri(),t.sibling=null,n=on.current,Ot(on,s?n&1|2:n&1),dt&&Ks(e,i.treeForkCount),t):(kt(e),null);case 22:case 23:return Ti(e),V0(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(kt(e),e.subtreeFlags&6&&(e.flags|=8192)):kt(e),n=e.updateQueue,n!==null&&Yh(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Rn(Br),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ia(mn),kt(e),null;case 25:return null;case 30:return null}throw Error(ne(156,e.tag))}function jA(t,e){switch(z0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ia(mn),Qo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return yf(e),null;case 31:if(e.memoizedState!==null){if(Ti(e),e.alternate===null)throw Error(ne(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ti(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ne(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rn(on),null;case 4:return Qo(),null;case 10:return ia(e.type),null;case 22:case 23:return Ti(e),V0(),t!==null&&Rn(Br),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ia(mn),null;case 25:return null;default:return null}}function GS(t,e){switch(z0(e),e.tag){case 3:ia(mn),Qo();break;case 26:case 27:case 5:yf(e);break;case 4:Qo();break;case 31:e.memoizedState!==null&&Ti(e);break;case 13:Ti(e);break;case 19:Rn(on);break;case 10:ia(e.type);break;case 22:case 23:Ti(e),V0(),t!==null&&Rn(Br);break;case 24:ia(mn)}}function du(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Tt(e,e.return,o)}}function tr(t,e,n){try{var i=e.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=e;var l=n,c=o;try{c()}catch(u){Tt(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Tt(e,e.return,u)}}function VS(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{jb(e,n)}catch(i){Tt(t,t.return,i)}}}function WS(t,e,n){n.props=Wr(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Tt(t,e,i)}}function Hc(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(s){Tt(t,e,s)}}function Rs(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Tt(t,e,s)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Tt(t,e,s)}else n.current=null}function XS(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Tt(t,t.return,s)}}function vg(t,e,n){try{var i=t.stateNode;y2(i,t.type,n,e),i[mi]=e}catch(s){Tt(t,t.return,s)}}function qS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sr(t.type)||t.tag===4}function yg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||qS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function r0(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ea));else if(i!==4&&(i===27&&sr(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(r0(t,e,n),t=t.sibling;t!==null;)r0(t,e,n),t=t.sibling}function If(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&sr(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(If(t,e,n),t=t.sibling;t!==null;)If(t,e,n),t=t.sibling}function YS(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,s=e.attributes;s.length;)e.removeAttributeNode(s[0]);On(e,i,n),e[Ln]=t,e[mi]=n}catch(a){Tt(t,t.return,a)}}var js=!1,pn=!1,xg=!1,w_=typeof WeakSet=="function"?WeakSet:Set,wn=null;function $A(t,e){if(t=t.containerInfo,d0=Vf,t=Ub(t),L0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var r=0,o=-1,l=-1,c=0,u=0,p=t,h=null;t:for(;;){for(var f;p!==n||s!==0&&p.nodeType!==3||(o=r+s),p!==a||i!==0&&p.nodeType!==3||(l=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(f=p.firstChild)!==null;)h=p,p=f;for(;;){if(p===t)break t;if(h===n&&++c===s&&(o=r),h===a&&++u===i&&(l=r),(f=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(p0={focusedElem:t,selectionRange:n},Vf=!1,wn=e;wn!==null;)if(e=wn,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,wn=t;else for(;wn!==null;){switch(e=wn,a=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)s=t[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){t=void 0,n=e,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var g=Wr(n.type,s);t=i.getSnapshotBeforeUpdate(g,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(x){Tt(n,n.return,x)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)g0(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":g0(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(ne(163))}if(t=e.sibling,t!==null){t.return=e.return,wn=t;break}wn=e.return}}function ZS(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Js(t,n),i&4&&du(5,n);break;case 1:if(Js(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Tt(n,n.return,r)}else{var s=Wr(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(s,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Tt(n,n.return,r)}}i&64&&VS(n),i&512&&Hc(n,n.return);break;case 3:if(Js(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{jb(t,e)}catch(r){Tt(n,n.return,r)}}break;case 27:e===null&&i&4&&YS(n);case 26:case 5:Js(t,n),e===null&&i&4&&XS(n),i&512&&Hc(n,n.return);break;case 12:Js(t,n);break;case 31:Js(t,n),i&4&&KS(t,n);break;case 13:Js(t,n),i&4&&jS(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=l2.bind(null,n),w2(t,n))));break;case 22:if(i=n.memoizedState!==null||js,!i){e=e!==null&&e.memoizedState!==null||pn,s=js;var a=pn;js=i,(pn=e)&&!a?Qs(t,n,(n.subtreeFlags&8772)!==0):Js(t,n),js=s,pn=a}break;case 30:break;default:Js(t,n)}}function JS(t){var e=t.alternate;e!==null&&(t.alternate=null,JS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&A0(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Zt=null,fi=!1;function Zs(t,e,n){for(n=n.child;n!==null;)QS(t,e,n),n=n.sibling}function QS(t,e,n){if(Ci&&typeof Ci.onCommitFiberUnmount=="function")try{Ci.onCommitFiberUnmount(ru,n)}catch{}switch(n.tag){case 26:pn||Rs(n,e),Zs(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pn||Rs(n,e);var i=Zt,s=fi;sr(n.type)&&(Zt=n.stateNode,fi=!1),Zs(t,e,n),Wc(n.stateNode),Zt=i,fi=s;break;case 5:pn||Rs(n,e);case 6:if(i=Zt,s=fi,Zt=null,Zs(t,e,n),Zt=i,fi=s,Zt!==null)if(fi)try{(Zt.nodeType===9?Zt.body:Zt.nodeName==="HTML"?Zt.ownerDocument.body:Zt).removeChild(n.stateNode)}catch(a){Tt(n,e,a)}else try{Zt.removeChild(n.stateNode)}catch(a){Tt(n,e,a)}break;case 18:Zt!==null&&(fi?(t=Zt,k_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),rl(t)):k_(Zt,n.stateNode));break;case 4:i=Zt,s=fi,Zt=n.stateNode.containerInfo,fi=!0,Zs(t,e,n),Zt=i,fi=s;break;case 0:case 11:case 14:case 15:tr(2,n,e),pn||tr(4,n,e),Zs(t,e,n);break;case 1:pn||(Rs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&WS(n,e,i)),Zs(t,e,n);break;case 21:Zs(t,e,n);break;case 22:pn=(i=pn)||n.memoizedState!==null,Zs(t,e,n),pn=i;break;default:Zs(t,e,n)}}function KS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{rl(t)}catch(n){Tt(e,e.return,n)}}}function jS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{rl(t)}catch(n){Tt(e,e.return,n)}}function e2(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new w_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new w_),e;default:throw Error(ne(435,t.tag))}}function Zh(t,e){var n=e2(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var s=c2.bind(null,t,i);i.then(s,s)}})}function ui(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(sr(o.type)){Zt=o.stateNode,fi=!1;break e}break;case 5:Zt=o.stateNode,fi=!1;break e;case 3:case 4:Zt=o.stateNode.containerInfo,fi=!0;break e}o=o.return}if(Zt===null)throw Error(ne(160));QS(a,r,s),Zt=null,fi=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)$S(e,t),e=e.sibling}var ds=null;function $S(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:ui(e,t),hi(t),i&4&&(tr(3,t,t.return),du(3,t),tr(5,t,t.return));break;case 1:ui(e,t),hi(t),i&512&&(pn||n===null||Rs(n,n.return)),i&64&&js&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=ds;if(ui(e,t),hi(t),i&512&&(pn||n===null||Rs(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,s=s.ownerDocument||s;t:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[cu]||a[Ln]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),On(a,i,n),a[Ln]=t,An(a),i=a;break e;case"link":var r=Z_("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}a=s.createElement(i),On(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Z_("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}a=s.createElement(i),On(a,i,n),s.head.appendChild(a);break;default:throw Error(ne(468,i))}a[Ln]=t,An(a),i=a}t.stateNode=i}else J_(s,t.type,t.stateNode);else t.stateNode=Y_(s,i,t.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?J_(s,t.type,t.stateNode):Y_(s,i,t.memoizedProps)):i===null&&t.stateNode!==null&&vg(t,t.memoizedProps,n.memoizedProps)}break;case 27:ui(e,t),hi(t),i&512&&(pn||n===null||Rs(n,n.return)),n!==null&&i&4&&vg(t,t.memoizedProps,n.memoizedProps);break;case 5:if(ui(e,t),hi(t),i&512&&(pn||n===null||Rs(n,n.return)),t.flags&32){s=t.stateNode;try{jo(s,"")}catch(g){Tt(t,t.return,g)}}i&4&&t.stateNode!=null&&(s=t.memoizedProps,vg(t,s,n!==null?n.memoizedProps:s)),i&1024&&(xg=!0);break;case 6:if(ui(e,t),hi(t),i&4){if(t.stateNode===null)throw Error(ne(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(g){Tt(t,t.return,g)}}break;case 3:if(df=null,s=ds,ds=Hf(e.containerInfo),ui(e,t),ds=s,hi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{rl(e.containerInfo)}catch(g){Tt(t,t.return,g)}xg&&(xg=!1,e1(t));break;case 4:i=ds,ds=Hf(t.stateNode.containerInfo),ui(e,t),hi(t),ds=i;break;case 12:ui(e,t),hi(t);break;case 31:ui(e,t),hi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zh(t,i)));break;case 13:ui(e,t),hi(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(nd=Ri()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zh(t,i)));break;case 22:s=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=js,u=pn;if(js=c||s,pn=u||l,ui(e,t),pn=u,js=c,hi(t),i&8192)e:for(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,s&&(n===null||l||js||pn||Ur(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,h=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(g){Tt(l,l.return,g)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(g){Tt(l,l.return,g)}}}else if(e.tag===18){if(n===null){l=e;try{var f=l.stateNode;s?G_(f,!0):G_(l.stateNode,!1)}catch(g){Tt(l,l.return,g)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Zh(t,n))));break;case 19:ui(e,t),hi(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Zh(t,i)));break;case 30:break;case 21:break;default:ui(e,t),hi(t)}}function hi(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(qS(i)){n=i;break}i=i.return}if(n==null)throw Error(ne(160));switch(n.tag){case 27:var s=n.stateNode,a=yg(t);If(t,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(jo(r,""),n.flags&=-33);var o=yg(t);If(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=yg(t);r0(t,c,l);break;default:throw Error(ne(161))}}catch(u){Tt(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function e1(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;e1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Js(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ZS(t,e.alternate,e),e=e.sibling}function Ur(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:tr(4,e,e.return),Ur(e);break;case 1:Rs(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&WS(e,e.return,n),Ur(e);break;case 27:Wc(e.stateNode);case 26:case 5:Rs(e,e.return),Ur(e);break;case 22:e.memoizedState===null&&Ur(e);break;case 30:Ur(e);break;default:Ur(e)}t=t.sibling}}function Qs(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,s=t,a=e,r=a.flags;switch(a.tag){case 0:case 11:case 15:Qs(s,a,n),du(4,a);break;case 1:if(Qs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Tt(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)Kb(l[s],o)}catch(c){Tt(i,i.return,c)}}n&&r&64&&VS(a),Hc(a,a.return);break;case 27:YS(a);case 26:case 5:Qs(s,a,n),n&&i===null&&r&4&&XS(a),Hc(a,a.return);break;case 12:Qs(s,a,n);break;case 31:Qs(s,a,n),n&&r&4&&KS(s,a);break;case 13:Qs(s,a,n),n&&r&4&&jS(s,a);break;case 22:a.memoizedState===null&&Qs(s,a,n),Hc(a,a.return);break;case 30:break;default:Qs(s,a,n)}e=e.sibling}}function av(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&hu(n))}function rv(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&hu(t))}function fs(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)t1(t,e,n,i),e=e.sibling}function t1(t,e,n,i){var s=e.flags;switch(e.tag){case 0:case 11:case 15:fs(t,e,n,i),s&2048&&du(9,e);break;case 1:fs(t,e,n,i);break;case 3:fs(t,e,n,i),s&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&hu(t)));break;case 12:if(s&2048){fs(t,e,n,i),t=e.stateNode;try{var a=e.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Tt(e,e.return,l)}}else fs(t,e,n,i);break;case 31:fs(t,e,n,i);break;case 13:fs(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,r=e.alternate,e.memoizedState!==null?a._visibility&2?fs(t,e,n,i):kc(t,e):a._visibility&2?fs(t,e,n,i):(a._visibility|=2,Co(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),s&2048&&av(r,e);break;case 24:fs(t,e,n,i),s&2048&&rv(e.alternate,e);break;default:fs(t,e,n,i)}}function Co(t,e,n,i,s){for(s=s&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var a=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Co(a,r,o,l,s),du(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?Co(a,r,o,l,s):kc(a,r):(u._visibility|=2,Co(a,r,o,l,s)),s&&c&2048&&av(r.alternate,r);break;case 24:Co(a,r,o,l,s),s&&c&2048&&rv(r.alternate,r);break;default:Co(a,r,o,l,s)}e=e.sibling}}function kc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,s=i.flags;switch(i.tag){case 22:kc(n,i),s&2048&&av(i.alternate,i);break;case 24:kc(n,i),s&2048&&rv(i.alternate,i);break;default:kc(n,i)}e=e.sibling}}var Dc=8192;function Ro(t,e,n){if(t.subtreeFlags&Dc)for(t=t.child;t!==null;)n1(t,e,n),t=t.sibling}function n1(t,e,n){switch(t.tag){case 26:Ro(t,e,n),t.flags&Dc&&t.memoizedState!==null&&z2(n,ds,t.memoizedState,t.memoizedProps);break;case 5:Ro(t,e,n);break;case 3:case 4:var i=ds;ds=Hf(t.stateNode.containerInfo),Ro(t,e,n),ds=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=Dc,Dc=16777216,Ro(t,e,n),Dc=i):Ro(t,e,n));break;default:Ro(t,e,n)}}function i1(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ec(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];wn=i,a1(i,t)}i1(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)s1(t),t=t.sibling}function s1(t){switch(t.tag){case 0:case 11:case 15:Ec(t),t.flags&2048&&tr(9,t,t.return);break;case 3:Ec(t);break;case 12:Ec(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,hf(t)):Ec(t);break;default:Ec(t)}}function hf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];wn=i,a1(i,t)}i1(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:tr(8,e,e.return),hf(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,hf(e));break;default:hf(e)}t=t.sibling}}function a1(t,e){for(;wn!==null;){var n=wn;switch(n.tag){case 0:case 11:case 15:tr(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:hu(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,wn=i;else e:for(n=t;wn!==null;){i=wn;var s=i.sibling,a=i.return;if(JS(i),i===n){wn=null;break e}if(s!==null){s.return=a,wn=s;break e}wn=a}}}var t2={getCacheForType:function(t){var e=Pn(mn),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Pn(mn).controller.signal}},n2=typeof WeakMap=="function"?WeakMap:Map,_t=0,Lt=null,ot=null,ft=0,Et=0,Ei=null,ka=!1,hl=!1,ov=!1,ca=0,sn=0,nr=0,Fr=0,lv=0,Ai=0,nl=0,Gc=null,di=null,o0=!1,nd=0,r1=0,Lf=1/0,Uf=null,Za=null,_n=0,Ja=null,il=null,sa=0,l0=0,c0=null,o1=null,Vc=0,u0=null;function Di(){return(_t&2)!==0&&ft!==0?ft&-ft:Ve.T!==null?uv():gb()}function l1(){if(Ai===0)if((ft&536870912)===0||dt){var t=zh;zh<<=1,(zh&3932160)===0&&(zh=262144),Ai=t}else Ai=536870912;return t=Li.current,t!==null&&(t.flags|=32),Ai}function pi(t,e,n){(t===Lt&&(Et===2||Et===9)||t.cancelPendingCommit!==null)&&(sl(t,0),Ga(t,ft,Ai,!1)),lu(t,n),((_t&2)===0||t!==Lt)&&(t===Lt&&((_t&2)===0&&(Fr|=n),sn===4&&Ga(t,ft,Ai,!1)),Ds(t))}function c1(t,e,n){if((_t&6)!==0)throw Error(ne(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||ou(t,e),s=i?a2(t,e):_g(t,e,!0),a=i;do{if(s===0){hl&&!i&&Ga(t,e,0,!1);break}else{if(n=t.current.alternate,a&&!i2(n)){s=_g(t,e,!1),a=!1;continue}if(s===2){if(a=e,t.errorRecoveryDisabledLanes&a)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;s=Gc;var l=o.current.memoizedState.isDehydrated;if(l&&(sl(o,r).flags|=256),r=_g(o,r,!1),r!==2){if(ov&&!l){o.errorRecoveryDisabledLanes|=a,Fr|=a,s=4;break e}a=di,di=s,a!==null&&(di===null?di=a:di.push.apply(di,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){sl(t,0),Ga(t,e,0,!0);break}e:{switch(i=t,a=s,a){case 0:case 1:throw Error(ne(345));case 4:if((e&4194048)!==e)break;case 6:Ga(i,e,Ai,!ka);break e;case 2:di=null;break;case 3:case 5:break;default:throw Error(ne(329))}if((e&62914560)===e&&(s=nd+300-Ri(),10<s)){if(Ga(i,e,Ai,!ka),Xf(i,0,!0)!==0)break e;sa=e,i.timeoutHandle=C1(A_.bind(null,i,n,di,Uf,o0,e,Ai,Fr,nl,ka,a,"Throttled",-0,0),s);break e}A_(i,n,di,Uf,o0,e,Ai,Fr,nl,ka,a,null,-0,0)}}break}while(!0);Ds(t)}function A_(t,e,n,i,s,a,r,o,l,c,u,p,h,f){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},n1(e,a,p);var g=(a&62914560)===a?nd-Ri():(a&4194048)===a?r1-Ri():0;if(g=F2(p,g),g!==null){sa=a,t.cancelPendingCommit=g(C_.bind(null,t,e,a,n,i,s,r,o,l,u,p,null,h,f)),Ga(t,a,r,!c);return}}C_(t,e,a,n,i,s,r,o,l)}function i2(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Ii(a(),s))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ga(t,e,n,i){e&=~lv,e&=~Fr,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var s=e;0<s;){var a=31-Ni(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&db(t,n,e)}function id(){return(_t&6)===0?(pu(0,!1),!1):!0}function cv(){if(ot!==null){if(Et===0)var t=ot.return;else t=ot,ta=Jr=null,Z0(t),Yo=null,Kc=0,t=ot;for(;t!==null;)GS(t.alternate,t),t=t.return;ot=null}}function sl(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,b2(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),sa=0,cv(),Lt=t,ot=n=na(t.current,null),ft=e,Et=0,Ei=null,ka=!1,hl=ou(t,e),ov=!1,nl=Ai=lv=Fr=nr=sn=0,di=Gc=null,o0=!1,(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var s=31-Ni(i),a=1<<s;e|=t[s],i&=~a}return ca=e,Jf(),n}function u1(t,e){tt=null,Ve.H=$c,e===ul||e===Kf?(e=a_(),Et=3):e===k0?(e=a_(),Et=4):Et=e===iv?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ei=e,ot===null&&(sn=1,Nf(t,Ki(e,t.current)))}function h1(){var t=Li.current;return t===null?!0:(ft&4194048)===ft?$i===null:(ft&62914560)===ft||(ft&536870912)!==0?t===$i:!1}function f1(){var t=Ve.H;return Ve.H=$c,t===null?$c:t}function d1(){var t=Ve.A;return Ve.A=t2,t}function Pf(){sn=4,ka||(ft&4194048)!==ft&&Li.current!==null||(hl=!0),(nr&134217727)===0&&(Fr&134217727)===0||Lt===null||Ga(Lt,ft,Ai,!1)}function _g(t,e,n){var i=_t;_t|=2;var s=f1(),a=d1();(Lt!==t||ft!==e)&&(Uf=null,sl(t,e)),e=!1;var r=sn;e:do try{if(Et!==0&&ot!==null){var o=ot,l=Ei;switch(Et){case 8:cv(),r=6;break e;case 3:case 2:case 9:case 6:Li.current===null&&(e=!0);var c=Et;if(Et=0,Ei=null,Go(t,o,l,c),n&&hl){r=0;break e}break;default:c=Et,Et=0,Ei=null,Go(t,o,l,c)}}s2(),r=sn;break}catch(u){u1(t,u)}while(!0);return e&&t.shellSuspendCounter++,ta=Jr=null,_t=i,Ve.H=s,Ve.A=a,ot===null&&(Lt=null,ft=0,Jf()),r}function s2(){for(;ot!==null;)p1(ot)}function a2(t,e){var n=_t;_t|=2;var i=f1(),s=d1();Lt!==t||ft!==e?(Uf=null,Lf=Ri()+500,sl(t,e)):hl=ou(t,e);e:do try{if(Et!==0&&ot!==null){e=ot;var a=Ei;t:switch(Et){case 1:Et=0,Ei=null,Go(t,e,a,1);break;case 2:case 9:if(s_(a)){Et=0,Ei=null,R_(e);break}e=function(){Et!==2&&Et!==9||Lt!==t||(Et=7),Ds(t)},a.then(e,e);break e;case 3:Et=7;break e;case 4:Et=5;break e;case 7:s_(a)?(Et=0,Ei=null,R_(e)):(Et=0,Ei=null,Go(t,e,a,7));break;case 5:var r=null;switch(ot.tag){case 26:r=ot.memoizedState;case 5:case 27:var o=ot;if(r?U1(r):o.stateNode.complete){Et=0,Ei=null;var l=o.sibling;if(l!==null)ot=l;else{var c=o.return;c!==null?(ot=c,sd(c)):ot=null}break t}}Et=0,Ei=null,Go(t,e,a,5);break;case 6:Et=0,Ei=null,Go(t,e,a,6);break;case 8:cv(),sn=6;break e;default:throw Error(ne(462))}}r2();break}catch(u){u1(t,u)}while(!0);return ta=Jr=null,Ve.H=i,Ve.A=s,_t=n,ot!==null?0:(Lt=null,ft=0,Jf(),sn)}function r2(){for(;ot!==null&&!Cw();)p1(ot)}function p1(t){var e=kS(t.alternate,t,ca);t.memoizedProps=t.pendingProps,e===null?sd(t):ot=e}function R_(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=b_(n,e,e.pendingProps,e.type,void 0,ft);break;case 11:e=b_(n,e,e.pendingProps,e.type.render,e.ref,ft);break;case 5:Z0(e);default:GS(n,e),e=ot=Gb(e,ca),e=kS(n,e,ca)}t.memoizedProps=t.pendingProps,e===null?sd(t):ot=e}function Go(t,e,n,i){ta=Jr=null,Z0(e),Yo=null,Kc=0;var s=e.return;try{if(ZA(t,s,e,n,ft)){sn=1,Nf(t,Ki(n,t.current)),ot=null;return}}catch(a){if(s!==null)throw ot=s,a;sn=1,Nf(t,Ki(n,t.current)),ot=null;return}e.flags&32768?(dt||i===1?t=!0:hl||(ft&536870912)!==0?t=!1:(ka=t=!0,(i===2||i===9||i===3||i===6)&&(i=Li.current,i!==null&&i.tag===13&&(i.flags|=16384))),m1(e,t)):sd(e)}function sd(t){var e=t;do{if((e.flags&32768)!==0){m1(e,ka);return}t=e.return;var n=KA(e.alternate,e,ca);if(n!==null){ot=n;return}if(e=e.sibling,e!==null){ot=e;return}ot=e=t}while(e!==null);sn===0&&(sn=5)}function m1(t,e){do{var n=jA(t.alternate,t);if(n!==null){n.flags&=32767,ot=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ot=t;return}ot=t=n}while(t!==null);sn=6,ot=null}function C_(t,e,n,i,s,a,r,o,l){t.cancelPendingCommit=null;do ad();while(_n!==0);if((_t&6)!==0)throw Error(ne(327));if(e!==null){if(e===t.current)throw Error(ne(177));if(a=e.lanes|e.childLanes,a|=U0,Fw(t,n,a,r,o,l),t===Lt&&(ot=Lt=null,ft=0),il=e,Ja=t,sa=n,l0=a,c0=s,o1=i,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,u2(xf,function(){return _1(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=Ve.T,Ve.T=null,s=bt.p,bt.p=2,r=_t,_t|=4;try{$A(t,e,n)}finally{_t=r,bt.p=s,Ve.T=i}}_n=1,g1(),v1(),y1()}}function g1(){if(_n===1){_n=0;var t=Ja,e=il,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ve.T,Ve.T=null;var i=bt.p;bt.p=2;var s=_t;_t|=4;try{$S(e,t);var a=p0,r=Ub(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Lb(o.ownerDocument.documentElement,o)){if(l!==null&&L0(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var p=o.ownerDocument||document,h=p&&p.defaultView||window;if(h.getSelection){var f=h.getSelection(),g=o.textContent.length,x=Math.min(l.start,g),m=l.end===void 0?x:Math.min(l.end,g);!f.extend&&x>m&&(r=m,m=x,x=r);var d=Kx(o,x),v=Kx(o,m);if(d&&v&&(f.rangeCount!==1||f.anchorNode!==d.node||f.anchorOffset!==d.offset||f.focusNode!==v.node||f.focusOffset!==v.offset)){var _=p.createRange();_.setStart(d.node,d.offset),f.removeAllRanges(),x>m?(f.addRange(_),f.extend(v.node,v.offset)):(_.setEnd(v.node,v.offset),f.addRange(_))}}}}for(p=[],f=o;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var b=p[o];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}Vf=!!d0,p0=d0=null}finally{_t=s,bt.p=i,Ve.T=n}}t.current=e,_n=2}}function v1(){if(_n===2){_n=0;var t=Ja,e=il,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Ve.T,Ve.T=null;var i=bt.p;bt.p=2;var s=_t;_t|=4;try{ZS(t,e.alternate,e)}finally{_t=s,bt.p=i,Ve.T=n}}_n=3}}function y1(){if(_n===4||_n===3){_n=0,Nw();var t=Ja,e=il,n=sa,i=o1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?_n=5:(_n=0,il=Ja=null,x1(t,t.pendingLanes));var s=t.pendingLanes;if(s===0&&(Za=null),w0(n),e=e.stateNode,Ci&&typeof Ci.onCommitFiberRoot=="function")try{Ci.onCommitFiberRoot(ru,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Ve.T,s=bt.p,bt.p=2,Ve.T=null;try{for(var a=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Ve.T=e,bt.p=s}}(sa&3)!==0&&ad(),Ds(t),s=t.pendingLanes,(n&261930)!==0&&(s&42)!==0?t===u0?Vc++:(Vc=0,u0=t):Vc=0,pu(0,!1)}}function x1(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,hu(e)))}function ad(){return g1(),v1(),y1(),_1()}function _1(){if(_n!==5)return!1;var t=Ja,e=l0;l0=0;var n=w0(sa),i=Ve.T,s=bt.p;try{bt.p=32>n?32:n,Ve.T=null,n=c0,c0=null;var a=Ja,r=sa;if(_n=0,il=Ja=null,sa=0,(_t&6)!==0)throw Error(ne(331));var o=_t;if(_t|=4,s1(a.current),t1(a,a.current,r,n),_t=o,pu(0,!1),Ci&&typeof Ci.onPostCommitFiberRoot=="function")try{Ci.onPostCommitFiberRoot(ru,a)}catch{}return!0}finally{bt.p=s,Ve.T=i,x1(t,e)}}function N_(t,e,n){e=Ki(n,e),e=i0(t.stateNode,e,2),t=Ya(t,e,2),t!==null&&(lu(t,2),Ds(t))}function Tt(t,e,n){if(t.tag===3)N_(t,t,n);else for(;e!==null;){if(e.tag===3){N_(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Za===null||!Za.has(i))){t=Ki(n,t),n=PS(2),i=Ya(e,n,2),i!==null&&(OS(n,i,e,t),lu(i,2),Ds(i));break}}e=e.return}}function bg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new n2;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(ov=!0,s.add(n),t=o2.bind(null,t,e,n),e.then(t,t))}function o2(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Lt===t&&(ft&n)===n&&(sn===4||sn===3&&(ft&62914560)===ft&&300>Ri()-nd?(_t&2)===0&&sl(t,0):lv|=n,nl===ft&&(nl=0)),Ds(t)}function b1(t,e){e===0&&(e=fb()),t=Zr(t,e),t!==null&&(lu(t,e),Ds(t))}function l2(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),b1(t,n)}function c2(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(ne(314))}i!==null&&i.delete(e),b1(t,n)}function u2(t,e){return E0(t,e)}var Of=null,No=null,h0=!1,Bf=!1,Sg=!1,Va=0;function Ds(t){t!==No&&t.next===null&&(No===null?Of=No=t:No=No.next=t),Bf=!0,h0||(h0=!0,f2())}function pu(t,e){if(!Sg&&Bf){Sg=!0;do for(var n=!1,i=Of;i!==null;){if(!e)if(t!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Ni(42|t)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,D_(i,a))}else a=ft,a=Xf(i,i===Lt?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||ou(i,a)||(n=!0,D_(i,a));i=i.next}while(n);Sg=!1}}function h2(){S1()}function S1(){Bf=h0=!1;var t=0;Va!==0&&_2()&&(t=Va);for(var e=Ri(),n=null,i=Of;i!==null;){var s=i.next,a=M1(i,e);a===0?(i.next=null,n===null?Of=s:n.next=s,s===null&&(No=n)):(n=i,(t!==0||(a&3)!==0)&&(Bf=!0)),i=s}_n!==0&&_n!==5||pu(t,!1),Va!==0&&(Va=0)}function M1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,a=t.pendingLanes&-62914561;0<a;){var r=31-Ni(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=zw(o,e)):l<=e&&(t.expiredLanes|=o),a&=~o}if(e=Lt,n=ft,n=Xf(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Et===2||Et===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Km(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||ou(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Km(i),w0(n)){case 2:case 8:n=ub;break;case 32:n=xf;break;case 268435456:n=hb;break;default:n=xf}return i=E1.bind(null,t),n=E0(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Km(i),t.callbackPriority=2,t.callbackNode=null,2}function E1(t,e){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(ad()&&t.callbackNode!==n)return null;var i=ft;return i=Xf(t,t===Lt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(c1(t,i,e),M1(t,Ri()),t.callbackNode!=null&&t.callbackNode===n?E1.bind(null,t):null)}function D_(t,e){if(ad())return null;c1(t,e,!0)}function f2(){S2(function(){(_t&6)!==0?E0(cb,h2):S1()})}function uv(){if(Va===0){var t=$o;t===0&&(t=Bh,Bh<<=1,(Bh&261888)===0&&(Bh=256)),Va=t}return Va}function I_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:tf(""+t)}function L_(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function d2(t,e,n,i,s){if(e==="submit"&&n&&n.stateNode===s){var a=I_((s[mi]||null).action),r=i.submitter;r&&(e=(e=r[mi]||null)?I_(e.formAction):r.getAttribute("formAction"),e!==null&&(a=e,r=null));var o=new qf("action","action",null,i,s);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Va!==0){var l=r?L_(s,r):new FormData(s);t0(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?L_(s,r):new FormData(s),t0(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Jh=0;Jh<Vg.length;Jh++)Qh=Vg[Jh],U_=Qh.toLowerCase(),P_=Qh[0].toUpperCase()+Qh.slice(1),ps(U_,"on"+P_);var Qh,U_,P_,Jh;ps(Ob,"onAnimationEnd");ps(Bb,"onAnimationIteration");ps(zb,"onAnimationStart");ps("dblclick","onDoubleClick");ps("focusin","onFocus");ps("focusout","onBlur");ps(DA,"onTransitionRun");ps(IA,"onTransitionStart");ps(LA,"onTransitionCancel");ps(Fb,"onTransitionEnd");Ko("onMouseEnter",["mouseout","mouseover"]);Ko("onMouseLeave",["mouseout","mouseover"]);Ko("onPointerEnter",["pointerout","pointerover"]);Ko("onPointerLeave",["pointerout","pointerover"]);Xr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Xr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Xr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Xr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Xr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Xr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),p2=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eu));function T1(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var a=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break e;a=o,s.currentTarget=c;try{a(s)}catch(u){bf(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break e;a=o,s.currentTarget=c;try{a(s)}catch(u){bf(u)}s.currentTarget=null,a=l}}}}function rt(t,e){var n=e[Pg];n===void 0&&(n=e[Pg]=new Set);var i=t+"__bubble";n.has(i)||(w1(e,t,2,!1),n.add(i))}function Mg(t,e,n){var i=0;e&&(i|=4),w1(n,t,i,e)}var Kh="_reactListening"+Math.random().toString(36).slice(2);function hv(t){if(!t[Kh]){t[Kh]=!0,vb.forEach(function(n){n!=="selectionchange"&&(p2.has(n)||Mg(n,!1,t),Mg(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Kh]||(e[Kh]=!0,Mg("selectionchange",!1,e))}}function w1(t,e,n,i){switch(F1(e)){case 2:var s=G2;break;case 8:s=V2;break;default:s=mv}n=s.bind(null,e,n,t),s=void 0,!Hg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Eg(t,e,n,i,s){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Lo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue e}o=o.parentNode}}i=i.return}Tb(function(){var c=a,u=C0(n),p=[];e:{var h=Hb.get(t);if(h!==void 0){var f=qf,g=t;switch(t){case"keypress":if(sf(n)===0)break e;case"keydown":case"keyup":f=cA;break;case"focusin":g="focus",f=ng;break;case"focusout":g="blur",f=ng;break;case"beforeblur":case"afterblur":f=ng;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Gx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Kw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=fA;break;case Ob:case Bb:case zb:f=eA;break;case Fb:f=pA;break;case"scroll":case"scrollend":f=Jw;break;case"wheel":f=gA;break;case"copy":case"cut":case"paste":f=nA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Wx;break;case"toggle":case"beforetoggle":f=yA}var x=(e&4)!==0,m=!x&&(t==="scroll"||t==="scrollend"),d=x?h!==null?h+"Capture":null:h;x=[];for(var v=c,_;v!==null;){var b=v;if(_=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||_===null||d===null||(b=qc(v,d),b!=null&&x.push(tu(v,b,_))),m)break;v=v.return}0<x.length&&(h=new f(h,g,null,n,u),p.push({event:h,listeners:x}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",h&&n!==Fg&&(g=n.relatedTarget||n.fromElement)&&(Lo(g)||g[ol]))break e;if((f||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,f?(g=n.relatedTarget||n.toElement,f=c,g=g?Lo(g):null,g!==null&&(m=au(g),x=g.tag,g!==m||x!==5&&x!==27&&x!==6)&&(g=null)):(f=null,g=c),f!==g)){if(x=Gx,b="onMouseLeave",d="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(x=Wx,b="onPointerLeave",d="onPointerEnter",v="pointer"),m=f==null?h:Cc(f),_=g==null?h:Cc(g),h=new x(b,v+"leave",f,n,u),h.target=m,h.relatedTarget=_,b=null,Lo(u)===c&&(x=new x(d,v+"enter",g,n,u),x.target=_,x.relatedTarget=m,b=x),m=b,f&&g)t:{for(x=m2,d=f,v=g,_=0,b=d;b;b=x(b))_++;b=0;for(var T=v;T;T=x(T))b++;for(;0<_-b;)d=x(d),_--;for(;0<b-_;)v=x(v),b--;for(;_--;){if(d===v||v!==null&&d===v.alternate){x=d;break t}d=x(d),v=x(v)}x=null}else x=null;f!==null&&O_(p,h,f,x,!1),g!==null&&m!==null&&O_(p,m,g,x,!0)}}e:{if(h=c?Cc(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var w=Zx;else if(Yx(h))if(Db)w=RA;else{w=wA;var y=TA}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&R0(c.elementType)&&(w=Zx):w=AA;if(w&&(w=w(t,c))){Nb(p,w,n,u);break e}y&&y(t,h,c),t==="focusout"&&c&&h.type==="number"&&c.memoizedProps.value!=null&&zg(h,"number",h.value)}switch(y=c?Cc(c):window,t){case"focusin":(Yx(y)||y.contentEditable==="true")&&(Oo=y,kg=c,Uc=null);break;case"focusout":Uc=kg=Oo=null;break;case"mousedown":Gg=!0;break;case"contextmenu":case"mouseup":case"dragend":Gg=!1,jx(p,n,u);break;case"selectionchange":if(NA)break;case"keydown":case"keyup":jx(p,n,u)}var E;if(I0)e:{switch(t){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else Po?Rb(t,n)&&(D="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(Ab&&n.locale!=="ko"&&(Po||D!=="onCompositionStart"?D==="onCompositionEnd"&&Po&&(E=wb()):(Ha=u,N0="value"in Ha?Ha.value:Ha.textContent,Po=!0)),y=zf(c,D),0<y.length&&(D=new Vx(D,t,null,n,u),p.push({event:D,listeners:y}),E?D.data=E:(E=Cb(n),E!==null&&(D.data=E)))),(E=_A?bA(t,n):SA(t,n))&&(D=zf(c,"onBeforeInput"),0<D.length&&(y=new Vx("onBeforeInput","beforeinput",null,n,u),p.push({event:y,listeners:D}),y.data=E)),d2(p,t,c,n,u)}T1(p,e)})}function tu(t,e,n){return{instance:t,listener:e,currentTarget:n}}function zf(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=qc(t,n),s!=null&&i.unshift(tu(t,s,a)),s=qc(t,e),s!=null&&i.push(tu(t,s,a))),t.tag===3)return i;t=t.return}return[]}function m2(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function O_(t,e,n,i,s){for(var a=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=qc(n,a),c!=null&&r.unshift(tu(n,c,l))):s||(c=qc(n,a),c!=null&&r.push(tu(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var g2=/\r\n?/g,v2=/\u0000|\uFFFD/g;function B_(t){return(typeof t=="string"?t:""+t).replace(g2,`
`).replace(v2,"")}function A1(t,e){return e=B_(e),B_(t)===e}function At(t,e,n,i,s,a){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||jo(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&jo(t,""+i);break;case"className":Hh(t,"class",i);break;case"tabIndex":Hh(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Hh(t,n,i);break;case"style":Eb(t,i,a);break;case"data":if(e!=="object"){Hh(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=tf(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(e!=="input"&&At(t,e,"name",s.name,s,null),At(t,e,"formEncType",s.formEncType,s,null),At(t,e,"formMethod",s.formMethod,s,null),At(t,e,"formTarget",s.formTarget,s,null)):(At(t,e,"encType",s.encType,s,null),At(t,e,"method",s.method,s,null),At(t,e,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=tf(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=ea);break;case"onScroll":i!=null&&rt("scroll",t);break;case"onScrollEnd":i!=null&&rt("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=tf(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":rt("beforetoggle",t),rt("toggle",t),ef(t,"popover",i);break;case"xlinkActuate":qs(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":qs(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":qs(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":qs(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":qs(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":qs(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":qs(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":qs(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":qs(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ef(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Yw.get(n)||n,ef(t,n,i))}}function f0(t,e,n,i,s,a){switch(n){case"style":Eb(t,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"children":typeof i=="string"?jo(t,i):(typeof i=="number"||typeof i=="bigint")&&jo(t,""+i);break;case"onScroll":i!=null&&rt("scroll",t);break;case"onScrollEnd":i!=null&&rt("scrollend",t);break;case"onClick":i!=null&&(t.onclick=ea);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!yb.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),e=n.slice(2,s?n.length-7:void 0),a=t[mi]||null,a=a!=null?a[n]:null,typeof a=="function"&&t.removeEventListener(e,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,s);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):ef(t,n,i)}}}function On(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":rt("error",t),rt("load",t);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:At(t,e,a,r,n,null)}}s&&At(t,e,"srcSet",n.srcSet,n,null),i&&At(t,e,"src",n.src,n,null);return;case"input":rt("invalid",t);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ne(137,e));break;default:At(t,e,i,u,n,null)}}bb(t,a,o,l,c,r,s,!1);return;case"select":rt("invalid",t),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:At(t,e,s,o,n,null)}e=a,n=r,t.multiple=!!i,e!=null?Wo(t,!!i,e,!1):n!=null&&Wo(t,!!i,n,!0);return;case"textarea":rt("invalid",t),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ne(91));break;default:At(t,e,r,o,n,null)}Mb(t,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?t.selected=i&&typeof i!="function"&&typeof i!="symbol":At(t,e,l,i,n,null));return;case"dialog":rt("beforetoggle",t),rt("toggle",t),rt("cancel",t),rt("close",t);break;case"iframe":case"object":rt("load",t);break;case"video":case"audio":for(i=0;i<eu.length;i++)rt(eu[i],t);break;case"image":rt("error",t),rt("load",t);break;case"details":rt("toggle",t);break;case"embed":case"source":case"link":rt("error",t),rt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:At(t,e,c,i,n,null)}return;default:if(R0(e)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&f0(t,e,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&At(t,e,o,i,n,null))}function y2(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(f)||At(t,e,f,null,i,p)}}for(var h in i){var f=i[h];if(p=n[h],i.hasOwnProperty(h)&&(f!=null||p!=null))switch(h){case"type":a=f;break;case"name":s=f;break;case"checked":c=f;break;case"defaultChecked":u=f;break;case"value":r=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ne(137,e));break;default:f!==p&&At(t,e,h,f,i,p)}}Bg(t,r,o,l,c,u,a,s);return;case"select":f=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(a)||At(t,e,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":h=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&At(t,e,s,a,i,l)}e=o,n=r,i=f,h!=null?Wo(t,!!n,h,!1):!!i!=!!n&&(e!=null?Wo(t,!!n,e,!0):Wo(t,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:At(t,e,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":h=s;break;case"defaultValue":f=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(ne(91));break;default:s!==a&&At(t,e,r,s,i,a)}Sb(t,h,f);return;case"option":for(var g in n)h=n[g],n.hasOwnProperty(g)&&h!=null&&!i.hasOwnProperty(g)&&(g==="selected"?t.selected=!1:At(t,e,g,null,i,h));for(l in i)h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?t.selected=h&&typeof h!="function"&&typeof h!="symbol":At(t,e,l,h,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)h=n[x],n.hasOwnProperty(x)&&h!=null&&!i.hasOwnProperty(x)&&At(t,e,x,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ne(137,e));break;default:At(t,e,c,h,i,f)}return;default:if(R0(e)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&f0(t,e,m,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||f0(t,e,u,h,i,f);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!i.hasOwnProperty(d)&&At(t,e,d,null,i,h);for(p in i)h=i[p],f=n[p],!i.hasOwnProperty(p)||h===f||h==null&&f==null||At(t,e,p,h,i,f)}function z_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function x2(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&z_(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,p=l.initiatorType;u&&z_(p)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(a+r)/(s.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var d0=null,p0=null;function Ff(t){return t.nodeType===9?t:t.ownerDocument}function F_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function R1(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function m0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Tg=null;function _2(){var t=window.event;return t&&t.type==="popstate"?t===Tg?!1:(Tg=t,!0):(Tg=null,!1)}var C1=typeof setTimeout=="function"?setTimeout:void 0,b2=typeof clearTimeout=="function"?clearTimeout:void 0,H_=typeof Promise=="function"?Promise:void 0,S2=typeof queueMicrotask=="function"?queueMicrotask:typeof H_!="undefined"?function(t){return H_.resolve(null).then(t).catch(M2)}:C1;function M2(t){setTimeout(function(){throw t})}function sr(t){return t==="head"}function k_(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(s),rl(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Wc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Wc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[cu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Wc(t.ownerDocument.body);n=s}while(n);rl(e)}function G_(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function g0(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":g0(n),A0(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function E2(t,e,n,i){for(;t.nodeType===1;){var s=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[cu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(a=t.getAttribute("rel"),a==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(a!==s.rel||t.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||t.getAttribute("title")!==(s.title==null?null:s.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(a=t.getAttribute("src"),(a!==(s.src==null?null:s.src)||t.getAttribute("type")!==(s.type==null?null:s.type)||t.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&t.getAttribute("name")===a)return t}else return t;if(t=es(t.nextSibling),t===null)break}return null}function T2(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=es(t.nextSibling),t===null))return null;return t}function N1(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=es(t.nextSibling),t===null))return null;return t}function v0(t){return t.data==="$?"||t.data==="$~"}function y0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function w2(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function es(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var x0=null;function V_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return es(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function W_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function D1(t,e,n){switch(e=Ff(n),t){case"html":if(t=e.documentElement,!t)throw Error(ne(452));return t;case"head":if(t=e.head,!t)throw Error(ne(453));return t;case"body":if(t=e.body,!t)throw Error(ne(454));return t;default:throw Error(ne(451))}}function Wc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);A0(t)}var ts=new Map,X_=new Set;function Hf(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ua=bt.d;bt.d={f:A2,r:R2,D:C2,C:N2,L:D2,m:I2,X:U2,S:L2,M:P2};function A2(){var t=ua.f(),e=id();return t||e}function R2(t){var e=ll(t);e!==null&&e.tag===5&&e.type==="form"?ES(e):ua.r(t)}var fl=typeof document=="undefined"?null:document;function I1(t,e,n){var i=fl;if(i&&typeof e=="string"&&e){var s=Qi(e);s='link[rel="'+t+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),X_.has(s)||(X_.add(s),t={rel:t,crossOrigin:n,href:e},i.querySelector(s)===null&&(e=i.createElement("link"),On(e,"link",t),An(e),i.head.appendChild(e)))}}function C2(t){ua.D(t),I1("dns-prefetch",t,null)}function N2(t,e){ua.C(t,e),I1("preconnect",t,e)}function D2(t,e,n){ua.L(t,e,n);var i=fl;if(i&&t&&e){var s='link[rel="preload"][as="'+Qi(e)+'"]';e==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Qi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Qi(n.imageSizes)+'"]')):s+='[href="'+Qi(t)+'"]';var a=s;switch(e){case"style":a=al(t);break;case"script":a=dl(t)}ts.has(a)||(t=Vt({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),ts.set(a,t),i.querySelector(s)!==null||e==="style"&&i.querySelector(mu(a))||e==="script"&&i.querySelector(gu(a))||(e=i.createElement("link"),On(e,"link",t),An(e),i.head.appendChild(e)))}}function I2(t,e){ua.m(t,e);var n=fl;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",s='link[rel="modulepreload"][as="'+Qi(i)+'"][href="'+Qi(t)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=dl(t)}if(!ts.has(a)&&(t=Vt({rel:"modulepreload",href:t},e),ts.set(a,t),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(gu(a)))return}i=n.createElement("link"),On(i,"link",t),An(i),n.head.appendChild(i)}}}function L2(t,e,n){ua.S(t,e,n);var i=fl;if(i&&t){var s=Vo(i).hoistableStyles,a=al(t);e=e||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(mu(a)))o.loading=5;else{t=Vt({rel:"stylesheet",href:t,"data-precedence":e},n),(n=ts.get(a))&&fv(t,n);var l=r=i.createElement("link");An(l),On(l,"link",t),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,ff(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function U2(t,e){ua.X(t,e);var n=fl;if(n&&t){var i=Vo(n).hoistableScripts,s=dl(t),a=i.get(s);a||(a=n.querySelector(gu(s)),a||(t=Vt({src:t,async:!0},e),(e=ts.get(s))&&dv(t,e),a=n.createElement("script"),An(a),On(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function P2(t,e){ua.M(t,e);var n=fl;if(n&&t){var i=Vo(n).hoistableScripts,s=dl(t),a=i.get(s);a||(a=n.querySelector(gu(s)),a||(t=Vt({src:t,async:!0,type:"module"},e),(e=ts.get(s))&&dv(t,e),a=n.createElement("script"),An(a),On(a,"link",t),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function q_(t,e,n,i){var s=(s=Wa.current)?Hf(s):null;if(!s)throw Error(ne(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=al(n.href),n=Vo(s).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=al(n.href);var a=Vo(s).hoistableStyles,r=a.get(t);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(t,r),(a=s.querySelector(mu(t)))&&!a._p&&(r.instance=a,r.state.loading=5),ts.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ts.set(t,n),a||O2(s,t,n,r.state))),e&&i===null)throw Error(ne(528,""));return r}if(e&&i!==null)throw Error(ne(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=dl(n),n=Vo(s).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ne(444,t))}}function al(t){return'href="'+Qi(t)+'"'}function mu(t){return'link[rel="stylesheet"]['+t+"]"}function L1(t){return Vt({},t,{"data-precedence":t.precedence,precedence:null})}function O2(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),On(e,"link",n),An(e),t.head.appendChild(e))}function dl(t){return'[src="'+Qi(t)+'"]'}function gu(t){return"script[async]"+t}function Y_(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Qi(n.href)+'"]');if(i)return e.instance=i,An(i),i;var s=Vt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),An(i),On(i,"style",s),ff(i,n.precedence,t),e.instance=i;case"stylesheet":s=al(n.href);var a=t.querySelector(mu(s));if(a)return e.state.loading|=4,e.instance=a,An(a),a;i=L1(n),(s=ts.get(s))&&fv(i,s),a=(t.ownerDocument||t).createElement("link"),An(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),On(a,"link",i),e.state.loading|=4,ff(a,n.precedence,t),e.instance=a;case"script":return a=dl(n.src),(s=t.querySelector(gu(a)))?(e.instance=s,An(s),s):(i=n,(s=ts.get(a))&&(i=Vt({},n),dv(i,s)),t=t.ownerDocument||t,s=t.createElement("script"),An(s),On(s,"link",i),t.head.appendChild(s),e.instance=s);case"void":return null;default:throw Error(ne(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,ff(i,n.precedence,t));return e.instance}function ff(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(t,a.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function fv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function dv(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var df=null;function Z_(t,e,n){if(df===null){var i=new Map,s=df=new Map;s.set(n,i)}else s=df,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),s=0;s<n.length;s++){var a=n[s];if(!(a[cu]||a[Ln]||t==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function J_(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function B2(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function U1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function z2(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=al(i.href),a=e.querySelector(mu(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=kf.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=a,An(a);return}a=e.ownerDocument||e,i=L1(i),(s=ts.get(s))&&fv(i,s),a=a.createElement("link"),An(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),On(a,"link",i),n.instance=a}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=kf.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var wg=0;function F2(t,e){return t.stylesheets&&t.count===0&&pf(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&pf(t,t.stylesheets),t.unsuspend){var a=t.unsuspend;t.unsuspend=null,a()}},6e4+e);0<t.imgBytes&&wg===0&&(wg=62500*x2());var s=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&pf(t,t.stylesheets),t.unsuspend)){var a=t.unsuspend;t.unsuspend=null,a()}},(t.imgBytes>wg?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function kf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)pf(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Gf=null;function pf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gf=new Map,e.forEach(H2,t),Gf=null,kf.call(t))}function H2(t,e){if(!(e.state.loading&4)){var n=Gf.get(t);if(n)var i=n.get(null);else{n=new Map,Gf.set(t,n);for(var s=t.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=e.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=kf.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(s,t.firstChild)),e.state.loading|=4}}var nu={$$typeof:$s,Provider:null,Consumer:null,_currentValue:Pr,_currentValue2:Pr,_threadCount:0};function k2(t,e,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jm(0),this.hiddenUpdates=jm(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function P1(t,e,n,i,s,a,r,o,l,c,u,p){return t=new k2(t,e,n,r,l,c,u,p,o),e=1,a===!0&&(e|=24),a=wi(3,null,null,e),t.current=a,a.stateNode=t,e=F0(),e.refCount++,t.pooledCache=e,e.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:e},G0(a),t}function O1(t){return t?(t=Fo,t):Fo}function B1(t,e,n,i,s,a){s=O1(s),i.context===null?i.context=s:i.pendingContext=s,i=qa(e),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ya(t,i,e),n!==null&&(pi(n,t,e),Oc(n,t,e))}function Q_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function pv(t,e){Q_(t,e),(t=t.alternate)&&Q_(t,e)}function z1(t){if(t.tag===13||t.tag===31){var e=Zr(t,67108864);e!==null&&pi(e,t,67108864),pv(t,67108864)}}function K_(t){if(t.tag===13||t.tag===31){var e=Di();e=T0(e);var n=Zr(t,e);n!==null&&pi(n,t,e),pv(t,e)}}var Vf=!0;function G2(t,e,n,i){var s=Ve.T;Ve.T=null;var a=bt.p;try{bt.p=2,mv(t,e,n,i)}finally{bt.p=a,Ve.T=s}}function V2(t,e,n,i){var s=Ve.T;Ve.T=null;var a=bt.p;try{bt.p=8,mv(t,e,n,i)}finally{bt.p=a,Ve.T=s}}function mv(t,e,n,i){if(Vf){var s=_0(i);if(s===null)Eg(t,e,i,Wf,n),j_(t,i);else if(X2(s,t,e,n,i))i.stopPropagation();else if(j_(t,i),e&4&&-1<W2.indexOf(t)){for(;s!==null;){var a=ll(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Ir(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Ni(r);o.entanglements[1]|=l,r&=~l}Ds(a),(_t&6)===0&&(Lf=Ri()+500,pu(0,!1))}}break;case 31:case 13:o=Zr(a,2),o!==null&&pi(o,a,2),id(),pv(a,2)}if(a=_0(i),a===null&&Eg(t,e,i,Wf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Eg(t,e,i,null,n)}}function _0(t){return t=C0(t),gv(t)}var Wf=null;function gv(t){if(Wf=null,t=Lo(t),t!==null){var e=au(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=sb(e),t!==null)return t;t=null}else if(n===31){if(t=ab(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Wf=t,null}function F1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dw()){case cb:return 2;case ub:return 8;case xf:case Iw:return 32;case hb:return 268435456;default:return 32}default:return 32}}var b0=!1,Qa=null,Ka=null,ja=null,iu=new Map,su=new Map,za=[],W2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function j_(t,e){switch(t){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":iu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":su.delete(e.pointerId)}}function Tc(t,e,n,i,s,a){return t===null||t.nativeEvent!==a?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},e!==null&&(e=ll(e),e!==null&&z1(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function X2(t,e,n,i,s){switch(e){case"focusin":return Qa=Tc(Qa,t,e,n,i,s),!0;case"dragenter":return Ka=Tc(Ka,t,e,n,i,s),!0;case"mouseover":return ja=Tc(ja,t,e,n,i,s),!0;case"pointerover":var a=s.pointerId;return iu.set(a,Tc(iu.get(a)||null,t,e,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,su.set(a,Tc(su.get(a)||null,t,e,n,i,s)),!0}return!1}function H1(t){var e=Lo(t.target);if(e!==null){var n=au(e);if(n!==null){if(e=n.tag,e===13){if(e=sb(n),e!==null){t.blockedOn=e,Px(t.priority,function(){K_(n)});return}}else if(e===31){if(e=ab(n),e!==null){t.blockedOn=e,Px(t.priority,function(){K_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=_0(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Fg=i,n.target.dispatchEvent(i),Fg=null}else return e=ll(n),e!==null&&z1(e),t.blockedOn=n,!1;e.shift()}return!0}function $_(t,e,n){mf(t)&&n.delete(e)}function q2(){b0=!1,Qa!==null&&mf(Qa)&&(Qa=null),Ka!==null&&mf(Ka)&&(Ka=null),ja!==null&&mf(ja)&&(ja=null),iu.forEach($_),su.forEach($_)}function jh(t,e){t.blockedOn===e&&(t.blockedOn=null,b0||(b0=!0,bn.unstable_scheduleCallback(bn.unstable_NormalPriority,q2)))}var $h=null;function eb(t){$h!==t&&($h=t,bn.unstable_scheduleCallback(bn.unstable_NormalPriority,function(){$h===t&&($h=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],s=t[e+2];if(typeof i!="function"){if(gv(i||n)===null)continue;break}var a=ll(n);a!==null&&(t.splice(e,3),e-=3,t0(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function rl(t){function e(l){return jh(l,t)}Qa!==null&&jh(Qa,t),Ka!==null&&jh(Ka,t),ja!==null&&jh(ja,t),iu.forEach(e),su.forEach(e);for(var n=0;n<za.length;n++){var i=za[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<za.length&&(n=za[0],n.blockedOn===null);)H1(n),n.blockedOn===null&&za.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[mi]||null;if(typeof a=="function")r||eb(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[mi]||null)o=r.formAction;else if(gv(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),eb(n)}}}function k1(){function t(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function e(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),s!==null&&(s(),s=null)}}}function vv(t){this._internalRoot=t}rd.prototype.render=vv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ne(409));var n=e.current,i=Di();B1(n,i,t,e,null,null)};rd.prototype.unmount=vv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;B1(t.current,2,null,t,null,null),id(),e[ol]=null}};function rd(t){this._internalRoot=t}rd.prototype.unstable_scheduleHydration=function(t){if(t){var e=gb();t={blockedOn:null,target:t,priority:e};for(var n=0;n<za.length&&e!==0&&e<za[n].priority;n++);za.splice(n,0,t),n===0&&H1(t)}};var tb=nb.version;if(tb!=="19.2.8")throw Error(ne(527,tb,"19.2.8"));bt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ne(188)):(t=Object.keys(t).join(","),Error(ne(268,t)));return t=Ew(e),t=t!==null?rb(t):null,t=t===null?null:t.stateNode,t};var Y2={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:Ve,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(wc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wc.isDisabled&&wc.supportsFiber))try{ru=wc.inject(Y2),Ci=wc}catch{}var wc;od.createRoot=function(t,e){if(!ib(t))throw Error(ne(299));var n=!1,i="",s=IS,a=LS,r=US;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(s=e.onUncaughtError),e.onCaughtError!==void 0&&(a=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=P1(t,1,!1,null,null,n,i,null,s,a,r,k1),t[ol]=e.current,hv(t),new vv(e)};od.hydrateRoot=function(t,e,n){if(!ib(t))throw Error(ne(299));var i=!1,s="",a=IS,r=LS,o=US,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),e=P1(t,1,!0,e,n!=null?n:null,i,s,l,a,r,o,k1),e.context=O1(null),n=e.current,i=Di(),i=T0(i),s=qa(i),s.callback=null,Ya(n,s,i),n=i,e.current.lanes=n,lu(e,n),Ds(e),t[ol]=e.current,hv(t),new rd(e)};od.version="19.2.8"});var X1=Es((PL,W1)=>{"use strict";function V1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V1)}catch(t){console.error(t)}}V1(),W1.exports=G1()});var Z1=Es(cd=>{"use strict";var Z2=Symbol.for("react.transitional.element"),J2=Symbol.for("react.fragment");function Y1(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var s in e)s!=="key"&&(n[s]=e[s])}else n=e;return e=n.ref,{$$typeof:Z2,type:t,key:i,ref:e!==void 0?e:null,props:n}}cd.Fragment=J2;cd.jsx=Y1;cd.jsxs=Y1});var jt=Es((zL,J1)=>{"use strict";J1.exports=Z1()});function K2(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function j2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Uu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function yE(){let t=Uu("canvas");return t.style.display="block",t}function Pu(...t){let e="THREE."+t.shift();Ol?Ol("log",e,...t):console.log(e,...t)}function xE(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Fe(...t){t=xE(t);let e="THREE."+t.shift();if(Ol)Ol("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function We(...t){t=xE(t);let e="THREE."+t.shift();if(Ol)Ol("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function eo(...t){let e=t.join(" ");e in nM||(nM[e]=!0,Fe(...t))}function _E(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function yr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[t&255]+Xn[t>>8&255]+Xn[t>>16&255]+Xn[t>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[n&63|128]+Xn[n>>8&255]+"-"+Xn[n>>16&255]+Xn[n>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function it(t,e,n){return Math.max(e,Math.min(n,t))}function _y(t,e){return(t%e+e)%e}function $2(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function eR(t,e,n){return t!==e?(n-t)/(e-t):0}function Ru(t,e,n){return(1-n)*t+n*e}function tR(t,e,n,i){return Ru(t,e,1-Math.exp(-n*i))}function nR(t,e=1){return e-Math.abs(_y(t,e*2)-e)}function iR(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function sR(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function aR(t,e){return t+Math.floor(Math.random()*(e-t+1))}function rR(t,e){return t+Math.random()*(e-t)}function oR(t){return t*(.5-Math.random())}function lR(t){t!==void 0&&(iM=t);let e=iM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cR(t){return t*Il}function uR(t){return t*no}function hR(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function fR(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function by(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function dR(t,e,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((e+i)/2),u=r((e+i)/2),p=a((e-i)/2),h=r((e-i)/2),f=a((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":t.set(o*u,l*p,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*p,o*c);break;case"ZXZ":t.set(l*p,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*f,o*c);break;case"YXY":t.set(l*f,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*f,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sy(t,e){if(e.constructor===Float32Array)return t;let n=dm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function My(t,e){if(e.constructor===Float32Array)return t;let n=dm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}function pR(){let t={enabled:!0,workingColorSpace:Iu,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===yt&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===yt&&(s.r=Ll(s.r),s.g=Ll(s.g),s.b=Ll(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ea?Lu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Iu]:{primaries:e,whitePoint:i,transfer:Lu,toXYZ:aM,fromXYZ:rM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:aM,fromXYZ:rM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),t}function ga(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ll(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Mv(t){return typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap?jd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function wv(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function Uv(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Kr.fromArray(t,a);let o=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=e.dot(Kr),c=n.dot(Kr),u=i.dot(Kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function mM(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=yr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}function xd(t,e,n,i,s,a){Al.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Mu.x=a*Al.x-s*Al.y,Mu.y=s*Al.x+a*Al.y):Mu.copy(Al),t.copy(e),t.x+=Mu.x,t.y+=Mu.y,t.applyMatrix4(ME)}function NR(t,e,n,i,s,a,r,o){let l;if(e.side===zn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===gr,o),l===null)return null;Ad.copy(o),Ad.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ad);return c<n.near||c>n.far?null:{distance:c,point:Ad.clone(),object:t}}function Rd(t,e,n,i,s,a,r,o,l,c){t.getVertexPosition(o,Md),t.getVertexPosition(l,Ed),t.getVertexPosition(c,Td);let u=NR(t,e,n,i,Md,Ed,Td,_M);if(u){let p=new C;Ls.getBarycoord(_M,Md,Ed,Td,p),s&&(u.uv=Ls.getInterpolatedAttribute(s,o,l,c,p,new ge)),a&&(u.uv1=Ls.getInterpolatedAttribute(a,o,l,c,p,new ge)),r&&(u.normal=Ls.getInterpolatedAttribute(r,o,l,c,p,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new C,materialIndex:0};Ls.getNormal(Md,Ed,Td,h.normal),u.face=h,u.barycoord=p}return u}function Id(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(np.fromBufferAttribute(o,s),ip.fromBufferAttribute(o,a),n.distanceSqToSegment(np,ip,kv,TM)>i)return;kv.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(kv);if(!(c<e.near||c>e.far))return{distance:c,point:TM.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}function CM(t,e,n,i,s,a,r){let o=Kv.distanceSqToPoint(t);if(o<n){let l=new C;Kv.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function Ey(){let t=0,e=0,n=0,i=0;function s(a,r,o,l){t=a,e=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let h=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+p)+(l-o)/p;h*=u,f*=u,s(r,o,h,f)},calc:function(a){let r=a*a,o=r*a;return t+e*a+n*r+i*o}}}function IM(t,e,n,i,s){let a=(i-e)*.5,r=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*t+n}function LR(t,e){let n=1-t;return n*n*e}function UR(t,e){return 2*(1-t)*t*e}function PR(t,e){return t*t*e}function Cu(t,e,n,i){return LR(t,e)+UR(t,n)+PR(t,i)}function OR(t,e){let n=1-t;return n*n*n*e}function BR(t,e){let n=1-t;return 3*n*n*t*e}function zR(t,e){return 3*(1-t)*t*t*e}function FR(t,e){return t*t*t*e}function Nu(t,e,n,i,s){return OR(t,e)+BR(t,n)+zR(t,i)+FR(t,s)}function mo(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(LM(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(LM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Jn(t){let e={};for(let n=0;n<t.length;n++){let i=mo(t[n]);for(let s in i)e[s]=i[s]}return e}function LM(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function kR(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ty(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}function Cl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function zd(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function EE(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function WR(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function XR(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=EE(a,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=WR(a,e,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function UM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function PM(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}function qR(){this._document.hidden===!1&&this.reset()}function Ry(t,e,n,i){let s=t3(i);switch(n){case dy:return t*e;case Lp:return t*e/s.components*s.byteLength;case Up:return t*e/s.components*s.byteLength;case vr:return t*e*2/s.components*s.byteLength;case Pp:return t*e*2/s.components*s.byteLength;case py:return t*e*3/s.components*s.byteLength;case bs:return t*e*4/s.components*s.byteLength;case Op:return t*e*4/s.components*s.byteLength;case uh:case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fh:case dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zp:case Hp:return Math.max(t,16)*Math.max(e,8)/4;case Bp:case Fp:return Math.max(t,8)*Math.max(e,8)/2;case kp:case Gp:case Wp:case Xp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Vp:case ph:case qp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zp:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jp:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case jp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $p:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case em:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case tm:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case nm:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case im:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case sm:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case am:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case rm:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case om:case lm:case cm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case um:case hm:return Math.ceil(t/4)*Math.ceil(e/4)*8;case mh:case fm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function t3(t){switch(t){case Si:case cy:return{byteLength:1,components:1};case jl:case uy:case Fn:return{byteLength:2,components:1};case Dp:case Ip:return{byteLength:2,components:4};case _s:case Np:case rs:return{byteLength:4,components:1};case hy:case fy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var HM,iy,kM,co,GM,Jl,gr,zn,zi,ba,Ql,Fi,sy,ay,VM,uo,WM,XM,qM,YM,ZM,JM,QM,KM,ry,oy,jM,$M,eE,tE,nE,iE,sE,aE,rE,Vd,Wd,Xd,Ul,qd,Yd,Zd,Jd,wp,oE,lE,Hs,ih,sh,ah,ho,rh,oh,lh,ly,fo,Kl,Ap,Rp,to,Us,Qd,Nn,cE,ch,ai,Cp,Sa,Si,cy,uy,jl,Np,_s,rs,Fn,Dp,Ip,po,hy,fy,dy,py,bs,va,Ma,Lp,Up,vr,Pp,Op,uh,hh,fh,dh,Bp,zp,Fp,Hp,kp,Gp,Vp,Wp,Xp,ph,qp,Yp,Zp,Jp,Qp,Kp,jp,$p,em,tm,nm,im,sm,am,rm,om,lm,cm,um,hm,mh,fm,Du,Kd,kd,Yv,Zv,Jv,Qv,uE,gh,hE,Ea,Yn,Iu,Lu,yt,Gd,fE,dE,pE,mE,my,gE,vE,gy,vy,yy,xy,is,Pl,nM,Ol,bE,Ps,Xn,iM,Il,no,pm,Cy,ge,Zn,Ny,C,bv,sM,Dy,qe,Sv,aM,rM,at,pl,jd,mR,Bl,gR,Ev,ri,Iy,Jt,$d,Sn,Ou,ep,Tp,st,ml,ms,vR,yR,ar,ud,Ui,oM,lM,xi,Bu,xR,cM,gl,ha,hd,yu,_R,bR,uM,hM,fM,dM,SR,vl,Tv,$t,Oi,MR,zl,SE,rr,fd,Ee,qn,io,so,gs,fa,Av,da,yl,xl,pM,Rv,Cv,Nv,Dv,Iv,Lv,Ls,Os,pa,vs,dd,_l,bl,Sl,or,lr,Qr,xu,pd,md,Kr,yn,gd,ER,Xt,zu,Fu,pt,TR,_u,Pv,Bs,wR,ns,Ov,Ml,Pi,bu,Cn,Ct,Hu,si,Fl,Bv,AR,RR,ys,CR,ss,Hl,El,Su,Tl,wl,Al,Mu,ME,vd,Eu,yd,gM,zv,vM,ku,ma,Fv,_d,bd,kl,_i,yM,jr,Sd,xM,Md,Ed,Td,Hv,wd,_M,Ad,Oe,Gu,xs,Rl,bM,Cd,SM,DR,Tu,wu,bi,$r,IR,Nd,ur,MM,tp,Gl,np,ip,EM,Au,Dd,kv,TM,sp,wM,AM,Vu,Vl,RM,Kv,Ld,Ud,zs,Wu,Xu,ya,qu,Yu,an,Wl,Fs,Pd,Od,Gv,Bd,Zu,as,Ju,ap,NM,DM,Vv,Wv,Xv,xa,rp,op,lp,cp,up,Qu,hp,HR,oi,Xl,hr,Ku,Ta,GR,VR,Bt,ql,cn,ao,ju,fp,dp,fr,pp,mp,gp,vp,Bi,dr,yp,xp,_p,$u,pr,bp,Sp,TE,Mp,ro,oo,qv,OM,BM,Yl,Fd,Hd,Is,eh,cr,zM,FM,Bn,jv,th,$v,mr,lo,ey,_a,Nl,Dl,Zl,Ep,nh,wy,YR,Ay,ZR,JR,QR,KR,jR,$R,e3,ty,Wt,VL,Ly,ny,Uy=fn(()=>{HM=0,iy=1,kM=2,co=1,GM=2,Jl=3,gr=0,zn=1,zi=2,ba=0,Ql=1,Fi=2,sy=3,ay=4,VM=5,uo=100,WM=101,XM=102,qM=103,YM=104,ZM=200,JM=201,QM=202,KM=203,ry=204,oy=205,jM=206,$M=207,eE=208,tE=209,nE=210,iE=211,sE=212,aE=213,rE=214,Vd=0,Wd=1,Xd=2,Ul=3,qd=4,Yd=5,Zd=6,Jd=7,wp=0,oE=1,lE=2,Hs=0,ih=1,sh=2,ah=3,ho=4,rh=5,oh=6,lh=7,ly=300,fo=301,Kl=302,Ap=303,Rp=304,to=1e3,Us=1001,Qd=1002,Nn=1003,cE=1004,ch=1005,ai=1006,Cp=1007,Sa=1008,Si=1009,cy=1010,uy=1011,jl=1012,Np=1013,_s=1014,rs=1015,Fn=1016,Dp=1017,Ip=1018,po=1020,hy=35902,fy=35899,dy=1021,py=1022,bs=1023,va=1026,Ma=1027,Lp=1028,Up=1029,vr=1030,Pp=1031,Op=1033,uh=33776,hh=33777,fh=33778,dh=33779,Bp=35840,zp=35841,Fp=35842,Hp=35843,kp=36196,Gp=37492,Vp=37496,Wp=37488,Xp=37489,ph=37490,qp=37491,Yp=37808,Zp=37809,Jp=37810,Qp=37811,Kp=37812,jp=37813,$p=37814,em=37815,tm=37816,nm=37817,im=37818,sm=37819,am=37820,rm=37821,om=36492,lm=36494,cm=36495,um=36283,hm=36284,mh=36285,fm=36286,Du=2300,Kd=2301,kd=2302,Yv=2303,Zv=2400,Jv=2401,Qv=2402,uE=3200,gh=0,hE=1,Ea="",Yn="srgb",Iu="srgb-linear",Lu="linear",yt="srgb",Gd=7680,fE=519,dE=512,pE=513,mE=514,my=515,gE=516,vE=517,gy=518,vy=519,yy=35044,xy="300 es",is=2e3,Pl=2001;nM={},Ol=null;bE={[Vd]:Vd,[Xd]:Zd,[qd]:qd,[Ul]:Yd,[Wd]:Wd,[Zd]:Xd,[Jd]:Jd,[Yd]:Ul},Ps=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iM=1234567,Il=Math.PI/180,no=180/Math.PI;pm={DEG2RAD:Il,RAD2DEG:no,generateUUID:yr,clamp:it,euclideanModulo:_y,mapLinear:$2,inverseLerp:eR,lerp:Ru,damp:tR,pingpong:nR,smoothstep:iR,smootherstep:sR,randInt:aR,randFloat:rR,randFloatSpread:oR,seededRandom:lR,degToRad:cR,radToDeg:uR,isPowerOfTwo:hR,ceilPowerOfTwo:fR,floorPowerOfTwo:by,setQuaternionFromProperEuler:dR,normalize:My,denormalize:Sy},Cy=class Cy{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cy.prototype.isVector2=!0;ge=Cy,Zn=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(p!==x||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+p*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let d=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);d=Math.sin(d*v)/_,o=Math.sin(o*v)/_,l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+x*o}else{l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=v,c*=v,u*=v,p*=v}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],h=a[r+1],f=a[r+2],g=a[r+3];return e[n]=o*g+u*p+l*f-c*h,e[n+1]=l*g+u*h+c*p-o*f,e[n+2]=c*g+u*f+o*h-l*p,e[n+3]=u*g-o*p-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),h=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"YXZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"ZXY":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"ZYX":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"YZX":this._x=h*u*p+c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p-h*f*g;break;case"XZY":this._x=h*u*p-c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p+h*f*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],h=i+o+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,a=e._z,r=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ny=class Ny{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sM.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sM.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this.z=it(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this.z=it(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,a=e.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bv.copy(this).projectOnVector(e),this.sub(bv)}reflect(e){return this.sub(bv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ny.prototype.isVector3=!0;C=Ny,bv=new C,sM=new Zn,Dy=class Dy{constructor(e,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,a,r,o,l,c)}set(e,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],_=s[4],b=s[7],T=s[2],w=s[5],y=s[8];return a[0]=r*x+o*v+l*T,a[3]=r*m+o*_+l*w,a[6]=r*d+o*b+l*y,a[1]=c*x+u*v+p*T,a[4]=c*m+u*_+p*w,a[7]=c*d+u*b+p*y,a[2]=h*x+f*v+g*T,a[5]=h*m+f*_+g*w,a[8]=h*d+f*b+g*y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*r-o*c,h=o*l-u*a,f=c*a-r*l,g=n*p+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*r)*x,e[3]=h*x,e[4]=(u*n-s*l)*x,e[5]=(s*a-o*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(r*n-i*a)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(e,n){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sv.makeScale(e,n)),this}rotate(e){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sv.makeRotation(-e)),this}translate(e,n){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sv.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dy.prototype.isMatrix3=!0;qe=Dy,Sv=new qe,aM=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rM=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at=pR();jd=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pl===void 0&&(pl=Uu("canvas")),pl.width=e.width,pl.height=e.height;let s=pl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=pl}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let n=Uu("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ga(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ga(n[i]/255)*255):n[i]=ga(n[i]);return{data:n,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mR=0,Bl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mR++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Mv(s[r].image)):a.push(Mv(s[r]))}else a=Mv(s);i.url=a}return n||(e.images[this.uuid]=i),i}};gR=0,Ev=new C,ri=class t extends Ps{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Us,s=Us,a=ai,r=Sa,o=bs,l=Si,c=t.DEFAULT_ANISOTROPY,u=Ea){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gR++}),this.uuid=yr(),this.name="",this.source=new Bl(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ev).x}get height(){return this.source.getSize(Ev).y}get depth(){return this.source.getSize(Ev).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Fe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Fe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case to:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case to:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=ly;ri.DEFAULT_ANISOTROPY=1;Iy=class Iy{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,a,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,b=(f+1)/2,T=(d+1)/2,w=(u+h)/4,y=(p+x)/4,E=(g+m)/4;return _>b&&_>T?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=w/i,a=y/i):b>T?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=w/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=y/a,s=E/a),this.set(i,s,a,n),this}let v=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(p-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=it(this.x,e.x,n.x),this.y=it(this.y,e.y,n.y),this.z=it(this.z,e.z,n.z),this.w=it(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=it(this.x,e,n),this.y=it(this.y,e,n),this.z=it(this.z,e,n),this.w=it(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iy.prototype.isVector4=!0;Jt=Iy,$d=class extends Ps{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Jt(0,0,e,n),this.scissorTest=!1,this.viewport=new Jt(0,0,e,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new ri({width:e,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Bl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends $d{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Ou=class extends ri{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ep=class extends ri{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tp=class Tp{constructor(e,n,i,s,a,r,o,l,c,u,p,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,a,r,o,l,c,u,p,h,f,g,x,m)}set(e,n,i,s,a,r,o,l,c,u,p,h,f,g,x,m){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tp().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/ml.setFromMatrixColumn(e,0).length(),a=1/ml.setFromMatrixColumn(e,1).length(),r=1/ml.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let h=r*u,f=r*p,g=o*u,x=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=f+g*c,n[5]=h-x*c,n[9]=-o*l,n[2]=x-h*c,n[6]=g+f*c,n[10]=r*l}else if(e.order==="YXZ"){let h=l*u,f=l*p,g=c*u,x=c*p;n[0]=h+x*o,n[4]=g*o-f,n[8]=r*c,n[1]=r*p,n[5]=r*u,n[9]=-o,n[2]=f*o-g,n[6]=x+h*o,n[10]=r*l}else if(e.order==="ZXY"){let h=l*u,f=l*p,g=c*u,x=c*p;n[0]=h-x*o,n[4]=-r*p,n[8]=g+f*o,n[1]=f+g*o,n[5]=r*u,n[9]=x-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){let h=r*u,f=r*p,g=o*u,x=o*p;n[0]=l*u,n[4]=g*c-f,n[8]=h*c+x,n[1]=l*p,n[5]=x*c+h,n[9]=f*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){let h=r*l,f=r*c,g=o*l,x=o*c;n[0]=l*u,n[4]=x-h*p,n[8]=g*p+f,n[1]=p,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*p+g,n[10]=h-x*p}else if(e.order==="XZY"){let h=r*l,f=r*c,g=o*l,x=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=h*p+x,n[5]=r*u,n[9]=f*p-g,n[2]=g*p-f,n[6]=o*u,n[10]=x*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vR,e,yR)}lookAt(e,n,i){let s=this.elements;return Ui.subVectors(e,n),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),ar.crossVectors(i,Ui),ar.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),ar.crossVectors(i,Ui)),ar.normalize(),ud.crossVectors(Ui,ar),s[0]=ar.x,s[4]=ud.x,s[8]=Ui.x,s[1]=ar.y,s[5]=ud.y,s[9]=Ui.y,s[2]=ar.z,s[6]=ud.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],_=i[7],b=i[11],T=i[15],w=s[0],y=s[4],E=s[8],D=s[12],R=s[1],U=s[5],z=s[9],X=s[13],I=s[2],G=s[6],J=s[10],O=s[14],ae=s[3],W=s[7],te=s[11],ie=s[15];return a[0]=r*w+o*R+l*I+c*ae,a[4]=r*y+o*U+l*G+c*W,a[8]=r*E+o*z+l*J+c*te,a[12]=r*D+o*X+l*O+c*ie,a[1]=u*w+p*R+h*I+f*ae,a[5]=u*y+p*U+h*G+f*W,a[9]=u*E+p*z+h*J+f*te,a[13]=u*D+p*X+h*O+f*ie,a[2]=g*w+x*R+m*I+d*ae,a[6]=g*y+x*U+m*G+d*W,a[10]=g*E+x*z+m*J+d*te,a[14]=g*D+x*X+m*O+d*ie,a[3]=v*w+_*R+b*I+T*ae,a[7]=v*y+_*U+b*G+T*W,a[11]=v*E+_*z+b*J+T*te,a[15]=v*D+_*X+b*O+T*ie,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],d=e[15],v=l*f-c*h,_=o*f-c*p,b=o*h-l*p,T=r*f-c*u,w=r*h-l*u,y=r*p-o*u;return n*(x*v-m*_+d*b)-i*(g*v-m*T+d*w)+s*(g*_-x*T+d*y)-a*(g*b-x*w+m*y)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=n*o-i*r,_=n*l-s*r,b=n*c-a*r,T=i*l-s*o,w=i*c-a*o,y=s*c-a*l,E=u*x-p*g,D=u*m-h*g,R=u*d-f*g,U=p*m-h*x,z=p*d-f*x,X=h*d-f*m,I=v*X-_*z+b*U+T*R-w*D+y*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return e[0]=(o*X-l*z+c*U)*G,e[1]=(s*z-i*X-a*U)*G,e[2]=(x*y-m*w+d*T)*G,e[3]=(h*w-p*y-f*T)*G,e[4]=(l*R-r*X-c*D)*G,e[5]=(n*X-s*R+a*D)*G,e[6]=(m*b-g*y-d*_)*G,e[7]=(u*y-h*b+f*_)*G,e[8]=(r*z-o*R+c*E)*G,e[9]=(i*R-n*z-a*E)*G,e[10]=(g*w-x*b+d*v)*G,e[11]=(p*b-u*w-f*v)*G,e[12]=(o*D-r*U-l*E)*G,e[13]=(n*U-i*D+s*E)*G,e[14]=(x*_-g*T-m*v)*G,e[15]=(u*T-p*_+h*v)*G,this}scale(e){let n=this.elements,i=e.x,s=e.y,a=e.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,p=o+o,h=a*c,f=a*u,g=a*p,x=r*u,m=r*p,d=o*p,v=l*c,_=l*u,b=l*p,T=i.x,w=i.y,y=i.z;return s[0]=(1-(x+d))*T,s[1]=(f+b)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(h+d))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+_)*y,s[9]=(m-v)*y,s[10]=(1-(h+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=ml.set(s[0],s[1],s[2]).length(),o=ml.set(s[4],s[5],s[6]).length(),l=ml.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ms.copy(this);let c=1/r,u=1/o,p=1/l;return ms.elements[0]*=c,ms.elements[1]*=c,ms.elements[2]*=c,ms.elements[4]*=u,ms.elements[5]*=u,ms.elements[6]*=u,ms.elements[8]*=p,ms.elements[9]*=p,ms.elements[10]*=p,n.setFromRotationMatrix(ms),i.x=r,i.y=o,i.z=l,this}makePerspective(e,n,i,s,a,r,o=is,l=!1){let c=this.elements,u=2*a/(n-e),p=2*a/(i-s),h=(n+e)/(n-e),f=(i+s)/(i-s),g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===is)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Pl)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,a,r,o=is,l=!1){let c=this.elements,u=2/(n-e),p=2/(i-s),h=-(n+e)/(n-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===is)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Pl)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Tp.prototype.isMatrix4=!0;st=Tp,ml=new C,ms=new st,vR=new C(0,0,0),yR=new C(1,1,1),ar=new C,ud=new C,Ui=new C,oM=new st,lM=new Zn,xi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-it(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return oM.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oM,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lM.setFromEuler(this),this.setFromQuaternion(lM,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";Bu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xR=0,cM=new C,gl=new Zn,ha=new st,hd=new C,yu=new C,_R=new C,bR=new Zn,uM=new C(1,0,0),hM=new C(0,1,0),fM=new C(0,0,1),dM={type:"added"},SR={type:"removed"},vl={type:"childadded",child:null},Tv={type:"childremoved",child:null},$t=class t extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xR++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new C,n=new xi,i=new Zn,s=new C(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new qe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return gl.setFromAxisAngle(e,n),this.quaternion.multiply(gl),this}rotateOnWorldAxis(e,n){return gl.setFromAxisAngle(e,n),this.quaternion.premultiply(gl),this}rotateX(e){return this.rotateOnAxis(uM,e)}rotateY(e){return this.rotateOnAxis(hM,e)}rotateZ(e){return this.rotateOnAxis(fM,e)}translateOnAxis(e,n){return cM.copy(e).applyQuaternion(this.quaternion),this.position.add(cM.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(uM,e)}translateY(e){return this.translateOnAxis(hM,e)}translateZ(e){return this.translateOnAxis(fM,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?hd.copy(e):hd.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(yu,hd,this.up):ha.lookAt(hd,yu,this.up),this.quaternion.setFromRotationMatrix(ha),s&&(ha.extractRotation(s.matrixWorld),gl.setFromRotationMatrix(ha),this.quaternion.premultiply(gl.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dM),vl.child=e,this.dispatchEvent(vl),vl.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(SR),Tv.child=e,this.dispatchEvent(Tv),Tv.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dM),vl.child=e,this.dispatchEvent(vl),vl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yu,e,_R),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yu,bR,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(n){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),p=r(e.shapes),h=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new C(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Oi=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},MR={type:"move"},zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(MR)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},SE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},fd={h:0,s:0,l:0};Ee=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=at.workingColorSpace){return this.r=e,this.g=n,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=at.workingColorSpace){if(e=_y(e,1),n=it(n,0,1),i=it(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=wv(r,a,e+1/3),this.g=wv(r,a,e),this.b=wv(r,a,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,n=Yn){function i(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yn){let i=SE[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}copyLinearToSRGB(e){return this.r=Ll(e.r),this.g=Ll(e.g),this.b=Ll(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return at.workingToColorSpace(qn.copy(this),e),Math.round(it(qn.r*255,0,255))*65536+Math.round(it(qn.g*255,0,255))*256+Math.round(it(qn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=at.workingColorSpace){at.workingToColorSpace(qn.copy(this),n);let i=qn.r,s=qn.g,a=qn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=at.workingColorSpace){return at.workingToColorSpace(qn.copy(this),n),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Yn){at.workingToColorSpace(qn.copy(this),e);let n=qn.r,i=qn.g,s=qn.b;return e!==Yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+n,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(rr),e.getHSL(fd);let i=Ru(rr.h,fd.h,n),s=Ru(rr.s,fd.s,n),a=Ru(rr.l,fd.l,n);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Ee;Ee.NAMES=SE;io=class t{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=n,this.far=i}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},so=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},gs=new C,fa=new C,Av=new C,da=new C,yl=new C,xl=new C,pM=new C,Rv=new C,Cv=new C,Nv=new C,Dv=new Jt,Iv=new Jt,Lv=new Jt,Ls=class t{constructor(e=new C,n=new C,i=new C){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),gs.subVectors(e,n),s.cross(gs);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,n,i,s,a){gs.subVectors(s,n),fa.subVectors(i,n),Av.subVectors(e,n);let r=gs.dot(gs),o=gs.dot(fa),l=gs.dot(Av),c=fa.dot(fa),u=fa.dot(Av),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let h=1/p,f=(c*l-o*u)*h,g=(r*u-o*l)*h;return a.set(1-f-g,g,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,n,i,s,a,r,o,l){return this.getBarycoord(e,n,i,s,da)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,da.x),l.addScaledVector(r,da.y),l.addScaledVector(o,da.z),l)}static getInterpolatedAttribute(e,n,i,s,a,r){return Dv.setScalar(0),Iv.setScalar(0),Lv.setScalar(0),Dv.fromBufferAttribute(e,n),Iv.fromBufferAttribute(e,i),Lv.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Dv,a.x),r.addScaledVector(Iv,a.y),r.addScaledVector(Lv,a.z),r}static isFrontFacing(e,n,i,s){return gs.subVectors(i,n),fa.subVectors(e,n),gs.cross(fa).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gs.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),gs.cross(fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,a){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,a)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,a=this.c,r,o;yl.subVectors(s,i),xl.subVectors(a,i),Rv.subVectors(e,i);let l=yl.dot(Rv),c=xl.dot(Rv);if(l<=0&&c<=0)return n.copy(i);Cv.subVectors(e,s);let u=yl.dot(Cv),p=xl.dot(Cv);if(u>=0&&p<=u)return n.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector(yl,r);Nv.subVectors(e,a);let f=yl.dot(Nv),g=xl.dot(Nv);if(g>=0&&f<=g)return n.copy(a);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(xl,o);let m=u*g-f*p;if(m<=0&&p-u>=0&&f-g>=0)return pM.subVectors(a,s),o=(p-u)/(p-u+(f-g)),n.copy(s).addScaledVector(pM,o);let d=1/(m+x+h);return r=x*d,o=h*d,n.copy(i).addScaledVector(yl,r).addScaledVector(xl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Os=class{constructor(e=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vs.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vs.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=vs.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,vs):vs.fromBufferAttribute(a,r),vs.applyMatrix4(e.matrixWorld),this.expandByPoint(vs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dd.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dd.copy(i.boundingBox)),dd.applyMatrix4(e.matrixWorld),this.union(dd)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vs),vs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xu),pd.subVectors(this.max,xu),_l.subVectors(e.a,xu),bl.subVectors(e.b,xu),Sl.subVectors(e.c,xu),or.subVectors(bl,_l),lr.subVectors(Sl,bl),Qr.subVectors(_l,Sl);let n=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Qr.z,Qr.y,or.z,0,-or.x,lr.z,0,-lr.x,Qr.z,0,-Qr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Qr.y,Qr.x,0];return!Uv(n,_l,bl,Sl,pd)||(n=[1,0,0,0,1,0,0,0,1],!Uv(n,_l,bl,Sl,pd))?!1:(md.crossVectors(or,lr),n=[md.x,md.y,md.z],Uv(n,_l,bl,Sl,pd))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new C,new C,new C,new C,new C,new C,new C,new C],vs=new C,dd=new Os,_l=new C,bl=new C,Sl=new C,or=new C,lr=new C,Qr=new C,xu=new C,pd=new C,md=new C,Kr=new C;yn=new C,gd=new ge,ER=0,Xt=class extends Ps{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ER++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=yy,this.updateRanges=[],this.gpuType=rs,this.version=0,this._normalizationScale=e!==void 0?dm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)gd.fromBufferAttribute(this,n),gd.applyMatrix3(e),this.setXY(n,gd.x,gd.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyMatrix3(e),this.setXYZ(n,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyMatrix4(e),this.setXYZ(n,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyNormalMatrix(e),this.setXYZ(n,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.transformDirection(e),this.setXYZ(n,yn.x,yn.y,yn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Sy(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):My(e,this.array)}},zu=class extends Xt{constructor(e,n,i){super(new Uint16Array(e),n,i)}},Fu=class extends Xt{constructor(e,n,i){super(new Uint32Array(e),n,i)}},pt=class extends Xt{constructor(e,n,i){super(new Float32Array(e),n,i)}},TR=new Os,_u=new C,Pv=new C,Bs=class{constructor(e=new C,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):TR.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_u.subVectors(e,this.center);let n=_u.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(_u,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_u.copy(e.center).add(Pv)),this.expandByPoint(_u.copy(e.center).sub(Pv))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wR=0,ns=new st,Ov=new $t,Ml=new C,Pi=new Os,bu=new Os,Cn=new C,Ct=class t extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wR++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K2(e)?Fu:zu)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,n,i){return ns.makeTranslation(e,n,i),this.applyMatrix4(ns),this}scale(e,n,i){return ns.makeScale(e,n,i),this.applyMatrix4(ns),this}lookAt(e){return Ov.lookAt(e),Ov.updateMatrix(),this.applyMatrix4(Ov.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ml).negate(),this.translate(Ml.x,Ml.y,Ml.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let a=e[s];n.setXYZ(s,a.x,a.y,a.z||0)}e.length>n.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];bu.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(Pi.min,bu.min),Pi.expandByPoint(Cn),Cn.addVectors(Pi.max,bu.max),Pi.expandByPoint(Cn)):(Pi.expandByPoint(bu.min),Pi.expandByPoint(bu.max))}Pi.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Cn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Cn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Cn.fromBufferAttribute(o,c),l&&(Ml.fromBufferAttribute(e,c),Cn.add(Ml)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new C,l[D]=new C;let u=new C,p=new C,h=new C,f=new ge,g=new ge,x=new ge,m=new C,d=new C;function v(D,R,U){c[D]=c[R]=c[U]=1,u.fromBufferAttribute(i,D),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),f.fromBufferAttribute(a,D),g.fromBufferAttribute(a,R),x.fromBufferAttribute(a,U),p.sub(u),h.sub(u),g.sub(f),x.sub(f);let z=1/(g.x*x.y-x.x*g.y);isFinite(z)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(z),d.copy(h).multiplyScalar(g.x).addScaledVector(p,-x.x).multiplyScalar(z),o[D].add(m),o[R].add(m),o[U].add(m),l[D].add(d),l[R].add(d),l[U].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,R=_.length;D<R;++D){let U=_[D],z=U.start,X=U.count;for(let I=z,G=z+X;I<G;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new C,T=new C,w=new C,y=new C;function E(D){w.fromBufferAttribute(s,D),y.copy(w);let R=o[D];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(y,R);let z=T.dot(l[D])<0?-1:1;r.setXYZW(D,b.x,b.y,b.z,z)}for(let D=0,R=i.count;D<R;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Xt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,a=new C,r=new C,o=new C,l=new C,c=new C,u=new C,p=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),r.fromBufferAttribute(n,m),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Cn.fromBufferAttribute(e,n),Cn.normalize(),e.setXYZ(n,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let d=0;d<u;d++)h[g++]=c[f++]}return new Xt(h,u,p)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=e(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=e.morphAttributes;for(let c in a){let u=[],p=a[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=yy,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=mM(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=mM(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};si=new C,Fl=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dm(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)si.fromBufferAttribute(this,n),si.applyMatrix4(e),this.setXYZ(n,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)si.fromBufferAttribute(this,n),si.applyNormalMatrix(e),this.setXYZ(n,si.x,si.y,si.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)si.fromBufferAttribute(this,n),si.transformDirection(e),this.setXYZ(n,si.x,si.y,si.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Pu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return new Xt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Sy(e,this.data.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):My(e,this.data.array)}},Bv=new C,AR=new C,RR=new qe,ys=class{constructor(e=new C(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Bv.subVectors(i,n).cross(AR.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(Bv),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||RR.getNormalMatrix(e),s=this.coplanarPoint(Bv).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},CR=0,ss=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CR++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Ql,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ry,this.blendDst=oy,this.blendEquation=uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gd,this.stencilZFail=Gd,this.stencilZPass=Gd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Fe(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Fe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ys().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hl=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new C,Tl=new C,wl=new C,Al=new ge,Mu=new ge,ME=new st,vd=new C,Eu=new C,yd=new C,gM=new ge,zv=new ge,vM=new ge,ku=class extends $t{constructor(e=new Hl){if(super(),this.isSprite=!0,this.type="Sprite",El===void 0){El=new Ct;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hu(n,5);El.setIndex([0,1,2,0,2,3]),El.setAttribute("position",new Fl(i,3,0,!1)),El.setAttribute("uv",new Fl(i,2,3,!1))}this.geometry=El,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tl.setFromMatrixScale(this.matrixWorld),ME.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tl.multiplyScalar(-wl.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;xd(vd.set(-.5,-.5,0),wl,r,Tl,s,a),xd(Eu.set(.5,-.5,0),wl,r,Tl,s,a),xd(yd.set(.5,.5,0),wl,r,Tl,s,a),gM.set(0,0),zv.set(1,0),vM.set(1,1);let o=e.ray.intersectTriangle(vd,Eu,yd,!1,Su);if(o===null&&(xd(Eu.set(-.5,.5,0),wl,r,Tl,s,a),zv.set(0,1),o=e.ray.intersectTriangle(vd,yd,Eu,!1,Su),o===null))return;let l=e.ray.origin.distanceTo(Su);l<e.near||l>e.far||n.push({distance:l,point:Su.clone(),uv:Ls.getInterpolation(Su,vd,Eu,yd,gM,zv,vM,new ge),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let n=super.toJSON(e);return n.object.center=this.center.toArray(),n}};ma=new C,Fv=new C,_d=new C,bd=new C,kl=class{constructor(e=new C,n=new C(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ma.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,n),ma.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Fv.copy(e).add(n).multiplyScalar(.5),_d.copy(n).sub(e).normalize(),bd.copy(this.origin).sub(Fv);let a=e.distanceTo(n)*.5,r=-this.direction.dot(_d),o=bd.dot(this.direction),l=-bd.dot(_d),c=bd.lengthSq(),u=Math.abs(1-r*r),p,h,f,g;if(u>0)if(p=r*l-o,h=r*o-l,g=a*u,p>=0)if(h>=-g)if(h<=g){let x=1/u;p*=x,h*=x,f=p*(p+r*h+2*o)+h*(r*p+h+2*l)+c}else h=a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h=-a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-r*a+o)),h=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+c):(p=Math.max(0,-(r*a+o)),h=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c);else h=r>0?-a:a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fv).addScaledVector(_d,h),f}intersectSphere(e,n){if(e.radius<0)return null;ma.subVectors(e.center,this.origin);let i=ma.dot(this.direction),s=ma.dot(ma)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(a=(e.min.y-h.y)*u,r=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,r=(e.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-r.x,h=e.y-r.y,f=e.z-r.z,g=n.x-r.x,x=n.y-r.y,m=n.z-r.z,d=i.x-r.x,v=i.y-r.y,_=i.z-r.z,b=Math.abs(l),T=Math.abs(c),w=Math.abs(u),y,E,D,R,U,z,X,I,G,J,O,ae;if(b>=T&&b>=w?(D=l,z=p,G=g,ae=d,l>=0?(y=c,E=u,R=h,U=f,X=x,I=m,J=v,O=_):(y=u,E=c,R=f,U=h,X=m,I=x,J=_,O=v)):T>=w?(D=c,z=h,G=x,ae=v,c>=0?(y=u,E=l,R=f,U=p,X=m,I=g,J=_,O=d):(y=l,E=u,R=p,U=f,X=g,I=m,J=d,O=_)):(D=u,z=f,G=m,ae=_,u>=0?(y=l,E=c,R=p,U=h,X=g,I=x,J=d,O=v):(y=c,E=l,R=h,U=p,X=x,I=g,J=v,O=d)),D===0)return null;let W=y/D,te=E/D,ie=1/D,xe=R-W*z,Ne=U-te*z,Y=X-W*G,ce=I-te*G,Se=J-W*ae,De=O-te*ae,ve=Se*ce-De*Y,He=xe*De-Ne*Se,Xe=Y*Ne-ce*xe;if(s){if(ve<0||He<0||Xe<0)return null}else if((ve<0||He<0||Xe<0)&&(ve>0||He>0||Xe>0))return null;let Le=ve+He+Xe;if(Le===0)return null;let Ze=ie*(ve*z+He*G+Xe*ae);return(Le>0?Ze<0:Ze>0)?null:this.at(Ze/Le,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yM=new st,jr=new kl,Sd=new Bs,xM=new C,Md=new C,Ed=new C,Td=new C,Hv=new C,wd=new C,_M=new C,Ad=new C,Oe=class extends $t{constructor(e=new Ct,n=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){wd.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(Hv.fromBufferAttribute(p,e),r?wd.addScaledVector(Hv,u):wd.addScaledVector(Hv.sub(n),u))}n.add(wd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sd.copy(i.boundingSphere),Sd.applyMatrix4(a),jr.copy(e.ray).recast(e.near),!(Sd.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Sd,xM)===null||jr.origin.distanceToSquared(xM)>(e.far-e.near)**2))&&(yM.copy(a).invert(),jr.copy(e.ray).applyMatrix4(yM),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,jr)))}_computeIntersections(e,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=r[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,T=_;b<T;b+=3){let w=o.getX(b),y=o.getX(b+1),E=o.getX(b+2);s=Rd(this,d,e,i,c,u,p,w,y,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=Rd(this,r,e,i,c,u,p,v,_,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=r[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,T=_;b<T;b+=3){let w=b,y=b+1,E=b+2;s=Rd(this,d,e,i,c,u,p,w,y,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let v=m,_=m+1,b=m+2;s=Rd(this,r,e,i,c,u,p,v,_,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};Gu=class extends ri{constructor(e=null,n=1,i=1,s,a,r,o,l,c=Nn,u=Nn,p,h){super(null,r,o,l,c,u,s,a,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=class extends Xt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rl=new st,bM=new st,Cd=[],SM=new Os,DR=new st,Tu=new Oe,wu=new Bs,bi=class extends Oe{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,DR)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rl),SM.copy(e.boundingBox).applyMatrix4(Rl),this.boundingBox.union(SM)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rl),wu.copy(e.boundingSphere).applyMatrix4(Rl),this.boundingSphere.union(wu)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Tu.geometry=this.geometry,Tu.material=this.material,Tu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(i),e.ray.intersectsSphere(wu)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Rl),bM.multiplyMatrices(i,Rl),Tu.matrixWorld=bM,Tu.raycast(e,Cd);for(let r=0,o=Cd.length;r<o;r++){let l=Cd[r];l.instanceId=a,l.object=this,n.push(l)}Cd.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(s*this.count),s,this.count,Lp,rs));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$r=new Bs,IR=new ge(.5,.5),Nd=new C,ur=class{constructor(e=new ys,n=new ys,i=new ys,s=new ys,a=new ys,r=new ys){this.planes=[e,n,i,s,a,r]}set(e,n,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=is,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],h=a[6],f=a[7],g=a[8],x=a[9],m=a[10],d=a[11],v=a[12],_=a[13],b=a[14],T=a[15];if(s[0].setComponents(c-r,f-u,d-g,T-v).normalize(),s[1].setComponents(c+r,f+u,d+g,T+v).normalize(),s[2].setComponents(c+o,f+p,d+x,T+_).normalize(),s[3].setComponents(c-o,f-p,d-x,T-_).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,d-m,T-b).normalize();else if(s[4].setComponents(c-l,f-h,d-m,T-b).normalize(),n===is)s[5].setComponents(c+l,f+h,d+m,T+b).normalize();else if(n===Pl)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let n=IR.distanceTo(e.center);return $r.radius=.7071067811865476+n,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Nd.x=s.normal.x>0?e.max.x:e.min.x,Nd.y=s.normal.y>0?e.max.y:e.min.y,Nd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nd)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},MM=new st,tp=class t{constructor(){this.coordinateSystem=is,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];MM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ur),i[s].setFromProjectionMatrix(MM,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new ur),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}},Gl=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},np=new C,ip=new C,EM=new st,Au=new kl,Dd=new Bs,kv=new C,TM=new C,sp=class extends $t{constructor(e=new Ct,n=new Gl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,a=n.count;s<a;s++)np.fromBufferAttribute(n,s-1),ip.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=np.distanceTo(ip);e.setAttribute("lineDistance",new pt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dd.copy(i.boundingSphere),Dd.applyMatrix4(s),Dd.radius+=a,e.ray.intersectsSphere(Dd)===!1)return;EM.copy(s).invert(),Au.copy(e.ray).applyMatrix4(EM);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){let d=u.getX(x),v=u.getX(x+1),_=Id(this,e,Au,l,d,v,x);_&&n.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),d=Id(this,e,Au,l,x,m,g-1);d&&n.push(d)}}else{let f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){let d=Id(this,e,Au,l,x,x+1,x);d&&n.push(d)}if(this.isLineLoop){let x=Id(this,e,Au,l,g-1,f,g-1);x&&n.push(x)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};wM=new C,AM=new C,Vu=class extends sp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,a=n.count;s<a;s+=2)wM.fromBufferAttribute(n,s),AM.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wM.distanceTo(AM);e.setAttribute("lineDistance",new pt(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vl=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},RM=new st,Kv=new kl,Ld=new Bs,Ud=new C,zs=class extends $t{constructor(e=new Ct,n=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ld.copy(i.boundingSphere),Ld.applyMatrix4(s),Ld.radius+=a,e.ray.intersectsSphere(Ld)===!1)return;RM.copy(s).invert(),Kv.copy(e.ray).applyMatrix4(RM);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let h=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);Ud.fromBufferAttribute(p,m),CM(Ud,m,l,s,e,n,this)}}else{let h=Math.max(0,r.start),f=Math.min(p.count,r.start+r.count);for(let g=h,x=f;g<x;g++)Ud.fromBufferAttribute(p,g),CM(Ud,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};Wu=class extends ri{constructor(e=[],n=fo,i,s,a,r,o,l,c,u){super(e,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xu=class extends ri{constructor(e,n,i,s,a,r,o,l,c){super(e,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ya=class extends ri{constructor(e,n,i=_s,s,a,r,o=Nn,l=Nn,c,u=va,p=1){if(u!==va&&u!==Ma)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:n,depth:p};super(h,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},qu=class extends ya{constructor(e,n=_s,i=fo,s,a,r=Nn,o=Nn,l,c=va){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yu=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class t extends Ct{constructor(e=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],h=0,f=0;g("z","y","x",-1,-1,i,n,e,r,a,0),g("z","y","x",1,-1,i,n,-e,r,a,1),g("x","z","y",1,1,e,i,n,s,r,2),g("x","z","y",1,-1,e,i,-n,s,r,3),g("x","y","z",1,-1,e,n,i,s,a,4),g("x","y","z",-1,-1,e,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(p,2));function g(x,m,d,v,_,b,T,w,y,E,D){let R=b/y,U=T/E,z=b/2,X=T/2,I=w/2,G=y+1,J=E+1,O=0,ae=0,W=new C;for(let te=0;te<J;te++){let ie=te*U-X;for(let xe=0;xe<G;xe++){let Ne=xe*R-z;W[x]=Ne*v,W[m]=ie*_,W[d]=I,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[d]=w>0?1:-1,u.push(W.x,W.y,W.z),p.push(xe/y),p.push(1-te/E),O+=1}}for(let te=0;te<E;te++)for(let ie=0;ie<y;ie++){let xe=h+ie+G*te,Ne=h+ie+G*(te+1),Y=h+(ie+1)+G*(te+1),ce=h+(ie+1)+G*te;l.push(xe,Ne,ce),l.push(Ne,Y,ce),ae+=6}o.addGroup(f,ae,D),f+=ae,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wl=class t extends Ct{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let a=[],r=[],o=[],l=[],c=new C,u=new ge;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){let f=i+p/n*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[h]/e+1)/2,u.y=(r[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=n;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fs=class t extends Ct{constructor(e=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],p=[],h=[],f=[],g=0,x=[],m=i/2,d=0;v(),r===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function v(){let b=new C,T=new C,w=0,y=(n-e)/i;for(let E=0;E<=a;E++){let D=[],R=E/a,U=R*(n-e)+e;for(let z=0;z<=s;z++){let X=z/s,I=X*l+o,G=Math.sin(I),J=Math.cos(I);T.x=U*G,T.y=-R*i+m,T.z=U*J,p.push(T.x,T.y,T.z),b.set(G,y,J).normalize(),h.push(b.x,b.y,b.z),f.push(X,1-R),D.push(g++)}x.push(D)}for(let E=0;E<s;E++)for(let D=0;D<a;D++){let R=x[D][E],U=x[D+1][E],z=x[D+1][E+1],X=x[D][E+1];(e>0||D!==0)&&(u.push(R,U,X),w+=3),(n>0||D!==a-1)&&(u.push(U,z,X),w+=3)}c.addGroup(d,w,0),d+=w}function _(b){let T=g,w=new ge,y=new C,E=0,D=b===!0?e:n,R=b===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),g++;let U=g;for(let z=0;z<=s;z++){let I=z/s*l+o,G=Math.cos(I),J=Math.sin(I);y.x=D*J,y.y=m*R,y.z=D*G,p.push(y.x,y.y,y.z),h.push(0,R,0),w.x=G*.5+.5,w.y=J*.5*R+.5,f.push(w.x,w.y),g++}for(let z=0;z<s;z++){let X=T+z,I=U+z;b===!0?u.push(I,I+1,X):u.push(I+1,I,X),E+=3}c.addGroup(d,E,b===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pd=new C,Od=new C,Gv=new C,Bd=new Ls,Zu=class extends Ct{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let s=Math.pow(10,4),a=Math.cos(Il*n),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],u=["a","b","c"],p=new Array(3),h=new Map,f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=Bd;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),Bd.getNormal(Gv),p[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,p[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let v=0;v<3;v++){let _=(v+1)%3,b=p[v],T=p[_],w=Bd[u[v]],y=Bd[u[_]],E=`${b}_${T}`,D=`${T}_${b}`,R=h.get(D);R?(Gv.dot(R.normal)<=a&&(f.push(w.x,w.y,w.z),f.push(y.x,y.y,y.z)),h.set(D,null)):h.has(E)||h.set(E,{index0:c[v],index1:c[_],normal:Gv.clone()})}}for(let g of h.values())if(g){let{index0:x,index1:m}=g;Pd.fromBufferAttribute(o,x),Od.fromBufferAttribute(o,m),f.push(Pd.x,Pd.y,Pd.z),f.push(Od.x,Od.y,Od.z)}this.setAttribute("position",new pt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},as=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],h=i[s+1]-u,f=(r-u)/h;return(s+f)/(a-1)}getTangent(e,n){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new ge:new C);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new C,s=[],a=[],r=[],o=new C,l=new st;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}a[0]=new C,r[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(n===!0){let f=Math.acos(it(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ju=class extends as{constructor(e=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ge){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ap=class extends Ju{constructor(e,n,i,s,a,r){super(e,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};NM=new C,DM=new C,Vv=new Ey,Wv=new Ey,Xv=new Ey,xa=class extends as{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new C){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(DM.subVectors(s[0],s[1]).add(s[0]),c=DM);let p=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(NM.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=NM),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vv.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,g,x,m),Wv.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,g,x,m),Xv.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Vv.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Wv.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),Xv.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return i.set(Vv.calc(l),Wv.calc(l),Xv.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};rp=class extends as{constructor(e=new ge,n=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new ge){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Nu(e,s.x,a.x,r.x,o.x),Nu(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},op=class extends as{constructor(e=new C,n=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new C){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Nu(e,s.x,a.x,r.x,o.x),Nu(e,s.y,a.y,r.y,o.y),Nu(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lp=class extends as{constructor(e=new ge,n=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ge){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ge){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cp=class extends as{constructor(e=new C,n=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new C){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new C){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},up=class extends as{constructor(e=new ge,n=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ge){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Cu(e,s.x,a.x,r.x),Cu(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qu=class extends as{constructor(e=new C,n=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new C){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Cu(e,s.x,a.x,r.x),Cu(e,s.y,a.y,r.y),Cu(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hp=class extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ge){let i=n,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(IM(o,l.x,c.x,u.x,p.x),IM(o,l.y,c.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new ge().fromArray(s))}return this}},HR=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:xa,CubicBezierCurve:rp,CubicBezierCurve3:op,EllipseCurve:Ju,LineCurve:lp,LineCurve3:cp,QuadraticBezierCurve:up,QuadraticBezierCurve3:Qu,SplineCurve:hp}),oi=class t extends Ct{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let a=e/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=n/l,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*h-r;for(let _=0;_<c;_++){let b=_*p-a;g.push(b,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let _=v+c*d,b=v+c*(d+1),T=v+1+c*(d+1),w=v+1+c*d;f.push(_,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Xl=class t extends Ct{constructor(e=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,u=[],p=new C,h=new C,f=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],_=d/i,b=r+_*o,T=e*Math.cos(b),w=Math.sqrt(e*e-T*T),y=0;d===0&&r===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let E=0;E<=n;E++){let D=E/n,R=s+D*a;p.x=-w*Math.cos(R),p.y=T,p.z=w*Math.sin(R),g.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),m.push(D+y,1-_),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<n;v++){let _=u[d][v+1],b=u[d][v],T=u[d+1][v],w=u[d+1][v+1];(d!==0||r>0)&&f.push(_,b,w),(d!==i-1||l<Math.PI)&&f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},hr=class t extends Ct{constructor(e=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],h=new C,f=new C,g=new C;for(let x=0;x<=i;x++){let m=r+x/i*o;for(let d=0;d<=s;d++){let v=d/s*a;f.x=(e+n*Math.cos(m))*Math.cos(v),f.y=(e+n*Math.cos(m))*Math.sin(v),f.z=n*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),p.push(d/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let d=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(d,v,b),l.push(v,_,b)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ku=class t extends Ct{constructor(e=new Qu(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),n=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:a};let r=e.computeFrenetFrames(n,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new C,l=new C,c=new ge,u=new C,p=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function x(){for(let _=0;_<n;_++)m(_);m(a===!1?n:0),v(),d()}function m(_){u=e.getPointAt(_/n,u);let b=r.normals[_],T=r.binormals[_];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,E=Math.sin(y),D=-Math.cos(y);l.x=D*b.x+E*T.x,l.y=D*b.y+E*T.y,l.z=D*b.z+E*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let _=1;_<=n;_++)for(let b=1;b<=s;b++){let T=(s+1)*(_-1)+(b-1),w=(s+1)*_+(b-1),y=(s+1)*_+b,E=(s+1)*(_-1)+b;g.push(T,w,E),g.push(w,y,E)}}function v(){for(let _=0;_<=n;_++)for(let b=0;b<=s;b++)c.x=_/n,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new HR[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Ta={clone:mo,merge:Jn},GR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GR,this.fragmentShader=VR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=kR(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new st().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ql=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ao=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return eo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){eo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ju=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=wp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fp=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dp=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];e:{t:{let r;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],e<s)break t}r=n.length;break n}if(!(e>=a)){let o=n[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],e>=a)break t}r=i,i=0;break n}break e}for(;i<r;){let o=i+r>>>1;e<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pp=class extends fr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zv,endingEnd:Zv}}intervalChanged_(e,n,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Jv:a=e,o=2*n-i;break;case Qv:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jv:r=e,l=2*i-n;break;case Qv:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-n)/(s-n),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let T=0;T!==o;++T)a[T]=d*r[u+T]+v*r[c+T]+_*r[l+T]+b*r[p+T];return a}},mp=class extends fr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(s-n),p=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*p+r[l+h]*u;return a}},gp=class extends fr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vp=class extends fr{interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let g=(i-n)/(s-n),x=1-g;for(let m=0;m!==o;++m)a[m]=r[c+m]*x+r[l+m]*g;return a}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let x=r[c+g],m=r[l+g],d=f*h+g*2,v=p[d],_=p[d+1],b=e*h+g*2,T=u[b],w=u[b+1],y=XR(i,n,v,T,s);a[g]=EE(y,x,_,w,m)}return a}};Bi=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cl(n,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zd(e.settings)&&(i.settings={inTangents:Cl(e.settings.inTangents,Array),outTangents:Cl(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new vp(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Du:n=this.InterpolantFactoryMethodDiscrete;break;case Kd:n=this.InterpolantFactoryMethodLinear;break;case kd:n=this.InterpolantFactoryMethodSmooth;break;case Yv:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Du;case this.InterpolantFactoryMethodLinear:return Kd;case this.InterpolantFactoryMethodSmooth:return kd;case this.InterpolantFactoryMethodBezier:return Yv}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;zd(this.settings)&&(UM(this.settings.inTangents,e),UM(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;zd(this.settings)&&(PM(this.settings.inTangents,e),PM(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){We("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&j2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kd,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,h=p-i,f=p+i;for(let g=0;g!==i;++g){let x=n[p+g];if(x!==n[h+g]||x!==n[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*i,h=r*i;for(let f=0;f!==i;++f)n[h+f]=n[p+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=n.slice(0,r*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,zd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Kd;dr=class extends Bi{constructor(e,n,i){super(e,n,i)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Du;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;yp=class extends Bi{constructor(e,n,i,s){super(e,n,i,s)}};yp.prototype.ValueTypeName="color";xp=class extends Bi{constructor(e,n,i,s){super(e,n,i,s)}};xp.prototype.ValueTypeName="number";_p=class extends fr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let u=c+o;c!==u;c+=4)Zn.slerpFlat(a,0,r,c-o,r,c,l);return a}},$u=class extends Bi{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}};$u.prototype.ValueTypeName="quaternion";$u.prototype.InterpolantFactoryMethodSmooth=void 0;pr=class extends Bi{constructor(e,n,i){super(e,n,i)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Du;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;bp=class extends Bi{constructor(e,n,i,s){super(e,n,i,s)}};bp.prototype.ValueTypeName="vector";Sp=class{constructor(e,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},TE=new Sp,Mp=class{constructor(e){this.manager=e!==void 0?e:TE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,a){i.load(e,s,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mp.DEFAULT_MATERIAL_NAME="__DEFAULT";ro=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},oo=class extends ro{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}},qv=new st,OM=new C,BM=new C,Yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;OM.setFromMatrixPosition(e.matrixWorld),n.position.copy(OM),BM.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(BM),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){qv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qv,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Pl||e.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(qv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fd=new C,Hd=new Zn,Is=new C,eh=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fd,Hd,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fd,Hd,Is.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Fd,Hd,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fd,Hd,Is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new C,zM=new ge,FM=new ge,Bn=class extends eh{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,n){return this.getViewBounds(e,zM,FM),n.subVectors(FM,zM)}setViewOffset(e,n,i,s,a,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Il*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},jv=class extends Yl{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let n=this.camera,i=no*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||n.far;(i!==n.fov||s!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=s,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},th=class extends ro{constructor(e,n,i=0,s=Math.PI/3,a=0,r=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new jv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}},$v=class extends Yl{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},mr=class extends ro{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $v}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},lo=class extends eh{constructor(e=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ey=class extends Yl{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends ro{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new ey}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Nl=-90,Dl=1,Zl=class extends $t{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Nl,Dl,e,n);s.layers=this.layers,this.add(s);let a=new Bn(Nl,Dl,e,n);a.layers=this.layers,this.add(a);let r=new Bn(Nl,Dl,e,n);r.layers=this.layers,this.add(r);let o=new Bn(Nl,Dl,e,n);o.layers=this.layers,this.add(o);let l=new Bn(Nl,Dl,e,n);l.layers=this.layers,this.add(l);let c=new Bn(Nl,Dl,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(e===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(p,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ep=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qR.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};wy="\\[\\]\\.:\\/",YR=new RegExp("["+wy+"]","g"),Ay="[^"+wy+"]",ZR="[^"+wy.replace("\\.","")+"]",JR=/((?:WC+[\/:])*)/.source.replace("WC",Ay),QR=/(WCOD+)?/.source.replace("WCOD",ZR),KR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ay),jR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ay),$R=new RegExp("^"+JR+QR+KR+jR+"$"),e3=["material","materials","bones","map"],ty=class{constructor(e,n,i){let s=i||Wt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Wt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(YR,"")}static parseTrackName(e){let n=$R.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);e3.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=n.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=ty;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];VL=new Float32Array(1),Ly=class Ly{constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let a=this.elements;return a[0]=e,a[2]=n,a[1]=i,a[3]=s,this}};Ly.prototype.isMatrix2=!0;ny=Ly;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function YE(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function r3(t){let e=new WeakMap;function n(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,u);else{p.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<p.length;f++){let g=p[h],x=p[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,p[h]=x)}p.length=h+1;for(let f=0,g=p.length;f<g;f++){let x=p[f];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function kN(t,e,n,i,s,a){let r=new Ee(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let b=v.backgroundBlurriness>0;_=e.get(_,b)}return _}function g(v){let _=!1,b=f(v);b===null?m(r,o):b&&b.isColor&&(m(b,1),_=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(v,_){let b=f(_);b&&b.isCubeTexture?(c===void 0&&(c=new Oe(new an(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:mo(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(HN.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ZE),c.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,(u!==b||p!==b.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=b,p=b.version,h=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Oe(new oi(2,2),new Bt({name:"BackgroundMaterial",uniforms:mo(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=at.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,h=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(mm,Ty(t)),n.buffers.color.setClear(mm.r,mm.g,mm.b,_,a)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,_=1){r.set(v),o=_,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(r,o)},render:g,addToRenderList:x,dispose:d}}function GN(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(U,z,X,I,G){let J=!1,O=p(U,I,X,z);a!==O&&(a=O,c(a.object)),J=f(U,I,X,G),J&&g(U,I,X,G),G!==null&&e.update(G,t.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,b(U,z,X,I),G!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return t.createVertexArray()}function c(U){return t.bindVertexArray(U)}function u(U){return t.deleteVertexArray(U)}function p(U,z,X,I){let G=I.wireframe===!0,J=i[z.id];J===void 0&&(J={},i[z.id]=J);let O=U.isInstancedMesh===!0?U.id:0,ae=J[O];ae===void 0&&(ae={},J[O]=ae);let W=ae[X.id];W===void 0&&(W={},ae[X.id]=W);let te=W[G];return te===void 0&&(te=h(l()),W[G]=te),te}function h(U){let z=[],X=[],I=[];for(let G=0;G<n;G++)z[G]=0,X[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,z,X,I){let G=a.attributes,J=z.attributes,O=0,ae=X.getAttributes();for(let W in ae)if(ae[W].location>=0){let ie=G[W],xe=J[W];if(xe===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor)),ie===void 0||ie.attribute!==xe||xe&&ie.data!==xe.data)return!0;O++}return a.attributesNum!==O||a.index!==I}function g(U,z,X,I){let G={},J=z.attributes,O=0,ae=X.getAttributes();for(let W in ae)if(ae[W].location>=0){let ie=J[W];ie===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor));let xe={};xe.attribute=ie,ie&&ie.data&&(xe.data=ie.data),G[W]=xe,O++}a.attributes=G,a.attributesNum=O,a.index=I}function x(){let U=a.newAttributes;for(let z=0,X=U.length;z<X;z++)U[z]=0}function m(U){d(U,0)}function d(U,z){let X=a.newAttributes,I=a.enabledAttributes,G=a.attributeDivisors;X[U]=1,I[U]===0&&(t.enableVertexAttribArray(U),I[U]=1),G[U]!==z&&(t.vertexAttribDivisor(U,z),G[U]=z)}function v(){let U=a.newAttributes,z=a.enabledAttributes;for(let X=0,I=z.length;X<I;X++)z[X]!==U[X]&&(t.disableVertexAttribArray(X),z[X]=0)}function _(U,z,X,I,G,J,O){O===!0?t.vertexAttribIPointer(U,z,X,G,J):t.vertexAttribPointer(U,z,X,I,G,J)}function b(U,z,X,I){x();let G=I.attributes,J=X.getAttributes(),O=z.defaultAttributeValues;for(let ae in J){let W=J[ae];if(W.location>=0){let te=G[ae];if(te===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let ie=te.normalized,xe=te.itemSize,Ne=e.get(te);if(Ne===void 0)continue;let Y=Ne.buffer,ce=Ne.type,Se=Ne.bytesPerElement,De=ce===t.INT||ce===t.UNSIGNED_INT||te.gpuType===Np;if(te.isInterleavedBufferAttribute){let ve=te.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Xe=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Le=0;Le<W.locationSize;Le++)d(W.location+Le,ve.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Le=0;Le<W.locationSize;Le++)m(W.location+Le);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let Le=0;Le<W.locationSize;Le++)_(W.location+Le,xe/W.locationSize,ce,ie,He*Se,(Xe+xe/W.locationSize*Le)*Se,De)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)d(W.location+ve,te.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<W.locationSize;ve++)m(W.location+ve);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let ve=0;ve<W.locationSize;ve++)_(W.location+ve,xe/W.locationSize,ce,ie,xe*Se,xe/W.locationSize*ve*Se,De)}}else if(O!==void 0){let ie=O[ae];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(W.location,ie);break;case 3:t.vertexAttrib3fv(W.location,ie);break;case 4:t.vertexAttrib4fv(W.location,ie);break;default:t.vertexAttrib1fv(W.location,ie)}}}}v()}function T(){D();for(let U in i){let z=i[U];for(let X in z){let I=z[X];for(let G in I){let J=I[G];for(let O in J)u(J[O].object),delete J[O];delete I[G]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let z=i[U.id];for(let X in z){let I=z[X];for(let G in I){let J=I[G];for(let O in J)u(J[O].object),delete J[O];delete I[G]}}delete i[U.id]}function y(U){for(let z in i){let X=i[z];for(let I in X){let G=X[I];if(G[U.id]===void 0)continue;let J=G[U.id];for(let O in J)u(J[O].object),delete J[O];delete G[U.id]}}}function E(U){for(let z in i){let X=i[z],I=U.isInstancedMesh===!0?U.id:0,G=X[I];if(G!==void 0){for(let J in G){let O=G[J];for(let ae in O)u(O[ae].object),delete O[ae];delete G[J]}delete X[I],Object.keys(X).length===0&&delete i[z]}}}function D(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function VN(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function WN(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==bs&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Si&&y!==rs&&!E&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,maxSamples:T,samples:w}}function XN(t){let e=this,n=null,i=0,s=!1,a=!1,r=new ys,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||s;return s=h,i=p.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,f){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,d=t.get(p);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{let v=a?0:i,_=v*4,b=d.clippingState||null;l.value=b,b=u(g,h,_,f);for(let T=0;T!==_;++T)b[T]=n[T];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,f,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,b=f;_!==x;++_,b+=4)r.copy(p[_]).applyMatrix4(v,o),r.normal.toArray(m,b),m[b+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function AE(t,e,n){return new xh(t,{minFilter:Sa,generateMipmaps:e,type:Fn,colorSpace:Iu,depthBuffer:n})}function _h(t,e,n){return new Bt({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:zn,blending:ba,depthTest:!1,depthWrite:!1})}function KN(){return _h("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${JE}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jN(){return _h("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:QE}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $N(){return _h("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YN}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function RE(){return _h("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function CE(){return _h("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eD(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?r(h):a(h)}function a(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ap||f===Rp)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new xh(g.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Ap||f===Rp,x=f===fo||f===Kl;if(g||x){let m=n.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new ec(t)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ec(t)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ap?h.mapping=fo:f===Rp&&(h.mapping=Kl),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function tD(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&eo("WebGLRenderer: "+i+" extension not supported."),s}}}function nD(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);let x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),n.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],t.ARRAY_BUFFER)}function p(g){let x=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?Fu:zu,b=new _(Math.ceil(v/3)*6,1),T=b.array;if(x!==null){let y=x.array;d=x.version;for(let E=0,D=0;E<v;E+=3){let R=y[E+0],U=y[E+1],z=y[E+2];T[D++]=R,T[D++]=U,T[D++]=U,T[D++]=z,T[D++]=z,T[D++]=R}}else{d=m.version;for(let y=0,E=0;y<v;y+=3){let D=y+0,R=y+1,U=y+2;T[E++]=D,T[E++]=R,T[E++]=R,T[E++]=U,T[E++]=U,T[E++]=D}}b.version=d;let w=a.get(g);w&&e.remove(w),a.set(g,b)}function h(g){let x=a.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&p(g)}else p(g);return a.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function iD(t,e,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){t.drawElements(i,h,a,p*r),n.update(h,i,1)}function c(p,h,f){f!==0&&(t.drawElementsInstanced(i,h,a,p*r,f),n.update(h,i,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function sD(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:We("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function aD(t,e,n){let i=new WeakMap,s=new Jt;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let b=o.attributes.position.count*_,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*p),y=new Ou(w,b,T,p);y.type=rs,y.needsUpdate=!0;let E=_*4;for(let R=0;R<p;R++){let U=m[R],z=d[R],X=v[R],I=b*T*4*R;for(let G=0;G<U.count;G++){let J=G*E;f===!0&&(s.fromBufferAttribute(U,G),w[I+J+0]=s.x,w[I+J+1]=s.y,w[I+J+2]=s.z,w[I+J+3]=0),g===!0&&(s.fromBufferAttribute(z,G),w[I+J+4]=s.x,w[I+J+5]=s.y,w[I+J+6]=s.z,w[I+J+7]=0),x===!0&&(s.fromBufferAttribute(X,G),w[I+J+8]=s.x,w[I+J+9]=s.y,w[I+J+10]=s.z,w[I+J+11]=X.itemSize===4?s.w:1)}}h={count:p,texture:y,size:new ge(b,T)},i.set(o,h),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:a}}function rD(t,e,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,h=e.get(c,p);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return h}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}function lD(t,e,n,i,s,a){let r=new Sn(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ct;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));let p=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,p),f=new lo(-1,1,1,-1,0,1),g=null,x=null,m=!1,d,v=null,_=[],b=!1;this.setSize=function(T,w){r.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<_.length;y++){let E=_[y];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){_=T,b=_.length>0&&_[0].isRenderPass===!0;let w=r.width,y=r.height;_.length>0&&o===null&&(o=new Sn(w,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(w,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(D=>D.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new ya(w,y),a===!0&&(c.format=Ma,c.type=po)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let D=0;D<_.length;D++){let R=_[D];R.setSize&&R.setSize(w,y),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Hs&&_.length===0)return!1;if(v=w,w!==null){let y=w.width,E=w.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return b===!1&&T.setRenderTarget(r),d=T.toneMapping,T.toneMapping=Hs,!0},this.hasRenderPass=function(){return b},this.end=function(T,w){T.toneMapping=d,m=!0;let y=r,E=o;for(let D=0;D<_.length;D++){let R=_[D];R.enabled!==!1&&(R.render(T,E,y,w),R.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,p.defines={},at.getTransfer(g)===yt&&(p.defines.SRGB_TRANSFER="");let D=oD[x];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(v),T.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}function tc(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=NE[s];if(a===void 0&&(a=new Float32Array(s),NE[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function Mn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function En(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ym(t,e){let n=DE[e];n===void 0&&(n=new Int32Array(e),DE[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function cD(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function uD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Mn(n,e))return;t.uniform2fv(this.addr,e),En(n,e)}}function hD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Mn(n,e))return;t.uniform3fv(this.addr,e),En(n,e)}}function fD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Mn(n,e))return;t.uniform4fv(this.addr,e),En(n,e)}}function dD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Mn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),En(n,e)}else{if(Mn(n,i))return;UE.set(i),t.uniformMatrix2fv(this.addr,!1,UE),En(n,i)}}function pD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Mn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),En(n,e)}else{if(Mn(n,i))return;LE.set(i),t.uniformMatrix3fv(this.addr,!1,LE),En(n,i)}}function mD(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Mn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),En(n,e)}else{if(Mn(n,i))return;IE.set(i),t.uniformMatrix4fv(this.addr,!1,IE),En(n,i)}}function gD(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function vD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Mn(n,e))return;t.uniform2iv(this.addr,e),En(n,e)}}function yD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Mn(n,e))return;t.uniform3iv(this.addr,e),En(n,e)}}function xD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Mn(n,e))return;t.uniform4iv(this.addr,e),En(n,e)}}function _D(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function bD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Mn(n,e))return;t.uniform2uiv(this.addr,e),En(n,e)}}function SD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Mn(n,e))return;t.uniform3uiv(this.addr,e),En(n,e)}}function MD(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Mn(n,e))return;t.uniform4uiv(this.addr,e),En(n,e)}}function xm(t){return t.version===0&&(t.compareFunction=vy,t.needsUpdate=!0),t}function ED(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let a;this.type===t.SAMPLER_2D_SHADOW?a=xm(jE):a=KE,n.setTexture2D(e||a,s)}function TD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||tT,s)}function wD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let a;this.type===t.SAMPLER_CUBE_SHADOW?a=xm($E):a=nT,n.setTextureCube(e||a,s)}function AD(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||eT,s)}function RD(t){switch(t){case 5126:return cD;case 35664:return uD;case 35665:return hD;case 35666:return fD;case 35674:return dD;case 35675:return pD;case 35676:return mD;case 5124:case 35670:return gD;case 35667:case 35671:return vD;case 35668:case 35672:return yD;case 35669:case 35673:return xD;case 5125:return _D;case 36294:return bD;case 36295:return SD;case 36296:return MD;case 35678:case 36198:case 36298:case 36306:case 35682:return ED;case 35679:case 36299:case 36307:return TD;case 35680:case 36300:case 36308:case 36293:return wD;case 36289:case 36303:case 36311:case 36292:return AD}}function CD(t,e){t.uniform1fv(this.addr,e)}function ND(t,e){let n=tc(e,this.size,2);t.uniform2fv(this.addr,n)}function DD(t,e){let n=tc(e,this.size,3);t.uniform3fv(this.addr,n)}function ID(t,e){let n=tc(e,this.size,4);t.uniform4fv(this.addr,n)}function LD(t,e){let n=tc(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function UD(t,e){let n=tc(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function PD(t,e){let n=tc(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function OD(t,e){t.uniform1iv(this.addr,e)}function BD(t,e){t.uniform2iv(this.addr,e)}function zD(t,e){t.uniform3iv(this.addr,e)}function FD(t,e){t.uniform4iv(this.addr,e)}function HD(t,e){t.uniform1uiv(this.addr,e)}function kD(t,e){t.uniform2uiv(this.addr,e)}function GD(t,e){t.uniform3uiv(this.addr,e)}function VD(t,e){t.uniform4uiv(this.addr,e)}function WD(t,e,n){let i=this.cache,s=e.length,a=ym(n,s);Mn(i,a)||(t.uniform1iv(this.addr,a),En(i,a));let r;this.type===t.SAMPLER_2D_SHADOW?r=xm(jE):r=KE;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function XD(t,e,n){let i=this.cache,s=e.length,a=ym(n,s);Mn(i,a)||(t.uniform1iv(this.addr,a),En(i,a));for(let r=0;r!==s;++r)n.setTexture3D(e[r]||tT,a[r])}function qD(t,e,n){let i=this.cache,s=e.length,a=ym(n,s);Mn(i,a)||(t.uniform1iv(this.addr,a),En(i,a));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=xm($E):r=nT;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function YD(t,e,n){let i=this.cache,s=e.length,a=ym(n,s);Mn(i,a)||(t.uniform1iv(this.addr,a),En(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||eT,a[r])}function ZD(t){switch(t){case 5126:return CD;case 35664:return ND;case 35665:return DD;case 35666:return ID;case 35674:return LD;case 35675:return UD;case 35676:return PD;case 5124:case 35670:return OD;case 35667:case 35671:return BD;case 35668:case 35672:return zD;case 35669:case 35673:return FD;case 5125:return HD;case 36294:return kD;case 36295:return GD;case 36296:return VD;case 35678:case 36198:case 36298:case 36306:case 35682:return WD;case 35679:case 36299:case 36307:return XD;case 35680:case 36300:case 36308:case 36293:return qD;case 36289:case 36303:case 36311:case 36292:return YD}}function PE(t,e){t.seq.push(e),t.map[e.id]=e}function JD(t,e,n){let i=t.name,s=i.length;for(Py.lastIndex=0;;){let a=Py.exec(i),r=Py.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){PE(n,c===void 0?new By(o,t,e):new zy(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new Fy(o),PE(n,p)),n=p}}}function OE(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function jD(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function $D(t){at._getMatrix(BE,at.workingColorSpace,t);let e=`mat3( ${BE.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(t)){case Lu:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function zE(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+jD(t.getShaderSource(e),o)}else return a}function eI(t,e){let n=$D(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function nI(t,e){let n=tI[e];return n===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function iI(){at.getLuminanceCoefficients(gm);let t=gm.x.toFixed(4),e=gm.y.toFixed(4),n=gm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sI(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yh).join(`
`)}function aI(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function rI(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;a.type===t.FLOAT_MAT2&&(o=2),a.type===t.FLOAT_MAT3&&(o=3),a.type===t.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function yh(t){return t!==""}function FE(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function HE(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Hy(t){return t.replace(oI,lI)}function lI(t,e){let n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hy(n)}function kE(t){return t.replace(cI,uI)}function uI(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function GE(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fI(t){return hI[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function pI(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":dI[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function gI(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":mI[t.combine]||"ENVMAP_BLENDING_NONE"}function vI(t,e,n,i){let s=t.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=fI(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pI(n),p=gI(n),h=sI(n),f=aI(a),g=s.createProgram(),x,m,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(yh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(yh).join(`
`),m.length>0&&(m+=`
`)):(x=[GE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yh).join(`
`),m=[GE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hs?"#define TONE_MAPPING":"",n.toneMapping!==Hs?nt.tonemapping_pars_fragment:"",n.toneMapping!==Hs?nI("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,eI("linearToOutputTexel",n.outputColorSpace),iI(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yh).join(`
`)),r=Hy(r),r=FE(r,n),r=HE(r,n),o=Hy(o),o=FE(o,n),o=HE(o,n),r=kE(r),o=kE(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===xy?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===xy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+x+r,_=d+m+o,b=OE(s,s.VERTEX_SHADER,v),T=OE(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,T),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(t.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(T)||"",I=U.trim(),G=z.trim(),J=X.trim(),O=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,b,T);else{let W=zE(s,b,"vertex"),te=zE(s,T,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+te)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(G===""||J==="")&&(ae=!1);ae&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:G,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(T),y=new $l(s,g),E=rI(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,QD)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=KD++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}function xI(t){return t===vr||t===ph||t===mh}function _I(t,e,n,i,s,a){let r=new Bu,o=new ky,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,E,D,R,U,z){let X=R.fog,I=U.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||G,J),ae=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=te!==void 0?te.length:0,xe=0;I.morphAttributes.position!==void 0&&(xe=1),I.morphAttributes.normal!==void 0&&(xe=2),I.morphAttributes.color!==void 0&&(xe=3);let Ne,Y,ce,Se;if(ae){let re=Gs[ae];Ne=re.vertexShader,Y=re.fragmentShader}else{Ne=y.vertexShader,Y=y.fragmentShader;let re=o.getVertexShaderStage(y),ze=o.getFragmentShaderStage(y);o.update(y,re,ze),ce=re.id,Se=ze.id}let De=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),He=U.isInstancedMesh===!0,Xe=U.isBatchedMesh===!0,Le=!!y.map,Ze=!!y.matcap,lt=!!O,Je=lt&&O.isPMREMTexture===!0,Nt=!!y.aoMap,Dt=!!y.lightMap,rn=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,ci=!!y.displacementMap,zt=!!y.emissiveMap,Kn=!!y.metalnessMap,Hn=!!y.roughnessMap,jn=y.anisotropy>0,P=y.clearcoat>0,kn=y.diffuseRoughness>0,St=y.dispersion>0,Mt=y.retroreflectivity>0,pe=y.iridescence>0,tn=y.sheen>0,Be=y.transmission>0,Ge=jn&&!!y.anisotropyMap,A=P&&!!y.clearcoatMap,S=P&&!!y.clearcoatNormalMap,F=P&&!!y.clearcoatRoughnessMap,oe=kn&&!!y.diffuseRoughnessMap,ee=pe&&!!y.iridescenceMap,le=pe&&!!y.iridescenceThicknessMap,he=tn&&!!y.sheenColorMap,K=tn&&!!y.sheenRoughnessMap,j=!!y.specularMap,ue=!!y.specularColorMap,N=!!y.specularIntensityMap,$=Be&&!!y.transmissionMap,Z=Be&&!!y.thicknessMap,k=!!y.gradientMap,q=!!y.alphaMap,Q=y.alphaTest>0,me=!!y.alphaHash,_e=!!y.extensions,se=Hs;y.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(se=t.toneMapping);let Me=Je?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pe={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:Y,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Xe,batchingColor:Xe&&U._colorsTexture!==null,instancing:He,instancingColor:He&&U.instanceColor!==null,instancingMorph:He&&U.morphTexture!==null,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:Ze,envMap:lt,envMapMode:lt&&O.mapping,envMapPMREM:Je,envMapMaxLod:Je?Me.length-1:null,envMapSize:Je?Me[0].width:null,aoMap:Nt,lightMap:Dt,bumpMap:rn,normalMap:wt,displacementMap:ci,emissiveMap:zt,normalMapObjectSpace:wt&&y.normalMapType===hE,normalMapTangentSpace:wt&&y.normalMapType===gh,packedNormalMap:wt&&y.normalMapType===gh&&xI(y.normalMap.format),metalnessMap:Kn,roughnessMap:Hn,anisotropy:jn,anisotropyMap:Ge,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:kn,diffuseRoughnessMap:oe,dispersion:St,retroreflection:Mt,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:tn,sheenColorMap:he,sheenRoughnessMap:K,specularMap:j,specularColorMap:ue,specularIntensityMap:N,transmission:Be,transmissionMap:$,thicknessMap:Z,gradientMap:k,opaque:y.transparent===!1&&y.blending===Ql&&y.alphaToCoverage===!1,alphaMap:q,alphaTest:Q,alphaHash:me,combine:y.combine,mapUv:Le&&f(y.map.channel),aoMapUv:Nt&&f(y.aoMap.channel),lightMapUv:Dt&&f(y.lightMap.channel),bumpMapUv:rn&&f(y.bumpMap.channel),normalMapUv:wt&&f(y.normalMap.channel),displacementMapUv:ci&&f(y.displacementMap.channel),emissiveMapUv:zt&&f(y.emissiveMap.channel),metalnessMapUv:Kn&&f(y.metalnessMap.channel),roughnessMapUv:Hn&&f(y.roughnessMap.channel),anisotropyMapUv:Ge&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:ue&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:$&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:q&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||jn),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Le||q),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(re=>re.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zi,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:_e&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&y.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function x(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)E.push(D),E.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(E,y),d(E,y),E.push(t.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function d(y,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function v(y){let E=h[y.type],D;if(E){let R=Gs[E];D=Ta.clone(R.uniforms)}else D=y.uniforms;return D}function _(y,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new vI(t,E,y,s),c.push(D),u.set(E,D)),D}function b(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:w}}function bI(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function SI(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function VE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function WE(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,d){let v=t[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:d},t[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=r(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function l(h,f,g,x,m,d,v){v.reversedDepth===!0&&(m=-m);let _=o(h,f,g,x,m,d);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):n.push(_)}function c(h,f,g,x,m,d){let v=o(h,f,g,x,m,d);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):n.unshift(v)}function u(h,f){n.length>1&&n.sort(h||SI),i.length>1&&i.sort(f||VE),s.length>1&&s.sort(f||VE)}function p(){for(let h=e,f=t.length;h<f;h++){let g=t[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function MI(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;return a===void 0?(r=new WE,t.set(i,[r])):s>=a.length?(r=new WE,a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function EI(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new C,color:new Ee};break;case"SpotLight":n={position:new C,direction:new C,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":n={color:new Ee,position:new C,halfWidth:new C,halfHeight:new C};break}return t[e.id]=n,n}}}function TI(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}function AI(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function RI(t){let e=new EI,n=TI(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,a=new st,r=new st;function o(c){let u=0,p=0,h=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,v=0,_=0,b=0,T=0,w=0,y=0,E=0,D=0,R=0;c.sort(AI);for(let z=0,X=c.length;z<X;z++){let I=c[z],G=I.color,J=I.intensity,O=I.distance,ae=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vr?ae=I.shadow.map.texture:ae=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=G.r*J,p+=G.g*J,h+=G.b*J;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],J);R++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=n.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=ae;let xe=te.getViewportCount();for(let Ne=0;Ne<xe;Ne++)i.sunShadowMatrix[x+Ne]=te.getMatrix(Ne),i.sunShadowCascade[x+Ne]=te._cascadeData[Ne];x+=xe,g++}i.sun[f]=W,f++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=n.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(G).multiplyScalar(J),W.distance=O,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[v]=W;let te=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,te.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[v]=te.matrix,I.castShadow){let ie=n.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=ae,y++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(G).multiplyScalar(J),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=W,_++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let te=I.shadow,ie=n.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[d]=ie,i.pointShadowMap[d]=ae,i.pointShadowMatrix[d]=I.shadow.matrix,w++}i.point[d]=W,d++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(J),W.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[b]=W,b++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==d||U.spotLength!==v||U.rectAreaLength!==_||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==w||U.numSpotShadows!==y||U.numSpotMaps!==E||U.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=d,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,U.sunLength=f,U.directionalLength=m,U.pointLength=d,U.spotLength=v,U.rectAreaLength=_,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=w,U.numSpotShadows=y,U.numSpotMaps=E,U.numLightProbes=R,i.version=wI++)}function l(c,u){let p=0,h=0,f=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let b=c[v];if(b.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(d),p++}else if(b.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(b.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),r.identity(),a.copy(b.matrixWorld),a.premultiply(d),r.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function XE(t){let e=new RI(t),n=[],i=[],s=[];function a(p){u.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function CI(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;return r===void 0?(o=new XE(t),e.set(s,[o])):a>=r.length?(o=new XE(t),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:n,dispose:i}}function UI(t,e,n){let i=new ur,s=new ge,a=new ge,r=new Jt,o=new fp,l=new dp,c={},u=n.maxTextureSize,p={[gr]:zn,[zn]:gr,[zi]:zi},h=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:NI,fragmentShader:DI}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let d=this.type;this.render=function(w,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===GM&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let D=t.getRenderTarget(),R=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),z=t.state;z.setBlending(ba),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=d!==this.type;X&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=w.length;I<G;I++){let J=w[I],O=J.shadow;if(O===void 0){Fe("WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ae=O.getFrameExtents();s.multiply(ae),a.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ae.x),s.x=a.x*ae.x,O.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ae.y),s.y=a.y*ae.y,O.mapSize.y=a.y));let W=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||X===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Jl){if(J.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Sn(s.x,s.y,{format:vr,type:Fn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),O.map.texture.name=J.name+".shadowMap",O.map.depthTexture=new ya(s.x,s.y,rs),O.map.depthTexture.name=J.name+".shadowMapDepth",O.map.depthTexture.format=va,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nn,O.map.depthTexture.magFilter=Nn}else J.isPointLight?(O.map=new xh(s.x),O.map.depthTexture=new qu(s.x,_s)):(O.map=new Sn(s.x,s.y),O.map.depthTexture=new ya(s.x,s.y,_s)),O.map.depthTexture.name=J.name+".shadowMap",O.map.depthTexture.format=va,this.type===co?(O.map.depthTexture.compareFunction=W?gy:my,O.map.depthTexture.minFilter=ai,O.map.depthTexture.magFilter=ai):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nn,O.map.depthTexture.magFilter=Nn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let te=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();J.isPointLight!==!0&&O.updateMatrices(J,E);let ie=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let xe=0;xe<te;xe++){let Ne=O.getCamera(xe);if(J.isPointLight){let Y=O.camera,ce=O.matrix,Se=J.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),vh.setFromMatrixPosition(J.matrixWorld),Y.position.copy(vh),Oy.copy(Y.position),Oy.add(II[xe]),Y.up.copy(LI[xe]),Y.lookAt(Oy),Y.updateMatrixWorld(),ce.makeTranslation(-vh.x,-vh.y,-vh.z),qE.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(qE,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,xe),t.clear();else{xe===0&&(t.setRenderTarget(O.map),t.clear());let Y=O.getViewport(xe);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),z.viewport(r)}i=O.getFrustum(xe),b(y,E,Ne,J,ie,this.type)}O.isPointLightShadow!==!0&&this.type===Jl&&v(O,E),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(D,R,U)};function v(w,y){let E=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Sn(s.x,s.y,{format:vr,type:Fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(y,null,E,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(y,null,E,f,x,null)}function _(w,y,E,D){let R=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=R.uuid,X=y.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let G=I[X];G===void 0&&(G=R.clone(),I[X]=G,y.addEventListener("dispose",T)),R=G}if(R.visible=y.visible,R.wireframe=y.wireframe,D===Jl?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:p[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=t.properties.get(R);z.light=E}return R}function b(w,y,E,D,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Jl)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let I=e.update(w),G=w.material;if(Array.isArray(G)){let J=I.groups;for(let O=0,ae=J.length;O<ae;O++){let W=J[O],te=G[W.materialIndex];if(te&&te.visible){let ie=_(w,te,D,U);w.onBeforeShadow(t,w,y,E,I,ie,W),t.renderBufferDirect(E,null,I,ie,w,W),w.onAfterShadow(t,w,y,E,I,ie,W)}}}else if(G.visible){let J=_(w,G,D,U);w.onBeforeShadow(t,w,y,E,I,J,null),t.renderBufferDirect(E,null,I,J,w,null),w.onAfterShadow(t,w,y,E,I,J,null)}}let X=w.children;for(let I=0,G=X.length;I<G;I++)b(X[I],y,E,D,R,U)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let D=c[E],R=w.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function PI(t,e){function n(){let N=!1,$=new Jt,Z=null,k=new Jt(0,0,0,0);return{setMask:function(q){Z!==q&&!N&&(t.colorMask(q,q,q,q),Z=q)},setLocked:function(q){N=q},setClear:function(q,Q,me,_e,se){se===!0&&(q*=_e,Q*=_e,me*=_e),$.set(q,Q,me,_e),k.equals($)===!1&&(t.clearColor(q,Q,me,_e),k.copy($))},reset:function(){N=!1,Z=null,k.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,Z=null,k=null,q=null;return{setReversed:function(Q){if($!==Q){let me=e.get("EXT_clip_control");Q?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),$=Q;let _e=q;q=null,this.setClear(_e)}},getReversed:function(){return $},setTest:function(Q){Q?ve(t.DEPTH_TEST):He(t.DEPTH_TEST)},setMask:function(Q){Z!==Q&&!N&&(t.depthMask(Q),Z=Q)},setFunc:function(Q){if($&&(Q=bE[Q]),k!==Q){switch(Q){case Vd:t.depthFunc(t.NEVER);break;case Wd:t.depthFunc(t.ALWAYS);break;case Xd:t.depthFunc(t.LESS);break;case Ul:t.depthFunc(t.LEQUAL);break;case qd:t.depthFunc(t.EQUAL);break;case Yd:t.depthFunc(t.GEQUAL);break;case Zd:t.depthFunc(t.GREATER);break;case Jd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}k=Q}},setLocked:function(Q){N=Q},setClear:function(Q){q!==Q&&(q=Q,$&&(Q=1-Q),t.clearDepth(Q))},reset:function(){N=!1,Z=null,k=null,q=null,$=!1}}}function s(){let N=!1,$=null,Z=null,k=null,q=null,Q=null,me=null,_e=null,se=null;return{setTest:function(Me){N||(Me?ve(t.STENCIL_TEST):He(t.STENCIL_TEST))},setMask:function(Me){$!==Me&&!N&&(t.stencilMask(Me),$=Me)},setFunc:function(Me,Pe,re){(Z!==Me||k!==Pe||q!==re)&&(t.stencilFunc(Me,Pe,re),Z=Me,k=Pe,q=re)},setOp:function(Me,Pe,re){(Q!==Me||me!==Pe||_e!==re)&&(t.stencilOp(Me,Pe,re),Q=Me,me=Pe,_e=re)},setLocked:function(Me){N=Me},setClear:function(Me){se!==Me&&(t.clearStencil(Me),se=Me)},reset:function(){N=!1,$=null,Z=null,k=null,q=null,Q=null,me=null,_e=null,se=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},f=new WeakMap,g=[],x=null,m=!1,d=null,v=null,_=null,b=null,T=null,w=null,y=null,E=new Ee(0,0,0),D=0,R=!1,U=null,z=null,X=null,I=null,G=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ae=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=ae>=2);let te=null,ie={},xe=t.getParameter(t.SCISSOR_BOX),Ne=t.getParameter(t.VIEWPORT),Y=new Jt().fromArray(xe),ce=new Jt().fromArray(Ne);function Se(N,$,Z,k){let q=new Uint8Array(4),Q=t.createTexture();t.bindTexture(N,Q),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let me=0;me<Z;me++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,k,0,t.RGBA,t.UNSIGNED_BYTE,q):t.texImage2D($+me,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,q);return Q}let De={};De[t.TEXTURE_2D]=Se(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=Se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[t.TEXTURE_2D_ARRAY]=Se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=Se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ve(t.DEPTH_TEST),r.setFunc(Ul),rn(!1),wt(iy),ve(t.CULL_FACE),Nt(ba);function ve(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function He(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function Xe(N,$){return h[N]!==$?(t.bindFramebuffer(N,$),h[N]=$,N===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=$),N===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=$),!0):!1}function Le(N,$){let Z=g,k=!1;if(N){Z=f.get($),Z===void 0&&(Z=[],f.set($,Z));let q=N.textures;if(Z.length!==q.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,me=q.length;Q<me;Q++)Z[Q]=t.COLOR_ATTACHMENT0+Q;Z.length=q.length,k=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,k=!0);k&&t.drawBuffers(Z)}function Ze(N){return x!==N?(t.useProgram(N),x=N,!0):!1}let lt={[uo]:t.FUNC_ADD,[WM]:t.FUNC_SUBTRACT,[XM]:t.FUNC_REVERSE_SUBTRACT};lt[qM]=t.MIN,lt[YM]=t.MAX;let Je={[ZM]:t.ZERO,[JM]:t.ONE,[QM]:t.SRC_COLOR,[ry]:t.SRC_ALPHA,[nE]:t.SRC_ALPHA_SATURATE,[eE]:t.DST_COLOR,[jM]:t.DST_ALPHA,[KM]:t.ONE_MINUS_SRC_COLOR,[oy]:t.ONE_MINUS_SRC_ALPHA,[tE]:t.ONE_MINUS_DST_COLOR,[$M]:t.ONE_MINUS_DST_ALPHA,[iE]:t.CONSTANT_COLOR,[sE]:t.ONE_MINUS_CONSTANT_COLOR,[aE]:t.CONSTANT_ALPHA,[rE]:t.ONE_MINUS_CONSTANT_ALPHA};function Nt(N,$,Z,k,q,Q,me,_e,se,Me){if(N===ba){m===!0&&(He(t.BLEND),m=!1);return}if(m===!1&&(ve(t.BLEND),m=!0),N!==VM){if(N!==d||Me!==R){if((v!==uo||T!==uo)&&(t.blendEquation(t.FUNC_ADD),v=uo,T=uo),Me)switch(N){case Ql:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fi:t.blendFunc(t.ONE,t.ONE);break;case sy:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ay:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case Ql:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case sy:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ay:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}_=null,b=null,w=null,y=null,E.set(0,0,0),D=0,d=N,R=Me}return}q=q||$,Q=Q||Z,me=me||k,($!==v||q!==T)&&(t.blendEquationSeparate(lt[$],lt[q]),v=$,T=q),(Z!==_||k!==b||Q!==w||me!==y)&&(t.blendFuncSeparate(Je[Z],Je[k],Je[Q],Je[me]),_=Z,b=k,w=Q,y=me),(_e.equals(E)===!1||se!==D)&&(t.blendColor(_e.r,_e.g,_e.b,se),E.copy(_e),D=se),d=N,R=!1}function Dt(N,$){N.side===zi?He(t.CULL_FACE):ve(t.CULL_FACE);let Z=N.side===zn;$&&(Z=!Z),rn(Z),N.blending===Ql&&N.transparent===!1?Nt(ba):Nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let k=N.stencilWrite;o.setTest(k),k&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):He(t.SAMPLE_ALPHA_TO_COVERAGE)}function rn(N){U!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),U=N)}function wt(N){N!==HM?(ve(t.CULL_FACE),N!==z&&(N===iy?t.cullFace(t.BACK):N===kM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):He(t.CULL_FACE),z=N}function ci(N){N!==X&&(O&&t.lineWidth(N),X=N)}function zt(N,$,Z){N?(ve(t.POLYGON_OFFSET_FILL),(I!==$||G!==Z)&&(I=$,G=Z,r.getReversed()&&($=-$,Z=-Z),t.polygonOffset($,Z))):He(t.POLYGON_OFFSET_FILL)}function Kn(N){N?ve(t.SCISSOR_TEST):He(t.SCISSOR_TEST)}function Hn(N){N===void 0&&(N=t.TEXTURE0+J-1),te!==N&&(t.activeTexture(N),te=N)}function jn(N,$,Z){Z===void 0&&(te===null?Z=t.TEXTURE0+J-1:Z=te);let k=ie[Z];k===void 0&&(k={type:void 0,texture:void 0},ie[Z]=k),(k.type!==N||k.texture!==$)&&(te!==Z&&(t.activeTexture(Z),te=Z),t.bindTexture(N,$||De[N]),k.type=N,k.texture=$)}function P(){let N=ie[te];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function kn(){try{t.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function St(){try{t.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Mt(){try{t.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function pe(){try{t.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function tn(){try{t.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Be(){try{t.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ge(){try{t.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function A(){try{t.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function S(){try{t.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function F(){try{t.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function oe(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function ee(N,$){p[N]!==$&&(t.pixelStorei(N,$),p[N]=$)}function le(N){Y.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function he(N){ce.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ce.copy(N))}function K(N,$){let Z=c.get($);Z===void 0&&(Z=new WeakMap,c.set($,Z));let k=Z.get(N);k===void 0&&(k=t.getUniformBlockIndex($,N.name),t.uniformBlockBinding($,k,k),Z.set(N,k))}function j(N,$,Z){let q=c.get($).get(N);l[q]!==Z&&(t.bindBufferBase(t.UNIFORM_BUFFER,q,Z),l[q]=Z)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},p={},te=null,ie={},h={},l={},f=new WeakMap,g=[],x=null,m=!1,d=null,v=null,_=null,b=null,T=null,w=null,y=null,E=new Ee(0,0,0),D=0,R=!1,U=null,z=null,X=null,I=null,G=null,Y.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ve,disable:He,bindFramebuffer:Xe,drawBuffers:Le,useProgram:Ze,setBlending:Nt,setMaterial:Dt,setFlipSided:rn,setCullFace:wt,setLineWidth:ci,setPolygonOffset:zt,setScissorTest:Kn,activeTexture:Hn,bindTexture:jn,unbindTexture:P,compressedTexImage2D:kn,compressedTexImage3D:St,texImage2D:S,texImage3D:F,pixelStorei:ee,getParameter:oe,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Ge,texStorage3D:A,texSubImage2D:Mt,texSubImage3D:pe,compressedTexSubImage2D:tn,compressedTexSubImage3D:Be,scissor:le,viewport:he,reset:ue}}function OI(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,p=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(A,S){return m?new OffscreenCanvas(A,S):Uu("canvas")}function v(A,S,F){let oe=1,ee=Ge(A);if((ee.width>F||ee.height>F)&&(oe=F/Math.max(ee.width,ee.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let le=Math.floor(oe*ee.width),he=Math.floor(oe*ee.height);h===void 0&&(h=d(le,he));let K=S?d(le,he):h;return K.width=le,K.height=he,K.getContext("2d").drawImage(A,0,0,le,he),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+he+")."),K}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function _(A){return A.generateMipmaps}function b(A){t.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(A,S,F,oe,ee,le=!1){if(A!==null){if(t[A]!==void 0)return t[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;oe&&(he=e.get("EXT_texture_norm16"),he||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===t.RED&&(F===t.FLOAT&&(K=t.R32F),F===t.HALF_FLOAT&&(K=t.R16F),F===t.UNSIGNED_BYTE&&(K=t.R8),F===t.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),F===t.SHORT&&he&&(K=he.R16_SNORM_EXT)),S===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.R8UI),F===t.UNSIGNED_SHORT&&(K=t.R16UI),F===t.UNSIGNED_INT&&(K=t.R32UI),F===t.BYTE&&(K=t.R8I),F===t.SHORT&&(K=t.R16I),F===t.INT&&(K=t.R32I)),S===t.RG&&(F===t.FLOAT&&(K=t.RG32F),F===t.HALF_FLOAT&&(K=t.RG16F),F===t.UNSIGNED_BYTE&&(K=t.RG8),F===t.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),F===t.SHORT&&he&&(K=he.RG16_SNORM_EXT)),S===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RG8UI),F===t.UNSIGNED_SHORT&&(K=t.RG16UI),F===t.UNSIGNED_INT&&(K=t.RG32UI),F===t.BYTE&&(K=t.RG8I),F===t.SHORT&&(K=t.RG16I),F===t.INT&&(K=t.RG32I)),S===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RGB8UI),F===t.UNSIGNED_SHORT&&(K=t.RGB16UI),F===t.UNSIGNED_INT&&(K=t.RGB32UI),F===t.BYTE&&(K=t.RGB8I),F===t.SHORT&&(K=t.RGB16I),F===t.INT&&(K=t.RGB32I)),S===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),F===t.UNSIGNED_INT&&(K=t.RGBA32UI),F===t.BYTE&&(K=t.RGBA8I),F===t.SHORT&&(K=t.RGBA16I),F===t.INT&&(K=t.RGBA32I)),S===t.RGB&&(F===t.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),F===t.SHORT&&he&&(K=he.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),S===t.RGBA){let j=le?Lu:at.getTransfer(ee);F===t.FLOAT&&(K=t.RGBA32F),F===t.HALF_FLOAT&&(K=t.RGBA16F),F===t.UNSIGNED_BYTE&&(K=j===yt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),F===t.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(A,S){let F;return A?S===null||S===_s||S===po?F=t.DEPTH24_STENCIL8:S===rs?F=t.DEPTH32F_STENCIL8:S===jl&&(F=t.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_s||S===po?F=t.DEPTH_COMPONENT24:S===rs?F=t.DEPTH_COMPONENT32F:S===jl&&(F=t.DEPTH_COMPONENT16),F}function E(A,S){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function D(A){let S=new WeakRef(A);i.get(A).__ref=S,g.add(S),x.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(A){X(A.target)}function z(A){I(A.target)}function X(A){A.removeEventListener("dispose",U),R(A),J(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&p.delete(A)}function I(A){A.removeEventListener("dispose",z),R(A),ae(A)}function G(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):X(S))}g.clear(),p.clear()}function J(A){let S=i.get(A);if(S.__webglInit===void 0)return;let F=A.source,oe=f.get(F);if(oe){let ee=oe[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(A),Object.keys(oe).length===0&&f.delete(F)}i.remove(A)}function O(A){let S=i.get(A);t.deleteTexture(S.__webglTexture);let F=A.source,oe=f.get(F);delete oe[S.__cacheKey],r.memory.textures--}function ae(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&X(F),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let le=0;le<S.__webglFramebuffer[ee].length;le++)t.deleteFramebuffer(S.__webglFramebuffer[ee][le]);else t.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)t.deleteFramebuffer(S.__webglFramebuffer[ee]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let oe=A.textures;for(let ee=0,le=oe.length;ee<le;ee++){let he=i.get(oe[ee]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(oe[ee])}i.remove(A)}let W=0;function te(){W=0}function ie(){return W}function xe(A){W=A}function Ne(){let A=W;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Y(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ce(A,S){let F=i.get(A);if(A.isVideoTexture&&tn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let oe=A.image;if(oe===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(F,A,S);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+S)}function Se(A,S){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Dt(F,A,S);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+S)}function De(A,S){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){Dt(F,A,S);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+S)}function ve(A,S){let F=i.get(A);if(A.version>0&&F.__version!==A.version){rn(F,A,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+S)}let He={[to]:t.REPEAT,[Us]:t.CLAMP_TO_EDGE,[Qd]:t.MIRRORED_REPEAT},Xe={[Nn]:t.NEAREST,[cE]:t.NEAREST_MIPMAP_NEAREST,[ch]:t.NEAREST_MIPMAP_LINEAR,[ai]:t.LINEAR,[Cp]:t.LINEAR_MIPMAP_NEAREST,[Sa]:t.LINEAR_MIPMAP_LINEAR},Le={[dE]:t.NEVER,[vy]:t.ALWAYS,[pE]:t.LESS,[my]:t.LEQUAL,[mE]:t.EQUAL,[gy]:t.GEQUAL,[gE]:t.GREATER,[vE]:t.NOTEQUAL};function Ze(A,S){if(S.type===rs&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===Cp||S.magFilter===ch||S.magFilter===Sa||S.minFilter===ai||S.minFilter===Cp||S.minFilter===ch||S.minFilter===Sa)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,He[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,He[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,He[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,Xe[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Xe[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==ch&&S.minFilter!==Sa||S.type===rs&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function lt(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),D(S));let oe=S.source,ee=f.get(oe);ee===void 0&&(ee={},f.set(oe,ee));let le=Y(S);if(le!==A.__cacheKey){ee[le]===void 0&&(ee[le]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),ee[le].usedTimes++;let he=ee[A.__cacheKey];he!==void 0&&(ee[A.__cacheKey].usedTimes--,he.usedTimes===0&&O(S)),A.__cacheKey=le,A.__webglTexture=ee[le].texture}return F}function Je(A,S,F){return Math.floor(Math.floor(A/F)/S)}function Nt(A,S,F,oe){let le=A.updateRanges;if(le.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,F,oe,S.data);else{le.sort((N,$)=>N.start-$.start);let he=0;for(let N=1;N<le.length;N++){let $=le[he],Z=le[N],k=$.start+$.count,q=Je(Z.start,S.width,4),Q=Je($.start,S.width,4);Z.start<=k+1&&q===Q&&Je(Z.start+Z.count-1,S.width,4)===q?$.count=Math.max($.count,Z.start+Z.count-$.start):(++he,le[he]=Z)}le.length=he+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let N=0,$=le.length;N<$;N++){let Z=le[N],k=Math.floor(Z.start/4),q=Math.ceil(Z.count/4),Q=k%S.width,me=Math.floor(k/S.width),_e=q,se=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,me),n.texSubImage2D(t.TEXTURE_2D,0,Q,me,_e,se,F,oe,S.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function Dt(A,S,F){let oe=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=t.TEXTURE_3D);let ee=lt(A,S),le=S.source;n.bindTexture(oe,A.__webglTexture,t.TEXTURE0+F);let he=i.get(le);if(le.version!==he.__version||ee===!0){if(n.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let se=at.getPrimaries(at.workingColorSpace),Me=S.colorSpace===Ea?null:at.getPrimaries(S.colorSpace),Pe=S.colorSpace===Ea||se===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let j=v(S.image,!1,s.maxTextureSize);j=Be(S,j);let ue=a.convert(S.format,S.colorSpace),N=a.convert(S.type),$=w(S.internalFormat,ue,N,S.normalized,S.colorSpace,S.isVideoTexture);Ze(oe,S);let Z,k=S.mipmaps,q=S.isVideoTexture!==!0,Q=he.__version===void 0||ee===!0,me=le.dataReady,_e=E(S,j);if(S.isDepthTexture)$=y(S.format===Ma,S.type),Q&&(q?n.texStorage2D(t.TEXTURE_2D,1,$,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,$,j.width,j.height,0,ue,N,null));else if(S.isDataTexture)if(k.length>0){q&&Q&&n.texStorage2D(t.TEXTURE_2D,_e,$,k[0].width,k[0].height);for(let se=0,Me=k.length;se<Me;se++)Z=k[se],q?me&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,N,Z.data):n.texImage2D(t.TEXTURE_2D,se,$,Z.width,Z.height,0,ue,N,Z.data);S.generateMipmaps=!1}else q?(Q&&n.texStorage2D(t.TEXTURE_2D,_e,$,j.width,j.height),me&&Nt(S,j,ue,N)):n.texImage2D(t.TEXTURE_2D,0,$,j.width,j.height,0,ue,N,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){q&&Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,$,k[0].width,k[0].height,j.depth);for(let se=0,Me=k.length;se<Me;se++)if(Z=k[se],S.format!==bs)if(ue!==null)if(q){if(me)if(S.layerUpdates.size>0){let Pe=Ry(Z.width,Z.height,S.format,S.type);for(let re of S.layerUpdates){let ze=Z.data.subarray(re*Pe/Z.data.BYTES_PER_ELEMENT,(re+1)*Pe/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,re,Z.width,Z.height,1,ue,ze)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,ue,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,$,Z.width,Z.height,j.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,ue,N,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,$,Z.width,Z.height,j.depth,0,ue,N,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{q&&Q&&n.texStorage2D(t.TEXTURE_2D,_e,$,k[0].width,k[0].height);for(let se=0,Me=k.length;se<Me;se++)Z=k[se],S.format!==bs?ue!==null?q?me&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,se,$,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?me&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,N,Z.data):n.texImage2D(t.TEXTURE_2D,se,$,Z.width,Z.height,0,ue,N,Z.data)}else if(S.isDataArrayTexture)if(q){if(Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,$,j.width,j.height,j.depth),me)if(S.layerUpdates.size>0){let se=Ry(j.width,j.height,S.format,S.type);for(let Me of S.layerUpdates){let Pe=j.data.subarray(Me*se/j.data.BYTES_PER_ELEMENT,(Me+1)*se/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Me,j.width,j.height,1,ue,N,Pe)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,N,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,$,j.width,j.height,j.depth,0,ue,N,j.data);else if(S.isData3DTexture)q?(Q&&n.texStorage3D(t.TEXTURE_3D,_e,$,j.width,j.height,j.depth),me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,N,j.data)):n.texImage3D(t.TEXTURE_3D,0,$,j.width,j.height,j.depth,0,ue,N,j.data);else if(S.isFramebufferTexture){if(Q)if(q)n.texStorage2D(t.TEXTURE_2D,_e,$,j.width,j.height);else{let se=j.width,Me=j.height;for(let Pe=0;Pe<_e;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,$,se,Me,0,ue,N,null),se>>=1,Me>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){let se=t.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),p.add(S),se.onpaint=Me=>{let Pe=Me.changedElements;for(let re of p)Pe.includes(re.image)&&(re.needsUpdate=!0)},se.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,j);else{let Pe=t.RGBA,re=t.RGBA,ze=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Pe,re,ze,j)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(k.length>0){if(q&&Q){let se=Ge(k[0]);n.texStorage2D(t.TEXTURE_2D,_e,$,se.width,se.height)}for(let se=0,Me=k.length;se<Me;se++)Z=k[se],q?me&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,ue,N,Z):n.texImage2D(t.TEXTURE_2D,se,$,ue,N,Z);S.generateMipmaps=!1}else if(q){if(Q){let se=Ge(j);n.texStorage2D(t.TEXTURE_2D,_e,$,se.width,se.height)}me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,N,j)}else n.texImage2D(t.TEXTURE_2D,0,$,ue,N,j);_(S)&&S.mipmapsAutoUpdate===!0&&b(oe),he.__version=le.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function rn(A,S,F){if(S.image.length!==6)return;let oe=lt(A,S),ee=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+F);let le=i.get(ee);if(ee.version!==le.__version||oe===!0){n.activeTexture(t.TEXTURE0+F);let he=at.getPrimaries(at.workingColorSpace),K=S.colorSpace===Ea?null:at.getPrimaries(S.colorSpace),j=S.colorSpace===Ea||he===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,$=[];for(let re=0;re<6;re++)!ue&&!N?$[re]=v(S.image[re],!0,s.maxCubemapSize):$[re]=N?S.image[re].image:S.image[re],$[re]=Be(S,$[re]);let Z=$[0],k=a.convert(S.format,S.colorSpace),q=a.convert(S.type),Q=w(S.internalFormat,k,q,S.normalized,S.colorSpace),me=S.isVideoTexture!==!0,_e=le.__version===void 0||oe===!0,se=ee.dataReady,Me=E(S,Z);Ze(t.TEXTURE_CUBE_MAP,S);let Pe;if(S.isDepthTexture){if(Q=y(S.format===Ma,S.type),_e)if(me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Q,Z.width,Z.height);else for(let re=0;re<6;re++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Q,Z.width,Z.height,0,k,q,null)}else if(ue){me&&_e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,Q,Z.width,Z.height);for(let re=0;re<6;re++){Pe=$[re].mipmaps;for(let ze=0;ze<Pe.length;ze++){let ct=Pe[ze];S.format!==bs?k!==null?me?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,0,0,ct.width,ct.height,k,ct.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,Q,ct.width,ct.height,0,ct.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,0,0,ct.width,ct.height,k,q,ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,Q,ct.width,ct.height,0,k,q,ct.data)}}}else{if(Pe=S.mipmaps,me&&_e){Pe.length>0&&Me++;let re=Ge($[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,Q,re.width,re.height)}for(let re=0;re<6;re++)if(N){me?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,$[re].width,$[re].height,k,q,$[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Q,$[re].width,$[re].height,0,k,q,$[re].data);for(let ze=0;ze<Pe.length;ze++){let Ut=Pe[ze].image[re].image;me?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,0,0,Ut.width,Ut.height,k,q,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,Q,Ut.width,Ut.height,0,k,q,Ut.data)}}else{me?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,k,q,$[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Q,k,q,$[re]);for(let ze=0;ze<Pe.length;ze++){let ct=Pe[ze];me?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,0,0,k,q,ct.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,Q,k,q,ct.image[re])}}}_(S)&&S.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),le.__version=ee.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function wt(A,S,F,oe,ee,le){let he=a.convert(F.format,F.colorSpace),K=a.convert(F.type),j=w(F.internalFormat,he,K,F.normalized,F.colorSpace),ue=i.get(S),N=i.get(F);if(N.__renderTarget=S,!ue.__hasExternalTextures){let $=Math.max(1,S.width>>le),Z=Math.max(1,S.height>>le);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,le,j,$,Z,S.depth,0,he,K,null):n.texImage2D(ee,le,j,$,Z,0,he,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ee,N.__webglTexture,0,Mt(S)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ee,N.__webglTexture,le),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ci(A,S,F){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let oe=S.depthTexture,ee=oe&&oe.isDepthTexture?oe.type:null,le=y(S.stencilBuffer,ee),he=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(S),le,S.width,S.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(S),le,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,le,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,A)}else{let oe=S.textures;for(let ee=0;ee<oe.length;ee++){let le=oe[ee],he=a.convert(le.format,le.colorSpace),K=a.convert(le.type),j=w(le.internalFormat,he,K,le.normalized,le.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(S),j,S.width,S.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(S),j,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,j,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function zt(A,S,F){let oe=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let le=oe?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||le.width!==S.width||le.height!==S.height)&&(le.width=S.width,le.height=S.height,S.depthTexture.needsUpdate=!0),oe?ve(S.depthTexture,0):ce(S.depthTexture,0);let he=ee.__webglTexture,K=Mt(S),j=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,ue=S.depthTexture.format===Ma?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===va)pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,j,he,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,j,he,0);else if(S.depthTexture.format===Ma)pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,j,he,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(A){let S=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),oe){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,oe.removeEventListener("dispose",ee)};oe.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=oe}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let oe=0;oe<6;oe++)zt(S.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?zt(S.__webglFramebuffer[0],A,0):zt(S.__webglFramebuffer,A,0);else if(F){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]===void 0)S.__webglDepthbuffer[oe]=t.createRenderbuffer(),ci(S.__webglDepthbuffer[oe],A,!1);else{let ee=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),ci(S.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,le)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Hn(A,S,F){let oe=i.get(A);S!==void 0&&wt(oe.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Kn(A)}function jn(A){let S=A.texture,F=i.get(A),oe=i.get(S);A.addEventListener("dispose",z),D(A);let ee=A.textures,le=A.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=S.version,r.memory.textures++),le){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)F.__webglFramebuffer[K][j]=t.createFramebuffer()}else F.__webglFramebuffer[K]=t.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)F.__webglFramebuffer[K]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(he)for(let K=0,j=ee.length;K<j;K++){let ue=i.get(ee[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&pe(A)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];F.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let ue=a.convert(j.format,j.colorSpace),N=a.convert(j.type),$=w(j.internalFormat,ue,N,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=Mt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,$,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,F.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),ci(F.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(le){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Ze(t.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)wt(F.__webglFramebuffer[K][j],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else wt(F.__webglFramebuffer[K],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(S)?b(t.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(he){for(let K=0,j=ee.length;K<j;K++){let ue=ee[K],N=i.get(ue),$=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,N.__webglTexture),Ze($,ue),wt(F.__webglFramebuffer,A,ue,t.COLOR_ATTACHMENT0+K,$,0),_(ue)&&b($)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,oe.__webglTexture),Ze(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)wt(F.__webglFramebuffer[j],A,S,t.COLOR_ATTACHMENT0,K,j);else wt(F.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,K,0);_(S)?b(K):S.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&Kn(A)}function P(A){let S=A.textures;for(let F=0,oe=S.length;F<oe;F++){let ee=S[F];if(_(ee)&&ee.mipmapsAutoUpdate===!0){let le=T(A),he=i.get(ee).__webglTexture;n.bindTexture(le,he),b(le),n.unbindTexture()}}}let kn=[];function St(A){if(A.samples>0){if(pe(A)===!1){let S=A.textures,F=A.width,oe=A.height,ee=t.COLOR_BUFFER_BIT,le=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(A),K=S.length>1;if(K)for(let ue=0;ue<S.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let N=i.get(S[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,F,oe,0,0,F,oe,ee,t.NEAREST),l===!0&&(kn.length=0,kn.push(t.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&kn.push(le),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,kn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<S.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let N=i.get(S[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function pe(A){let S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function tn(A){let S=r.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Be(A,S){let F=A.colorSpace,oe=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Iu&&F!==Ea&&(at.getTransfer(F)===yt?(oe!==bs||ee!==Si)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",F)),S}function Ge(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=xe,this.setTexture2D=ce,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=ve,this.rebindTextures=Hn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=pe,this.dispose=G}function BI(t,e){function n(i,s=Ea){let a,r=at.getTransfer(s);if(i===Si)return t.UNSIGNED_BYTE;if(i===Dp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ip)return t.UNSIGNED_SHORT_5_5_5_1;if(i===hy)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===fy)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===cy)return t.BYTE;if(i===uy)return t.SHORT;if(i===jl)return t.UNSIGNED_SHORT;if(i===Np)return t.INT;if(i===_s)return t.UNSIGNED_INT;if(i===rs)return t.FLOAT;if(i===Fn)return t.HALF_FLOAT;if(i===dy)return t.ALPHA;if(i===py)return t.RGB;if(i===bs)return t.RGBA;if(i===va)return t.DEPTH_COMPONENT;if(i===Ma)return t.DEPTH_STENCIL;if(i===Lp)return t.RED;if(i===Up)return t.RED_INTEGER;if(i===vr)return t.RG;if(i===Pp)return t.RG_INTEGER;if(i===Op)return t.RGBA_INTEGER;if(i===uh||i===hh||i===fh||i===dh)if(r===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===uh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===uh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fh)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bp||i===zp||i===Fp||i===Hp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Bp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kp||i===Gp||i===Vp||i===Wp||i===Xp||i===ph||i===qp)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===kp||i===Gp)return r===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wp)return a.COMPRESSED_R11_EAC;if(i===Xp)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ph)return a.COMPRESSED_RG11_EAC;if(i===qp)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yp||i===Zp||i===Jp||i===Qp||i===Kp||i===jp||i===$p||i===em||i===tm||i===nm||i===im||i===sm||i===am||i===rm)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Yp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jp)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$p)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===em)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tm)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nm)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===im)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sm)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===am)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rm)return r===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===om||i===lm||i===cm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===om)return r===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lm)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===um||i===hm||i===mh||i===fm)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===um)return a.COMPRESSED_RED_RGTC1_EXT;if(i===hm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fm)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}function kI(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ty(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,_,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(m,d):d.isMeshLambertMaterial?(a(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(m,d),p(m,d)):d.isMeshPhongMaterial?(a(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,b)):d.isMeshMatcapMaterial?(a(m,d),g(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),x(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,b=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(HI.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(iT),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=_*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GI(t,e,n,i){let s={},a={};function r(v,_){let b=_.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,_){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(v,T);let w=e.render.frame;a[v.id]!==w&&(c(v),a[v.id]=w)}function l(v){let _=t.createBuffer(),b=v.__size,T=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,b,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],b=v.uniforms,T=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,y=b.length;w<y;w++){let E=b[w];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)u(E[D],w,D,T);else u(E,w,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(v,_,b,T){if(h(v,_,b,T)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let E=0;for(let D=0;D<y.length;D++){let R=y[D],U=x(R,!0);p(R,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,v.__data)}}function p(v,_,b){typeof v=="number"||typeof v=="boolean"?_[b]=v:v.isMatrix3?(_[b]=v.elements[0],_[b+1]=v.elements[1],_[b+2]=v.elements[2],_[b+3]=0,_[b+4]=v.elements[3],_[b+5]=v.elements[4],_[b+6]=v.elements[5],_[b+7]=0,_[b+8]=v.elements[6],_[b+9]=v.elements[7],_[b+10]=v.elements[8],_[b+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-b),b):v.toArray(_,b)}function h(v,_,b,T){let w=v.value,y=_+"_"+b;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let E=T[y],D=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(D=!0);return D}return f(w,T,y)}function f(v,_,b){if(_[b]===void 0)return typeof v=="number"||typeof v=="boolean"?_[b]=v:ArrayBuffer.isView(v)?_[b]=v.slice():_[b]=v.clone(),!0;{let T=_[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return _[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let _=v.uniforms,b=0,T=16;for(let y=0,E=_.length;y<E;y++){let D=Array.isArray(_[y])?_[y]:[_[y]];for(let R=0,U=D.length;R<U;R++){let z=D[R],X=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(_[y])||Array.isArray(z.value),G=b;for(let O=0,ae=X.length;O<ae;O++){let W=X[O],te=x(W,I),ie=b%T,xe=ie%te.boundary,Ne=ie+xe;b+=xe,Ne!==0&&T-Ne<te.storage&&(b+=T-Ne),O===0&&(G=b),b+=te.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((b-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let w=b%T;return w>0&&(b+=T-w),v.__size=b,v.__cache={},this}function x(v,_){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let _=v.target;_.removeEventListener("dispose",m),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function d(){for(let v in s)t.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:d}}function WI(){return ks===null&&(ks=new Gu(VI,16,16,vr,Fn),ks.name="DFG_LUT",ks.minFilter=ai,ks.magFilter=ai,ks.wrapS=Us,ks.wrapT=Us,ks.generateMipmaps=!1,ks.needsUpdate=!0),ks}var o3,l3,c3,u3,h3,f3,d3,p3,m3,g3,v3,y3,x3,_3,b3,S3,M3,E3,T3,w3,A3,R3,C3,N3,D3,I3,L3,U3,P3,O3,B3,z3,F3,H3,k3,G3,V3,W3,X3,q3,Y3,Z3,J3,Q3,K3,j3,$3,eC,tC,nC,iC,sC,aC,rC,oC,lC,cC,uC,hC,fC,dC,pC,mC,gC,vC,yC,xC,_C,bC,SC,MC,EC,TC,wC,AC,RC,CC,NC,DC,IC,LC,UC,PC,OC,BC,zC,FC,HC,kC,GC,VC,WC,XC,qC,YC,ZC,JC,QC,KC,jC,$C,eN,tN,nN,iN,sN,aN,rN,oN,lN,cN,uN,hN,fN,dN,pN,mN,gN,vN,yN,xN,_N,bN,SN,MN,EN,TN,wN,AN,RN,CN,NN,DN,IN,LN,UN,PN,ON,BN,zN,FN,nt,ye,Gs,mm,HN,ZE,xh,wE,qN,YN,JE,QE,ZN,JN,QN,ec,oD,KE,jE,$E,eT,tT,nT,NE,DE,IE,LE,UE,By,zy,Fy,Py,$l,QD,KD,BE,tI,gm,oI,cI,hI,dI,mI,yI,ky,Gy,wI,NI,DI,II,LI,qE,vh,Oy,zI,FI,Vy,Wy,HI,iT,VI,ks,vm,li=fn(()=>{Uy();Uy();o3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,g3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,N3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O3="gl_FragColor = linearToOutputTexel( gl_FragColor );",B3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,F3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,k3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,V3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,j3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,aC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,oC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lC=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_C=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,MC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,TC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,NC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,VC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,WC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,XC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ZC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JC=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,QC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$C=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eN=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tN=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,aN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oN=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dN=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pN=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yN=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xN=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_N=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bN=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SN=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EN=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,TN=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wN=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,AN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RN=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NN=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,DN=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IN=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UN=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,PN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ON=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BN=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zN=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,FN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:o3,alphahash_pars_fragment:l3,alphamap_fragment:c3,alphamap_pars_fragment:u3,alphatest_fragment:h3,alphatest_pars_fragment:f3,aomap_fragment:d3,aomap_pars_fragment:p3,batching_pars_vertex:m3,batching_vertex:g3,begin_vertex:v3,beginnormal_vertex:y3,bsdfs:x3,iridescence_fragment:_3,bumpmap_pars_fragment:b3,clipping_planes_fragment:S3,clipping_planes_pars_fragment:M3,clipping_planes_pars_vertex:E3,clipping_planes_vertex:T3,color_fragment:w3,color_pars_fragment:A3,color_pars_vertex:R3,color_vertex:C3,common:N3,defaultnormal_vertex:D3,displacementmap_pars_vertex:I3,displacementmap_vertex:L3,emissivemap_fragment:U3,emissivemap_pars_fragment:P3,colorspace_fragment:O3,colorspace_pars_fragment:B3,envmap_fragment:z3,envmap_common_pars_fragment:F3,envmap_pars_fragment:H3,envmap_pars_vertex:k3,envmap_physical_pars_fragment:j3,envmap_vertex:G3,fog_vertex:V3,fog_pars_vertex:W3,fog_fragment:X3,fog_pars_fragment:q3,gradientmap_pars_fragment:Y3,lightmap_pars_fragment:Z3,lights_lambert_fragment:J3,lights_lambert_pars_fragment:Q3,lights_pars_begin:K3,lights_toon_fragment:$3,lights_toon_pars_fragment:eC,lights_phong_fragment:tC,lights_phong_pars_fragment:nC,lights_physical_fragment:iC,lights_physical_pars_fragment:sC,lights_fragment_begin:aC,lights_fragment_maps:rC,lights_fragment_end:oC,lightprobes_pars_fragment:lC,logdepthbuf_fragment:cC,logdepthbuf_pars_fragment:uC,logdepthbuf_pars_vertex:hC,logdepthbuf_vertex:fC,map_fragment:dC,map_pars_fragment:pC,map_particle_fragment:mC,map_particle_pars_fragment:gC,metalnessmap_fragment:vC,metalnessmap_pars_fragment:yC,morphinstance_vertex:xC,morphcolor_vertex:_C,morphnormal_vertex:bC,morphtarget_pars_vertex:SC,morphtarget_vertex:MC,normal_fragment_begin:EC,normal_fragment_maps:TC,normal_pars_fragment:wC,normal_pars_vertex:AC,normal_vertex:RC,normalmap_pars_fragment:CC,clearcoat_normal_fragment_begin:NC,clearcoat_normal_fragment_maps:DC,clearcoat_pars_fragment:IC,iridescence_pars_fragment:LC,opaque_fragment:UC,packing:PC,premultiplied_alpha_fragment:OC,project_vertex:BC,dithering_fragment:zC,dithering_pars_fragment:FC,roughnessmap_fragment:HC,roughnessmap_pars_fragment:kC,shadowmap_pars_fragment:GC,shadowmap_pars_vertex:VC,shadowmap_vertex:WC,shadowmask_pars_fragment:XC,skinbase_vertex:qC,skinning_pars_vertex:YC,skinning_vertex:ZC,skinnormal_vertex:JC,specularmap_fragment:QC,specularmap_pars_fragment:KC,tonemapping_fragment:jC,tonemapping_pars_fragment:$C,transmission_fragment:eN,transmission_pars_fragment:tN,uv_pars_fragment:nN,uv_pars_vertex:iN,uv_vertex:sN,worldpos_vertex:aN,background_vert:rN,background_frag:oN,backgroundCube_vert:lN,backgroundCube_frag:cN,cube_vert:uN,cube_frag:hN,depth_vert:fN,depth_frag:dN,distance_vert:pN,distance_frag:mN,equirect_vert:gN,equirect_frag:vN,linedashed_vert:yN,linedashed_frag:xN,meshbasic_vert:_N,meshbasic_frag:bN,meshlambert_vert:SN,meshlambert_frag:MN,meshmatcap_vert:EN,meshmatcap_frag:TN,meshnormal_vert:wN,meshnormal_frag:AN,meshphong_vert:RN,meshphong_frag:CN,meshphysical_vert:NN,meshphysical_frag:DN,meshtoon_vert:IN,meshtoon_frag:LN,points_vert:UN,points_frag:PN,shadow_vert:ON,shadow_frag:BN,sprite_vert:zN,sprite_frag:FN},ye={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Gs={basic:{uniforms:Jn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Jn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Jn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Jn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Jn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ee(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Jn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Jn([ye.points,ye.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Jn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Jn([ye.common,ye.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Jn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Jn([ye.sprite,ye.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Jn([ye.common,ye.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Jn([ye.lights,ye.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Gs.physical={uniforms:Jn([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};mm={r:0,b:0,g:0},HN=new st,ZE=new qe;ZE.set(-1,0,0,0,1,0,0,0,1);xh=class extends Sn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wu(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new an(5,5,5),a=new Bt({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:ba});a.uniforms.tEquirect.value=n;let r=new Oe(s,a),o=n.minFilter;return n.minFilter===Sa&&(n.minFilter=ai),new Zl(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,s);e.setRenderTarget(a)}},wE=256,qN=3,YN=20,JE=256,QE=16,ZN=3,JN=new C,QN=new Ee,ec=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zl(1,10,null),this._boxMesh=new Oe(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=JN}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(QN));let m=new Zl(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=CE(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=RE(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(wE,by(e))}_fromTexture(e,n){e.mapping===fo||e.mapping===Kl?this._setSize(e.image.length===0?wE:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=AE(e,!1,!1),i=Math.log2(e)-qN;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=AE(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=n;let r=e.width>>n;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===fo||e.mapping===Kl?(this._cubemapMaterial===null&&(this._cubemapMaterial=CE()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=RE()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KN(),this._integrationMaterial=jN());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/QE);for(let r=0;r<=i;r++){let o=t.lodToRoughness(r,i);if(r>i-ZN)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(JE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=$N());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};oD={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};KE=new ri,jE=new ya(1,1),$E=new qu(1),eT=new Ou,tT=new ep,nT=new Wu,NE=[],DE=[],IE=new Float32Array(16),LE=new Float32Array(9),UE=new Float32Array(4);By=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=RD(n.type)}},zy=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ZD(n.type)}},Fy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,n[o.id],i)}}},Py=/(\w+)(\])?(\[|\.)?/g;$l=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(n,r),l=e.getUniformLocation(n,o.name);JD(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in n&&i.push(r)}return i}};QD=37297,KD=0;BE=new qe;tI={[ih]:"Linear",[sh]:"Reinhard",[ah]:"Cineon",[ho]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[rh]:"Custom"};gm=new C;oI=/^[ \t]*#include +<([\w\d./]+)>/gm;cI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;hI={[co]:"SHADOWMAP_TYPE_PCF",[Jl]:"SHADOWMAP_TYPE_VSM"};dI={[Kl]:"ENVMAP_MODE_REFRACTION"};mI={[wp]:"ENVMAP_BLENDING_MULTIPLY",[oE]:"ENVMAP_BLENDING_MIX",[lE]:"ENVMAP_BLENDING_ADD"};yI=0,ky=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Gy(e),n.set(e,i)),i}},Gy=class{constructor(e){this.id=yI++,this.code=e,this.usedTimes=0}};wI=0;NI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DI=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,II=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],LI=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],qE=new st,vh=new C,Oy=new C;zI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FI=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Yu(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Bt({vertexShader:zI,fragmentShader:FI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Oe(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wy=class extends Ps{constructor(e,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,g=null,x=typeof XRWebGLBinding!="undefined",m=new Vy,d={},v=n.getContextAttributes(),_=null,b=null,T=[],w=[],y=new ge,E=null,D=null,R=new Bn;R.viewport=new Jt;let U=new Bn;U.viewport=new Jt;let z=[R,U],X=new Ep,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=T[Y];return ce===void 0&&(ce=new zl,T[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=T[Y];return ce===void 0&&(ce=new zl,T[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=T[Y];return ce===void 0&&(ce=new zl,T[Y]=ce),ce.getHandSpace()};function J(Y){let ce=w.indexOf(Y.inputSource);if(ce===-1)return;let Se=T[ce];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||r),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ae);for(let Y=0;Y<T.length;Y++){let ce=w[Y];ce!==null&&(w[Y]=null,T[Y].disconnect(ce))}I=null,G=null,m.reset();for(let Y in d)delete d[Y];if(e.setRenderTarget(_),f=null,h=null,p=null,s=null,b=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ae),v.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,ve=null;v.depth&&(ve=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Se=v.stencil?Ma:va,De=v.stencil?po:_s);let He={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Sn(h.textureWidth,h.textureHeight,{format:bs,type:Si,depthTexture:new ya(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,n,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Sn(f.framebufferWidth,f.framebufferHeight,{format:bs,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(Y){for(let ce=0;ce<Y.removed.length;ce++){let Se=Y.removed[ce],De=w.indexOf(Se);De>=0&&(w[De]=null,T[De].disconnect(Se))}for(let ce=0;ce<Y.added.length;ce++){let Se=Y.added[ce],De=w.indexOf(Se);if(De===-1){for(let He=0;He<T.length;He++)if(He>=w.length){w.push(Se),De=He;break}else if(w[He]===null){w[He]=Se,De=He;break}if(De===-1)break}let ve=T[De];ve&&ve.connect(Se)}}function W(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ce=Y.near,Se=Y.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),X.near=U.near=R.near=ce,X.far=U.far=R.far=Se,(I!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,G=X.far),X.layers.mask=Y.layers.mask|6,R.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let De=Y.parent,ve=X.cameras;W(X,De);for(let He=0;He<ve.length;He++)W(ve[He],De);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),te(Y,X,De)};function te(Y,ce,Se){Se===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=no*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(Y){return d[Y]};let ie=null;function xe(Y,ce){if(u=ce.getViewerPose(c||r),g=ce,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let De=!1;Se.length!==X.cameras.length&&(X.cameras.length=0,De=!0);for(let Le=0;Le<Se.length;Le++){let Ze=Se[Le],lt=null;if(f!==null)lt=f.getViewport(Ze);else{let Nt=p.getViewSubImage(h,Ze);lt=Nt.viewport,Le===0&&(e.setRenderTargetTextures(b,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(b))}let Je=z[Le];Je===void 0&&(Je=new Bn,Je.layers.enable(Le),Je.viewport=new Jt,z[Le]=Je),Je.matrix.fromArray(Ze.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Ze.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(lt.x,lt.y,lt.width,lt.height),Le===0&&(X.matrix.copy(Je.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),De===!0&&X.cameras.push(Je)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Le=p.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Le=0;Le<Se.length;Le++){let Ze=Se[Le].camera;if(Ze){let lt=d[Ze];lt||(lt=new Yu,d[Ze]=lt);let Je=p.getCameraImage(Ze);lt.sourceTexture=Je}}}}for(let Se=0;Se<T.length;Se++){let De=w[Se],ve=T[Se];De!==null&&ve!==void 0&&ve.update(De,ce,c||r)}ie&&ie(Y,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Ne=new YE;Ne.setAnimationLoop(xe),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},HI=new st,iT=new qe;iT.set(-1,0,0,0,1,0,0,0,1);VI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ks=null;vm=class{constructor(e={}){let{canvas:n=yE(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let x=f,m=new Set([Op,Pp,Up]),d=new Set([Si,_s,jl,po,Dp,Ip]),v=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],E=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,X=null,I=null,G=null;this._outputColorSpace=Yn;let J=0,O=0,ae=null,W=-1,te=null,ie=new Jt,xe=new Jt,Ne=null,Y=new Ee(0),ce=0,Se=n.width,De=n.height,ve=1,He=null,Xe=null,Le=new Jt(0,0,Se,De),Ze=new Jt(0,0,Se,De),lt=!1,Je=new ur,Nt=new tp,Dt=!1,rn=!1,wt=new st,ci=new C,zt=new Jt,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hn=!1;function jn(){return ae===null?ve:1}let P=i;function kn(M,L){return n.getContext(M,L)}let St,Mt,pe,tn,Be,Ge,A,S,F,oe,ee,le,he,K,j,ue,N,$,Z,k,q,Q,me;try{let M={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",re,!1),P===null){let L="webgl2";if(P=kn(L,M),P===null)throw kn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(M){throw n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",re,!1),We("WebGLRenderer: "+M.message),M}function _e(){St=new tD(P),St.init(),q=new BI(P,St),Mt=new WN(P,St,e,q),pe=new PI(P,St),Mt.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),X=P.createFramebuffer(),I=P.createFramebuffer(),G=P.createFramebuffer(),tn=new sD(P),Be=new bI,Ge=new OI(P,St,pe,Be,Mt,q,tn),A=new eD(R),S=new r3(P),Q=new GN(P,S),F=new nD(P,S,tn,Q),oe=new rD(P,F,S,Q,tn),$=new aD(P,Mt,Ge),j=new XN(Be),ee=new _I(R,A,St,Mt,Q,j),le=new kI(R,Be),he=new MI,K=new CI(St),N=new kN(R,A,pe,oe,g,l),ue=new UI(R,oe,Mt),me=new GI(P,tn,Mt,pe),Z=new VN(P,St,tn),k=new iD(P,St,tn),tn.programs=ee.programs,R.capabilities=Mt,R.extensions=St,R.properties=Be,R.renderLists=he,R.shadowMap=ue,R.state=pe,R.info=tn}x!==Si&&(D=new lD(x,n.width,n.height,o,s,a));let se=new Wy(R,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=St.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=St.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(M){M!==void 0&&(ve=M,this.setSize(Se,De,!1))},this.getSize=function(M){return M.set(Se,De)},this.setSize=function(M,L,V=!0){if(se.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=M,De=L,n.width=Math.floor(M*ve),n.height=Math.floor(L*ve),V===!0&&(n.style.width=M+"px",n.style.height=L+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Se*ve,De*ve).floor()},this.setDrawingBufferSize=function(M,L,V){Se=M,De=L,ve=V,n.width=Math.floor(M*V),n.height=Math.floor(L*V),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Si){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(Le)},this.setViewport=function(M,L,V,B){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,L,V,B),pe.viewport(ie.copy(Le).multiplyScalar(jn()).round())},this.getScissor=function(M){return M.copy(Ze)},this.setScissor=function(M,L,V,B){M.isVector4?Ze.set(M.x,M.y,M.z,M.w):Ze.set(M,L,V,B),pe.scissor(xe.copy(Ze).multiplyScalar(jn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(M){pe.setScissorTest(lt=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){Xe=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let B=0;if(M){let H=!1;if(ae!==null){let fe=ae.texture.format;H=m.has(fe)}if(H){let fe=ae.texture.type,Ae=d.has(fe),de=N.getClearColor(),be=N.getClearAlpha(),Ie=de.r,Ke=de.g,ut=de.b;Ae?(v[0]=Ie,v[1]=Ke,v[2]=ut,v[3]=be,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=Ie,_[1]=Ke,_[2]=ut,_[3]=be,P.clearBufferiv(P.COLOR,0,_))}else B|=P.COLOR_BUFFER_BIT}L&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",re,!1),N.dispose(),he.dispose(),K.dispose(),Ge.dispose(),Be.dispose(),A.dispose(),oe.dispose(),F.dispose(),Q.dispose(),me.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",hc),se.removeEventListener("sessionend",Ah),cs.stop()};function Me(M){M.preventDefault(),Pu("WebGLRenderer: Context Lost."),U=!0}function Pe(){Pu("WebGLRenderer: Context Restored."),U=!1;let M=tn.autoReset,L=ue.enabled,V=ue.autoUpdate,B=ue.needsUpdate,H=ue.type;_e(),tn.autoReset=M,ue.enabled=L,ue.autoUpdate=V,ue.needsUpdate=B,ue.type=H}function re(M){We("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){let L=M.target;L.removeEventListener("dispose",ze),ct(L)}function ct(M){Ut(M),Be.remove(M)}function Ut(M){let L=Be.get(M).programs;L!==void 0&&(L.forEach(function(V){ee.releaseProgram(V)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,B,H,fe){L===null&&(L=Kn);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=Qt(M,L,V,B,H);pe.setMaterial(B,Ae);let be=V.index,Ie=1;if(B.wireframe===!0){if(be=F.getWireframeAttribute(V),be===void 0)return;Ie=2}let Ke=V.drawRange,ut=V.attributes.position,Re=Ke.start*Ie,ht=(Ke.start+Ke.count)*Ie;fe!==null&&(Re=Math.max(Re,fe.start*Ie),ht=Math.min(ht,(fe.start+fe.count)*Ie)),be!==null?(Re=Math.max(Re,0),ht=Math.min(ht,be.count)):ut!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,ut.count));let hn=ht-Re;if(hn<0||hn===1/0)return;Q.setup(H,B,de,V,be);let Pt,It=Z;if(be!==null&&(Pt=S.get(be),It=k,It.setIndex(Pt)),H.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*jn()),It.setMode(P.LINES)):It.setMode(P.TRIANGLES);else if(H.isLine){let Gn=B.linewidth;Gn===void 0&&(Gn=1),pe.setLineWidth(Gn*jn()),H.isLineSegments?It.setMode(P.LINES):H.isLineLoop?It.setMode(P.LINE_LOOP):It.setMode(P.LINE_STRIP)}else H.isPoints?It.setMode(P.POINTS):H.isSprite&&It.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(St.get("WEBGL_multi_draw"))It.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Gn=H._multiDrawStarts,Ce=H._multiDrawCounts,ei=H._multiDrawCount,xt=be?S.get(be).bytesPerElement:1,Rr=Be.get(B).currentProgram.getUniforms();for(let Vn=0;Vn<ei;Vn++)Rr.setValue(P,"_gl_DrawID",Vn),It.render(Gn[Vn]/xt,Ce[Vn])}else if(H.isInstancedMesh)It.renderInstances(Re,hn,H.count);else if(V.isInstancedBufferGeometry){let Gn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,Gn);It.renderInstances(Re,hn,Ce)}else It.render(Re,hn)};function qt(M,L,V,B){z!==null&&M.isNodeMaterial&&z.setObject(B,M),Dt===!0&&j.setState(M,V,!1),M.transparent===!0&&M.side===zi&&M.forceSinglePass===!1?(M.side=zn,M.needsUpdate=!0,Ar(M,L,B),M.side=gr,M.needsUpdate=!0,Ar(M,L,B),M.side=zi):Ar(M,L,B)}this.compile=function(M,L,V=null){V===null&&(V=M),z!==null&&z.renderStart(M,L,V),w=K.get(V),w.init(L),E.push(w),V.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),M!==V&&M.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),rn=this.localClippingEnabled,Dt=j.init(this.clippingPlanes,rn),Dt===!0&&j.setGlobalState(this.clippingPlanes,L),z!==null&&ue.render(w.state.shadowsArray,V,L);let B=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Ae=0;Ae<fe.length;Ae++){let de=fe[Ae];qt(de,V,L,H),B.add(de)}else qt(fe,V,L,H),B.add(fe)}),w=E.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(M,L,V=null){let B=this.compile(M,L,V);return new Promise(H=>{function fe(){if(B.forEach(function(Ae){let be=Be.get(Ae).currentProgram;(be===void 0||be.isReady())&&B.delete(Ae)}),B.size===0){H(M);return}setTimeout(fe,10)}St.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let $n=null;function wh(M){$n&&$n(M)}function hc(){cs.stop()}function Ah(){cs.start()}let cs=new YE;cs.setAnimationLoop(wh),typeof self!="undefined"&&cs.setContext(self),this.setAnimationLoop=function(M){$n=M,se.setAnimationLoop(M),M===null?cs.stop():cs.start()},se.addEventListener("sessionstart",hc),se.addEventListener("sessionend",Ah),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(M,L);let V=se.enabled===!0&&se.isPresenting===!0,B=D!==null&&(ae===null||V)&&D.begin(R,ae);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,ae),w=K.get(M,E.length),w.init(L),w.state.textureUnits=Ge.getTextureUnits(),E.push(w),wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Nt.setFromArrayCamera(L):Je.setFromProjectionMatrix(wt,is,L.reversedDepth),rn=this.localClippingEnabled,Dt=j.init(this.clippingPlanes,rn),T=he.get(M,y.length),T.init(),y.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&us(Ae,L,-1/0,R.sortObjects)}us(M,L,0,R.sortObjects),T.finish(),z!==null&&z.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(He,Xe),Hn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Hn&&N.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&j.beginShadows();let H=w.state.shadowsArray;if(ue.render(H,M,L),Dt===!0&&j.endShadows(),(B&&D.hasRenderPass())===!1){let Ae=T.opaque,de=T.transmissive;if(w.setupLights(),L.isArrayCamera){let be=L.cameras;if(de.length>0)for(let Ie=0,Ke=be.length;Ie<Ke;Ie++){let ut=be[Ie];fc(Ae,de,M,ut)}Hn&&N.render(M);for(let Ie=0,Ke=be.length;Ie<Ke;Ie++){let ut=be[Ie];wr(T,M,ut,ut.viewport)}}else de.length>0&&fc(Ae,de,M,L),Hn&&N.render(M),wr(T,M,L)}ae!==null&&O===0&&(Ge.updateMultisampleRenderTarget(ae),Ge.updateRenderTargetMipmap(ae)),B&&D.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),Q.resetDefaultState(),W=-1,te=null,E.pop(),E.length>0?(w=E[E.length-1],Ge.setTextureUnits(w.state.textureUnits),Dt===!0&&j.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,z!==null&&z.renderEnd()};function us(M,L,V,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ae=L.isArrayCamera?Nt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){B&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);let de=oe.update(M),be=M.material;be.visible&&T.push(M,de,be,V,zt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=L.isArrayCamera?Nt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let de=oe.update(M),be=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),zt.copy(de.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(be)){let Ie=de.groups;for(let Ke=0,ut=Ie.length;Ke<ut;Ke++){let Re=Ie[Ke],ht=be[Re.materialIndex];ht&&ht.visible&&T.push(M,de,ht,V,zt.z,Re,L)}}else be.visible&&T.push(M,de,be,V,zt.z,null,L)}}}let fe=M.children;for(let Ae=0,de=fe.length;Ae<de;Ae++)us(fe[Ae],L,V,B)}function wr(M,L,V,B){let{opaque:H,transmissive:fe,transparent:Ae}=M;w.setupLightsView(V),Dt===!0&&j.setGlobalState(R.clippingPlanes,V),B&&pe.viewport(ie.copy(B)),H.length>0&&Ca(H,L,V),fe.length>0&&Ca(fe,L,V),Ae.length>0&&Ca(Ae,L,V),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function fc(M,L,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Re=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Sn(1,1,{generateMipmaps:!0,type:Re?Fn:Si,minFilter:Sa,samples:Math.max(4,Mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let fe=w.state.transmissionRenderTarget[B.id],Ae=B.viewport||ie;fe.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),be=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Y),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),Hn&&N.render(V);let Ke=R.toneMapping;R.toneMapping=Hs;let ut=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Dt===!0&&j.setGlobalState(R.clippingPlanes,B),Ca(M,V,B),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),St.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ht=0,hn=L.length;ht<hn;ht++){let Pt=L[ht],{object:It,geometry:Gn,material:Ce,group:ei}=Pt;if(Ce.side===zi&&It.layers.test(B.layers)){let xt=Ce.side;Ce.side=zn,Ce.needsUpdate=!0,dc(It,V,B,Gn,Ce,ei),Ce.side=xt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}R.setRenderTarget(de,be,Ie),R.setClearColor(Y,ce),ut!==void 0&&(B.viewport=ut),R.toneMapping=Ke}function Ca(M,L,V){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,fe=M.length;H<fe;H++){let Ae=M[H],{object:de,geometry:be,group:Ie}=Ae,Ke=Ae.material;Ke.allowOverride===!0&&B!==null&&(Ke=B),de.layers.test(V.layers)&&dc(de,L,V,be,Ke,Ie)}}function dc(M,L,V,B,H,fe){z!==null&&H.isNodeMaterial&&z.setObject(M,H),M.onBeforeRender(R,L,V,B,H,fe),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,L,V,B,M,fe),H.transparent===!0&&H.side===zi&&H.forceSinglePass===!1?(H.side=zn,H.needsUpdate=!0,R.renderBufferDirect(V,L,B,H,M,fe),H.side=gr,H.needsUpdate=!0,R.renderBufferDirect(V,L,B,H,M,fe),H.side=zi):R.renderBufferDirect(V,L,B,H,M,fe),M.onAfterRender(R,L,V,B,H,fe)}function Rh(M){let L=0;for(let V of M)V.texture!==null&&L++;return L}function Ar(M,L,V){L.isScene!==!0&&(L=Kn);let B=Be.get(M),H=w.state.lights,fe=w.state.shadowsArray,Ae=H.state.version,de=ee.getParameters(M,H.state,fe,L,V,w.state.lightProbeGridArray),be=ee.getProgramCacheKey(de),Ie=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=A.get(M.envMap||B.environment,Ke),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",ze),Ie=new Map,B.programs=Ie,B.programVariants=new Map);let ut=Ie.get(be);if(ut!==void 0){if(B.currentProgram===ut&&B.lightsStateVersion===Ae)return je(M,de),ut}else de.uniforms=ee.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,V,de),M.onBeforeCompile(de,R),ut=ee.acquireProgram(de,be),Ie.set(be,ut),B.uniforms=de.uniforms;let Re=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=j.uniform),je(M,de),B.needsLights=Vi(M),B.lightsStateVersion=Ae,B.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.lightProbe.value=H.state.probe,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Rh(w.state.lightProbeGridArray),B.currentProgram=ut,B.uniformsList=null,ut}function pc(M,L,V,B,H){let fe=Be.get(M),Ae=fe.currentProgram.id+","+B+","+H,de=fe.programVariants.get(Ae);return de===void 0?(de=Ar(M,L,V),fe.programVariants.set(Ae,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=B,fe.toneMapping=H),de}function mc(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=$l.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function je(M,L){let V=Be.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Qt(M,L,V,B,H){L.isScene!==!0&&(L=Kn),Ge.resetTextureUnits();let fe=L.fog,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,de=ae===null?R.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:at.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ie=A.get(B.envMap||Ae,be),Ke=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ut=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!V.morphAttributes.position,ht=!!V.morphAttributes.normal,hn=!!V.morphAttributes.color,Pt=Hs;B.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Pt=R.toneMapping);let It=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Gn=It!==void 0?It.length:0,Ce=Be.get(B),ei=w.state.lights;if(Dt===!0&&(rn===!0||M!==te)){let Kt=M===te&&B.id===W;j.setState(B,M,Kt)}let xt=!1,Rr=!1;B.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ei.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Ie||B.fog===!0&&Ce.fog!==fe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==Ke||Ce.vertexTangents!==ut||Ce.morphTargets!==Re||Ce.morphNormals!==ht||Ce.morphColors!==hn||Ce.morphTargetsCount!==Gn||Ce.numLightProbeGrids!==Rh(w.state.lightProbeGridArray)?xt=!0:(Ce.outputColorSpace!==de||Ce.toneMapping!==Pt)&&(Rr=!0):(xt=!0,Ce.__version=B.version);let Vn=Ce.currentProgram;(xt===!0||Rr===!0)&&(Vn=Rr===!0?pc(B,L,H,de,Pt):Ar(B,L,H),z&&B.isNodeMaterial&&z.onUpdateProgram(B,Vn,Ce));let Ch=!1,Na=!1,Cr=!1,mt=Vn.getUniforms(),Dn=Ce.uniforms;if(pe.useProgram(Vn.program)&&(Ch=!0,Na=!0,Cr=!0),B.id!==W&&(W=B.id,Na=!0),Ch||te!==M){pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",M.projectionMatrix),mt.setValue(P,"viewMatrix",M.matrixWorldInverse);let Tn=mt.map.cameraPosition;Tn!==void 0&&Tn.setValue(P,ci.setFromMatrixPosition(M.matrixWorld)),Mt.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&mt.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,Na=!0,Cr=!0)}if(Ce.needsLights&&(ei.state.sunShadowMap.length>0&&mt.setValue(P,"sunShadowMap",ei.state.sunShadowMap,Ge),ei.state.directionalShadowMap.length>0&&mt.setValue(P,"directionalShadowMap",ei.state.directionalShadowMap,Ge),ei.state.spotShadowMap.length>0&&mt.setValue(P,"spotShadowMap",ei.state.spotShadowMap,Ge),ei.state.pointShadowMap.length>0&&mt.setValue(P,"pointShadowMap",ei.state.pointShadowMap,Ge)),H.isSkinnedMesh){mt.setOptional(P,H,"bindMatrix"),mt.setOptional(P,H,"bindMatrixInverse");let Kt=H.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),mt.setValue(P,"boneTexture",Kt.boneTexture,Ge))}H.isBatchedMesh&&(mt.setOptional(P,H,"batchingTexture"),mt.setValue(P,"batchingTexture",H._matricesTexture,Ge),mt.setOptional(P,H,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",H._indirectTexture,Ge),mt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",H._colorsTexture,Ge));let hs=V.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&$.update(H,V,Vn),(Na||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,mt.setValue(P,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Dn.envMapIntensity.value=L.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=WI()),Na){if(mt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Ms(Dn,Cr),fe&&B.fog===!0&&le.refreshFogUniforms(Dn,fe),le.refreshMaterialUniforms(Dn,B,ve,De,w.state.transmissionRenderTarget[M.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Kt=b,Tn=0;for(let Ws of w.state.lightProbeGridArray)Ws.texture!==null&&(Kt.textures[Tn]=Ws.texture,Kt.min[Tn]=Ws.boundingBox.min,Kt.max[Tn]=Ws.boundingBox.max,Kt.resolution[Tn]=Ws.resolution,Tn++);for(let Ws in Kt)Kt[Ws].length=Tn;Dn.probesSH.value=Kt.textures,Dn.probesMin.value=Kt.min,Dn.probesMax.value=Kt.max,Dn.probesResolution.value=Kt.resolution}$l.upload(P,mc(Ce),Dn,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($l.upload(P,mc(Ce),Dn,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&mt.setValue(P,"center",H.center),mt.setValue(P,"modelViewMatrix",H.modelViewMatrix),mt.setValue(P,"normalMatrix",H.normalMatrix),mt.setValue(P,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Kt=B.uniformsGroups;for(let Tn=0,Ws=Kt.length;Tn<Ws;Tn++){let tx=Kt[Tn];me.update(tx,Vn),me.bind(tx,Vn)}}return Vn}function Ms(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Vi(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(M,L,V){let B=Be.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=L,Be.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=Be.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){ae=M,J=L,O=V;let B=null,H=!1,fe=!1;if(M){let de=Be.get(M);if(de.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(M.viewport),xe.copy(M.scissor),Ne=M.scissorTest,pe.viewport(ie),pe.scissor(xe),pe.setScissorTest(Ne),W=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(de.__hasExternalTextures)Ge.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(de.__boundDepthTexture!==Ke){if(Ke!==null&&Be.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Ie=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?B=Ie[L][V]:B=Ie[L],H=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?B=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[V]:B=Ie,ie.copy(M.viewport),xe.copy(M.scissor),Ne=M.scissorTest}else ie.copy(Le).multiplyScalar(ve).floor(),xe.copy(Ze).multiplyScalar(ve).floor(),Ne=lt;if(V!==0&&(B=X),pe.bindFramebuffer(P.FRAMEBUFFER,B)&&pe.drawBuffers(M,B),pe.viewport(ie),pe.scissor(xe),pe.setScissorTest(Ne),H){let de=Be.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,V)}else if(fe){let de=L;for(let be=0;be<M.textures.length;be++){let Ie=Be.get(M.textures[be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+be,Ie.__webglTexture,V,de)}}else if(M!==null&&V!==0){let de=Be.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,V)}W=-1};function xn(M){let L=Be.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Mt.textureFormatReadable(M.format),L.__typeReadable=Mt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,B,H,fe,Ae,de=0){if(!(M&&M.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be){pe.bindFramebuffer(P.FRAMEBUFFER,be);try{let Ie=M.textures[de],Ke=Ie.format,ut=Ie.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de);let Re=xn(Ie);if(Re.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&V>=0&&V<=M.height-H&&P.readPixels(L,V,B,H,q.convert(Ke),q.convert(ut),fe)}finally{let Ie=ae!==null?Be.get(ae).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,B,H,fe,Ae,de=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be)if(L>=0&&L<=M.width-B&&V>=0&&V<=M.height-H){pe.bindFramebuffer(P.FRAMEBUFFER,be);let Ie=M.textures[de],Ke=Ie.format,ut=Ie.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de);let Re=xn(Ie);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),P.readPixels(L,V,B,H,q.convert(Ke),q.convert(ut),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let hn=ae!==null?Be.get(ae).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,hn);let Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _E(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ht),P.deleteSync(Pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let B=Math.pow(2,-V),H=Math.floor(M.image.width*B),fe=Math.floor(M.image.height*B),Ae=L!==null?L.x:0,de=L!==null?L.y:0;Ge.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Ae,de,H,fe),pe.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,B=null,H=0,fe=0){let Ae,de,be,Ie,Ke,ut,Re,ht,hn,Pt=M.isCompressedTexture?M.mipmaps[fe]:M.image;if(V!==null)Ae=V.max.x-V.min.x,de=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Ke=V.min.y,ut=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-H);Ae=Math.floor(Pt.width*mt),de=Math.floor(Pt.height*mt),M.isDataArrayTexture?be=Pt.depth:M.isData3DTexture?be=Math.floor(Pt.depth*mt):be=1,Ie=0,Ke=0,ut=0}B!==null?(Re=B.x,ht=B.y,hn=B.z):(Re=0,ht=0,hn=0);let It=q.convert(L.format),Gn=q.convert(L.type),Ce;L.isData3DTexture?(Ge.setTexture3D(L,0),Ce=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Ce=P.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Ce=P.TEXTURE_2D),pe.activeTexture(P.TEXTURE0),pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pe.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let ei=pe.getParameter(P.UNPACK_ROW_LENGTH),xt=pe.getParameter(P.UNPACK_IMAGE_HEIGHT),Rr=pe.getParameter(P.UNPACK_SKIP_PIXELS),Vn=pe.getParameter(P.UNPACK_SKIP_ROWS),Ch=pe.getParameter(P.UNPACK_SKIP_IMAGES);pe.pixelStorei(P.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Ie),pe.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,ut);let Na=M.isDataArrayTexture||M.isData3DTexture,Cr=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let mt=Be.get(M),Dn=Be.get(L),hs=Be.get(mt.__renderTarget),Kt=Be.get(Dn.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,hs.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Tn=0;Tn<be;Tn++)Na&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,H,ut+Tn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,fe,hn+Tn)),P.blitFramebuffer(Ie,Ke,Ie+Ae,Ke+de,Re,ht,Re+Ae,ht+de,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Be.has(M)){let mt=Be.get(M),Dn=Be.get(L);pe.bindFramebuffer(P.READ_FRAMEBUFFER,I),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,G);for(let hs=0;hs<be;hs++)Na?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,H,ut+hs):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,H),Cr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,fe,hn+hs):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,fe),H!==0?P.blitFramebuffer(Ie,Ke,Ie+Ae,Ke+de,Re,ht,Re+Ae,ht+de,P.COLOR_BUFFER_BIT,P.NEAREST):Cr?P.copyTexSubImage3D(Ce,fe,Re,ht,hn+hs,Ie,Ke,Ae,de):P.copyTexSubImage2D(Ce,fe,Re,ht,Ie,Ke,Ae,de);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Cr?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Ce,fe,Re,ht,hn,Ae,de,be,It,Gn,Pt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Ce,fe,Re,ht,hn,Ae,de,be,It,Pt.data):P.texSubImage3D(Ce,fe,Re,ht,hn,Ae,de,be,It,Gn,Pt):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,Re,ht,Ae,de,It,Gn,Pt.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,Re,ht,Pt.width,Pt.height,It,Pt.data):P.texSubImage2D(P.TEXTURE_2D,fe,Re,ht,Ae,de,It,Gn,Pt);pe.pixelStorei(P.UNPACK_ROW_LENGTH,ei),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Rr),pe.pixelStorei(P.UNPACK_SKIP_ROWS,Vn),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,Ch),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&P.generateMipmap(Ce),pe.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),pe.unbindTexture()},this.resetState=function(){J=0,O=0,ae=null,pe.reset(),Q.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),n.unpackColorSpace=at._getUnpackColorSpace()}}});var nc,Xy=fn(()=>{nc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Hi,XI,qy,qI,xr,ic=fn(()=>{li();Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},XI=new lo(-1,1,1,-1,0,1),qy=class extends Ct{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},qI=new qy,xr=class{constructor(e){this._mesh=new Oe(qI,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,XI)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var bm,sT=fn(()=>{li();ic();bm=class extends Hi{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ta.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xr(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var bh,Sm,aT=fn(()=>{ic();bh=class extends Hi{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},Sm=class extends Hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Mm,rT=fn(()=>{li();Xy();sT();aT();Mm=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new ge);this._width=i.width,this._height=i.height,n=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bm(nc),this.copyPass.material.blending=ba,this.timer=new nh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bh!==void 0&&(r instanceof bh?i=!0:r instanceof Sm&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Em,oT=fn(()=>{li();ic();Em=class extends Hi{constructor(e,n,i=null,s=null,a=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var lT,cT=fn(()=>{li();lT={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var sc,uT=fn(()=>{li();ic();Xy();cT();sc=class t extends Hi{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(a,r,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Sn(a,r,{type:Fn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let h=new Sn(a,r,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),r=Math.round(r/2)}let o=lT;this.highPassUniforms=Ta.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ge(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ta.clone(nc.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:nc.vertexShader,fragmentShader:nc.fragmentShader,premultipliedAlpha:!0,blending:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new _i,this._fsQuad=new xr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ge(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let n=[],i=e/3;for(let r=0;r<e;r++)n.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let s=[],a=[];for(let r=1;r<e;r+=2){let o=n[r],l=r+1<e?n[r+1]:0,c=o+l;s.push((r*o+(r+1)*l)/c),a.push(c)}return new Bt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sc.BlurDirectionX=new ge(1,0);sc.BlurDirectionY=new ge(0,1)});var Sh,hT=fn(()=>{Sh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var Tm,fT=fn(()=>{li();ic();hT();Tm=class extends Hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ta.clone(Sh.uniforms),this.material=new ql({name:Sh.name,uniforms:this.uniforms,vertexShader:Sh.vertexShader,fragmentShader:Sh.fragmentShader}),this._fsQuad=new xr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function ac(t){return new ju({color:0,emissive:16777215,emissiveIntensity:t})}var wm,dT=fn(()=>{li();wm=class extends so{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new an;e.deleteAttribute("uv");let n=new cn({side:zn}),i=new cn,s=new mr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Oe(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new bi(e,i,6),o=new $t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Oe(e,ac(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Oe(e,ac(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Oe(e,ac(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let p=new Oe(e,ac(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let h=new Oe(e,ac(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new Oe(e,ac(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(let n of e)n.dispose()}}});function rc(){try{let t=document.createElement("canvas");return!!(t.getContext("webgl2")||t.getContext("webgl"))}catch{return!1}}function gt(t){let e=Math.sin(t*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Sr(t,e){let n=document.createElement("canvas");n.width=t,n.height=e;let i=n.getContext("2d"),s=new Xu(n);return s.colorSpace=Yn,s.anisotropy=4,{canvas:n,ctx:i,tex:s}}function yo(t,e,n,i,s,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+s,a),t.arcTo(e+i,n+s,e,n+s,a),t.arcTo(e,n+s,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}var go,_r,br,wa,ki,YI,vo,Am,os,Yy,xo=fn(()=>{"use strict";li();rT();oT();uT();fT();dT();go=()=>typeof window!="undefined"&&(window.innerWidth<760||matchMedia("(pointer: coarse)").matches);_r=class{constructor(e,n={}){Ft(this,"renderer");Ft(this,"scene",new so);Ft(this,"camera");Ft(this,"composer",null);Ft(this,"bloom",null);Ft(this,"canvas");Ft(this,"raf",0);Ft(this,"visible",!1);Ft(this,"io");Ft(this,"ro");Ft(this,"last",0);Ft(this,"elapsed",0);Ft(this,"targetP",0);Ft(this,"p",0);Ft(this,"pointer",new ge);Ft(this,"pointerTarget",new ge);Ft(this,"onFrame",()=>{});Ft(this,"onResize",()=>{});Ft(this,"damping",4.2);Ft(this,"handlePointer",e=>{this.pointerTarget.set(e.clientX/window.innerWidth*2-1,e.clientY/window.innerHeight*2-1)});Ft(this,"loop",()=>{if(!this.visible)return;this.raf=requestAnimationFrame(this.loop);let e=performance.now(),n=Math.min((e-this.last)/1e3,1/20);this.last=e,this.elapsed+=n;let i=1-Math.exp(-this.damping*n);this.p+=(this.targetP-this.p)*i,this.pointer.lerp(this.pointerTarget,1-Math.exp(-3*n)),this.onFrame({dt:n,t:this.elapsed,p:this.p,rawP:this.targetP,pointer:this.pointer}),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)});var s,a;this.canvas=e;let i=go();if(this.renderer=new vm({canvas:e,antialias:!i,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.5:1.75)),this.renderer.outputColorSpace=Yn,this.renderer.toneMapping=ho,this.renderer.toneMappingExposure=(s=n.exposure)!=null?s:1,n.shadows&&!i&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=co),this.camera=new Bn((a=n.fov)!=null?a:38,1,.1,200),n.env){let r=new ec(this.renderer),o=r.fromScene(new wm,.04).texture;this.scene.environment=o,r.dispose()}if(n.bloom){this.composer=new Mm(this.renderer),this.composer.addPass(new Em(this.scene,this.camera));let r=n.bloom;this.bloom=new sc(new ge(256,256),r.strength,r.radius,r.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new Tm)}this.io=new IntersectionObserver(r=>{var l,c;let o=(c=(l=r[0])==null?void 0:l.isIntersecting)!=null?c:!1;o&&!this.visible?(this.visible=!0,this.last=performance.now(),this.loop()):o||(this.visible=!1,cancelAnimationFrame(this.raf))},{rootMargin:"200px 0px"}),this.io.observe(e),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),window.addEventListener("pointermove",this.handlePointer,{passive:!0}),this.resize()}setProgress(e){this.targetP=Math.max(0,Math.min(1,e))}snap(e){this.targetP=this.p=Math.max(0,Math.min(1,e))}resize(){var i;let e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,n,!1),(i=this.composer)==null||i.setSize(e,n),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.onResize(e,n)}dispose(){var e;cancelAnimationFrame(this.raf),this.visible=!1,this.io.disconnect(),this.ro.disconnect(),window.removeEventListener("pointermove",this.handlePointer),this.scene.traverse(n=>{var a,r,o;let i=n;(r=(a=i.geometry)==null?void 0:a.dispose)==null||r.call(a);let s=i.material;Array.isArray(s)?s.forEach(l=>l.dispose()):(o=s==null?void 0:s.dispose)==null||o.call(s)}),(e=this.composer)==null||e.dispose(),this.renderer.dispose()}},br=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),wa=(t,e,n)=>t+(e-t)*n,ki=t=>(t=br(t),t*t*(3-2*t)),YI=t=>(t=br(t),t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2),vo=(t,e,n,i,s)=>ki((t-e)/(n-e))*(1-ki((t-i)/(s-i)));Am=class{constructor(e){Ft(this,"posCurve");Ft(this,"tgtCurve");Ft(this,"stops");this.stops=e.map(n=>n.p),this.posCurve=new xa(e.map(n=>new C(...n.pos)),!1,"centripetal"),this.tgtCurve=new xa(e.map(n=>new C(...n.tgt)),!1,"centripetal")}u(e){let n=this.stops,i=n.length-1;if(e<=n[0])return 0;if(e>=n[i])return 1;let s=0;for(;s<i-1&&e>n[s+1];)s++;let a=(e-n[s])/(n[s+1]-n[s]);return(s+YI(a))/i}sample(e,n,i){let s=this.u(e);this.posCurve.getPoint(s,n),this.tgtCurve.getPoint(s,i)}};os='"JetBrains Mono", ui-monospace, monospace',Yy='"Public Sans", system-ui, sans-serif'});function ls(t,e,n,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;Mh.copy(e),Mh[i]=0,Mh.normalize();let c=.5*r/(r+o),u=1-Mh.angleTo(t)/l;return Math.sign(Mh[n])===1?u*c:o/(r+o)+c+c*(1-u)}var Mh,Aa,Zy=fn(()=>{li();Mh=new C;Aa=class t extends an{constructor(e=1,n=1,i=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(e/2,n/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:s,radius:a},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,u=new C(e,n,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=p.length/6,x=new C,m=.5/r;for(let d=0,v=0;d<p.length;d+=3,v+=2)switch(l.fromArray(p,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[d+0]=u.x*Math.sign(l.x)+c.x*a,p[d+1]=u.y*Math.sign(l.y)+c.y*a,p[d+2]=u.z*Math.sign(l.z)+c.z*a,h[d+0]=c.x,h[d+1]=c.y,h[d+2]=c.z,Math.floor(d/g)){case 0:x.set(1,0,0),f[v+0]=ls(x,c,"z","y",a,i),f[v+1]=1-ls(x,c,"y","z",a,n);break;case 1:x.set(-1,0,0),f[v+0]=1-ls(x,c,"z","y",a,i),f[v+1]=1-ls(x,c,"y","z",a,n);break;case 2:x.set(0,1,0),f[v+0]=1-ls(x,c,"x","z",a,e),f[v+1]=ls(x,c,"z","x",a,i);break;case 3:x.set(0,-1,0),f[v+0]=1-ls(x,c,"x","z",a,e),f[v+1]=1-ls(x,c,"z","x",a,i);break;case 4:x.set(0,0,1),f[v+0]=1-ls(x,c,"x","y",a,e),f[v+1]=1-ls(x,c,"y","x",a,n);break;case 5:x.set(0,0,-1),f[v+0]=ls(x,c,"x","y",a,e),f[v+1]=1-ls(x,c,"y","x",a,n);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}}});function mT(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),a={},r={},o=t[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=o;let c=0;for(let u=0;u<t.length;++u){let p=t[u],h=0,f=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(n){let u=0,p=[];for(let h=0;h<t.length;++h){let f=t[h].index;for(let g=0;g<f.count;++g)p.push(f.getX(g)+u);u+=t[h].attributes.position.count}l.setIndex(p)}for(let u in a){let p=pT(a[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in r){let p=r[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<p;++h){let f=[];for(let x=0;x<r[u].length;++x)f.push(r[u][x][h]);let g=pT(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function pT(t){let e,n,i,s=-1,a=0;for(let c=0;c<t.length;++c){let u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*n}let r=new e(a),o=new Xt(r,n,i),l=0;for(let c=0;c<t.length;++c){let u=t[c];if(u.isInterleavedBufferAttribute){let p=l/n;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<n;g++){let x=u.getComponent(h,g);o.setComponent(h+p,g,x)}}else r.set(u.array,l);l+=u.count*n}return s!==void 0&&(o.gpuType=s),o}var gT=fn(()=>{li()});var yT={};Im(yT,{STAGES:()=>Ra,crateInfo:()=>oc,createFactory:()=>iL});function oc(t){let e=gt(t*1.37+.11),n=e<.24?0:e<.47?1:e<.83?2:3,i=n!==3&&gt(t*3.1+7.7)<.13,s=Math.round(86+gt(t*9.2)*12),a=Ra[n].ppm*(.85+gt(t*4.4)*.3)+(i?1.4:0);return{stage:n,mixed:i,flag:n===3||i,conf:s,ppm:a,id:"RV-"+String(400+(t%600+600)%600).padStart(4,"0")}}function ZI(){let n=new Fs(.024,.024,.2,7,20,!1),i=n.attributes.position,s=new Float32Array(i.count*3),a=1.05,r=.2/a;for(let c=0;c<i.count;c++){let u=i.getX(c),p=i.getY(c),h=i.getZ(c),f=br((p+.2/2)/.2),g=Math.max(.26,Math.pow(Math.sin(Math.PI*br(f*.9+.06)),.55));f<.14&&(g=wa(.3,g,ki(f/.14)));let x=u*g,m=h*g*.9,d=(f-.5)*a,v=r*Math.cos(d)-r,_=r*Math.sin(d);i.setXYZ(c,v+x*Math.cos(d),_+x*Math.sin(d),m);let b=1,T=1,w=1,y=1;f<.12&&(T=.62,w=.6,y=.38),f>.955&&(b=.18,T=w=y=b),s[c*3]=T,s[c*3+1]=w,s[c*3+2]=y}n.setAttribute("color",new Xt(s,3)),n.computeVertexNormals();let o=r*Math.sin(-.5*a),l=r*Math.cos(-.5*a)-r;return n.translate(-l,-o,0),n}function JI(){let t=new cn({vertexColors:!0,roughness:.55,metalness:0,envMapIntensity:.6});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aSpots;
varying float vSpots;
varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpots = aSpots;
vLocal = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying float vSpots; varying vec3 vLocal;
        float h3(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float sp = smoothstep(0.62, 0.7, n3(vLocal*95.0)) * vSpots;
        float blot = smoothstep(0.55, 0.75, n3(vLocal*22.0+3.0)) * vSpots * 0.55;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16,0.09,0.03), clamp(sp + blot, 0.0, 0.92));`)},t}function QI(){let{canvas:t,ctx:e,tex:n}=Sr(256,128);e.fillStyle="#b48a5a",e.fillRect(0,0,256,128);for(let i=0;i<90;i++){let s=Math.random()*128;e.strokeStyle=`rgba(${90+Math.random()*40},${55+Math.random()*30},25,${.12+Math.random()*.25})`,e.lineWidth=.5+Math.random()*2,e.beginPath(),e.moveTo(0,s);for(let a=0;a<=256;a+=16)e.lineTo(a,s+Math.sin(a*.03+i)*2.5);e.stroke()}return n.wrapS=n.wrapT=to,n}function KI(){let{W:t,D:e,H:n}=Rm,i=[],s=(a,r,o,l,c,u)=>{let p=new an(a,r,o);p.translate(l,c,u),i.push(p)};s(t,.03,e,0,.015,0);for(let a of[-1,1])for(let r of[-1,1])s(.055,n,.055,a*(t/2-.028),n/2,r*(e/2-.028));for(let a of[.065,.175,.29]){for(let r of[-1,1])s(t,.07,.022,0,a,r*(e/2-.011));for(let r of[-1,1])s(.022,.07,e-.04,r*(t/2-.011),a,0)}return mT(i.map(a=>a.toNonIndexed()))}function jI(t){let e=[],n=[],i=new st,s=new Zn,a=new xi,r=new C,o=new C(1,1,1),l=[];for(let c of[.09,.175])for(let u of[-.3,-.03,.24])for(let p of[-.13,.13])l.push([u,c,p,0]);return l.push([-.18,.255,.02,1],[.12,.26,-.06,1]),l.forEach(([c,u,p,h],f)=>{let g=gt(t+f*2.3)>.5?Math.PI:0,x=(gt(t+f*5.1)-.5)*.5+g,m=(gt(t+f*1.7)-.5)*.25+(h?.15:0);for(let d=0;d<5;d++){let v=(d-2)*.044;a.set(-.15+(d-2)*.06+m,(d-2)*.09,-Math.PI/2+.25),s.setFromEuler(a);let _=new Zn().setFromAxisAngle(new C(0,1,0),x);s.premultiply(_),r.set(-.09,Math.abs(d-2)*-.008,v).applyQuaternion(_).add(new C(c,u,p)),i.compose(r,s,o),e.push(i.clone()),n.push(f)}}),{mats:e,handOf:n}}function tL(t,e,n,i){t.clearRect(0,0,e,n);let s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"rgba(18,34,27,0.92)"),s.addColorStop(1,"rgba(8,14,11,0.86)"),yo(t,6,6,e-12,n-12,28),t.fillStyle=s,t.fill(),t.lineWidth=3,t.strokeStyle="rgba(124,242,196,0.55)",t.stroke(),t.fillStyle=i.blink?"#7CF2C4":"rgba(124,242,196,0.25)",t.beginPath(),t.arc(52,58,9,0,Math.PI*2),t.fill(),t.font=`600 26px ${os}`,t.fillStyle="rgba(236,244,238,0.92)",t.fillText("RIPEVISION \xB7 LIVE INSPECTION",76,67),t.textAlign="right",t.fillStyle="rgba(236,244,238,0.5)",t.fillText("LINE 01 \xB7 GANTRY A",e-44,67),t.textAlign="left";let a=[["CRATES SCANNED",String(i.scanned).padStart(4,"0"),"#ECF4EE"],["FLAGGED FOR REVIEW",String(i.flagged).padStart(2,"0"),"#FF7A6E"],["AVG RIPENESS",Math.round(i.avgRipe)+"%","#F4C430"],["ETHYLENE C\u2082H\u2084",i.ppm.toFixed(2)+" ppm","#FFB36B"]],r=(e-88-54)/4;a.forEach(([f,g,x],m)=>{let d=44+m*(r+18);yo(t,d,100,r,140,18),t.fillStyle="rgba(255,255,255,0.045)",t.fill(),t.font=`500 19px ${os}`,t.fillStyle="rgba(236,244,238,0.55)",t.fillText(f,d+20,138),t.font=`700 54px ${Yy}`,t.fillStyle=x,t.fillText(g,d+20,206)}),t.font=`500 19px ${os}`,t.fillStyle="rgba(236,244,238,0.55)",t.fillText("LAST 10 CRATES",44,290);let o=(e-88-90)/10;i.recent.forEach((f,g)=>{let x=44+g*(o+10);yo(t,x,306,o,74,12),t.fillStyle=Ra[f.stage].color,t.globalAlpha=.85,t.fill(),t.globalAlpha=1,f.flag&&(t.lineWidth=5,t.strokeStyle="#FF5A4E",t.stroke()),t.font=`700 17px ${os}`,t.fillStyle="rgba(10,14,11,0.85)",t.fillText(f.id.slice(3),x+10,336),t.font=`600 14px ${os}`,t.fillText(f.flag?"FLAG":Ra[f.stage].key.slice(0,4),x+10,364)}),t.fillStyle="rgba(236,244,238,0.55)",t.font=`500 19px ${os}`,t.fillText("ETHYLENE \xB7 ROLLING",44,428);let l=44,c=444,u=e-88,p=n-444-40;yo(t,l,c,u,p,14),t.fillStyle="rgba(255,255,255,0.035)",t.fill();let h=i.history;if(h.length>1){t.beginPath(),h.forEach((x,m)=>{let d=l+12+m/(h.length-1)*(u-24),v=c+p-10-x/5*(p-20);m===0?t.moveTo(d,v):t.lineTo(d,v)}),t.strokeStyle="#FFB36B",t.lineWidth=4,t.stroke();let g=c+p-10-3/5*(p-20);t.setLineDash([10,8]),t.strokeStyle="rgba(255,90,78,0.7)",t.lineWidth=2,t.beginPath(),t.moveTo(l+12,g),t.lineTo(l+u-12,g),t.stroke(),t.setLineDash([]),t.font=`500 15px ${os}`,t.fillStyle="rgba(255,122,110,0.9)",t.fillText("REVIEW THRESHOLD",l+u-190,g-8)}}function nL(t,e,n,i){t.clearRect(0,0,e,n),yo(t,4,4,e-8,n-8,26),t.fillStyle="rgba(8,14,11,0.82)",t.fill(),t.lineWidth=3,t.strokeStyle=i.flag?"rgba(255,90,78,0.95)":"rgba(124,242,196,0.7)",t.stroke(),t.fillStyle=Ra[i.stage].color,yo(t,22,26,14,n-52,7),t.fill(),t.font=`500 26px ${os}`,t.fillStyle="rgba(236,244,238,0.6)",t.fillText(i.id,56,54),t.font=`700 44px ${Yy}`,t.fillStyle="#ECF4EE",t.fillText(i.mixed?"MIXED BATCH":Ra[i.stage].key,56,106),t.textAlign="right",t.font=`600 26px ${os}`,t.fillStyle=i.flag?"#FF7A6E":"#7CF2C4",t.fillText(i.flag?"\u2691 REVIEW":"\u2713 PASS",e-30,54),t.fillStyle="rgba(236,244,238,0.7)",t.fillText(`${i.conf}% \xB7 ${i.ppm.toFixed(1)}ppm`,e-30,104),t.textAlign="left"}function iL(t,e){let n=go(),i=new _r(t,{bloom:{strength:n?.45:.6,radius:.5,threshold:.86},shadows:!0,env:!0,fov:36,exposure:1.05}),{scene:s,camera:a}=i;s.background=new Ee(un.bg),s.fog=new io(un.bg,13,36),s.environmentIntensity=.35,s.add(new oo(14674134,724748,.45));let r=new _a(16769712,2.4);r.position.set(5,10,6),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:1,far:30}),r.shadow.bias=-4e-4,r.shadow.normalBias=.02,s.add(r);let o=new _a(8188612,1.1);o.position.set(-6,5,-8),s.add(o);let l=new th(16773324,30,9,.55,.6,1.6);l.position.set(0,4.6,.6),l.target.position.set(0,.9,0),s.add(l,l.target);let c=new Oe(new oi(140,140),new cn({color:725005,roughness:.62,metalness:.25}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,s.add(c);let u=new Oe(new oi(60,60),eL());u.rotation.x=-Math.PI/2,u.position.y=.003,s.add(u);{let{ctx:k,tex:q}=Sr(256,256),Q=k.createRadialGradient(128,128,0,128,128,128);Q.addColorStop(0,"rgba(242,194,48,0.55)"),Q.addColorStop(1,"rgba(242,194,48,0)"),k.fillStyle=Q,k.fillRect(0,0,256,256);let me=new Oe(new oi(9,9),new _i({map:q,transparent:!0,depthWrite:!1,blending:Fi,opacity:.35}));me.rotation.x=-Math.PI/2,me.position.y=.006,s.add(me)}let p=new cn({color:9081999,metalness:.85,roughness:.32}),h=new cn({color:2765101,metalness:.7,roughness:.4}),f=new cn({color:un.graphite,metalness:.55,roughness:.3}),g=new cn({map:QI(),color:14267530,roughness:.78,metalness:0}),x=(k,q=3)=>new cn({color:0,emissive:k,emissiveIntensity:q,toneMapped:!1}),m=.86,d=46,v=new Oi;s.add(v);let _=(()=>{let{ctx:k,tex:q}=Sr(128,128);k.fillStyle="#121513",k.fillRect(0,0,128,128),k.fillStyle="#1d211e",k.fillRect(0,0,20,128),k.fillStyle="rgba(255,255,255,0.03)";for(let Q=0;Q<300;Q++)k.fillRect(Math.random()*128,Math.random()*128,1,1);return q.wrapS=q.wrapT=to,q.repeat.set(d/.45,1),q})(),b=new Oe(new an(d,.05,1.28),new cn({map:_,roughness:.82,metalness:.05,color:16777215}));b.position.y=m-.025,b.receiveShadow=!0,v.add(b);for(let k of[-.69,.69]){let q=new Oe(new an(d,.17,.07),h);q.position.set(0,m-.05,k),q.castShadow=q.receiveShadow=!0,v.add(q);let Q=new Oe(new an(d,.02,.09),h);Q.position.set(0,m+.04,k),v.add(Q)}{let k=new an(.07,m-.12,.07),q=new bi(k,h,48),Q=new an(.05,.05,1.3),me=new bi(Q,h,24),_e=new st,se=0;for(let re=0;re<24;re++){let ze=-d/2+1+re*1.95;for(let ct of[-.62,.62])_e.makeTranslation(ze,(m-.12)/2,ct),q.setMatrixAt(se++,_e);_e.makeTranslation(ze,.25,0),me.setMatrixAt(re,_e)}q.castShadow=!0,v.add(q,me);let Me=new Fs(.04,.04,.03,16);Me.rotateX(Math.PI/2);let Pe=new bi(Me,p,184);se=0;for(let re=0;re<92;re++){let ze=-d/2+.25+re*.5;for(let ct of[-.74,.74])_e.makeTranslation(ze,m-.06,ct),Pe.setMatrixAt(se++,_e)}v.add(Pe)}let T=16,w=2.4,y=T*w,E=KI(),D=ZI(),R=JI(),U=new Zu(new an(Rm.W+.1,.62,Rm.D+.1)),z=[],X=new Ee;for(let k=0;k<T;k++){let q=new Oi,Q=new Oe(E,g);Q.castShadow=Q.receiveShadow=!0,q.add(Q);let me=jI(k*13.7),_e=new bi(D,R,me.mats.length);me.mats.forEach((qt,$n)=>_e.setMatrixAt($n,qt)),_e.instanceColor=new xs(new Float32Array(me.mats.length*3),3);let se=new xs(new Float32Array(me.mats.length),1);_e.geometry=D.clone(),_e.geometry.setAttribute("aSpots",se),_e.castShadow=!0,_e.receiveShadow=!0,q.add(_e);let Me=Sr(256,96),Pe=new Oe(new oi(.34,.075),new cn({map:Me.tex,transparent:!0,roughness:.9}));Pe.position.set(.1,.175,Rm.D/2+.003),q.add(Pe);let re=new Gl({color:un.mint,transparent:!0,opacity:0,toneMapped:!1}),ze=new Vu(U,re);ze.position.y=.27,q.add(ze);let ct=Sr(512,136),Ut=new ku(new Hl({map:ct.tex,transparent:!0,opacity:0,depthWrite:!1}));Ut.scale.set(1.15,1.15*(136/512),1),Ut.position.y=.92,Ut.renderOrder=10,q.add(Ut),s.add(q),z.push({group:q,bananas:_e,spots:se,handOf:me.handOf,holo:ze,holoMat:re,label:Ut,labelCtx:ct.ctx,labelTex:ct.tex,plateCtx:Me.ctx,plateTex:Me.tex,k:Number.NaN,info:oc(0)})}let I=(k,q)=>{k.k=q,k.info=oc(q);let Q=k.info,me=k.bananas.count;for(let se=0;se<me;se++){let Me=Q.stage;Q.mixed&&gt(q*7+k.handOf[se]*3.3)<.35&&(Me=3);let Pe=Ra[Me];X.set(Pe.color);let re=gt(q*11+se*.37);X.offsetHSL((re-.5)*.025,0,(re-.5)*.06),X.convertSRGBToLinear(),k.bananas.instanceColor.setXYZ(se,X.r,X.g,X.b),k.spots.setX(se,Pe.spots*(.75+re*.5))}k.bananas.instanceColor.needsUpdate=!0,k.spots.needsUpdate=!0,nL(k.labelCtx,512,136,Q),k.labelTex.needsUpdate=!0,k.holoMat.color.copy(Q.flag?un.red:un.mint);let _e=k.plateCtx;_e.clearRect(0,0,256,96),_e.fillStyle="rgba(30,20,10,0.78)",_e.font=`700 46px ${os}`,_e.fillText(Q.id,12,64),k.plateTex.needsUpdate=!0},G=new Oi;s.add(G);let J=new Aa(.24,2.35,.3,4,.05);for(let k of[-1,1]){let q=new Oe(J,f);q.position.set(0,2.35/2,k),q.castShadow=!0,G.add(q);let Q=new bi(new Xl(.009,8,8),x(un.mint,2.2),14);for(let _e=0;_e<14;_e++)Q.setMatrixAt(_e,new st().makeTranslation(0,.98+_e*.075,k*.85));G.add(Q);let me=new Oe(new Aa(.5,.06,.5,2,.02),h);me.position.set(0,.03,k),G.add(me)}let O=new Oe(new Aa(.52,.34,2.34,4,.06),f);O.position.set(0,2.42,0),O.castShadow=!0,G.add(O);for(let k of[.262,-.262]){let q=new Oe(new an(.008,.02,2),x(un.gold,1.6));q.position.set(k,2.33,0),G.add(q)}{let{ctx:k,tex:q}=Sr(512,64);k.font=`700 40px ${os}`,k.fillStyle="rgba(236,244,238,0.85)",k.fillText("RIPEVISION \xB7 SCAN-01",20,46);let Q=new Oe(new oi(.9,.11),new _i({map:q,transparent:!0}));Q.position.set(.263,2.47,.35),Q.rotation.y=Math.PI/2,G.add(Q)}let ae=new Oe(new Aa(.44,.13,.95,3,.04),h);ae.position.set(0,2.19,0),G.add(ae);let W=new Oi;W.position.set(0,2.1,-.2),G.add(W);{let k=new Oe(new an(.2,.012,.26),new cn({color:998692,roughness:.5,metalness:.2}));W.add(k);let q=new Oe(new Fs(.06,.07,.08,32),new cn({color:723723,roughness:.25,metalness:.6}));q.position.y=-.045,W.add(q);let Q=new Oe(new Xl(.048,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),new ao({color:1054752,roughness:.04,metalness:.2,clearcoat:1,envMapIntensity:2.5}));Q.position.y=-.085,W.add(Q)}let te=x(un.mint,3),ie=new Oe(new hr(.074,.007,12,48),te);ie.rotation.x=Math.PI/2,ie.position.y=-.088,W.add(ie);let xe=x(16777215,0),Ne=new Oe(new Wl(.018,16),xe);Ne.rotation.x=Math.PI/2,Ne.position.set(.075,-.012,.09),W.add(Ne);let Y=new mr(15269878,0,3.5,2);Y.position.set(0,1.9,-.2),G.add(Y);let ce=new Oi;ce.position.set(0,2.1,.24),G.add(ce);{let k=new Oe(new Fs(.065,.065,.075,32,1,!0),p);k.position.y=-.045,ce.add(k);let q=new Oe(new Fs(.066,.066,.076,24,6,!0),new _i({color:2236962,wireframe:!0,transparent:!0,opacity:.6}));q.position.y=-.045,ce.add(q);let Q=new Oe(new Wl(.063,32),new cn({color:3355443,metalness:.6,roughness:.5}));Q.rotation.x=Math.PI/2,Q.position.y=-.083,ce.add(Q)}let Se=x(un.amber,2.5),De=new Oe(new hr(.07,.006,12,48),Se);De.rotation.x=Math.PI/2,De.position.y=-.005,ce.add(De);let ve=x(un.mint,3),He=new Oe(new Fs(.05,.05,.12,24),ve);He.position.set(0,2.65,.95),G.add(He);let Xe=new mr(8188612,.6,3,2);Xe.position.set(0,2.75,.95),G.add(Xe);let Le=$I(),Ze=new Oe(new oi(1.26,1.18),Le);Ze.rotation.y=Math.PI/2,Ze.position.set(0,m+1.18/2+.02,0),G.add(Ze);let lt=x(un.mint,6),Je=new Oe(new an(.01,.01,1.26),lt);G.add(Je);let Nt=n?160:280,Dt=new Ct,rn=new Float32Array(Nt*3),wt=new Float32Array(Nt),ci=Array.from({length:Nt},(k,q)=>[gt(q*1.1),gt(q*2.3),gt(q*3.7)]);Dt.setAttribute("position",new Xt(rn,3)),Dt.setAttribute("aA",new Xt(wt,1));let zt=vT(new Ee("#FFA24C"),3.2),Kn=new zs(Dt,zt);Kn.frustumCulled=!1,s.add(Kn);let Hn=new C(2.9,3.85,-2.6),jn=new xa([new C(0,2.6,0),new C(.4,3.3,-.4),new C(1.4,3.9,-1.3),Hn.clone().add(new C(-1.25,-.2,.2))]),P=jn.getSpacedPoints(256),kn=n?180:320,St=new Ct,Mt=new Float32Array(kn*3),pe=new Float32Array(kn);St.setAttribute("position",new Xt(Mt,3)),St.setAttribute("aA",new Xt(pe,1));let tn=vT(un.mint.clone(),2.4),Be=new zs(St,tn);Be.frustumCulled=!1,s.add(Be);let Ge=new Oe(new Ku(jn,80,.006,6,!1),new _i({color:un.mint,transparent:!0,opacity:.25,toneMapped:!1,blending:Fi,depthWrite:!1}));s.add(Ge);let A=Sr(1024,600),S=new Oe(new oi(2.7,2.7*(600/1024)),new _i({map:A.tex,transparent:!0,toneMapped:!1,depthWrite:!1,side:zi}));S.position.copy(Hn),S.lookAt(new C(7.5,4,5.5)),s.add(S);let F=S.material;{let k=new cn({map:g.map,color:8019781,roughness:.9}),q=new bi(E,k,160),Q=new st,me=new C(1.15,1.15,1.15),_e=new Zn,se=new C,Me=0;for(let re of[-8.5,-11.5])for(let ze=0;ze<14;ze++){let ct=-22+ze*3.4+(re<-10?1.2:0),Ut=2+Math.floor(gt(ze*3+re)*4);for(let qt=0;qt<Ut;qt++)for(let $n=0;$n<2&&!(Me>=160);$n++)se.set(ct+$n*1.06,qt*.4*1.15,re+(gt(ze+qt*7+$n)-.5)*.08),_e.setFromAxisAngle(new C(0,1,0),(gt(ze*9+qt+$n)-.5)*.06),Q.compose(se,_e,me),q.setMatrixAt(Me++,Q)}q.count=Me,q.castShadow=!1,q.receiveShadow=!0,s.add(q);let Pe=x(16773590,2.2);for(let re=0;re<8;re++){let ze=new Oe(new an(2.4,.04,.12),Pe);ze.position.set(-16+re*4.6,8,-1.5+re%2*3),s.add(ze)}}let oe=new Am([{p:0,pos:[-7.8,3.4,8.6],tgt:[.6,1.25,0]},{p:.16,pos:[-4.2,2.3,4.9],tgt:[0,1.45,0]},{p:.3,pos:[2.1,1.3,3],tgt:[-.1,1.75,-.05]},{p:.47,pos:[3.9,2.1,3.1],tgt:[1.9,1.15,0]},{p:.64,pos:[-1.35,1.5,-2.35],tgt:[0,1.75,.15]},{p:.82,pos:[7.2,4.4,5.6],tgt:[1.9,2.9,-1.6]},{p:1,pos:[10.5,8.5,10.5],tgt:[1.6,1.3,-.4]}]),ee=new C,le=new C,he=new C,K=-1,j=0,ue=0,N=[],$=-1,Z=1240;return i.onFrame=({t:k,dt:q,p:Q,pointer:me})=>{let _e=vo(Q,.12,.2,.34,.4),se=vo(Q,.34,.42,.52,.58),Me=vo(Q,.53,.6,.7,.76),Pe=vo(Q,.71,.78,.92,.98),re=3.1+k*.22+Q*30;_.offset.x=-(re/.45)%1;let ze=null,ct=99;for(let je=0;je<T;je++){let Qt=z[je],Ms=je*w+re,Vi=Math.floor(Ms/y),xn=Ms-Vi*y-y/2,M=Vi*T+T/2-je;M!==Qt.k&&I(Qt,M);let L=ki((y/2-Math.abs(xn))/1.6);Qt.group.position.set(xn,m,0),Qt.group.scale.setScalar(Math.max(.001,L)),Math.abs(xn)<Math.abs(ct)&&(ct=xn,ze=Qt);let V=1-ki(Math.abs(xn)/.55),B=ki((xn-.7)/.6)*(1-ki((xn-6.5)/2.5)),H=Math.max(V*.9,B);Qt.holoMat.opacity=H*(.55+.45*Math.sin(k*8+je)*V+.2),Qt.holoMat.color.copy(V>B?un.mint:Qt.info.flag?un.red:un.mint),Qt.holo.visible=H>.01;let fe=Qt.label.material;fe.opacity=B*(.85+se*.15),Qt.label.visible=fe.opacity>.01,Qt.label.position.y=.92+(1-B)*.2+Math.sin(k*1.6+je)*.015}let Ut=ze?1-ki(Math.abs(ct)/.7):0,qt=ze==null?void 0:ze.info,$n=!!(qt!=null&&qt.flag)&&ct>0&&ct<2.5;Le.uniforms.uTime.value=k,Le.uniforms.uI.value=.22+Ut*.55+_e*.25,Le.uniforms.uColor.value.copy(un.mint),Je.position.set(Math.sin(k*2.4)*.28*Ut,m+.02+Ut*.33,0),lt.emissiveIntensity=1.5+Ut*3.5;let wh=Math.exp(-Math.pow(ct/.06,2));xe.emissiveIntensity=wh*12+_e*Math.max(0,Math.sin(k*9))*4,Y.intensity=wh*6,te.emissiveIntensity=2+Ut*3+_e*3,Se.emissiveIntensity=1.5+Me*5+Ut*(qt?qt.ppm:0)*.8;let hc=$n?un.red:un.mint;ve.emissive.copy(hc),ve.emissiveIntensity=$n?3+Math.max(0,Math.sin(k*10))*6:2.5,Xe.color.copy(hc),Xe.intensity=$n?1.5+Math.sin(k*10):.5;let Ah=br(Ut*(qt?.25+qt.ppm/4:0)+Me*.9,0,1.4);zt.uniforms.uI.value=Ah;let cs=he.set(ct*.4,m+.33,0);for(let je=0;je<Nt;je++){let[Qt,Ms,Vi]=ci[je],xn=(Qt+k*(.18+Vi*.2))%1,M=Ms*Math.PI*2+k*(.6+Vi)+xn*5,L=(1-xn)*(.28+Vi*.2),V=wa(cs.y,2,Math.pow(xn,.9)),B=wa(cs.z+(Ms-.5)*.4,.24,xn*xn);rn[je*3]=wa(cs.x+(Qt-.5)*.6,0,xn*xn)+Math.cos(M)*L*.3,rn[je*3+1]=V,rn[je*3+2]=B+Math.sin(M)*L*.3,wt[je]=Math.sin(xn*Math.PI)*.8}Dt.attributes.position.needsUpdate=!0,Dt.attributes.aA.needsUpdate=!0;let us=Math.floor(re/w),wr=Z+us,fc=[],Ca=0,dc=0;for(let je=9;je>=0;je--){let Qt=oc(us-je);fc.push(Qt)}for(let je=0;je<40;je++){let Qt=oc(us-je);Qt.flag&&Ca++,dc+=[22,55,86,97][Qt.stage]}let Rh=Math.exp(-Math.pow(re%w/.5,2)),Ar=.35+Pe*1.1+Rh*.6;tn.uniforms.uI.value=Ar;for(let je=0;je<kn;je++){let Ms=(gt(je*7.31)+k*(.16+gt(je*2.2)*.1)*(1+Pe))%1,Vi=P[Math.floor(Ms*255)];Mt[je*3]=Vi.x+(gt(je*5.5)-.5)*.08,Mt[je*3+1]=Vi.y+(gt(je*6.6)-.5)*.08,Mt[je*3+2]=Vi.z+(gt(je*8.8)-.5)*.08,pe[je]=Math.sin(Ms*Math.PI)*(.5+gt(je)*.5)}if(St.attributes.position.needsUpdate=!0,St.attributes.aA.needsUpdate=!0,Ge.material.opacity=.12+Pe*.35,F.opacity=.55+Pe*.45,S.position.y=Hn.y+Math.sin(k*.8)*.05,us!==$){for(let je=$<0?us-30:$+1;je<=us;je++)N.push(oc(je).ppm);for(;N.length>32;)N.shift();$=us}(wr!==K||k-ue>.5)&&(ue=k,tL(A.ctx,1024,600,{scanned:wr,flagged:Ca,avgRipe:dc/40,ppm:qt?qt.ppm*(.6+Ut*.4):.4,history:N,recent:fc,blink:Math.floor(k*2)%2===0}),A.tex.needsUpdate=!0,K=wr),e&&k-j>.15&&(j=k,e({scanned:wr,flagged:Ca,ppm:qt?qt.ppm:0,current:Ut>.3&&qt?qt:null})),oe.sample(Q,ee,le);let pc=a.aspect;pc<1.1&&(he.subVectors(ee,le).multiplyScalar(1+(1.1-pc)*1.7),le.y-=(1.1-pc)*.6,ee.copy(le).add(he));let mc=1-ki((Q-.05)/.2)*.6;ee.x+=me.x*.35*mc,ee.y+=-me.y*.18*mc,ee.y+=Math.sin(k*.4)*.03,a.position.copy(ee),a.lookAt(le)},{setProgress:k=>i.setProgress(k),snap:k=>i.snap(k),dispose:()=>i.dispose()}}var un,Ra,Rm,$I,vT,eL,Jy=fn(()=>{"use strict";li();Zy();gT();xo();un={bg:461320,mint:new Ee("#7CF2C4"),gold:new Ee("#F2C230"),amber:new Ee("#FF9F43"),red:new Ee("#FF5A4E"),graphite:1712156},Ra=[{key:"UNRIPE",label:"Unripe",color:"#7DB043",ppm:.35,spots:0},{key:"SEMI-RIPE",label:"Semi-ripe",color:"#C6C83A",ppm:.95,spots:0},{key:"RIPE",label:"Ripe",color:"#F4C430",ppm:1.8,spots:.18},{key:"OVERRIPE",label:"Overripe",color:"#C99528",ppm:3.7,spots:.95}];Rm={W:.9,D:.62,H:.34};$I=()=>new Bt({transparent:!0,depthWrite:!1,blending:Fi,side:zi,uniforms:{uTime:{value:0},uI:{value:.4},uColor:{value:un.mint.clone()}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",fragmentShader:`varying vec2 vUv; uniform float uTime; uniform float uI; uniform vec3 uColor;
      void main(){
        float edge = smoothstep(0.0,0.12,vUv.x)*smoothstep(1.0,0.88,vUv.x);
        float top = pow(vUv.y, 1.6);
        float lines = 0.65 + 0.35*sin(vUv.y*140.0 - uTime*9.0);
        float sweep = exp(-pow((fract(uTime*0.55)-(1.0-vUv.y))*7.0,2.0));
        float a = (0.08 + 0.55*top + sweep*0.9) * edge * lines * uI;
        gl_FragColor = vec4(uColor * a * 1.6, a);
      }`}),vT=(t,e)=>new Bt({transparent:!0,depthWrite:!1,blending:Fi,uniforms:{uColor:{value:t},uSize:{value:e},uI:{value:1},uPR:{value:Math.min(devicePixelRatio,1.75)}},vertexShader:`attribute float aA; varying float vA; uniform float uSize; uniform float uPR;
      void main(){ vA=aA; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize = uSize*uPR*(8.0/-mv.z); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; uniform vec3 uColor; uniform float uI;
      void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d)*vA*uI; gl_FragColor=vec4(uColor*a*2.0,a); }`}),eL=()=>new Bt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Ee("#9fd8b8")}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform vec3 uColor;
      float line(float x, float w){ float d=abs(fract(x-0.5)-0.5)/fwidth(x); return 1.0-min(d/w,1.0); }
      void main(){
        float g = max(line(vW.x,1.0), line(vW.z,1.0))*0.55 + max(line(vW.x*0.25,1.2), line(vW.z*0.25,1.2))*0.6;
        float fade = 1.0 - smoothstep(3.0, 20.0, length(vW.xz - vec2(0.0,0.0)));
        float a = g*fade*0.09;
        gl_FragColor = vec4(uColor, a);
      }`})});var CT={};Im(CT,{createSurvey3D:()=>lL});function oL(t,e,n,i){let s=Math.floor(n/(Ss*Ss)),a=n%(Ss*Ss),r=a%Ss,o=Math.floor(a/Ss),l=(t-(e-1)/2)*i,c=(Ss-1)/2;return new C(l+(r-c)*Th,.15+s*Th,(o-c)*Th)}function lL(t,e,n,i){let s=go();Ss=s?2:3;let a=new _r(t,{bloom:{strength:.35,radius:.35,threshold:.88},env:!0,fov:34,exposure:1.05});a.damping=3.4;let{scene:r,camera:o}=a;r.background=new Ee(461320),r.fog=new io(461320,9,26),r.environmentIntensity=.5,r.add(new oo(15332074,658955,.7));let l=new _a(16773334,2.2);l.position.set(4,8,6),r.add(l);let c=new _a(8188612,1.4);c.position.set(-5,3,-6),r.add(c);let u=new Bt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime;
      void main(){
        float r = length(vW.xz);
        float rings = smoothstep(0.035, 0.0, abs(fract(r*1.25 - uTime*0.05)-0.5)-0.47);
        float gx = smoothstep(0.02,0.0, abs(fract(vW.x/0.3)-0.5)-0.48);
        float gz = smoothstep(0.02,0.0, abs(fract(vW.z/0.3)-0.5)-0.48);
        float fade = 1.0 - smoothstep(1.0, 9.0, r);
        vec3 col = mix(vec3(0.49,0.95,0.77), vec3(0.95,0.76,0.19), 0.3);
        float a = (rings*0.035 + max(gx,gz)*0.012)*fade + (1.0-smoothstep(0.0,5.0,r))*0.006;
        gl_FragColor = vec4(col, a);
      }`}),p=new Oe(new oi(30,30),u);p.rotation.x=-Math.PI/2,r.add(p);let h=new Aa(.25,.25,.25,3,.05),f=new ao({roughness:.28,metalness:.05,clearcoat:.6,clearcoatRoughness:.3}),g=new bi(h,f,n);g.instanceColor=new xs(new Float32Array(n*3),3),r.add(g);let x=s?200:420,m=new Ct,d=new Float32Array(x*3);for(let O=0;O<x;O++)d[O*3]=(gt(O)-.5)*18,d[O*3+1]=gt(O*2.1)*6,d[O*3+2]=(gt(O*3.3)-.5)*14;m.setAttribute("position",new Xt(d,3));let v=new zs(m,new Vl({color:10480072,size:.025,transparent:!0,opacity:.45,depthWrite:!1}));r.add(v);let _=s?.82:1.25,T=((Math.max(...e.map(O=>O.options.length))-1)*_+Ss*Th)/2+.35,w=e.map(O=>{let ae=[],W=[],te=[];if(!O.assign){for(let Y=0;Y<n;Y++){let ce=1-Y/(n-1)*2,Se=Math.sqrt(1-ce*ce),De=Y*2.39996323;ae.push(new C(Math.cos(De)*Se*1.35,1.75+ce*1.35,Math.sin(De)*Se*1.35)),W.push(new Ee(Y%5===0?"#F4C430":"#7CF2C4").convertSRGBToLinear())}return{pos:ae,col:W,colTops:te,nCols:0}}let ie=O.options.length,xe=new Array(ie).fill(0);for(let Ne=0;Ne<n;Ne++){let Y=O.assign[Ne];if(Y<0){ae.push(new C((gt(Ne)-.5)*10,-2,-6)),W.push(new Ee("#333"));continue}ae.push(oL(Y,ie,xe[Y]++,_)),W.push(new Ee(O.options[Y].color).convertSRGBToLinear())}for(let Ne=0;Ne<ie;Ne++){let Y=Math.ceil(xe[Ne]/(Ss*Ss));te.push(new C((Ne-(ie-1)/2)*_,.15+Y*Th+.2,.45))}return{pos:ae,col:W,colTops:te,nCols:ie}}),y=e.length,E=new st,D=new Zn,R=new xi,U=new C,z=new C,X=new Ee,I=new st,G=new C,J=new C;return a.onFrame=({t:O,p:ae,pointer:W})=>{u.uniforms.uTime.value=O,v.rotation.y=O*.01;let te=o.aspect>1.25?Math.min(2.2,(o.aspect-1.25)*2.2+1.1):0;p.position.x=te;let ie=ae*(y-1),xe=Math.min(y-2,Math.floor(ie)),Ne=ie-xe,Y=w[xe],ce=w[xe+1],Se=O*.18;I.makeRotationY(Se);for(let Xe=0;Xe<n;Xe++){let Le=gt(Xe*1.913)*.35,Ze=ki((Ne-.22-Le*.5)/.42),lt=G.copy(Y.pos[Xe]);e[xe].assign||lt.sub(U.set(0,1.75,0)).applyMatrix4(I).add(U.set(0,1.75,0));let Je=ce.pos[Xe],Nt=wa(lt.x,Je.x,Ze),Dt=wa(lt.z,Je.z,Ze),rn=Math.sin(Ze*Math.PI)*(.6+gt(Xe*4.1)*.9),wt=wa(lt.y,Je.y,Ze)+rn,ci=e[Ze<.5?xe:xe+1].assign?Math.sin(O*1.2+Xe)*.006:Math.sin(O*.8+Xe*.7)*.05;R.set(Ze*Math.PI*(gt(Xe*2.7)>.5?2:-2),Ze*Math.PI*2*(gt(Xe*5.3)-.5),0),D.setFromEuler(R);let zt=1-Math.sin(Ze*Math.PI)*.25;E.compose(U.set(Nt+te,wt+ci,Dt),D,z.set(zt,zt,zt)),g.setMatrixAt(Xe,E),X.copy(Y.col[Xe]).lerp(ce.col[Xe],Ze),g.instanceColor.setXYZ(Xe,X.r,X.g,X.b)}g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0;let De=Math.sin(O*.12)*.12+(ae-.5)*(o.aspect<1?.12:.5)+W.x*.1,ve=Math.tan(pm.degToRad(o.fov/2))*o.aspect,He=Math.max(8.2,T/ve)+(e[Math.round(ie)].assign?0:-.4);o.position.set(Math.sin(De)*He,2.7-W.y*.25,Math.cos(De)*He),o.lookAt(te*.35,o.aspect<1?1.7:1.15,0),o.updateMatrixWorld();for(let Xe=0;Xe<y;Xe++){let Le=Math.abs(ie-Xe),Ze=1-ki((Le-.12)/.18),Je=w[Xe].colTops.map(Nt=>(J.copy(Nt).setX(Nt.x+te).project(o),{x:(J.x*.5+.5)*100,y:(-J.y*.5+.5)*100}));i(Xe,br(Ze),Je)}},{setProgress:O=>a.setProgress(O),snap:O=>a.snap(O),dispose:()=>a.dispose()}}var Th,Ss,NT=fn(()=>{"use strict";li();Zy();xo();Th=.3,Ss=3});function LT(t){if(location.protocol!=="file:")try{if(!_o){let e=window.AudioContext||window.webkitAudioContext;_o=new e,Tr=_o.createAnalyser(),Tr.fftSize=256,Tr.smoothingTimeConstant=.8,Tr.connect(_o.destination),Nm=new Uint8Array(new ArrayBuffer(Tr.frequencyBinCount))}_o.state==="suspended"&&_o.resume(),IT.has(t)||(_o.createMediaElementSource(t).connect(Tr),IT.add(t))}catch{}}function UT(t){t&&bo&&bo!==t&&bo.pause(),bo=t,Ky.forEach(e=>e(bo))}function PT(t){return Ky.add(t),()=>Ky.delete(t)}function OT(t){if(!Tr||!Nm||!bo||bo.paused)return t[0]=t[1]=t[2]=t[3]=0,t;Tr.getByteFrequencyData(Nm);let e=(n,i)=>{let s=0;for(let a=n;a<i;a++)s+=Nm[a];return s/((i-n)*255)};return t[0]=e(1,6),t[1]=e(6,28),t[2]=e(28,80),t[3]=e(1,80),t}var _o,Tr,Nm,IT,bo,Ky,jy=fn(()=>{"use strict";_o=null,Tr=null,Nm=null,IT=new WeakSet,bo=null,Ky=new Set});var BT={};Im(BT,{createOrb:()=>mL});function mL(t){let e=go(),n=new _r(t,{bloom:{strength:.9,radius:.7,threshold:.1},fov:40}),{scene:i,camera:s}=n;i.background=new Ee(461320),s.position.set(0,0,6.2);let a=e?9e3:18e3,r=new Float32Array(a*3),o=new Float32Array(a);for(let m=0;m<a;m++){let d=1-m/(a-1)*2,v=Math.sqrt(1-d*d),_=m*2.39996323;r[m*3]=Math.cos(_)*v,r[m*3+1]=d,r[m*3+2]=Math.sin(_)*v,o[m]=gt(m)}let l=new Ct;l.setAttribute("position",new Xt(r,3)),l.setAttribute("aSeed",new Xt(o,1));let c={uTime:{value:0},uBass:{value:0},uMid:{value:0},uHigh:{value:0},uPR:{value:Math.min(devicePixelRatio,1.75)}},u=new Bt({uniforms:c,transparent:!0,depthWrite:!1,blending:Fi,vertexShader:pL+`
      attribute float aSeed; uniform float uTime, uBass, uMid, uHigh, uPR; varying float vGlow; varying float vMix;
      void main(){
        vec3 p = position;
        float n = snoise(p*1.6 + vec3(0.0, uTime*0.25, 0.0));
        float n2 = snoise(p*4.0 + uTime*0.6);
        float amp = 0.12 + uBass*0.55 + uMid*0.25;
        vec3 d = p * (1.55 + n*amp + n2*(0.03 + uHigh*0.25));
        vGlow = 0.35 + smoothstep(-0.4, 0.9, n)*0.65;
        vMix = smoothstep(-0.6, 0.8, n2 + p.y*0.4);
        vec4 mv = modelViewMatrix*vec4(d,1.0);
        gl_PointSize = (1.1 + aSeed*1.6 + uBass*2.0) * uPR * (5.0 / -mv.z);
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`varying float vGlow; varying float vMix; uniform float uBass;
      void main(){
        float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d);
        vec3 mint = vec3(0.49,0.95,0.77); vec3 gold = vec3(0.95,0.76,0.19);
        vec3 c = mix(mint, gold, vMix);
        gl_FragColor = vec4(c*a*vGlow*(0.55+uBass*0.8), a*vGlow);
      }`}),p=new zs(l,u);i.add(p);let h=new _i({color:8188612,transparent:!0,opacity:.08,blending:Fi,depthWrite:!1}),f=[];for(let m=0;m<3;m++){let d=new Oe(new hr(1.95+m*.16,.004,8,160),h);d.rotation.set(1.15+(m-1)*.3,m*.5,0),f.push(d),i.add(d)}let g=[0,0,0,0],x=[0,0,0];return n.onFrame=({t:m,dt:d,pointer:v})=>{OT(g);let _=1-Math.exp(-10*d);x[0]+=(g[0]-x[0])*_,x[1]+=(g[1]-x[1])*_,x[2]+=(g[2]-x[2])*_,c.uTime.value=m,c.uBass.value=x[0],c.uMid.value=x[1],c.uHigh.value=x[2],p.rotation.y=m*.08+v.x*.3,p.rotation.x=Math.sin(m*.1)*.2+v.y*.2,f.forEach((b,T)=>{b.rotation.z=m*(.05+T*.03)*(T%2?-1:1),b.scale.setScalar(1+x[0]*.08*(T+1))}),h.opacity=.06+x[2]*.3},{dispose:()=>n.dispose()}}var pL,zT=fn(()=>{"use strict";li();xo();jy();pL=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`});var ZT=vt(Wi(),1),JT=vt(X1(),1);var vu=vt(Wi(),1);var Q1=vt(Wi(),1);var vi=vt(Wi(),1);function ld(t,e){let n=(0,vi.useRef)(e);n.current=e,(0,vi.useEffect)(()=>{let i=t.current;if(!i)return;let s=0,a=()=>{s=0;let o=i.getBoundingClientRect(),l=o.height-window.innerHeight,c=l>0?-o.top/l:0;n.current(Math.max(0,Math.min(1,c)))},r=()=>{s||(s=requestAnimationFrame(a))};return window.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r),a(),()=>{window.removeEventListener("scroll",r),window.removeEventListener("resize",r),cancelAnimationFrame(s)}},[t])}function vn(){let t=(0,vi.useRef)(null);return(0,vi.useEffect)(()=>{let e=t.current;if(!e)return;let n=Array.from(e.querySelectorAll("[data-reveal]"));e.hasAttribute("data-reveal")&&n.push(e);let i=new IntersectionObserver(s=>{s.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),i.unobserve(a.target))})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});return n.forEach(s=>i.observe(s)),()=>i.disconnect()},[]),t}function q1(t=.25){let e=(0,vi.useRef)(null),[n,i]=(0,vi.useState)(!1);return(0,vi.useEffect)(()=>{let s=e.current;if(!s)return;let a=new IntersectionObserver(([r])=>{r.isIntersecting&&(i(!0),a.disconnect())},{threshold:t});return a.observe(s),()=>a.disconnect()},[t]),[e,n]}function yv(t=8){let e=(0,vi.useRef)(null);return(0,vi.useEffect)(()=>{let n=e.current;if(!n||matchMedia("(pointer: coarse)").matches)return;let i=a=>{let r=n.getBoundingClientRect(),o=(a.clientX-r.left)/r.width,l=(a.clientY-r.top)/r.height;n.style.setProperty("--ry",((o-.5)*t*2).toFixed(2)+"deg"),n.style.setProperty("--rx",((.5-l)*t*2).toFixed(2)+"deg"),n.style.setProperty("--mx",(o*100).toFixed(1)+"%"),n.style.setProperty("--my",(l*100).toFixed(1)+"%")},s=()=>{n.style.setProperty("--ry","0deg"),n.style.setProperty("--rx","0deg")};return n.addEventListener("pointermove",i),n.addEventListener("pointerleave",s),()=>{n.removeEventListener("pointermove",i),n.removeEventListener("pointerleave",s)}},[t]),e}function xv(t="--sp"){let e=(0,vi.useRef)(null);return(0,vi.useEffect)(()=>{let n=e.current;if(!n)return;let i=0,s=()=>{i=0;let r=n.getBoundingClientRect(),o=window.innerHeight,l=(o-r.top)/(o+r.height);n.style.setProperty(t,Math.max(0,Math.min(1,l)).toFixed(4))},a=()=>{i||(i=requestAnimationFrame(s))};return window.addEventListener("scroll",a,{passive:!0}),s(),()=>{window.removeEventListener("scroll",a),cancelAnimationFrame(i)}},[t]),e}var ke=vt(jt(),1),Q2=[{q:"What does RipeVision inspect?",a:"Banana bunches, using camera images and AI-based ripeness classification, alongside ethylene presence as an additional box-level signal."},{q:"Does it replace quality teams?",a:"No. The goal is repeatable information and flags on boxes that may need attention. People remain responsible for inspection, handling and final decisions."},{q:"What happens when a box is flagged?",a:"Staff can review ripeness outliers and elevated readings, then take appropriate steps under their own operating procedures."},{q:"Is RipeVision commercially deployed?",a:"No. RipeVision is a research project and working prototype, not a commercial product. The survey figures on this page are descriptive summaries of 58 responses \u2014 not proof of product performance or a market estimate. Commercial claims will follow representative validation testing."}];function K1(){let t=vn(),[e,n]=(0,Q1.useState)(0);return(0,ke.jsx)("section",{className:"section faq",id:"faq",children:(0,ke.jsxs)("div",{className:"wrap faq-wrap",ref:t,children:[(0,ke.jsxs)("div",{children:[(0,ke.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"FAQ"}),(0,ke.jsx)("h2",{className:"display","data-reveal":!0,children:"Clear answers."})]}),(0,ke.jsx)("div",{className:"faq-list","data-reveal":!0,children:Q2.map((i,s)=>(0,ke.jsxs)("div",{className:"faq-item"+(e===s?" open":""),children:[(0,ke.jsxs)("button",{type:"button","aria-expanded":e===s,onClick:()=>n(e===s?null:s),children:[(0,ke.jsx)("span",{children:i.q}),(0,ke.jsx)("i",{"aria-hidden":"true"})]}),(0,ke.jsx)("div",{className:"faq-a",children:(0,ke.jsx)("div",{children:(0,ke.jsx)("p",{children:i.a})})})]},i.q))})]})})}function j1(){let t=vn();return(0,ke.jsxs)("section",{className:"section contact",id:"contact",children:[(0,ke.jsx)("div",{className:"contact-glow","aria-hidden":"true"}),(0,ke.jsxs)("div",{className:"wrap",ref:t,children:[(0,ke.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Next step"}),(0,ke.jsxs)("h2",{className:"display contact-h","data-reveal":!0,children:["We\u2019d like your view ",(0,ke.jsx)("em",{children:"before we test further."})]}),(0,ke.jsx)("p",{className:"lede","data-reveal":!0,children:"If you\u2019re part of the banana supply chain \u2014 import, export, ripening, warehousing or quality \u2014 tell us what a flagged box should actually change for you, whether a field evaluation on a real receiving line would be meaningful, or which questions the research should answer first."}),(0,ke.jsxs)("div",{className:"contact-row","data-reveal":!0,children:[(0,ke.jsxs)("a",{className:"btn btn-primary",href:"mailto:ripevision.tkhp@gmail.com?subject=RipeVision%20feedback",children:[(0,ke.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,ke.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),(0,ke.jsx)("path",{d:"m3 7 9 6 9-6"})]}),"Share feedback"]}),(0,ke.jsx)("a",{className:"btn btn-ghost",href:"mailto:ripevision.tkhp@gmail.com",children:"ripevision.tkhp@gmail.com"}),(0,ke.jsxs)("a",{className:"btn btn-ghost",href:"https://www.instagram.com/_ripevision",target:"_blank",rel:"noreferrer",children:[(0,ke.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,ke.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),(0,ke.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,ke.jsx)("circle",{cx:"17.3",cy:"6.7",r:"0.6"})]}),"@_ripevision"]})]})]})]})}function $1(){return(0,ke.jsx)("footer",{className:"footer",children:(0,ke.jsxs)("div",{className:"wrap footer-in",children:[(0,ke.jsxs)("span",{className:"brand",children:[(0,ke.jsx)(_v,{}),(0,ke.jsxs)("span",{children:["Ripe",(0,ke.jsx)("b",{children:"Vision"})]})]}),(0,ke.jsx)("span",{className:"mono muted",children:"Detect. Decide. Act."}),(0,ke.jsxs)("span",{className:"muted",children:["\xA9 ",new Date().getFullYear()," RipeVision \xB7 Research & field insights"]})]})})}function _v(){return(0,ke.jsxs)("svg",{className:"brand-mark",viewBox:"0 0 32 32","aria-hidden":"true",children:[(0,ke.jsx)("defs",{children:(0,ke.jsxs)("linearGradient",{id:"lg",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,ke.jsx)("stop",{offset:"0",stopColor:"#7CF2C4"}),(0,ke.jsx)("stop",{offset:"1",stopColor:"#F2C230"})]})}),(0,ke.jsx)("rect",{x:"1.5",y:"1.5",width:"29",height:"29",rx:"9",fill:"none",stroke:"url(#lg)",strokeWidth:"1.5"}),(0,ke.jsx)("path",{d:"M8 19c3.5 5 12 5 16-3-2.6 2.2-8.4 3.4-12.6-1.6",fill:"none",stroke:"#F2C230",strokeWidth:"2.2",strokeLinecap:"round"}),(0,ke.jsx)("circle",{cx:"21",cy:"10.5",r:"2.2",fill:"#7CF2C4"})]})}var yi=vt(jt(),1),eM=[["#how","How it works"],["#problem","Problem"],["#survey","Survey"],["#interviews","Interviews"],["#prototype","Prototype"],["#market","Market"],["#faq","FAQ"]];function tM(){let[t,e]=(0,vu.useState)(!1),[n,i]=(0,vu.useState)("");return(0,vu.useEffect)(()=>{let s=0,a=document.querySelector(".progress"),r=()=>{s||(s=requestAnimationFrame(()=>{s=0;let o=window.scrollY;e(o>40);let l=document.documentElement.scrollHeight-innerHeight;a==null||a.style.setProperty("--sp",String(l>0?o/l:0));let c="";for(let[u]of eM){let p=document.querySelector(u==="#how"?"#top":u);p&&p.getBoundingClientRect().top<innerHeight*.45&&(c=u)}i(c)}))};return window.addEventListener("scroll",r,{passive:!0}),r(),()=>window.removeEventListener("scroll",r)},[]),(0,yi.jsxs)(yi.Fragment,{children:[(0,yi.jsx)("div",{className:"progress","aria-hidden":"true"}),(0,yi.jsxs)("header",{className:"nav"+(t?" scrolled":""),children:[(0,yi.jsxs)("a",{className:"brand",href:"#top","aria-label":"RipeVision home",children:[(0,yi.jsx)(_v,{}),(0,yi.jsxs)("span",{children:["Ripe",(0,yi.jsx)("b",{children:"Vision"})]})]}),(0,yi.jsx)("nav",{className:"nav-links","aria-label":"Sections",children:eM.map(([s,a])=>(0,yi.jsx)("a",{href:s,className:n===s?"active":"",children:a},s))}),(0,yi.jsx)("a",{className:"btn btn-primary nav-cta",href:"#contact",children:"Get in touch"})]})]})}var Gi=vt(Wi(),1);xo();Jy();var Qe=vt(jt(),1),Cm=[{n:"01",k:"Capture",h:"Every crate, photographed in motion.",p:"An ESP32-CAM on the gantry images each crate as the belt carries it through the inspection arch.",w:[.13,.19,.3,.36]},{n:"02",k:"Assess",h:"The model reads skin, not guesswork.",p:"Computer vision classifies each bunch as unripe, semi-ripe, ripe or overripe \u2014 and surfaces crates that don\u2019t match the batch.",w:[.36,.42,.52,.57]},{n:"03",k:"Sense",h:"A second signal: ethylene.",p:"Ripening fruit releases ethylene gas. A sensor in the scan head measures it as box-level context \u2014 not proof on its own.",w:[.56,.61,.7,.75]},{n:"04",k:"Flag & send",h:"At-risk crates get flagged. Data goes live.",p:"Crates that cross configured thresholds are flagged for a human look, and every reading streams to the analytics dashboard.",w:[.74,.79,.91,.96]}];function xT(){let t=(0,Gi.useRef)(null),e=(0,Gi.useRef)(null),n=(0,Gi.useRef)(null),i=(0,Gi.useRef)([]),s=(0,Gi.useRef)(null),a=(0,Gi.useRef)(null),r=(0,Gi.useRef)(null),[o]=(0,Gi.useState)(()=>rc()),[l,c]=(0,Gi.useState)(!1);return(0,Gi.useEffect)(()=>{if(!o||!e.current)return;let u=!1,p=e.current,h=f=>{let g=a.current;if(!g)return;let x=(d,v)=>{let _=g.querySelector(`[data-k="${d}"]`);_&&_.textContent!==v&&(_.textContent=v)};x("scanned",String(f.scanned).padStart(4,"0")),x("flagged",String(f.flagged).padStart(2,"0")),x("ppm",f.ppm.toFixed(2));let m=f.current;x("cur",m?`${m.id} \xB7 ${m.mixed?"MIXED":Ra[m.stage].key}`:"AWAITING CRATE"),g.dataset.flag=m!=null&&m.flag?"1":"0"};return Promise.resolve().then(()=>(Jy(),yT)).then(({createFactory:f})=>{if(u)return;let g=f(p,h);r.current=g;let x=t.current;if(x){let m=x.getBoundingClientRect(),d=m.height-window.innerHeight;g.snap(d>0?Math.max(0,Math.min(1,-m.top/d)):0)}requestAnimationFrame(()=>c(!0))}),()=>{var f;u=!0,(f=r.current)==null||f.dispose(),r.current=null}},[o]),ld(t,u=>{var g;(g=r.current)==null||g.setProgress(u);let p=n.current;if(p){let x=1-Math.min(1,Math.max(0,(u-.04)/.08));p.style.opacity=String(x),p.style.transform=`translate3d(0, ${(-u*260).toFixed(1)}px, 0)`,p.style.pointerEvents=x<.2?"none":"auto"}Cm.forEach((x,m)=>{let d=i.current[m];if(!d)return;let[v,_,b,T]=x.w,w=vo(u,v,_,b,T),y=Math.min(1,Math.max(0,(u-v)/(_-v))),E=Math.min(1,Math.max(0,(u-b)/(T-b)));d.style.opacity=w.toFixed(3),d.style.transform=`translate3d(0, ${((1-y)*40-E*40).toFixed(1)}px, 0)`,d.style.visibility=w<.005?"hidden":"visible"});let h=s.current;if(h){h.style.setProperty("--p",u.toFixed(4));let x=Cm.findIndex(m=>u>=m.w[0]&&u<m.w[3]);h.dataset.active=String(x)}let f=a.current;f&&(f.style.opacity=String(Math.min(1,Math.max(0,(u-.1)/.06))*(1-Math.max(0,(u-.95)/.05))))}),(0,Qe.jsxs)("section",{className:"hero-track",id:"top",ref:t,"aria-label":"How RipeVision inspects a crate",children:[(0,Qe.jsx)("div",{id:"how",className:"hero-anchor","aria-hidden":"true"}),(0,Qe.jsxs)("div",{className:"hero-stage"+(l?" is-ready":""),children:[o?(0,Qe.jsx)("canvas",{className:"hero-canvas",ref:e,"aria-hidden":"true"}):(0,Qe.jsx)("div",{className:"hero-fallback","aria-hidden":"true",children:(0,Qe.jsx)("img",{src:"./img/warehouse-crates.png",alt:""})}),(0,Qe.jsx)("div",{className:"hero-vignette","aria-hidden":"true"}),(0,Qe.jsxs)("div",{className:"hero-intro",ref:n,children:[(0,Qe.jsxs)("p",{className:"kicker",children:[(0,Qe.jsx)("span",{className:"dot"})," AI ripeness inspection \xB7 working prototype"]}),(0,Qe.jsxs)("h1",{className:"hero-title",children:["Cut the bananas",(0,Qe.jsx)("br",{}),"that go to ",(0,Qe.jsx)("em",{children:"waste."})]}),(0,Qe.jsx)("p",{className:"hero-lede",children:"A camera reads every crate. An ethylene sensor adds a second signal. The crates most likely to spoil get flagged for a human look \u2014 before they move on."}),(0,Qe.jsxs)("div",{className:"hero-ctas",children:[(0,Qe.jsxs)("a",{className:"btn btn-primary",href:"#how",children:["Watch it scan",(0,Qe.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,Qe.jsx)("path",{d:"M12 5v14m0 0-6-6m6 6 6-6"})})]}),(0,Qe.jsx)("a",{className:"btn btn-ghost",href:"#survey",children:"See the research"})]}),(0,Qe.jsxs)("div",{className:"scroll-cue","aria-hidden":"true",children:[(0,Qe.jsx)("span",{}),"Scroll"]})]}),(0,Qe.jsx)("div",{className:"hero-chapters",children:Cm.map((u,p)=>(0,Qe.jsxs)("div",{className:"chapter",ref:h=>{i.current[p]=h},children:[(0,Qe.jsxs)("span",{className:"chapter-n",children:[u.n," / ",u.k]}),(0,Qe.jsx)("h2",{children:u.h}),(0,Qe.jsx)("p",{children:u.p})]},u.n))}),(0,Qe.jsx)("div",{className:"hero-rail",ref:s,"aria-hidden":"true",children:Cm.map((u,p)=>(0,Qe.jsxs)("span",{"data-i":p,children:[(0,Qe.jsx)("i",{}),u.k]},u.n))}),(0,Qe.jsxs)("div",{className:"hud",ref:a,"aria-hidden":"true",children:[(0,Qe.jsxs)("div",{className:"hud-row hud-cur",children:[(0,Qe.jsx)("span",{className:"hud-led"}),(0,Qe.jsx)("b",{"data-k":"cur",children:"AWAITING CRATE"})]}),(0,Qe.jsxs)("div",{className:"hud-row",children:[(0,Qe.jsx)("span",{children:"Scanned"}),(0,Qe.jsx)("b",{"data-k":"scanned",children:"0000"})]}),(0,Qe.jsxs)("div",{className:"hud-row",children:[(0,Qe.jsx)("span",{children:"Flagged / 40"}),(0,Qe.jsx)("b",{"data-k":"flagged",className:"hud-red",children:"00"})]}),(0,Qe.jsxs)("div",{className:"hud-row",children:[(0,Qe.jsx)("span",{children:"C\u2082H\u2084 ppm"}),(0,Qe.jsx)("b",{"data-k":"ppm",className:"hud-amber",children:"0.00"})]}),(0,Qe.jsx)("p",{className:"hud-note",children:"Simulated line \xB7 illustrative values"})]})]})]})}var lc=vt(Wi(),1),_T=vt(jt(),1);function Mr({to:t,decimals:e=0,prefix:n="",suffix:i="",dur:s=1600,sep:a=!1}){let r=(0,lc.useRef)(null),[o,l]=(0,lc.useState)(0);(0,lc.useEffect)(()=>{let u=r.current;if(!u)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return l(t);let p=0,h=new IntersectionObserver(([f])=>{if(!f.isIntersecting)return;h.disconnect();let g=performance.now(),x=m=>{let d=Math.min(1,(m-g)/s);l(t*(1-Math.pow(1-d,4))),d<1&&(p=requestAnimationFrame(x))};p=requestAnimationFrame(x)},{threshold:.4});return h.observe(u),()=>{h.disconnect(),cancelAnimationFrame(p)}},[t,s]);let c=a?o.toLocaleString("en-IN",{maximumFractionDigits:e,minimumFractionDigits:e}):o.toFixed(e);return(0,_T.jsxs)("span",{ref:r,className:"countup",children:[n,c,i]})}var Ue=vt(jt(),1);function bT({label:t,href:e}){return e?(0,Ue.jsxs)("a",{className:"source",href:e,target:"_blank",rel:"noreferrer",children:[(0,Ue.jsx)("span",{className:"src-dot"})," ",t," ",(0,Ue.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]}):(0,Ue.jsxs)("span",{className:"source pending",children:[(0,Ue.jsx)("span",{className:"src-dot"})," ",t]})}function ST(){let t=vn(),e=xv();return(0,Ue.jsx)("section",{className:"section problem",id:"problem",children:(0,Ue.jsxs)("div",{className:"wrap split",ref:t,children:[(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"The problem"}),(0,Ue.jsxs)("h2",{className:"display","data-reveal":!0,children:["Most of the harvest never ",(0,Ue.jsx)("em",{children:"reaches the table."})]}),(0,Ue.jsx)("p",{className:"lede","data-reveal":!0,children:"A huge share of the fruit we grow is lost after it\u2019s picked \u2014 while it\u2019s handled, shipped, stored and sold. Produce keeps ripening as it moves, and without an early signal teams find out too late."}),(0,Ue.jsxs)("div",{className:"stats",children:[(0,Ue.jsxs)("div",{className:"stat","data-reveal":!0,children:[(0,Ue.jsxs)("div",{className:"stat-n",children:[(0,Ue.jsx)(Mr,{to:30}),"\u2013",(0,Ue.jsx)(Mr,{to:50,suffix:"%"})]}),(0,Ue.jsx)("p",{children:"of fruits and vegetables are lost after harvest globally \u2014 much of it to ripeness and spoilage."}),(0,Ue.jsx)(bT,{label:"Post-harvest banana losses study",href:"https://www.researchgate.net/publication/358487579_Analysis_of_post-harvest_losses_of_banana_and_the_economic_wellbeing_of_farmers_in_Boyo_Division_North_West_Region_of_Cameroon"})]}),(0,Ue.jsxs)("div",{className:"stat","data-reveal":!0,style:{"--d":"0.1s"},children:[(0,Ue.jsx)("div",{className:"stat-n",children:(0,Ue.jsx)(Mr,{to:7.57,decimals:2,suffix:"%"})}),(0,Ue.jsx)("p",{children:"of India\u2019s food losses happen before food reaches the city \u2014 during harvesting, transport and storage."}),(0,Ue.jsx)(bT,{label:"NCCD, Post-Harvest Losses (p.104)",href:"https://nccd.gov.in/uploads/Post_Harvest_Lossess_of_Agri_Produces_2a90bc9096.pdf#page=104"}),(0,Ue.jsx)("span",{className:"stat-note",children:"Figure being confirmed against the source."})]})]})]}),(0,Ue.jsxs)("figure",{className:"tilt-figure",ref:e,"data-reveal":!0,children:[(0,Ue.jsx)("div",{className:"tf-inner",children:(0,Ue.jsx)("img",{src:"./img/warehouse-crates.png",alt:"Forklift moving crates of bananas through a cold store",loading:"lazy",width:1391,height:776})}),(0,Ue.jsx)("figcaption",{className:"mono",children:"Export chain \u2014 crates moving through cold storage"})]})]})})}function MT(){let t=vn(),e=xv();return(0,Ue.jsx)("section",{className:"section origin",id:"origin",children:(0,Ue.jsxs)("div",{className:"wrap split split--rev",ref:t,children:[(0,Ue.jsxs)("figure",{className:"tilt-figure tilt-figure--left",ref:e,"data-reveal":!0,children:[(0,Ue.jsx)("div",{className:"tf-inner",children:(0,Ue.jsx)("img",{src:"./img/inspect-manual.jpg",alt:"A worker cutting open a green banana to check ripeness at a crate",loading:"lazy",width:1263,height:781})}),(0,Ue.jsx)("figcaption",{className:"mono",children:"Manual ripeness check \u2014 one banana, one guess"})]}),(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"How it started"}),(0,Ue.jsxs)("h2",{className:"display","data-reveal":!0,children:["The moment it ",(0,Ue.jsx)("em",{children:"became real."})]}),(0,Ue.jsx)("p",{className:"lede","data-reveal":!0,children:"It wasn\u2019t a \u201Cwhat if.\u201D It happened \u2014 in a conversation the founder overheard: a banana shipment rejected after a quality check."}),(0,Ue.jsx)("blockquote",{className:"pull","data-reveal":!0,children:"\u201CCould we spot the warning signs earlier?\u201D"}),(0,Ue.jsx)("p",{className:"body","data-reveal":!0,children:"That question became RipeVision \u2014 a way to catch the signs before a whole batch goes to waste, and to act on the information instead of discovering the problem later."})]})]})})}var sL=[{n:"01",h:"Food waste",p:"Valuable produce gets thrown away because ripeness is hard to judge, and losses pile up across the chain."},{n:"02",h:"Scale",p:"Large shipments are hard to inspect bunch-by-bunch, so the fruit most at risk slips through a box-level check."},{n:"03",h:"Uncertainty",p:"Ripening varies within the same batch \u2014 one shipment can hold fruit at very different stages."}];function ET(){let t=vn();return(0,Ue.jsx)("section",{className:"section why",id:"why",children:(0,Ue.jsxs)("div",{className:"wrap",ref:t,children:[(0,Ue.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Why ripeness monitoring"}),(0,Ue.jsxs)("h2",{className:"display","data-reveal":!0,children:["Ripeness is the quiet ",(0,Ue.jsx)("em",{children:"source of the waste."})]}),(0,Ue.jsx)("div",{className:"reasons",children:sL.map((e,n)=>(0,Ue.jsxs)("div",{className:"reason","data-reveal":!0,style:{"--d":n*.1+"s"},children:[(0,Ue.jsx)("span",{className:"reason-n",children:e.n}),(0,Ue.jsx)("h3",{children:e.h}),(0,Ue.jsx)("p",{children:e.p})]},e.n))}),(0,Ue.jsxs)("div",{className:"mission","data-reveal":!0,children:[(0,Ue.jsx)("span",{className:"eyebrow",children:"Our mission"}),(0,Ue.jsxs)("p",{children:["Make fruit ripening ",(0,Ue.jsx)("em",{children:"predictable"})," \u2014 so vendors make better decisions and avoidable losses never happen. One crate, one signal, earlier."]})]})]})})}var Qn=vt(Wi(),1);var cc=[{id:"q1",text:"How often do you purchase fresh fruit for your household?"},{id:"q2",text:"On average, what percentage of the fresh fruit you buy ends up being thrown away?"},{id:"q3",text:'Have you ever thrown away fruit specifically because it went from "unripe" to "spoiled/rotten" faster than you expected?'},{id:"q4",text:"Which of the following scenarios has caused you to throw away fruit?"},{id:"q5",text:"Which fruits do you most frequently misjudge the ripening time for, leading to waste?",multi:!0,footnote:"This question allows multiple fruit selections, so totals can exceed the number of respondents."},{id:"q6",text:"How confident are you in your ability to predict exactly which day a piece of unripe fruit will be ready to eat?"},{id:"q7",text:'Before today, were you aware of the difference between "climacteric" fruits (which keep ripening after harvest, like bananas) and "non-climacteric" fruits (which do not ripen after harvest, like strawberries)?'},{id:"q8",text:'How do you typically feel when you have to throw away fruit because you missed the ripening window? (Rate from 1 to 5, where 1 is "Indifferent" and 5 is "Highly Frustrated/Guilty")'},{id:"q9",text:"When shopping, do you actively look for fruit that is already perfectly ripe, or do you prefer to buy it unripe so it lasts longer?"},{id:"q10",text:"Would you pay a small premium (e.g., 5-10% more) for fruit that features technology (like smart scanning or specialized packaging) ensuring a predictable, guaranteed ripening window?"}],Er=[["Multiple times a week","11% \u2013 25%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","1% \u2013 10%","Yes, occasionally",'I intentionally waited for it to ripen, but the window of "perfect ripeness" was too short.',"Bananas","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, occasionally",'I intentionally waited for it to ripen, but the window of "perfect ripeness" was too short.',"Avocados, Bananas, Peaches/ Plums/Nectarines, Pears","Somewhat confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, occasionally","None of the above","Bananas","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],["Once a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc), Apple","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","1% \u2013 10%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","26% \u2013 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Apples","Not very confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","1% \u2013 10%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","1% \u2013 10%","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas, Mangoes","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Bananas, Mangoes","Extremely confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Every two weeks","1% \u2013 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Berries(eg.,Raspberry, Blueberry,etc)","Not confident at all","No, I did not know this.","2","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, frequently","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","26% \u2013 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Peaches/ Plums/Nectarines, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],["Once a week","0% (I never waste fruit)","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","No, I would not pay more"],["Once a week","1% \u2013 10%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","1% \u2013 10%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes, Berries(eg.,Raspberry, Blueberry,etc), Apples","Somewhat confident","Yes, I knew the difference.","4","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","11% \u2013 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes","Not very confident","No, I did not know this.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],["Once a week","11% \u2013 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],["Every two weeks","0% (I never waste fruit)","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Not very confident","No, I did not know this.","2","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],["Once a week","1% \u2013 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","26% \u2013 50%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Not very confident","No, I did not know this.","2","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],["Multiple times a week","11% \u2013 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","11% \u2013 25%","Yes, occasionally",'I intentionally waited for it to ripen, but the window of "perfect ripeness" was too short.',"Bananas, Mangoes","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Pears","Somewhat confident","No, I did not know this.","2","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Not very confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","1% \u2013 10%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Peaches/ Plums/Nectarines","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","26% \u2013 50%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Mangoes,","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","I had heard of it, but wasn't entirely sure.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","1% \u2013 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Mangoes,","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","11% \u2013 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","1% \u2013 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Mangoes","Not very confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Mangoes","Not very confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas, Mangoes","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","No, I would not pay more"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","Yes, I knew the difference.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","26% \u2013 50%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Mangoes, Melons (eg., Muskmelon, Watermelon, etc)","Not very confident","I had heard of it, but wasn't entirely sure.","3","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],["Multiple times a week","1% \u2013 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Peaches/ Plums/Nectarines, Apples and oranges \u{1F34E}\u{1F34A}","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","26% \u2013 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Avocados, Bananas, Peaches/ Plums/Nectarines, Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Once a week","1% \u2013 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Orange, Sweet lime","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Rarely / Never","11% \u2013 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","No, I did not know this.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],["Multiple times a week","11% \u2013 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","1% \u2013 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Peaches/ Plums/Nectarines, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","1% \u2013 10%","Yes, occasionally",'I intentionally waited for it to ripen, but the window of "perfect ripeness" was too short.',"Bananas, Peaches/ Plums/Nectarines, custard apple","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Every two weeks","1% \u2013 10%","Yes, but very rarely","None of the above","Bananas, Mangoes, Pears","Not very confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Mangoes,","Not very confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],["Once a week","11% \u2013 25%","Yes, frequently","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","11% \u2013 25%","Yes, occasionally",'I intentionally waited for it to ripen, but the window of "perfect ripeness" was too short.',"Avocados, Bananas","Not very confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],["Multiple times a week","0% (I never waste fruit)","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"]],Vs=Er.length;var TT="__MELONS__",wT="__BERRIES__",aL={[TT]:"Melons (muskmelon, watermelon)",[wT]:"Berries (raspberry, blueberry)"};function Eh(t){return String(t).replace(/Melons \(eg\.,\s*Muskmelon,\s*Watermelon,\s*etc\)/g,TT).replace(/Berries\(eg\.,Raspberry,\s*Blueberry,\s*etc\)/g,wT).split(",").map(e=>e.trim().replace(/^,|,$/g,"")).filter(e=>e.length>0)}function rL(t){var e;return(e=aL[t])!=null?e:t}function AT(t){let e=cc[t],n={},i=0;Er.forEach(r=>{if(e.multi)Eh(r[t]).forEach(o=>{n[o]=(n[o]||0)+1,i++});else{let o=r[t];n[o]=(n[o]||0)+1,i++}});let s=Object.entries(n).map(([r,o])=>({label:rL(r),count:o})).sort((r,o)=>o.count-r.count||r.label.localeCompare(o.label)),a=s.reduce((r,o)=>Math.max(r,o.count),1)||1;return{question:e,total:i,rows:s.map(r=>({...r,pct:Math.round(r.count/i*1e3)/10,width:r.count/a*100}))}}function RT(t){return t.join("").toLowerCase()}xo();var we=vt(jt(),1),Qy=t=>Math.round(t/Vs*100),uc=t=>Er.map(e=>e[t]);function cL(){let t=uc(1),e=uc(2),n=uc(4),i=uc(5),s=uc(7),a=uc(9),r=(m,d)=>m.filter(d).length,o=r(e,m=>m.startsWith("Yes")),l=r(n,m=>Eh(m).includes("Bananas")),c=r(t,m=>!m.startsWith("0%")),u=r(t,m=>m.startsWith("11%")||m.startsWith("26%")),p=r(i,m=>m==="Extremely confident"),h=r(s,m=>m==="4"||m==="5"),f=r(a,m=>m.startsWith("Yes")),g=[];return[{eyebrow:"Survey \xB7 58 respondents",h:`${Vs} people. Ten questions.`,p:"We asked households how they buy fruit and how much of it they throw away. Every cube is one real respondent \u2014 keep scrolling and watch them sort themselves by answer.",options:[],values:null},{eyebrow:"Q3 \xB7 ripened faster than expected",h:`${o} of ${Vs} have binned fruit that turned too fast.`,p:"Every single respondent has thrown fruit away because it went from unripe to spoiled sooner than they expected.",options:[{label:"Yes, frequently",color:"#FF7A5C",match:m=>m==="Yes, frequently"},{label:"Yes, occasionally",color:"#F4C430",match:m=>m==="Yes, occasionally"},{label:"Yes, very rarely",color:"#8FD36A",match:m=>m==="Yes, but very rarely"}],values:e},{eyebrow:"Q5 \xB7 most misjudged fruit",h:"Bananas are the fruit people misjudge most.",p:`${l} of ${Vs} respondents (${Qy(l)}%) named bananas when asked which fruit they most often get the ripening time wrong for \u2014 far ahead of mangoes and avocados.`,options:[{label:"Named bananas",color:"#F4C430",match:m=>Eh(m).includes("Bananas")},{label:"Other fruit only",color:"#5E6B64",match:m=>!Eh(m).includes("Bananas")}],values:n},{eyebrow:"Q2 \xB7 share of fruit thrown away",h:`${Qy(c)}% throw some of the fruit they buy away.`,p:`${c} of ${Vs} report wasting fruit \u2014 and ${u} of them lose more than a tenth of everything they buy.`,options:[{label:"0%",color:"#8FD36A",match:m=>m.startsWith("0%")},{label:"1\u201310%",color:"#F4C430",match:m=>m.startsWith("1%")},{label:"11\u201325%",color:"#FFA24C",match:m=>m.startsWith("11%")},{label:"26\u201350%",color:"#FF5A4E",match:m=>m.startsWith("26%")}],values:t},{eyebrow:"Q6 \xB7 confidence predicting the ripe day",h:"Almost nobody can call the day it\u2019s ready.",p:`Only ${p} of ${Vs} are extremely confident predicting which day unripe fruit will be ready to eat. That uncertainty is exactly what RipeVision measures.`,options:[{label:"Not at all",color:"#FF5A4E",match:m=>m==="Not confident at all"},{label:"Not very",color:"#FFA24C",match:m=>m==="Not very confident"},{label:"Somewhat",color:"#F4C430",match:m=>m==="Somewhat confident"},{label:"Extremely",color:"#8FD36A",match:m=>m==="Extremely confident"}],values:i},{eyebrow:"Q8 \xB7 frustration, 1 (indifferent) \u2013 5 (very)",h:"And it stings.",p:`${h} of ${Vs} rate the frustration or guilt of missing the ripening window a 4 or 5 out of 5.`,options:["1","2","3","4","5"].map((m,d)=>({label:m,color:["#7CF2C4","#8FD36A","#F4C430","#FFA24C","#FF5A4E"][d],match:v=>v===m})),values:s},{eyebrow:"Q10 \xB7 would pay for predictable ripening",h:`${Qy(f)}% would pay a little more for certainty.`,p:`${f} of ${Vs} would pay a 5\u201310% premium for fruit with technology \u2014 smart scanning or specialised packaging \u2014 that guarantees a predictable ripening window.`,options:[{label:"Yes, absolutely",color:"#8FD36A",match:m=>m==="Yes, absolutely"},{label:"Yes, for fruit I waste often",color:"#F4C430",match:m=>m.startsWith("Yes, if")},{label:"No",color:"#5E6B64",match:m=>m.startsWith("No")}],values:a}].map(({values:m,...d})=>({...d,assign:m?m.map(v=>d.options.findIndex(_=>_.match(v))):null}))}function uL({chapters:t}){let e=(0,Qn.useRef)(null),n=(0,Qn.useRef)(null),i=(0,Qn.useRef)([]),s=(0,Qn.useRef)(t.map(()=>[])),a=(0,Qn.useRef)(null),[r]=(0,Qn.useState)(()=>rc()),o=t.length;return(0,Qn.useEffect)(()=>{if(!r||!n.current)return;let l=!1,c=n.current,u=(p,h,f)=>{let g=i.current[p];g&&(g.style.opacity=h.toFixed(3),g.style.transform=`translate3d(0, ${((1-h)*24).toFixed(1)}px, 0)`,g.style.visibility=h<.01?"hidden":"visible"),f.forEach((x,m)=>{var v;let d=(v=s.current[p])==null?void 0:v[m];d&&(d.style.opacity=h.toFixed(3),d.style.transform=`translate3d(${x.x.toFixed(2)}vw, ${x.y.toFixed(2)}vh, 0) translate(-50%, -100%)`,d.style.visibility=h<.01?"hidden":"visible")})};return Promise.resolve().then(()=>(NT(),CT)).then(({createSurvey3D:p})=>{l||(a.current=p(c,t,Vs,u))}),()=>{var p;l=!0,(p=a.current)==null||p.dispose(),a.current=null}},[r,t]),ld(e,l=>{var c;if((c=a.current)==null||c.setProgress(l),!r){let u=l*(o-1);t.forEach((p,h)=>{let f=Math.max(0,1-Math.abs(u-h)*2),g=i.current[h];g&&(g.style.opacity=String(f),g.style.visibility=f<.01?"hidden":"visible")})}}),(0,we.jsx)("section",{className:"survey-track",ref:e,style:{height:`${o*110}vh`},"aria-label":"Survey findings in 3D",children:(0,we.jsxs)("div",{className:"survey-stage",children:[r&&(0,we.jsx)("canvas",{className:"survey-canvas",ref:n,"aria-hidden":"true"}),(0,we.jsx)("div",{className:"survey-copy",children:t.map((l,c)=>(0,we.jsxs)("div",{className:"survey-chapter",ref:u=>{i.current[c]=u},children:[(0,we.jsx)("span",{className:"eyebrow",children:l.eyebrow}),(0,we.jsx)("h3",{children:l.h}),(0,we.jsx)("p",{children:l.p})]},c))}),(0,we.jsx)("div",{className:"survey-labels","aria-hidden":"true",children:t.map((l,c)=>l.options.map((u,p)=>{let h=l.assign.filter(f=>f===p).length;return(0,we.jsxs)("div",{className:"col-label",ref:f=>{s.current[c][p]=f},style:{"--c":u.color},children:[(0,we.jsx)("b",{children:h}),(0,we.jsx)("span",{children:u.label})]},c+"-"+p)}))}),(0,we.jsxs)("div",{className:"survey-legend","aria-hidden":"true",children:[(0,we.jsx)("i",{})," = one respondent"]})]})})}function hL({qi:t}){let[e,n]=q1(.2),i=(0,Qn.useMemo)(()=>AT(t),[t]),s=i.question;return(0,we.jsxs)("div",{className:"chart"+(n?" in":""),ref:e,children:[(0,we.jsxs)("span",{className:"chart-n",children:["Q",t+1]}),(0,we.jsx)("h4",{children:s.text}),(0,we.jsx)("div",{className:"bars",children:i.rows.map((a,r)=>(0,we.jsxs)("div",{className:"bar",style:{"--w":a.width+"%","--i":r},children:[(0,we.jsx)("span",{className:"bar-label",title:a.label,children:a.label}),(0,we.jsx)("span",{className:"bar-track",children:(0,we.jsx)("span",{className:"bar-fill"})}),(0,we.jsxs)("span",{className:"bar-val",children:[a.count,(0,we.jsxs)("small",{children:[" \xB7 ",a.pct,"%"]})]})]},a.label))}),s.multi&&s.footnote&&(0,we.jsx)("p",{className:"chart-foot",children:s.footnote})]})}function fL(){let[t,e]=(0,Qn.useState)(""),n=(0,Qn.useMemo)(()=>Er.map(s=>({row:s,h:RT(s)})),[]),i=(0,Qn.useMemo)(()=>{let s=t.trim().toLowerCase();return s?n.filter(a=>a.h.includes(s)):n},[t,n]);return(0,we.jsxs)("div",{className:"explorer","data-reveal":!0,children:[(0,we.jsxs)("div",{className:"explorer-bar",children:[(0,we.jsxs)("div",{className:"search",children:[(0,we.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,we.jsx)("circle",{cx:"11",cy:"11",r:"7"}),(0,we.jsx)("path",{d:"m20 20-3.5-3.5"})]}),(0,we.jsx)("input",{type:"search",value:t,onChange:s=>e(s.target.value),placeholder:"Search answers \u2014 try \u201Cbananas\u201D or \u201Crotten\u201D","aria-label":"Search survey answers"})]}),(0,we.jsxs)("span",{className:"mono muted",children:[i.length," of ",Er.length," responses"]})]}),(0,we.jsx)("div",{className:"table-wrap",tabIndex:0,"aria-label":"Raw survey responses table",children:(0,we.jsxs)("table",{children:[(0,we.jsx)("thead",{children:(0,we.jsxs)("tr",{children:[(0,we.jsx)("th",{children:"#"}),cc.map((s,a)=>(0,we.jsxs)("th",{title:s.text,children:["Q",a+1,". ",s.text.length>70?s.text.slice(0,68)+"\u2026":s.text]},s.id))]})}),(0,we.jsxs)("tbody",{children:[i.map(({row:s})=>{let a=Er.indexOf(s);return(0,we.jsxs)("tr",{children:[(0,we.jsx)("td",{className:"mono muted",children:String(a+1).padStart(2,"0")}),s.map((r,o)=>(0,we.jsx)("td",{children:r},o))]},a)}),i.length===0&&(0,we.jsx)("tr",{children:(0,we.jsxs)("td",{colSpan:cc.length+1,className:"empty",children:["No responses match \u201C",t,"\u201D."]})})]})]})}),(0,we.jsx)("p",{className:"note",children:"Answers are shown exactly as submitted (official survey responses up to 3 November 2026). Submission timestamps are intentionally excluded."})]})}function DT(){let t=(0,Qn.useMemo)(cL,[]),e=vn();return(0,we.jsxs)("div",{id:"survey",children:[(0,we.jsx)("section",{className:"section survey-intro",children:(0,we.jsxs)("div",{className:"wrap",ref:e,children:[(0,we.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Field research \xB7 consumer survey"}),(0,we.jsxs)("h2",{className:"display","data-reveal":!0,children:["What 58 people ",(0,we.jsx)("em",{children:"told us."})]}),(0,we.jsx)("p",{className:"lede","data-reveal":!0,children:"Before building hardware we asked the people at the end of the chain. The answers are unedited \u2014 the 3D view below sorts the actual respondents, answer by answer."})]})}),(0,we.jsx)(uL,{chapters:t}),(0,we.jsx)("section",{className:"section survey-all",children:(0,we.jsx)("div",{className:"wrap",children:(0,we.jsx)(dL,{})})})]})}function dL(){let t=vn();return(0,we.jsxs)("div",{ref:t,children:[(0,we.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Every question, every answer"}),(0,we.jsx)("h2",{className:"display","data-reveal":!0,children:"The full survey."}),(0,we.jsx)("p",{className:"lede","data-reveal":!0,children:"All ten questions with counts and share of answers \u2014 then the raw table, searchable."}),(0,we.jsx)("div",{className:"charts",children:cc.map((e,n)=>(0,we.jsx)(hL,{qi:n},n))}),(0,we.jsx)(fL,{})]})}var Mi=vt(Wi(),1);jy();xo();var et=vt(jt(),1),gL=[{title:"Ripening & ethylene",sub:"Voice 01",clips:[{num:"01",name:"Banana ripening and ethylene",file:"01_Banana_Ripening_and_Ethylene.m4a"},{num:"02",name:"Preventing ripening during shipping",file:"02_Preventing_Ripening_During_Shipping.m4a"},{num:"03",name:"Banana quality standards",file:"03_Banana_Quality_Standards.m4a"}]},{title:"Loss, cost & control",sub:"Voice 02",clips:[{num:"04",name:"Warehouse ethylene control",file:"04_Warehouse_Ethylene_Control.m4a"},{num:"05",name:"Container sensors and packaging cost",file:"05_Container_Sensors_and_Packaging_Cost.m4a"},{num:"06",name:"Who bears shipment losses",file:"06_Who_Bears_Shipment_Losses.m4a"}]},{title:"Field & stakeholder",sub:"Voice 03",clips:[{num:"01",name:"Ethylene control",file:"01_ethylene_control.m4a"},{num:"02",name:"Temperature risk",file:"02_temperature_risk.m4a"},{num:"03",name:"Quality checks",file:"03_quality_checks.m4a"},{num:"04",name:"Sensor requirements",file:"04_sensor_requirements.m4a"},{num:"05",name:"Losses for exporters",file:"05_losses_exporters.m4a"}]}],vL=[{name:"Kalpesh Khivasara",role:"President \u2014 INI Farms, Ulink Agritech",p:"How fruit is handled along the supply chain and how ripeness decisions actually get made on the ground."},{name:"Anil Pardeshi",role:"AVP \u2014 Dehaat",p:"Storage, ethylene control, and where inspection breaks down between warehouse and market."}],FT=t=>(isFinite(t)||(t=0),Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"));function yL({clip:t,onPlay:e}){let n=(0,Mi.useRef)(null),[i,s]=(0,Mi.useState)(!1),[a,r]=(0,Mi.useState)(0),[o,l]=(0,Mi.useState)(0);(0,Mi.useEffect)(()=>{let h=n.current,f=()=>{s(!0),UT(h),e(t)},g=()=>s(!1),x=()=>r(h.currentTime),m=()=>l(h.duration);return h.addEventListener("play",f),h.addEventListener("pause",g),h.addEventListener("ended",g),h.addEventListener("timeupdate",x),h.addEventListener("loadedmetadata",m),()=>{h.removeEventListener("play",f),h.removeEventListener("pause",g),h.removeEventListener("ended",g),h.removeEventListener("timeupdate",x),h.removeEventListener("loadedmetadata",m)}},[t,e]);let c=()=>{let h=n.current;h.paused?(LT(h),h.play().catch(()=>{})):h.pause()},u=h=>{let f=n.current;if(!isFinite(f.duration))return;let g=h.currentTarget.getBoundingClientRect();f.currentTime=Math.max(0,Math.min(1,(h.clientX-g.left)/g.width))*f.duration},p=o?a/o*100:0;return(0,et.jsxs)("div",{className:"clip"+(i?" playing":""),children:[(0,et.jsx)("button",{className:"clip-btn",type:"button",onClick:c,"aria-label":(i?"Pause ":"Play ")+t.name,children:i?(0,et.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,et.jsx)("rect",{x:"6",y:"5",width:"4",height:"14",rx:"1"}),(0,et.jsx)("rect",{x:"14",y:"5",width:"4",height:"14",rx:"1"})]}):(0,et.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,et.jsx)("path",{d:"M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"})})}),(0,et.jsxs)("div",{className:"clip-body",children:[(0,et.jsxs)("div",{className:"clip-top",children:[(0,et.jsx)("span",{className:"clip-name",children:t.name}),(0,et.jsxs)("span",{className:"clip-time mono",children:[FT(a)," / ",FT(o)]})]}),(0,et.jsx)("div",{className:"clip-bar",onPointerDown:u,role:"slider",tabIndex:0,"aria-label":"Seek "+t.name,"aria-valuemin":0,"aria-valuemax":Math.round(o)||0,"aria-valuenow":Math.round(a),onKeyDown:h=>{let f=n.current;h.key==="ArrowRight"&&(f.currentTime=Math.min(f.duration||0,f.currentTime+5)),h.key==="ArrowLeft"&&(f.currentTime=Math.max(0,f.currentTime-5))},children:(0,et.jsx)("span",{style:{width:p+"%"}})})]}),(0,et.jsx)("audio",{ref:n,preload:"metadata",src:"./clips/"+t.file})]})}function HT(){let t=vn(),e=(0,Mi.useRef)(null),[n]=(0,Mi.useState)(()=>rc()),[i,s]=(0,Mi.useState)(null),[a,r]=(0,Mi.useState)(!1);return(0,Mi.useEffect)(()=>{if(!n||!e.current)return;let o=!1,l=null,c=e.current;return Promise.resolve().then(()=>(zT(),BT)).then(({createOrb:u})=>{o||(l=u(c))}),()=>{o=!0,l==null||l.dispose()}},[n]),(0,Mi.useEffect)(()=>PT(o=>{if(!o)return r(!1);let l=()=>r(!o.paused);o.addEventListener("play",l),o.addEventListener("pause",l),l()}),[]),(0,et.jsx)("section",{className:"section interviews",id:"interviews",children:(0,et.jsxs)("div",{className:"wrap",ref:t,children:[(0,et.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Industry interviews"}),(0,et.jsxs)("h2",{className:"display","data-reveal":!0,children:["Voices from the ",(0,et.jsx)("em",{children:"supply chain."})]}),(0,et.jsx)("p",{className:"lede","data-reveal":!0,children:"We sat down with people who run ripening, storage, inspection and loss for a living. Press play \u2014 the orb listens with you. These are industry conversations, not validated product data."}),(0,et.jsxs)("div",{className:"iv-grid",children:[(0,et.jsxs)("div",{className:"iv-orb","data-reveal":!0,children:[(0,et.jsxs)("div",{className:"orb-frame",children:[n?(0,et.jsx)("canvas",{ref:e,"aria-hidden":"true"}):(0,et.jsx)("div",{className:"orb-fallback"}),(0,et.jsxs)("div",{className:"orb-now"+(a?" on":""),children:[(0,et.jsx)("span",{className:"mono",children:a?"Now playing":"Pick a clip"}),(0,et.jsx)("b",{children:i?i.name:"11 clips \xB7 3 voices"})]})]}),(0,et.jsx)("div",{className:"people",children:vL.map(o=>(0,et.jsxs)("div",{className:"person",children:[(0,et.jsx)("div",{className:"avatar","aria-hidden":"true",children:o.name.split(" ").map(l=>l[0]).join("")}),(0,et.jsxs)("div",{children:[(0,et.jsx)("h4",{children:o.name}),(0,et.jsx)("span",{className:"mono",children:o.role}),(0,et.jsx)("p",{children:o.p})]})]},o.name))})]}),(0,et.jsx)("div",{className:"iv-clips",children:gL.map((o,l)=>(0,et.jsxs)("div",{className:"clip-group","data-reveal":!0,style:{"--d":l*.08+"s"},children:[(0,et.jsxs)("div",{className:"cg-head",children:[(0,et.jsx)("span",{className:"mono",children:o.sub}),(0,et.jsx)("h3",{children:o.title})]}),o.clips.map(c=>(0,et.jsx)(yL,{clip:c,onPlay:s},c.file))]},o.title))})]})]})})}var Ye=vt(jt(),1);function kT({src:t,alt:e,w:n,h:i,title:s,children:a}){let r=yv(6);return(0,Ye.jsxs)("figure",{className:"shot","data-reveal":!0,children:[(0,Ye.jsxs)("div",{className:"shot-3d",ref:r,children:[(0,Ye.jsxs)("div",{className:"shot-chrome",children:[(0,Ye.jsx)("i",{}),(0,Ye.jsx)("i",{}),(0,Ye.jsx)("i",{}),(0,Ye.jsx)("span",{className:"mono",children:s})]}),(0,Ye.jsx)("img",{src:t,alt:e,width:n,height:i,loading:"lazy"}),(0,Ye.jsx)("div",{className:"shot-glare","aria-hidden":"true"})]}),(0,Ye.jsx)("figcaption",{children:a})]})}var xL=[{k:"Camera",v:"ESP32-CAM",d:"Captures the bunch inside the inspection area"},{k:"Vision model",v:"YOLOv8n",d:"Boxes each bunch by ripeness stage"},{k:"Gas sensing",v:"Ethylene",d:"Box-level context signal"},{k:"Hardware cost",v:"\u2248 \u20B94,000",d:"One-time, per inspection module"}];function GT(){let t=vn();return(0,Ye.jsx)("section",{className:"section proof",id:"prototype",children:(0,Ye.jsxs)("div",{className:"wrap",ref:t,children:[(0,Ye.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"What the prototype shows"}),(0,Ye.jsxs)("h2",{className:"display","data-reveal":!0,children:["Real output, ",(0,Ye.jsx)("em",{children:"on screen."})]}),(0,Ye.jsx)("p",{className:"lede","data-reveal":!0,children:"Two unretouched frames from the working prototype: the vision model\u2019s own ripeness read of a bunch, and the app\u2019s analytics. No mockups, no staged shots."}),(0,Ye.jsx)("div",{className:"spec","data-reveal":!0,children:xL.map(e=>(0,Ye.jsxs)("div",{children:[(0,Ye.jsx)("span",{className:"mono",children:e.k}),(0,Ye.jsx)("b",{children:e.v}),(0,Ye.jsx)("small",{children:e.d})]},e.k))}),(0,Ye.jsxs)("div",{className:"shots",children:[(0,Ye.jsxs)(kT,{src:"./img/model-detection.jpg",alt:"Vision model output: banana bunches with ripeness-stage bounding boxes",w:865,h:502,title:"detector \xB7 live frame",children:[(0,Ye.jsx)("b",{children:"Detection"})," \u2014 the model reads a bunch and boxes each ripeness stage (unripe / semi-ripe / ripe / overripe), surfacing bunches that don\u2019t match the rest."]}),(0,Ye.jsxs)(kT,{src:"./img/app-analytics-hq.png",alt:"Banana ripeness and quality analytics dashboard: KPIs, ripeness trend, colour spectrum and stage share",w:1919,h:958,title:"analytics \xB7 30-day view",children:[(0,Ye.jsx)("b",{children:"Analytics"})," \u2014 bunches tracked over time: scanned, approved and denied counts, a ripeness-score trend and colour-spectrum composition. Prototype output; readings vary with conditions."]})]})]})})}var _L=[{name:"Gautam Choudhary",role:"PhD, Technological Biology (UCLA) \xB7 Chair, VIS International Conference",type:"Field feedback",quote:"A real-world problem, and a strong core idea \u2014 the same principle could extend to other climacteric fruits. The hard part will be cost, logistics and operations. Excited to see where this goes."},{name:"Aman Gupta",role:"CEO \xB7 boAt",type:"Industry interest",quote:"Lovely to hear from you. I\u2019d be happy to understand more \u2014 I\u2019ll be in touch shortly."},{name:"Jesh Krishnamurthy",role:"CEO \xB7 AniBrain",type:"Industry interest",quote:"Congratulations on getting this far. I\u2019d be happy to learn more about what you\u2019ve built."},{name:"Noor Khokhar",role:"Founder \xB7 PyResearch",type:"Hands-on guidance",quote:"Walked the team through wiring the detection model into the physical prototype \u2014 shared a ripeness-detection walkthrough and ESP32 hardware resources."}];function bL({a:t,i:e}){let n=yv(5);return(0,Ye.jsx)("div",{className:"advisor","data-reveal":!0,style:{"--d":e*.08+"s"},children:(0,Ye.jsxs)("div",{className:"advisor-3d",ref:n,children:[(0,Ye.jsx)("span",{className:"tag tag-"+t.type.split(" ")[0].toLowerCase(),children:t.type}),(0,Ye.jsxs)("p",{className:"advisor-q",children:["\u201C",t.quote,"\u201D"]}),(0,Ye.jsxs)("div",{className:"advisor-who",children:[(0,Ye.jsx)("div",{className:"avatar","aria-hidden":"true",children:t.name.split(" ").map(i=>i[0]).join("")}),(0,Ye.jsxs)("div",{children:[(0,Ye.jsx)("h4",{children:t.name}),(0,Ye.jsx)("span",{children:t.role})]})]})]})})}function VT(){let t=vn();return(0,Ye.jsx)("section",{className:"section advisors",id:"advisors",children:(0,Ye.jsxs)("div",{className:"wrap",ref:t,children:[(0,Ye.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Conversations shaping RipeVision"}),(0,Ye.jsxs)("h2",{className:"display","data-reveal":!0,children:["Guidance from people ",(0,Ye.jsx)("em",{children:"who\u2019ve been there."})]}),(0,Ye.jsx)("p",{className:"lede","data-reveal":!0,children:"Rigorous feedback on the core idea, hands-on help wiring the model into the prototype, and genuine interest from people across the industry."}),(0,Ye.jsx)("div",{className:"advisor-grid",children:_L.map((e,n)=>(0,Ye.jsx)(bL,{a:e,i:n},e.name))}),(0,Ye.jsx)("p",{className:"note","data-reveal":!0,children:"These are conversations, not endorsements, partnerships or investment. Names and quotes are shown with each person\u2019s permission."})]})})}var Dm=vt(Wi(),1);var Te=vt(jt(),1),SL=[{n:"01",h:"Detect first",p:"Computer vision reads each bunch\u2019s skin colour and classifies it as unripe, semi-ripe, ripe or overripe \u2014 surfacing the ones that don\u2019t match the rest of the batch.",k:"Vision"},{n:"02",h:"Target the crates",p:"Ripeness varies box to box, so a shipment can be sorted by stage and the crates most likely to spoil brought forward for review \u2014 instead of every crate handled the same.",k:"Sort"},{n:"03",h:"Intervene smarter",p:"Temperature, humidity and gas readings add environmental context, so ethylene absorbents go only where conditions say they\u2019re needed.",k:"Sense"},{n:"04",h:"Blanket \u2192 targeted",p:"The system that detects the difference can flag it \u2014 a structured reading a quality team can act on, with the final decision kept with trained staff.",k:"Act"}];function WT(){let t=vn(),e=(0,Dm.useRef)(null);return(0,Dm.useEffect)(()=>{let n=e.current;if(!n)return;let i=Array.from(n.querySelectorAll(".move")),s=0,a=()=>{s=0;let o=window.innerHeight;i.forEach((l,c)=>{let u=i[c+1];if(!u)return l.style.setProperty("--k","0");let p=u.getBoundingClientRect().top,h=Math.max(0,Math.min(1,1-(p-o*.14)/(o*.6)));l.style.setProperty("--k",h.toFixed(3))})},r=()=>{s||(s=requestAnimationFrame(a))};return window.addEventListener("scroll",r,{passive:!0}),a(),()=>{window.removeEventListener("scroll",r),cancelAnimationFrame(s)}},[]),(0,Te.jsxs)("section",{className:"section solution",id:"solution",children:[(0,Te.jsxs)("div",{className:"wrap",ref:t,children:[(0,Te.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Our solution"}),(0,Te.jsxs)("h2",{className:"display","data-reveal":!0,children:["Detect first. ",(0,Te.jsx)("em",{children:"Intervene smarter."})]}),(0,Te.jsx)("p",{className:"lede","data-reveal":!0,children:"RipeVision moves a shipment from blanket treatment to targeted decisions \u2014 in four moves."})]}),(0,Te.jsx)("div",{className:"moves",ref:e,children:SL.map((n,i)=>(0,Te.jsx)("article",{className:"move",style:{"--i":i},children:(0,Te.jsxs)("div",{className:"move-inner",children:[(0,Te.jsx)("div",{className:"move-n",children:n.n}),(0,Te.jsxs)("div",{children:[(0,Te.jsx)("span",{className:"mono move-k",children:n.k}),(0,Te.jsx)("h3",{children:n.h}),(0,Te.jsx)("p",{children:n.p})]})]})},n.n))})]})}var ML=[{h:"Ethylene absorbents",p:"Soak up the gas around the fruit to delay ripening."},{h:"Temperature control",p:"Manage storage heat to slow the ripening curve."},{h:"Controlled atmosphere",p:"Adjust O\u2082 and CO\u2082 to keep produce stable in transit."},{h:"Ventilation",p:"Even out conditions across a load with better airflow."}];function XT(){let t=vn();return(0,Te.jsx)("section",{className:"section market",id:"market",children:(0,Te.jsxs)("div",{className:"wrap",ref:t,children:[(0,Te.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Market & expenditure"}),(0,Te.jsxs)("h2",{className:"display","data-reveal":!0,children:["What the chain spends ",(0,Te.jsx)("em",{children:"today."})]}),(0,Te.jsx)("p",{className:"lede","data-reveal":!0,children:"Import and export teams already have levers to slow ripening. The main one is ethylene absorbents \u2014 applied across everything. That\u2019s where the cost sits."}),(0,Te.jsx)("div",{className:"methods",children:ML.map((e,n)=>(0,Te.jsxs)("div",{className:"method","data-reveal":!0,style:{"--d":n*.06+"s"},children:[(0,Te.jsxs)("span",{className:"mono",children:["0",n+1]}),(0,Te.jsx)("h4",{children:e.h}),(0,Te.jsx)("p",{children:e.p})]},e.h))}),(0,Te.jsxs)("div",{className:"cost","data-reveal":!0,children:[(0,Te.jsxs)("div",{className:"cost-card cost-today",children:[(0,Te.jsx)("span",{className:"mono",children:"Today \xB7 absorbents, every run"}),(0,Te.jsxs)("div",{className:"cost-v",children:["\u20B9",(0,Te.jsx)(Mr,{to:6e3,sep:!0}),"\u2013",(0,Te.jsx)(Mr,{to:12e3,sep:!0})]}),(0,Te.jsx)("p",{children:"What import / export teams spend on ethylene absorbents for a single process."})]}),(0,Te.jsx)("div",{className:"cost-vs","aria-hidden":"true",children:"vs"}),(0,Te.jsxs)("div",{className:"cost-card cost-ours",children:[(0,Te.jsx)("span",{className:"mono",children:"RipeVision \xB7 one-time hardware"}),(0,Te.jsxs)("div",{className:"cost-v",children:["\u20B9",(0,Te.jsx)(Mr,{to:4e3,sep:!0})]}),(0,Te.jsx)("p",{children:"The module detects the ripeness signal, so absorbents are applied only where needed \u2014 targeted \u2248 \u20B91,200\u20132,400 instead of across everything."})]})]}),(0,Te.jsx)("p",{className:"note","data-reveal":!0,children:"Cost figures are project estimates from our interviews and research \u2014 indicative, not market prices. Sources will be attached before publication."})]})})}var EL=[{n:"Phase 01",h:"Improve banana monitoring",p:"Refine prediction and sensor accuracy on the banana prototype."},{n:"Phase 02",h:"Industry integration",p:"Field trials with exporters and warehouses, on a real receiving line."},{n:"Phase 03",h:"Multi-fruit expansion",p:"Adapt the models to other climacteric fruits."},{n:"Long-term",h:"Smarter supply chains",p:"Better storage and distribution decisions, end to end."}];function qT(){let t=vn();return(0,Te.jsx)("section",{className:"section roadmap",id:"roadmap",children:(0,Te.jsxs)("div",{className:"wrap",ref:t,children:[(0,Te.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"The road ahead"}),(0,Te.jsxs)("h2",{className:"display","data-reveal":!0,children:["From one prototype to ",(0,Te.jsx)("em",{children:"smarter decisions."})]}),(0,Te.jsx)("ol",{className:"phases",children:EL.map((e,n)=>(0,Te.jsxs)("li",{"data-reveal":!0,style:{"--d":n*.1+"s"},className:n===0?"now":"",children:[(0,Te.jsx)("span",{className:"phase-dot"}),(0,Te.jsxs)("span",{className:"mono",children:[e.n,n===0?" \xB7 now":""]}),(0,Te.jsx)("h4",{children:e.h}),(0,Te.jsx)("p",{children:e.p})]},e.n))})]})})}var TL=["An ESP32-CAM image-capture pipeline for the inspection area.","A visual ripeness classification stage that can surface variation within a bunch.","An ethylene-sensing layer used as additional box-level context.","A flag step: configured conditions can route a box to staff review."],wL=["Validation of classifications and sensor readings on representative shipments.","What flagged boxes look like across ripening stages, storage conditions and warehouses.","Sources and scope for the loss and cost figures before they\u2019re published.","How the flag step fits into a real team\u2019s operating procedure."];function YT(){let t=vn();return(0,Te.jsx)("section",{className:"section status",id:"status",children:(0,Te.jsxs)("div",{className:"wrap",ref:t,children:[(0,Te.jsx)("span",{className:"eyebrow","data-reveal":!0,children:"Prototype status"}),(0,Te.jsxs)("h2",{className:"display","data-reveal":!0,children:["Built to look. ",(0,Te.jsx)("em",{children:"Not yet proven."})]}),(0,Te.jsxs)("div",{className:"status-grid",children:[(0,Te.jsxs)("div",{className:"status-col built","data-reveal":!0,children:[(0,Te.jsxs)("h3",{children:[(0,Te.jsx)("span",{className:"sdot"})," What exists today"]}),(0,Te.jsx)("ul",{children:TL.map(e=>(0,Te.jsx)("li",{children:e},e))})]}),(0,Te.jsxs)("div",{className:"status-col open","data-reveal":!0,style:{"--d":"0.1s"},children:[(0,Te.jsxs)("h3",{children:[(0,Te.jsx)("span",{className:"sdot"})," Still open"]}),(0,Te.jsx)("ul",{children:wL.map(e=>(0,Te.jsx)("li",{children:e},e))})]})]}),(0,Te.jsx)("p",{className:"note","data-reveal":!0,children:"No validated performance, shipment-loss or waste-reduction figures are published yet \u2014 they\u2019ll follow representative testing. Until then, this page describes a proposed workflow, and the conveyor animation above is an illustration, not live data."})]})})}var en=vt(jt(),1);function $y(){return(0,en.jsxs)(en.Fragment,{children:[(0,en.jsx)("a",{className:"skip",href:"#problem",children:"Skip the 3D intro"}),(0,en.jsx)(tM,{}),(0,en.jsxs)("main",{children:[(0,en.jsx)(xT,{}),(0,en.jsx)(ST,{}),(0,en.jsx)(MT,{}),(0,en.jsx)(ET,{}),(0,en.jsx)(DT,{}),(0,en.jsx)(HT,{}),(0,en.jsx)(GT,{}),(0,en.jsx)(VT,{}),(0,en.jsx)(WT,{}),(0,en.jsx)(XT,{}),(0,en.jsx)(qT,{}),(0,en.jsx)(YT,{}),(0,en.jsx)(K1,{}),(0,en.jsx)(j1,{})]}),(0,en.jsx)($1,{})]})}var ex=vt(jt(),1);(0,JT.createRoot)(document.getElementById("root")).render((0,ex.jsx)(ZT.StrictMode,{children:(0,ex.jsx)($y,{})}));})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
