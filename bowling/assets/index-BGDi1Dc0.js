var Qx=Object.defineProperty;var ey=(s,e,t)=>e in s?Qx(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Be=(s,e,t)=>ey(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();function ty(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Sf={exports:{}},pa={},Mf={exports:{}},Rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l0;function ny(){if(l0)return Rt;l0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function m(B){return B===null||typeof B!="object"?null:(B=_&&B[_]||B["@@iterator"],typeof B=="function"?B:null)}var v={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function S(B,te,Le){this.props=B,this.context=te,this.refs=E,this.updater=Le||v}S.prototype.isReactComponent={},S.prototype.setState=function(B,te){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,te,"setState")},S.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function y(){}y.prototype=S.prototype;function b(B,te,Le){this.props=B,this.context=te,this.refs=E,this.updater=Le||v}var D=b.prototype=new y;D.constructor=b,w(D,S.prototype),D.isPureReactComponent=!0;var P=Array.isArray,N=Object.prototype.hasOwnProperty,T={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function A(B,te,Le){var ie,xe={},Ee=null,Re=null;if(te!=null)for(ie in te.ref!==void 0&&(Re=te.ref),te.key!==void 0&&(Ee=""+te.key),te)N.call(te,ie)&&!M.hasOwnProperty(ie)&&(xe[ie]=te[ie]);var Se=arguments.length-2;if(Se===1)xe.children=Le;else if(1<Se){for(var V=Array(Se),$=0;$<Se;$++)V[$]=arguments[$+2];xe.children=V}if(B&&B.defaultProps)for(ie in Se=B.defaultProps,Se)xe[ie]===void 0&&(xe[ie]=Se[ie]);return{$$typeof:s,type:B,key:Ee,ref:Re,props:xe,_owner:T.current}}function U(B,te){return{$$typeof:s,type:B.type,key:te,ref:B.ref,props:B.props,_owner:B._owner}}function I(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function H(B){var te={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Le){return te[Le]})}var W=/\/+/g;function k(B,te){return typeof B=="object"&&B!==null&&B.key!=null?H(""+B.key):te.toString(36)}function K(B,te,Le,ie,xe){var Ee=typeof B;(Ee==="undefined"||Ee==="boolean")&&(B=null);var Re=!1;if(B===null)Re=!0;else switch(Ee){case"string":case"number":Re=!0;break;case"object":switch(B.$$typeof){case s:case e:Re=!0}}if(Re)return Re=B,xe=xe(Re),B=ie===""?"."+k(Re,0):ie,P(xe)?(Le="",B!=null&&(Le=B.replace(W,"$&/")+"/"),K(xe,te,Le,"",function($){return $})):xe!=null&&(I(xe)&&(xe=U(xe,Le+(!xe.key||Re&&Re.key===xe.key?"":(""+xe.key).replace(W,"$&/")+"/")+B)),te.push(xe)),1;if(Re=0,ie=ie===""?".":ie+":",P(B))for(var Se=0;Se<B.length;Se++){Ee=B[Se];var V=ie+k(Ee,Se);Re+=K(Ee,te,Le,V,xe)}else if(V=m(B),typeof V=="function")for(B=V.call(B),Se=0;!(Ee=B.next()).done;)Ee=Ee.value,V=ie+k(Ee,Se++),Re+=K(Ee,te,Le,V,xe);else if(Ee==="object")throw te=String(B),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return Re}function re(B,te,Le){if(B==null)return B;var ie=[],xe=0;return K(B,ie,"","",function(Ee){return te.call(Le,Ee,xe++)}),ie}function ne(B){if(B._status===-1){var te=B._result;te=te(),te.then(function(Le){(B._status===0||B._status===-1)&&(B._status=1,B._result=Le)},function(Le){(B._status===0||B._status===-1)&&(B._status=2,B._result=Le)}),B._status===-1&&(B._status=0,B._result=te)}if(B._status===1)return B._result.default;throw B._result}var O={current:null},z={transition:null},Y={ReactCurrentDispatcher:O,ReactCurrentBatchConfig:z,ReactCurrentOwner:T};function X(){throw Error("act(...) is not supported in production builds of React.")}return Rt.Children={map:re,forEach:function(B,te,Le){re(B,function(){te.apply(this,arguments)},Le)},count:function(B){var te=0;return re(B,function(){te++}),te},toArray:function(B){return re(B,function(te){return te})||[]},only:function(B){if(!I(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Rt.Component=S,Rt.Fragment=t,Rt.Profiler=o,Rt.PureComponent=b,Rt.StrictMode=i,Rt.Suspense=d,Rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Rt.act=X,Rt.cloneElement=function(B,te,Le){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ie=w({},B.props),xe=B.key,Ee=B.ref,Re=B._owner;if(te!=null){if(te.ref!==void 0&&(Ee=te.ref,Re=T.current),te.key!==void 0&&(xe=""+te.key),B.type&&B.type.defaultProps)var Se=B.type.defaultProps;for(V in te)N.call(te,V)&&!M.hasOwnProperty(V)&&(ie[V]=te[V]===void 0&&Se!==void 0?Se[V]:te[V])}var V=arguments.length-2;if(V===1)ie.children=Le;else if(1<V){Se=Array(V);for(var $=0;$<V;$++)Se[$]=arguments[$+2];ie.children=Se}return{$$typeof:s,type:B.type,key:xe,ref:Ee,props:ie,_owner:Re}},Rt.createContext=function(B){return B={$$typeof:c,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:a,_context:B},B.Consumer=B},Rt.createElement=A,Rt.createFactory=function(B){var te=A.bind(null,B);return te.type=B,te},Rt.createRef=function(){return{current:null}},Rt.forwardRef=function(B){return{$$typeof:u,render:B}},Rt.isValidElement=I,Rt.lazy=function(B){return{$$typeof:g,_payload:{_status:-1,_result:B},_init:ne}},Rt.memo=function(B,te){return{$$typeof:h,type:B,compare:te===void 0?null:te}},Rt.startTransition=function(B){var te=z.transition;z.transition={};try{B()}finally{z.transition=te}},Rt.unstable_act=X,Rt.useCallback=function(B,te){return O.current.useCallback(B,te)},Rt.useContext=function(B){return O.current.useContext(B)},Rt.useDebugValue=function(){},Rt.useDeferredValue=function(B){return O.current.useDeferredValue(B)},Rt.useEffect=function(B,te){return O.current.useEffect(B,te)},Rt.useId=function(){return O.current.useId()},Rt.useImperativeHandle=function(B,te,Le){return O.current.useImperativeHandle(B,te,Le)},Rt.useInsertionEffect=function(B,te){return O.current.useInsertionEffect(B,te)},Rt.useLayoutEffect=function(B,te){return O.current.useLayoutEffect(B,te)},Rt.useMemo=function(B,te){return O.current.useMemo(B,te)},Rt.useReducer=function(B,te,Le){return O.current.useReducer(B,te,Le)},Rt.useRef=function(B){return O.current.useRef(B)},Rt.useState=function(B){return O.current.useState(B)},Rt.useSyncExternalStore=function(B,te,Le){return O.current.useSyncExternalStore(B,te,Le)},Rt.useTransition=function(){return O.current.useTransition()},Rt.version="18.3.1",Rt}var c0;function mh(){return c0||(c0=1,Mf.exports=ny()),Mf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function iy(){if(u0)return pa;u0=1;var s=mh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var g,_={},m=null,v=null;h!==void 0&&(m=""+h),d.key!==void 0&&(m=""+d.key),d.ref!==void 0&&(v=d.ref);for(g in d)i.call(d,g)&&!a.hasOwnProperty(g)&&(_[g]=d[g]);if(u&&u.defaultProps)for(g in d=u.defaultProps,d)_[g]===void 0&&(_[g]=d[g]);return{$$typeof:e,type:u,key:m,ref:v,props:_,_owner:o.current}}return pa.Fragment=t,pa.jsx=c,pa.jsxs=c,pa}var f0;function ry(){return f0||(f0=1,Sf.exports=iy()),Sf.exports}var Q=ry(),Ft=mh(),Hl={},wf={exports:{}},Qn={},Ef={exports:{}},Tf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function sy(){return d0||(d0=1,(function(s){function e(z,Y){var X=z.length;z.push(Y);e:for(;0<X;){var B=X-1>>>1,te=z[B];if(0<o(te,Y))z[B]=Y,z[X]=te,X=B;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var Y=z[0],X=z.pop();if(X!==Y){z[0]=X;e:for(var B=0,te=z.length,Le=te>>>1;B<Le;){var ie=2*(B+1)-1,xe=z[ie],Ee=ie+1,Re=z[Ee];if(0>o(xe,X))Ee<te&&0>o(Re,xe)?(z[B]=Re,z[Ee]=X,B=Ee):(z[B]=xe,z[ie]=X,B=ie);else if(Ee<te&&0>o(Re,X))z[B]=Re,z[Ee]=X,B=Ee;else break e}}return Y}function o(z,Y){var X=z.sortIndex-Y.sortIndex;return X!==0?X:z.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;s.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();s.unstable_now=function(){return c.now()-u}}var d=[],h=[],g=1,_=null,m=3,v=!1,w=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(z){for(var Y=t(h);Y!==null;){if(Y.callback===null)i(h);else if(Y.startTime<=z)i(h),Y.sortIndex=Y.expirationTime,e(d,Y);else break;Y=t(h)}}function P(z){if(E=!1,D(z),!w)if(t(d)!==null)w=!0,ne(N);else{var Y=t(h);Y!==null&&O(P,Y.startTime-z)}}function N(z,Y){w=!1,E&&(E=!1,y(A),A=-1),v=!0;var X=m;try{for(D(Y),_=t(d);_!==null&&(!(_.expirationTime>Y)||z&&!H());){var B=_.callback;if(typeof B=="function"){_.callback=null,m=_.priorityLevel;var te=B(_.expirationTime<=Y);Y=s.unstable_now(),typeof te=="function"?_.callback=te:_===t(d)&&i(d),D(Y)}else i(d);_=t(d)}if(_!==null)var Le=!0;else{var ie=t(h);ie!==null&&O(P,ie.startTime-Y),Le=!1}return Le}finally{_=null,m=X,v=!1}}var T=!1,M=null,A=-1,U=5,I=-1;function H(){return!(s.unstable_now()-I<U)}function W(){if(M!==null){var z=s.unstable_now();I=z;var Y=!0;try{Y=M(!0,z)}finally{Y?k():(T=!1,M=null)}}else T=!1}var k;if(typeof b=="function")k=function(){b(W)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,re=K.port2;K.port1.onmessage=W,k=function(){re.postMessage(null)}}else k=function(){S(W,0)};function ne(z){M=z,T||(T=!0,k())}function O(z,Y){A=S(function(){z(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_continueExecution=function(){w||v||(w=!0,ne(N))},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(z){switch(m){case 1:case 2:case 3:var Y=3;break;default:Y=m}var X=m;m=Y;try{return z()}finally{m=X}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(z,Y){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var X=m;m=z;try{return Y()}finally{m=X}},s.unstable_scheduleCallback=function(z,Y,X){var B=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?B+X:B):X=B,z){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=X+te,z={id:g++,callback:Y,priorityLevel:z,startTime:X,expirationTime:te,sortIndex:-1},X>B?(z.sortIndex=X,e(h,z),t(d)===null&&z===t(h)&&(E?(y(A),A=-1):E=!0,O(P,X-B))):(z.sortIndex=te,e(d,z),w||v||(w=!0,ne(N))),z},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(z){var Y=m;return function(){var X=m;m=Y;try{return z.apply(this,arguments)}finally{m=X}}}})(Tf)),Tf}var h0;function oy(){return h0||(h0=1,Ef.exports=sy()),Ef.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function ay(){if(p0)return Qn;p0=1;var s=mh(),e=oy();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function m(n){return d.call(_,n)?!0:d.call(g,n)?!1:h.test(n)?_[n]=!0:(g[n]=!0,!1)}function v(n,r,l,f){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,r,l,f){if(r===null||typeof r>"u"||v(n,r,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,f,p,x,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=x,this.removeEmptyString=R}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,r,l,f){var p=S.hasOwnProperty(r)?S[r]:null;(p!==null?p.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(w(r,l,p,f)&&(l=null),f||p===null?m(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(r=p.attributeName,f=p.attributeNamespace,l===null?n.removeAttribute(r):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,f?n.setAttributeNS(f,r,l):n.setAttribute(r,l))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),T=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),H=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),O=Symbol.for("react.offscreen"),z=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var X=Object.assign,B;function te(n){if(B===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);B=r&&r[1]||""}return`
`+B+n}var Le=!1;function ie(n,r){if(!n||Le)return"";Le=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(pe){var f=pe}Reflect.construct(n,[],r)}else{try{r.call()}catch(pe){f=pe}n.call(r.prototype)}else{try{throw Error()}catch(pe){f=pe}n()}}catch(pe){if(pe&&f&&typeof pe.stack=="string"){for(var p=pe.stack.split(`
`),x=f.stack.split(`
`),R=p.length-1,G=x.length-1;1<=R&&0<=G&&p[R]!==x[G];)G--;for(;1<=R&&0<=G;R--,G--)if(p[R]!==x[G]){if(R!==1||G!==1)do if(R--,G--,0>G||p[R]!==x[G]){var J=`
`+p[R].replace(" at new "," at ");return n.displayName&&J.includes("<anonymous>")&&(J=J.replace("<anonymous>",n.displayName)),J}while(1<=R&&0<=G);break}}}finally{Le=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?te(n):""}function xe(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case T:return"Portal";case U:return"Profiler";case A:return"StrictMode";case k:return"Suspense";case K:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case I:return(n._context.displayName||"Context")+".Provider";case W:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case re:return r=n.displayName||null,r!==null?r:Ee(n.type)||"Memo";case ne:r=n._payload,n=n._init;try{return Ee(n(r))}catch{}}return null}function Re(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(r);case 8:return r===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function V(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function $(n){var r=V(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),f=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,x=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(R){f=""+R,x.call(this,R)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(R){f=""+R},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Me(n){n._valueTracker||(n._valueTracker=$(n))}function Ne(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),f="";return n&&(f=V(n)?n.checked?"true":"false":n.value),n=f,n!==l?(r.setValue(n),!0):!1}function ft(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function mt(n,r){var l=r.checked;return X({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function zt(n,r){var l=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;l=Se(r.value!=null?r.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function It(n,r){r=r.checked,r!=null&&D(n,"checked",r,!1)}function sn(n,r){It(n,r);var l=Se(r.value),f=r.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Qt(n,r.type,l):r.hasOwnProperty("defaultValue")&&Qt(n,r.type,Se(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Pt(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Qt(n,r,l){(r!=="number"||ft(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ht=Array.isArray;function Yt(n,r,l,f){if(n=n.options,r){r={};for(var p=0;p<l.length;p++)r["$"+l[p]]=!0;for(l=0;l<n.length;l++)p=r.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&f&&(n[l].defaultSelected=!0)}else{for(l=""+Se(l),r=null,p=0;p<n.length;p++){if(n[p].value===l){n[p].selected=!0,f&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function Xe(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return X({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ct(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ht(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:Se(l)}}function j(n,r){var l=Se(r.value),f=Se(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function Et(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function Mt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?Mt(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var de,_e=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,f,p){MSApp.execUnsafeLocalFunction(function(){return n(r,l,f,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(de=de||document.createElement("div"),de.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=de.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function Ze(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var $e={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys($e).forEach(function(n){F.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),$e[r]=$e[n]})});function C(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||$e.hasOwnProperty(n)&&$e[n]?(""+r).trim():r+"px"}function ae(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var f=l.indexOf("--")===0,p=C(l,r[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,p):n[l]=p}}var ye=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,r){if(r){if(ye[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Pe(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fe=null;function he(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ve=null,De=null,je=null;function q(n){if(n=Qo(n)){if(typeof ve!="function")throw Error(t(280));var r=n.stateNode;r&&(r=nl(r),ve(n.stateNode,n.type,r))}}function me(n){De?je?je.push(n):je=[n]:De=n}function Te(){if(De){var n=De,r=je;if(je=De=null,q(n),r)for(n=0;n<r.length;n++)q(r[n])}}function Ie(n,r){return n(r)}function ze(){}var Ge=!1;function dt(n,r,l){if(Ge)return n(r,l);Ge=!0;try{return Ie(n,r,l)}finally{Ge=!1,(De!==null||je!==null)&&(ze(),Te())}}function we(n,r){var l=n.stateNode;if(l===null)return null;var f=nl(l);if(f===null)return null;l=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var yt=!1;if(u)try{var Qe={};Object.defineProperty(Qe,"passive",{get:function(){yt=!0}}),window.addEventListener("test",Qe,Qe),window.removeEventListener("test",Qe,Qe)}catch{yt=!1}function Ve(n,r,l,f,p,x,R,G,J){var pe=Array.prototype.slice.call(arguments,3);try{r.apply(l,pe)}catch(be){this.onError(be)}}var _t=!1,en=null,Nn=!1,Ns=null,Io={onError:function(n){_t=!0,en=n}};function Wc(n,r,l,f,p,x,R,G,J){_t=!1,en=null,Ve.apply(Io,arguments)}function Oa(n,r,l,f,p,x,R,G,J){if(Wc.apply(this,arguments),_t){if(_t){var pe=en;_t=!1,en=null}else throw Error(t(198));Nn||(Nn=!0,Ns=pe)}}function Oi(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function ki(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Is(n){if(Oi(n)!==n)throw Error(t(188))}function ka(n){var r=n.alternate;if(!r){if(r=Oi(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,f=r;;){var p=l.return;if(p===null)break;var x=p.alternate;if(x===null){if(f=p.return,f!==null){l=f;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===l)return Is(p),n;if(x===f)return Is(p),r;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=p,f=x;else{for(var R=!1,G=p.child;G;){if(G===l){R=!0,l=p,f=x;break}if(G===f){R=!0,f=p,l=x;break}G=G.sibling}if(!R){for(G=x.child;G;){if(G===l){R=!0,l=x,f=p;break}if(G===f){R=!0,f=x,l=p;break}G=G.sibling}if(!R)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function Do(n){return n=ka(n),n!==null?es(n):null}function es(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=es(n);if(r!==null)return r;n=n.sibling}return null}var Uo=e.unstable_scheduleCallback,Fo=e.unstable_cancelCallback,ts=e.unstable_shouldYield,Xc=e.unstable_requestPaint,on=e.unstable_now,Ba=e.unstable_getCurrentPriorityLevel,Oo=e.unstable_ImmediatePriority,za=e.unstable_UserBlockingPriority,Ds=e.unstable_NormalPriority,Ha=e.unstable_LowPriority,L=e.unstable_IdlePriority,Z=null,ue=null;function le(n){if(ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(Z,n,void 0,(n.current.flags&128)===128)}catch{}}var oe=Math.clz32?Math.clz32:ke,Oe=Math.log,et=Math.LN2;function ke(n){return n>>>=0,n===0?32:31-(Oe(n)/et|0)|0}var We=64,at=4194304;function ut(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wt(n,r){var l=n.pendingLanes;if(l===0)return 0;var f=0,p=n.suspendedLanes,x=n.pingedLanes,R=l&268435455;if(R!==0){var G=R&~p;G!==0?f=ut(G):(x&=R,x!==0&&(f=ut(x)))}else R=l&~p,R!==0?f=ut(R):x!==0&&(f=ut(x));if(f===0)return 0;if(r!==0&&r!==f&&(r&p)===0&&(p=f&-f,x=r&-r,p>=x||p===16&&(x&4194240)!==0))return r;if((f&4)!==0&&(f|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=f;0<r;)l=31-oe(r),p=1<<l,f|=n[l],r&=~p;return f}function it(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tt(n,r){for(var l=n.suspendedLanes,f=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var R=31-oe(x),G=1<<R,J=p[R];J===-1?((G&l)===0||(G&f)!==0)&&(p[R]=it(G,r)):J<=r&&(n.expiredLanes|=G),x&=~G}}function Zt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Vt(){var n=We;return We<<=1,(We&4194240)===0&&(We=64),n}function Gt(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function un(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-oe(r),n[r]=l}function tt(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var p=31-oe(l),x=1<<p;r[p]=0,f[p]=-1,n[p]=-1,l&=~x}}function _n(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var f=31-oe(l),p=1<<f;p&r|n[f]&r&&(n[f]|=r),l&=~p}}var st=0;function Bi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,Er,Si,zi,Lt,fn=!1,In=[],Ut=null,$t=null,yn=null,Tr=new Map,ko=new Map,Ar=[],S_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xh(n,r){switch(n){case"focusin":case"focusout":Ut=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":Tr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(r.pointerId)}}function Bo(n,r,l,f,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:r,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[p]},r!==null&&(r=Qo(r),r!==null&&Er(r)),n):(n.eventSystemFlags|=f,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function M_(n,r,l,f,p){switch(r){case"focusin":return Ut=Bo(Ut,n,r,l,f,p),!0;case"dragenter":return $t=Bo($t,n,r,l,f,p),!0;case"mouseover":return yn=Bo(yn,n,r,l,f,p),!0;case"pointerover":var x=p.pointerId;return Tr.set(x,Bo(Tr.get(x)||null,n,r,l,f,p)),!0;case"gotpointercapture":return x=p.pointerId,ko.set(x,Bo(ko.get(x)||null,n,r,l,f,p)),!0}return!1}function qh(n){var r=ns(n.target);if(r!==null){var l=Oi(r);if(l!==null){if(r=l.tag,r===13){if(r=ki(l),r!==null){n.blockedOn=r,Lt(n.priority,function(){Si(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ga(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Yc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);Fe=f,l.target.dispatchEvent(f),Fe=null}else return r=Qo(l),r!==null&&Er(r),n.blockedOn=l,!1;r.shift()}return!0}function Yh(n,r,l){Ga(n)&&l.delete(r)}function w_(){fn=!1,Ut!==null&&Ga(Ut)&&(Ut=null),$t!==null&&Ga($t)&&($t=null),yn!==null&&Ga(yn)&&(yn=null),Tr.forEach(Yh),ko.forEach(Yh)}function zo(n,r){n.blockedOn===r&&(n.blockedOn=null,fn||(fn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,w_)))}function Ho(n){function r(p){return zo(p,n)}if(0<In.length){zo(In[0],n);for(var l=1;l<In.length;l++){var f=In[l];f.blockedOn===n&&(f.blockedOn=null)}}for(Ut!==null&&zo(Ut,n),$t!==null&&zo($t,n),yn!==null&&zo(yn,n),Tr.forEach(r),ko.forEach(r),l=0;l<Ar.length;l++)f=Ar[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<Ar.length&&(l=Ar[0],l.blockedOn===null);)qh(l),l.blockedOn===null&&Ar.shift()}var Us=P.ReactCurrentBatchConfig,Va=!0;function E_(n,r,l,f){var p=st,x=Us.transition;Us.transition=null;try{st=1,qc(n,r,l,f)}finally{st=p,Us.transition=x}}function T_(n,r,l,f){var p=st,x=Us.transition;Us.transition=null;try{st=4,qc(n,r,l,f)}finally{st=p,Us.transition=x}}function qc(n,r,l,f){if(Va){var p=Yc(n,r,l,f);if(p===null)uu(n,r,f,Wa,l),Xh(n,f);else if(M_(p,n,r,l,f))f.stopPropagation();else if(Xh(n,f),r&4&&-1<S_.indexOf(n)){for(;p!==null;){var x=Qo(p);if(x!==null&&xn(x),x=Yc(n,r,l,f),x===null&&uu(n,r,f,Wa,l),x===p)break;p=x}p!==null&&f.stopPropagation()}else uu(n,r,f,null,l)}}var Wa=null;function Yc(n,r,l,f){if(Wa=null,n=he(f),n=ns(n),n!==null)if(r=Oi(n),r===null)n=null;else if(l=r.tag,l===13){if(n=ki(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Wa=n,null}function $h(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ba()){case Oo:return 1;case za:return 4;case Ds:case Ha:return 16;case L:return 536870912;default:return 16}default:return 16}}var br=null,$c=null,Xa=null;function jh(){if(Xa)return Xa;var n,r=$c,l=r.length,f,p="value"in br?br.value:br.textContent,x=p.length;for(n=0;n<l&&r[n]===p[n];n++);var R=l-n;for(f=1;f<=R&&r[l-f]===p[x-f];f++);return Xa=p.slice(n,1<f?1-f:void 0)}function qa(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Ya(){return!0}function Kh(){return!1}function ii(n){function r(l,f,p,x,R){this._reactName=l,this._targetInst=p,this.type=f,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(l=n[G],this[G]=l?l(x):x[G]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ya:Kh,this.isPropagationStopped=Kh,this}return X(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ya)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ya)},persist:function(){},isPersistent:Ya}),r}var Fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jc=ii(Fs),Go=X({},Fs,{view:0,detail:0}),A_=ii(Go),Kc,Zc,Vo,$a=X({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Vo&&(Vo&&n.type==="mousemove"?(Kc=n.screenX-Vo.screenX,Zc=n.screenY-Vo.screenY):Zc=Kc=0,Vo=n),Kc)},movementY:function(n){return"movementY"in n?n.movementY:Zc}}),Zh=ii($a),b_=X({},$a,{dataTransfer:0}),R_=ii(b_),C_=X({},Go,{relatedTarget:0}),Jc=ii(C_),P_=X({},Fs,{animationName:0,elapsedTime:0,pseudoElement:0}),L_=ii(P_),N_=X({},Fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),I_=ii(N_),D_=X({},Fs,{data:0}),Jh=ii(D_),U_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},F_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},O_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function k_(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=O_[n])?!!r[n]:!1}function Qc(){return k_}var B_=X({},Go,{key:function(n){if(n.key){var r=U_[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=qa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?F_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qc,charCode:function(n){return n.type==="keypress"?qa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?qa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),z_=ii(B_),H_=X({},$a,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qh=ii(H_),G_=X({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qc}),V_=ii(G_),W_=X({},Fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),X_=ii(W_),q_=X({},$a,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Y_=ii(q_),$_=[9,13,27,32],eu=u&&"CompositionEvent"in window,Wo=null;u&&"documentMode"in document&&(Wo=document.documentMode);var j_=u&&"TextEvent"in window&&!Wo,ep=u&&(!eu||Wo&&8<Wo&&11>=Wo),tp=" ",np=!1;function ip(n,r){switch(n){case"keyup":return $_.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Os=!1;function K_(n,r){switch(n){case"compositionend":return rp(r);case"keypress":return r.which!==32?null:(np=!0,tp);case"textInput":return n=r.data,n===tp&&np?null:n;default:return null}}function Z_(n,r){if(Os)return n==="compositionend"||!eu&&ip(n,r)?(n=jh(),Xa=$c=br=null,Os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return ep&&r.locale!=="ko"?null:r.data;default:return null}}var J_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!J_[n.type]:r==="textarea"}function op(n,r,l,f){me(f),r=Qa(r,"onChange"),0<r.length&&(l=new jc("onChange","change",null,l,f),n.push({event:l,listeners:r}))}var Xo=null,qo=null;function Q_(n){Ep(n,0)}function ja(n){var r=Gs(n);if(Ne(r))return n}function ex(n,r){if(n==="change")return r}var ap=!1;if(u){var tu;if(u){var nu="oninput"in document;if(!nu){var lp=document.createElement("div");lp.setAttribute("oninput","return;"),nu=typeof lp.oninput=="function"}tu=nu}else tu=!1;ap=tu&&(!document.documentMode||9<document.documentMode)}function cp(){Xo&&(Xo.detachEvent("onpropertychange",up),qo=Xo=null)}function up(n){if(n.propertyName==="value"&&ja(qo)){var r=[];op(r,qo,n,he(n)),dt(Q_,r)}}function tx(n,r,l){n==="focusin"?(cp(),Xo=r,qo=l,Xo.attachEvent("onpropertychange",up)):n==="focusout"&&cp()}function nx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ja(qo)}function ix(n,r){if(n==="click")return ja(r)}function rx(n,r){if(n==="input"||n==="change")return ja(r)}function sx(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Mi=typeof Object.is=="function"?Object.is:sx;function Yo(n,r){if(Mi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),f=Object.keys(r);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var p=l[f];if(!d.call(r,p)||!Mi(n[p],r[p]))return!1}return!0}function fp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function dp(n,r){var l=fp(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=r&&f>=r)return{node:l,offset:r-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=fp(l)}}function hp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?hp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function pp(){for(var n=window,r=ft();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=ft(n.document)}return r}function iu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function ox(n){var r=pp(),l=n.focusedElem,f=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&hp(l.ownerDocument.documentElement,l)){if(f!==null&&iu(l)){if(r=f.start,n=f.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=l.textContent.length,x=Math.min(f.start,p);f=f.end===void 0?x:Math.min(f.end,p),!n.extend&&x>f&&(p=f,f=x,x=p),p=dp(l,x);var R=dp(l,f);p&&R&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),x>f?(n.addRange(r),n.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ax=u&&"documentMode"in document&&11>=document.documentMode,ks=null,ru=null,$o=null,su=!1;function mp(n,r,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;su||ks==null||ks!==ft(f)||(f=ks,"selectionStart"in f&&iu(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),$o&&Yo($o,f)||($o=f,f=Qa(ru,"onSelect"),0<f.length&&(r=new jc("onSelect","select",null,r,l),n.push({event:r,listeners:f}),r.target=ks)))}function Ka(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Bs={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionend:Ka("Transition","TransitionEnd")},ou={},gp={};u&&(gp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function Za(n){if(ou[n])return ou[n];if(!Bs[n])return n;var r=Bs[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in gp)return ou[n]=r[l];return n}var vp=Za("animationend"),_p=Za("animationiteration"),xp=Za("animationstart"),yp=Za("transitionend"),Sp=new Map,Mp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rr(n,r){Sp.set(n,r),a(r,[n])}for(var au=0;au<Mp.length;au++){var lu=Mp[au],lx=lu.toLowerCase(),cx=lu[0].toUpperCase()+lu.slice(1);Rr(lx,"on"+cx)}Rr(vp,"onAnimationEnd"),Rr(_p,"onAnimationIteration"),Rr(xp,"onAnimationStart"),Rr("dblclick","onDoubleClick"),Rr("focusin","onFocus"),Rr("focusout","onBlur"),Rr(yp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ux=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function wp(n,r,l){var f=n.type||"unknown-event";n.currentTarget=l,Oa(f,r,void 0,n),n.currentTarget=null}function Ep(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],p=f.event;f=f.listeners;e:{var x=void 0;if(r)for(var R=f.length-1;0<=R;R--){var G=f[R],J=G.instance,pe=G.currentTarget;if(G=G.listener,J!==x&&p.isPropagationStopped())break e;wp(p,G,pe),x=J}else for(R=0;R<f.length;R++){if(G=f[R],J=G.instance,pe=G.currentTarget,G=G.listener,J!==x&&p.isPropagationStopped())break e;wp(p,G,pe),x=J}}}if(Nn)throw n=Ns,Nn=!1,Ns=null,n}function tn(n,r){var l=r[gu];l===void 0&&(l=r[gu]=new Set);var f=n+"__bubble";l.has(f)||(Tp(r,n,2,!1),l.add(f))}function cu(n,r,l){var f=0;r&&(f|=4),Tp(l,n,f,r)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function Ko(n){if(!n[Ja]){n[Ja]=!0,i.forEach(function(l){l!=="selectionchange"&&(ux.has(l)||cu(l,!1,n),cu(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Ja]||(r[Ja]=!0,cu("selectionchange",!1,r))}}function Tp(n,r,l,f){switch($h(r)){case 1:var p=E_;break;case 4:p=T_;break;default:p=qc}l=p.bind(null,r,l,n),p=void 0,!yt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),f?p!==void 0?n.addEventListener(r,l,{capture:!0,passive:p}):n.addEventListener(r,l,!0):p!==void 0?n.addEventListener(r,l,{passive:p}):n.addEventListener(r,l,!1)}function uu(n,r,l,f,p){var x=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var R=f.tag;if(R===3||R===4){var G=f.stateNode.containerInfo;if(G===p||G.nodeType===8&&G.parentNode===p)break;if(R===4)for(R=f.return;R!==null;){var J=R.tag;if((J===3||J===4)&&(J=R.stateNode.containerInfo,J===p||J.nodeType===8&&J.parentNode===p))return;R=R.return}for(;G!==null;){if(R=ns(G),R===null)return;if(J=R.tag,J===5||J===6){f=x=R;continue e}G=G.parentNode}}f=f.return}dt(function(){var pe=x,be=he(l),Ce=[];e:{var Ae=Sp.get(n);if(Ae!==void 0){var Ke=jc,nt=n;switch(n){case"keypress":if(qa(l)===0)break e;case"keydown":case"keyup":Ke=z_;break;case"focusin":nt="focus",Ke=Jc;break;case"focusout":nt="blur",Ke=Jc;break;case"beforeblur":case"afterblur":Ke=Jc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ke=Zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ke=R_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ke=V_;break;case vp:case _p:case xp:Ke=L_;break;case yp:Ke=X_;break;case"scroll":Ke=A_;break;case"wheel":Ke=Y_;break;case"copy":case"cut":case"paste":Ke=I_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ke=Qh}var rt=(r&4)!==0,pn=!rt&&n==="scroll",ce=rt?Ae!==null?Ae+"Capture":null:Ae;rt=[];for(var ee=pe,fe;ee!==null;){fe=ee;var Ue=fe.stateNode;if(fe.tag===5&&Ue!==null&&(fe=Ue,ce!==null&&(Ue=we(ee,ce),Ue!=null&&rt.push(Zo(ee,Ue,fe)))),pn)break;ee=ee.return}0<rt.length&&(Ae=new Ke(Ae,nt,null,l,be),Ce.push({event:Ae,listeners:rt}))}}if((r&7)===0){e:{if(Ae=n==="mouseover"||n==="pointerover",Ke=n==="mouseout"||n==="pointerout",Ae&&l!==Fe&&(nt=l.relatedTarget||l.fromElement)&&(ns(nt)||nt[ir]))break e;if((Ke||Ae)&&(Ae=be.window===be?be:(Ae=be.ownerDocument)?Ae.defaultView||Ae.parentWindow:window,Ke?(nt=l.relatedTarget||l.toElement,Ke=pe,nt=nt?ns(nt):null,nt!==null&&(pn=Oi(nt),nt!==pn||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ke=null,nt=pe),Ke!==nt)){if(rt=Zh,Ue="onMouseLeave",ce="onMouseEnter",ee="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Qh,Ue="onPointerLeave",ce="onPointerEnter",ee="pointer"),pn=Ke==null?Ae:Gs(Ke),fe=nt==null?Ae:Gs(nt),Ae=new rt(Ue,ee+"leave",Ke,l,be),Ae.target=pn,Ae.relatedTarget=fe,Ue=null,ns(be)===pe&&(rt=new rt(ce,ee+"enter",nt,l,be),rt.target=fe,rt.relatedTarget=pn,Ue=rt),pn=Ue,Ke&&nt)t:{for(rt=Ke,ce=nt,ee=0,fe=rt;fe;fe=zs(fe))ee++;for(fe=0,Ue=ce;Ue;Ue=zs(Ue))fe++;for(;0<ee-fe;)rt=zs(rt),ee--;for(;0<fe-ee;)ce=zs(ce),fe--;for(;ee--;){if(rt===ce||ce!==null&&rt===ce.alternate)break t;rt=zs(rt),ce=zs(ce)}rt=null}else rt=null;Ke!==null&&Ap(Ce,Ae,Ke,rt,!1),nt!==null&&pn!==null&&Ap(Ce,pn,nt,rt,!0)}}e:{if(Ae=pe?Gs(pe):window,Ke=Ae.nodeName&&Ae.nodeName.toLowerCase(),Ke==="select"||Ke==="input"&&Ae.type==="file")var ot=ex;else if(sp(Ae))if(ap)ot=rx;else{ot=nx;var ht=tx}else(Ke=Ae.nodeName)&&Ke.toLowerCase()==="input"&&(Ae.type==="checkbox"||Ae.type==="radio")&&(ot=ix);if(ot&&(ot=ot(n,pe))){op(Ce,ot,l,be);break e}ht&&ht(n,Ae,pe),n==="focusout"&&(ht=Ae._wrapperState)&&ht.controlled&&Ae.type==="number"&&Qt(Ae,"number",Ae.value)}switch(ht=pe?Gs(pe):window,n){case"focusin":(sp(ht)||ht.contentEditable==="true")&&(ks=ht,ru=pe,$o=null);break;case"focusout":$o=ru=ks=null;break;case"mousedown":su=!0;break;case"contextmenu":case"mouseup":case"dragend":su=!1,mp(Ce,l,be);break;case"selectionchange":if(ax)break;case"keydown":case"keyup":mp(Ce,l,be)}var pt;if(eu)e:{switch(n){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Os?ip(n,l)&&(gt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(gt="onCompositionStart");gt&&(ep&&l.locale!=="ko"&&(Os||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Os&&(pt=jh()):(br=be,$c="value"in br?br.value:br.textContent,Os=!0)),ht=Qa(pe,gt),0<ht.length&&(gt=new Jh(gt,n,null,l,be),Ce.push({event:gt,listeners:ht}),pt?gt.data=pt:(pt=rp(l),pt!==null&&(gt.data=pt)))),(pt=j_?K_(n,l):Z_(n,l))&&(pe=Qa(pe,"onBeforeInput"),0<pe.length&&(be=new Jh("onBeforeInput","beforeinput",null,l,be),Ce.push({event:be,listeners:pe}),be.data=pt))}Ep(Ce,r)})}function Zo(n,r,l){return{instance:n,listener:r,currentTarget:l}}function Qa(n,r){for(var l=r+"Capture",f=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=we(n,l),x!=null&&f.unshift(Zo(n,x,p)),x=we(n,r),x!=null&&f.push(Zo(n,x,p))),n=n.return}return f}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ap(n,r,l,f,p){for(var x=r._reactName,R=[];l!==null&&l!==f;){var G=l,J=G.alternate,pe=G.stateNode;if(J!==null&&J===f)break;G.tag===5&&pe!==null&&(G=pe,p?(J=we(l,x),J!=null&&R.unshift(Zo(l,J,G))):p||(J=we(l,x),J!=null&&R.push(Zo(l,J,G)))),l=l.return}R.length!==0&&n.push({event:r,listeners:R})}var fx=/\r\n?/g,dx=/\u0000|\uFFFD/g;function bp(n){return(typeof n=="string"?n:""+n).replace(fx,`
`).replace(dx,"")}function el(n,r,l){if(r=bp(r),bp(n)!==r&&l)throw Error(t(425))}function tl(){}var fu=null,du=null;function hu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var pu=typeof setTimeout=="function"?setTimeout:void 0,hx=typeof clearTimeout=="function"?clearTimeout:void 0,Rp=typeof Promise=="function"?Promise:void 0,px=typeof queueMicrotask=="function"?queueMicrotask:typeof Rp<"u"?function(n){return Rp.resolve(null).then(n).catch(mx)}:pu;function mx(n){setTimeout(function(){throw n})}function mu(n,r){var l=r,f=0;do{var p=l.nextSibling;if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(f===0){n.removeChild(p),Ho(r);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=p}while(l);Ho(r)}function Cr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Cp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Hs=Math.random().toString(36).slice(2),Hi="__reactFiber$"+Hs,Jo="__reactProps$"+Hs,ir="__reactContainer$"+Hs,gu="__reactEvents$"+Hs,gx="__reactListeners$"+Hs,vx="__reactHandles$"+Hs;function ns(n){var r=n[Hi];if(r)return r;for(var l=n.parentNode;l;){if(r=l[ir]||l[Hi]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Cp(n);n!==null;){if(l=n[Hi])return l;n=Cp(n)}return r}n=l,l=n.parentNode}return null}function Qo(n){return n=n[Hi]||n[ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function nl(n){return n[Jo]||null}var vu=[],Vs=-1;function Pr(n){return{current:n}}function nn(n){0>Vs||(n.current=vu[Vs],vu[Vs]=null,Vs--)}function Jt(n,r){Vs++,vu[Vs]=n.current,n.current=r}var Lr={},Dn=Pr(Lr),$n=Pr(!1),is=Lr;function Ws(n,r){var l=n.type.contextTypes;if(!l)return Lr;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in l)p[x]=r[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function jn(n){return n=n.childContextTypes,n!=null}function il(){nn($n),nn(Dn)}function Pp(n,r,l){if(Dn.current!==Lr)throw Error(t(168));Jt(Dn,r),Jt($n,l)}function Lp(n,r,l){var f=n.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var p in f)if(!(p in r))throw Error(t(108,Re(n)||"Unknown",p));return X({},l,f)}function rl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Lr,is=Dn.current,Jt(Dn,n),Jt($n,$n.current),!0}function Np(n,r,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=Lp(n,r,is),f.__reactInternalMemoizedMergedChildContext=n,nn($n),nn(Dn),Jt(Dn,n)):nn($n),Jt($n,l)}var rr=null,sl=!1,_u=!1;function Ip(n){rr===null?rr=[n]:rr.push(n)}function _x(n){sl=!0,Ip(n)}function Nr(){if(!_u&&rr!==null){_u=!0;var n=0,r=st;try{var l=rr;for(st=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}rr=null,sl=!1}catch(p){throw rr!==null&&(rr=rr.slice(n+1)),Uo(Oo,Nr),p}finally{st=r,_u=!1}}return null}var Xs=[],qs=0,ol=null,al=0,di=[],hi=0,rs=null,sr=1,or="";function ss(n,r){Xs[qs++]=al,Xs[qs++]=ol,ol=n,al=r}function Dp(n,r,l){di[hi++]=sr,di[hi++]=or,di[hi++]=rs,rs=n;var f=sr;n=or;var p=32-oe(f)-1;f&=~(1<<p),l+=1;var x=32-oe(r)+p;if(30<x){var R=p-p%5;x=(f&(1<<R)-1).toString(32),f>>=R,p-=R,sr=1<<32-oe(r)+p|l<<p|f,or=x+n}else sr=1<<x|l<<p|f,or=n}function xu(n){n.return!==null&&(ss(n,1),Dp(n,1,0))}function yu(n){for(;n===ol;)ol=Xs[--qs],Xs[qs]=null,al=Xs[--qs],Xs[qs]=null;for(;n===rs;)rs=di[--hi],di[hi]=null,or=di[--hi],di[hi]=null,sr=di[--hi],di[hi]=null}var ri=null,si=null,an=!1,wi=null;function Up(n,r){var l=vi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function Fp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ri=n,si=Cr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ri=n,si=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=rs!==null?{id:sr,overflow:or}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=vi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ri=n,si=null,!0):!1;default:return!1}}function Su(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Mu(n){if(an){var r=si;if(r){var l=r;if(!Fp(n,r)){if(Su(n))throw Error(t(418));r=Cr(l.nextSibling);var f=ri;r&&Fp(n,r)?Up(f,l):(n.flags=n.flags&-4097|2,an=!1,ri=n)}}else{if(Su(n))throw Error(t(418));n.flags=n.flags&-4097|2,an=!1,ri=n}}}function Op(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function ll(n){if(n!==ri)return!1;if(!an)return Op(n),an=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!hu(n.type,n.memoizedProps)),r&&(r=si)){if(Su(n))throw kp(),Error(t(418));for(;r;)Up(n,r),r=Cr(r.nextSibling)}if(Op(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){si=Cr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}si=null}}else si=ri?Cr(n.stateNode.nextSibling):null;return!0}function kp(){for(var n=si;n;)n=Cr(n.nextSibling)}function Ys(){si=ri=null,an=!1}function wu(n){wi===null?wi=[n]:wi.push(n)}var xx=P.ReactCurrentBatchConfig;function ea(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var p=f,x=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(R){var G=p.refs;R===null?delete G[x]:G[x]=R},r._stringRef=x,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function cl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Bp(n){var r=n._init;return r(n._payload)}function zp(n){function r(ce,ee){if(n){var fe=ce.deletions;fe===null?(ce.deletions=[ee],ce.flags|=16):fe.push(ee)}}function l(ce,ee){if(!n)return null;for(;ee!==null;)r(ce,ee),ee=ee.sibling;return null}function f(ce,ee){for(ce=new Map;ee!==null;)ee.key!==null?ce.set(ee.key,ee):ce.set(ee.index,ee),ee=ee.sibling;return ce}function p(ce,ee){return ce=zr(ce,ee),ce.index=0,ce.sibling=null,ce}function x(ce,ee,fe){return ce.index=fe,n?(fe=ce.alternate,fe!==null?(fe=fe.index,fe<ee?(ce.flags|=2,ee):fe):(ce.flags|=2,ee)):(ce.flags|=1048576,ee)}function R(ce){return n&&ce.alternate===null&&(ce.flags|=2),ce}function G(ce,ee,fe,Ue){return ee===null||ee.tag!==6?(ee=mf(fe,ce.mode,Ue),ee.return=ce,ee):(ee=p(ee,fe),ee.return=ce,ee)}function J(ce,ee,fe,Ue){var ot=fe.type;return ot===M?be(ce,ee,fe.props.children,Ue,fe.key):ee!==null&&(ee.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ne&&Bp(ot)===ee.type)?(Ue=p(ee,fe.props),Ue.ref=ea(ce,ee,fe),Ue.return=ce,Ue):(Ue=Il(fe.type,fe.key,fe.props,null,ce.mode,Ue),Ue.ref=ea(ce,ee,fe),Ue.return=ce,Ue)}function pe(ce,ee,fe,Ue){return ee===null||ee.tag!==4||ee.stateNode.containerInfo!==fe.containerInfo||ee.stateNode.implementation!==fe.implementation?(ee=gf(fe,ce.mode,Ue),ee.return=ce,ee):(ee=p(ee,fe.children||[]),ee.return=ce,ee)}function be(ce,ee,fe,Ue,ot){return ee===null||ee.tag!==7?(ee=hs(fe,ce.mode,Ue,ot),ee.return=ce,ee):(ee=p(ee,fe),ee.return=ce,ee)}function Ce(ce,ee,fe){if(typeof ee=="string"&&ee!==""||typeof ee=="number")return ee=mf(""+ee,ce.mode,fe),ee.return=ce,ee;if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:return fe=Il(ee.type,ee.key,ee.props,null,ce.mode,fe),fe.ref=ea(ce,null,ee),fe.return=ce,fe;case T:return ee=gf(ee,ce.mode,fe),ee.return=ce,ee;case ne:var Ue=ee._init;return Ce(ce,Ue(ee._payload),fe)}if(Ht(ee)||Y(ee))return ee=hs(ee,ce.mode,fe,null),ee.return=ce,ee;cl(ce,ee)}return null}function Ae(ce,ee,fe,Ue){var ot=ee!==null?ee.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return ot!==null?null:G(ce,ee,""+fe,Ue);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:return fe.key===ot?J(ce,ee,fe,Ue):null;case T:return fe.key===ot?pe(ce,ee,fe,Ue):null;case ne:return ot=fe._init,Ae(ce,ee,ot(fe._payload),Ue)}if(Ht(fe)||Y(fe))return ot!==null?null:be(ce,ee,fe,Ue,null);cl(ce,fe)}return null}function Ke(ce,ee,fe,Ue,ot){if(typeof Ue=="string"&&Ue!==""||typeof Ue=="number")return ce=ce.get(fe)||null,G(ee,ce,""+Ue,ot);if(typeof Ue=="object"&&Ue!==null){switch(Ue.$$typeof){case N:return ce=ce.get(Ue.key===null?fe:Ue.key)||null,J(ee,ce,Ue,ot);case T:return ce=ce.get(Ue.key===null?fe:Ue.key)||null,pe(ee,ce,Ue,ot);case ne:var ht=Ue._init;return Ke(ce,ee,fe,ht(Ue._payload),ot)}if(Ht(Ue)||Y(Ue))return ce=ce.get(fe)||null,be(ee,ce,Ue,ot,null);cl(ee,Ue)}return null}function nt(ce,ee,fe,Ue){for(var ot=null,ht=null,pt=ee,gt=ee=0,bn=null;pt!==null&&gt<fe.length;gt++){pt.index>gt?(bn=pt,pt=null):bn=pt.sibling;var kt=Ae(ce,pt,fe[gt],Ue);if(kt===null){pt===null&&(pt=bn);break}n&&pt&&kt.alternate===null&&r(ce,pt),ee=x(kt,ee,gt),ht===null?ot=kt:ht.sibling=kt,ht=kt,pt=bn}if(gt===fe.length)return l(ce,pt),an&&ss(ce,gt),ot;if(pt===null){for(;gt<fe.length;gt++)pt=Ce(ce,fe[gt],Ue),pt!==null&&(ee=x(pt,ee,gt),ht===null?ot=pt:ht.sibling=pt,ht=pt);return an&&ss(ce,gt),ot}for(pt=f(ce,pt);gt<fe.length;gt++)bn=Ke(pt,ce,gt,fe[gt],Ue),bn!==null&&(n&&bn.alternate!==null&&pt.delete(bn.key===null?gt:bn.key),ee=x(bn,ee,gt),ht===null?ot=bn:ht.sibling=bn,ht=bn);return n&&pt.forEach(function(Hr){return r(ce,Hr)}),an&&ss(ce,gt),ot}function rt(ce,ee,fe,Ue){var ot=Y(fe);if(typeof ot!="function")throw Error(t(150));if(fe=ot.call(fe),fe==null)throw Error(t(151));for(var ht=ot=null,pt=ee,gt=ee=0,bn=null,kt=fe.next();pt!==null&&!kt.done;gt++,kt=fe.next()){pt.index>gt?(bn=pt,pt=null):bn=pt.sibling;var Hr=Ae(ce,pt,kt.value,Ue);if(Hr===null){pt===null&&(pt=bn);break}n&&pt&&Hr.alternate===null&&r(ce,pt),ee=x(Hr,ee,gt),ht===null?ot=Hr:ht.sibling=Hr,ht=Hr,pt=bn}if(kt.done)return l(ce,pt),an&&ss(ce,gt),ot;if(pt===null){for(;!kt.done;gt++,kt=fe.next())kt=Ce(ce,kt.value,Ue),kt!==null&&(ee=x(kt,ee,gt),ht===null?ot=kt:ht.sibling=kt,ht=kt);return an&&ss(ce,gt),ot}for(pt=f(ce,pt);!kt.done;gt++,kt=fe.next())kt=Ke(pt,ce,gt,kt.value,Ue),kt!==null&&(n&&kt.alternate!==null&&pt.delete(kt.key===null?gt:kt.key),ee=x(kt,ee,gt),ht===null?ot=kt:ht.sibling=kt,ht=kt);return n&&pt.forEach(function(Jx){return r(ce,Jx)}),an&&ss(ce,gt),ot}function pn(ce,ee,fe,Ue){if(typeof fe=="object"&&fe!==null&&fe.type===M&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:e:{for(var ot=fe.key,ht=ee;ht!==null;){if(ht.key===ot){if(ot=fe.type,ot===M){if(ht.tag===7){l(ce,ht.sibling),ee=p(ht,fe.props.children),ee.return=ce,ce=ee;break e}}else if(ht.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ne&&Bp(ot)===ht.type){l(ce,ht.sibling),ee=p(ht,fe.props),ee.ref=ea(ce,ht,fe),ee.return=ce,ce=ee;break e}l(ce,ht);break}else r(ce,ht);ht=ht.sibling}fe.type===M?(ee=hs(fe.props.children,ce.mode,Ue,fe.key),ee.return=ce,ce=ee):(Ue=Il(fe.type,fe.key,fe.props,null,ce.mode,Ue),Ue.ref=ea(ce,ee,fe),Ue.return=ce,ce=Ue)}return R(ce);case T:e:{for(ht=fe.key;ee!==null;){if(ee.key===ht)if(ee.tag===4&&ee.stateNode.containerInfo===fe.containerInfo&&ee.stateNode.implementation===fe.implementation){l(ce,ee.sibling),ee=p(ee,fe.children||[]),ee.return=ce,ce=ee;break e}else{l(ce,ee);break}else r(ce,ee);ee=ee.sibling}ee=gf(fe,ce.mode,Ue),ee.return=ce,ce=ee}return R(ce);case ne:return ht=fe._init,pn(ce,ee,ht(fe._payload),Ue)}if(Ht(fe))return nt(ce,ee,fe,Ue);if(Y(fe))return rt(ce,ee,fe,Ue);cl(ce,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,ee!==null&&ee.tag===6?(l(ce,ee.sibling),ee=p(ee,fe),ee.return=ce,ce=ee):(l(ce,ee),ee=mf(fe,ce.mode,Ue),ee.return=ce,ce=ee),R(ce)):l(ce,ee)}return pn}var $s=zp(!0),Hp=zp(!1),ul=Pr(null),fl=null,js=null,Eu=null;function Tu(){Eu=js=fl=null}function Au(n){var r=ul.current;nn(ul),n._currentValue=r}function bu(n,r,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),n===l)break;n=n.return}}function Ks(n,r){fl=n,Eu=js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Kn=!0),n.firstContext=null)}function pi(n){var r=n._currentValue;if(Eu!==n)if(n={context:n,memoizedValue:r,next:null},js===null){if(fl===null)throw Error(t(308));js=n,fl.dependencies={lanes:0,firstContext:n}}else js=js.next=n;return r}var os=null;function Ru(n){os===null?os=[n]:os.push(n)}function Gp(n,r,l,f){var p=r.interleaved;return p===null?(l.next=l,Ru(r)):(l.next=p.next,p.next=l),r.interleaved=l,ar(n,f)}function ar(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Ir=!1;function Cu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Dr(n,r,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(Ot&2)!==0){var p=f.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),f.pending=r,ar(n,l)}return p=f.interleaved,p===null?(r.next=r,Ru(f)):(r.next=p.next,p.next=r),f.interleaved=r,ar(n,l)}function dl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,_n(n,l)}}function Wp(n,r){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var p=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var R={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?p=x=R:x=x.next=R,l=l.next}while(l!==null);x===null?p=x=r:x=x.next=r}else p=x=r;l={baseState:f.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function hl(n,r,l,f){var p=n.updateQueue;Ir=!1;var x=p.firstBaseUpdate,R=p.lastBaseUpdate,G=p.shared.pending;if(G!==null){p.shared.pending=null;var J=G,pe=J.next;J.next=null,R===null?x=pe:R.next=pe,R=J;var be=n.alternate;be!==null&&(be=be.updateQueue,G=be.lastBaseUpdate,G!==R&&(G===null?be.firstBaseUpdate=pe:G.next=pe,be.lastBaseUpdate=J))}if(x!==null){var Ce=p.baseState;R=0,be=pe=J=null,G=x;do{var Ae=G.lane,Ke=G.eventTime;if((f&Ae)===Ae){be!==null&&(be=be.next={eventTime:Ke,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var nt=n,rt=G;switch(Ae=r,Ke=l,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Ce=nt.call(Ke,Ce,Ae);break e}Ce=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ae=typeof nt=="function"?nt.call(Ke,Ce,Ae):nt,Ae==null)break e;Ce=X({},Ce,Ae);break e;case 2:Ir=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,Ae=p.effects,Ae===null?p.effects=[G]:Ae.push(G))}else Ke={eventTime:Ke,lane:Ae,tag:G.tag,payload:G.payload,callback:G.callback,next:null},be===null?(pe=be=Ke,J=Ce):be=be.next=Ke,R|=Ae;if(G=G.next,G===null){if(G=p.shared.pending,G===null)break;Ae=G,G=Ae.next,Ae.next=null,p.lastBaseUpdate=Ae,p.shared.pending=null}}while(!0);if(be===null&&(J=Ce),p.baseState=J,p.firstBaseUpdate=pe,p.lastBaseUpdate=be,r=p.shared.interleaved,r!==null){p=r;do R|=p.lane,p=p.next;while(p!==r)}else x===null&&(p.shared.lanes=0);cs|=R,n.lanes=R,n.memoizedState=Ce}}function Xp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var f=n[r],p=f.callback;if(p!==null){if(f.callback=null,f=l,typeof p!="function")throw Error(t(191,p));p.call(f)}}}var ta={},Gi=Pr(ta),na=Pr(ta),ia=Pr(ta);function as(n){if(n===ta)throw Error(t(174));return n}function Pu(n,r){switch(Jt(ia,r),Jt(na,n),Jt(Gi,ta),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:He(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=He(r,n)}nn(Gi),Jt(Gi,r)}function Zs(){nn(Gi),nn(na),nn(ia)}function qp(n){as(ia.current);var r=as(Gi.current),l=He(r,n.type);r!==l&&(Jt(na,n),Jt(Gi,l))}function Lu(n){na.current===n&&(nn(Gi),nn(na))}var ln=Pr(0);function pl(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Nu=[];function Iu(){for(var n=0;n<Nu.length;n++)Nu[n]._workInProgressVersionPrimary=null;Nu.length=0}var ml=P.ReactCurrentDispatcher,Du=P.ReactCurrentBatchConfig,ls=0,cn=null,Sn=null,Tn=null,gl=!1,ra=!1,sa=0,yx=0;function Un(){throw Error(t(321))}function Uu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Mi(n[l],r[l]))return!1;return!0}function Fu(n,r,l,f,p,x){if(ls=x,cn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,ml.current=n===null||n.memoizedState===null?Ex:Tx,n=l(f,p),ra){x=0;do{if(ra=!1,sa=0,25<=x)throw Error(t(301));x+=1,Tn=Sn=null,r.updateQueue=null,ml.current=Ax,n=l(f,p)}while(ra)}if(ml.current=xl,r=Sn!==null&&Sn.next!==null,ls=0,Tn=Sn=cn=null,gl=!1,r)throw Error(t(300));return n}function Ou(){var n=sa!==0;return sa=0,n}function Vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?cn.memoizedState=Tn=n:Tn=Tn.next=n,Tn}function mi(){if(Sn===null){var n=cn.alternate;n=n!==null?n.memoizedState:null}else n=Sn.next;var r=Tn===null?cn.memoizedState:Tn.next;if(r!==null)Tn=r,Sn=n;else{if(n===null)throw Error(t(310));Sn=n,n={memoizedState:Sn.memoizedState,baseState:Sn.baseState,baseQueue:Sn.baseQueue,queue:Sn.queue,next:null},Tn===null?cn.memoizedState=Tn=n:Tn=Tn.next=n}return Tn}function oa(n,r){return typeof r=="function"?r(n):r}function ku(n){var r=mi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=Sn,p=f.baseQueue,x=l.pending;if(x!==null){if(p!==null){var R=p.next;p.next=x.next,x.next=R}f.baseQueue=p=x,l.pending=null}if(p!==null){x=p.next,f=f.baseState;var G=R=null,J=null,pe=x;do{var be=pe.lane;if((ls&be)===be)J!==null&&(J=J.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),f=pe.hasEagerState?pe.eagerState:n(f,pe.action);else{var Ce={lane:be,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};J===null?(G=J=Ce,R=f):J=J.next=Ce,cn.lanes|=be,cs|=be}pe=pe.next}while(pe!==null&&pe!==x);J===null?R=f:J.next=G,Mi(f,r.memoizedState)||(Kn=!0),r.memoizedState=f,r.baseState=R,r.baseQueue=J,l.lastRenderedState=f}if(n=l.interleaved,n!==null){p=n;do x=p.lane,cn.lanes|=x,cs|=x,p=p.next;while(p!==n)}else p===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Bu(n){var r=mi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,p=l.pending,x=r.memoizedState;if(p!==null){l.pending=null;var R=p=p.next;do x=n(x,R.action),R=R.next;while(R!==p);Mi(x,r.memoizedState)||(Kn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),l.lastRenderedState=x}return[x,f]}function Yp(){}function $p(n,r){var l=cn,f=mi(),p=r(),x=!Mi(f.memoizedState,p);if(x&&(f.memoizedState=p,Kn=!0),f=f.queue,zu(Zp.bind(null,l,f,n),[n]),f.getSnapshot!==r||x||Tn!==null&&Tn.memoizedState.tag&1){if(l.flags|=2048,aa(9,Kp.bind(null,l,f,p,r),void 0,null),An===null)throw Error(t(349));(ls&30)!==0||jp(l,r,p)}return p}function jp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=cn.updateQueue,r===null?(r={lastEffect:null,stores:null},cn.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Kp(n,r,l,f){r.value=l,r.getSnapshot=f,Jp(r)&&Qp(n)}function Zp(n,r,l){return l(function(){Jp(r)&&Qp(n)})}function Jp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Mi(n,l)}catch{return!0}}function Qp(n){var r=ar(n,1);r!==null&&bi(r,n,1,-1)}function em(n){var r=Vi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:n},r.queue=n,n=n.dispatch=wx.bind(null,cn,n),[r.memoizedState,n]}function aa(n,r,l,f){return n={tag:n,create:r,destroy:l,deps:f,next:null},r=cn.updateQueue,r===null?(r={lastEffect:null,stores:null},cn.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,r.lastEffect=n)),n}function tm(){return mi().memoizedState}function vl(n,r,l,f){var p=Vi();cn.flags|=n,p.memoizedState=aa(1|r,l,void 0,f===void 0?null:f)}function _l(n,r,l,f){var p=mi();f=f===void 0?null:f;var x=void 0;if(Sn!==null){var R=Sn.memoizedState;if(x=R.destroy,f!==null&&Uu(f,R.deps)){p.memoizedState=aa(r,l,x,f);return}}cn.flags|=n,p.memoizedState=aa(1|r,l,x,f)}function nm(n,r){return vl(8390656,8,n,r)}function zu(n,r){return _l(2048,8,n,r)}function im(n,r){return _l(4,2,n,r)}function rm(n,r){return _l(4,4,n,r)}function sm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function om(n,r,l){return l=l!=null?l.concat([n]):null,_l(4,4,sm.bind(null,r,n),l)}function Hu(){}function am(n,r){var l=mi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Uu(r,f[1])?f[0]:(l.memoizedState=[n,r],n)}function lm(n,r){var l=mi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Uu(r,f[1])?f[0]:(n=n(),l.memoizedState=[n,r],n)}function cm(n,r,l){return(ls&21)===0?(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=l):(Mi(l,r)||(l=Vt(),cn.lanes|=l,cs|=l,n.baseState=!0),r)}function Sx(n,r){var l=st;st=l!==0&&4>l?l:4,n(!0);var f=Du.transition;Du.transition={};try{n(!1),r()}finally{st=l,Du.transition=f}}function um(){return mi().memoizedState}function Mx(n,r,l){var f=kr(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},fm(n))dm(r,l);else if(l=Gp(n,r,l,f),l!==null){var p=Vn();bi(l,n,f,p),hm(l,r,f)}}function wx(n,r,l){var f=kr(n),p={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(fm(n))dm(r,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var R=r.lastRenderedState,G=x(R,l);if(p.hasEagerState=!0,p.eagerState=G,Mi(G,R)){var J=r.interleaved;J===null?(p.next=p,Ru(r)):(p.next=J.next,J.next=p),r.interleaved=p;return}}catch{}finally{}l=Gp(n,r,p,f),l!==null&&(p=Vn(),bi(l,n,f,p),hm(l,r,f))}}function fm(n){var r=n.alternate;return n===cn||r!==null&&r===cn}function dm(n,r){ra=gl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function hm(n,r,l){if((l&4194240)!==0){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,_n(n,l)}}var xl={readContext:pi,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},Ex={readContext:pi,useCallback:function(n,r){return Vi().memoizedState=[n,r===void 0?null:r],n},useContext:pi,useEffect:nm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,vl(4194308,4,sm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return vl(4194308,4,n,r)},useInsertionEffect:function(n,r){return vl(4,2,n,r)},useMemo:function(n,r){var l=Vi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var f=Vi();return r=l!==void 0?l(r):r,f.memoizedState=f.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},f.queue=n,n=n.dispatch=Mx.bind(null,cn,n),[f.memoizedState,n]},useRef:function(n){var r=Vi();return n={current:n},r.memoizedState=n},useState:em,useDebugValue:Hu,useDeferredValue:function(n){return Vi().memoizedState=n},useTransition:function(){var n=em(!1),r=n[0];return n=Sx.bind(null,n[1]),Vi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var f=cn,p=Vi();if(an){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),An===null)throw Error(t(349));(ls&30)!==0||jp(f,r,l)}p.memoizedState=l;var x={value:l,getSnapshot:r};return p.queue=x,nm(Zp.bind(null,f,x,n),[n]),f.flags|=2048,aa(9,Kp.bind(null,f,x,l,r),void 0,null),l},useId:function(){var n=Vi(),r=An.identifierPrefix;if(an){var l=or,f=sr;l=(f&~(1<<32-oe(f)-1)).toString(32)+l,r=":"+r+"R"+l,l=sa++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=yx++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Tx={readContext:pi,useCallback:am,useContext:pi,useEffect:zu,useImperativeHandle:om,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:ku,useRef:tm,useState:function(){return ku(oa)},useDebugValue:Hu,useDeferredValue:function(n){var r=mi();return cm(r,Sn.memoizedState,n)},useTransition:function(){var n=ku(oa)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Yp,useSyncExternalStore:$p,useId:um,unstable_isNewReconciler:!1},Ax={readContext:pi,useCallback:am,useContext:pi,useEffect:zu,useImperativeHandle:om,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:Bu,useRef:tm,useState:function(){return Bu(oa)},useDebugValue:Hu,useDeferredValue:function(n){var r=mi();return Sn===null?r.memoizedState=n:cm(r,Sn.memoizedState,n)},useTransition:function(){var n=Bu(oa)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Yp,useSyncExternalStore:$p,useId:um,unstable_isNewReconciler:!1};function Ei(n,r){if(n&&n.defaultProps){r=X({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Gu(n,r,l,f){r=n.memoizedState,l=l(f,r),l=l==null?r:X({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var yl={isMounted:function(n){return(n=n._reactInternals)?Oi(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var f=Vn(),p=kr(n),x=lr(f,p);x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,f),dl(r,n,p))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var f=Vn(),p=kr(n),x=lr(f,p);x.tag=1,x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,f),dl(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Vn(),f=kr(n),p=lr(l,f);p.tag=2,r!=null&&(p.callback=r),r=Dr(n,p,f),r!==null&&(bi(r,n,f,l),dl(r,n,f))}};function pm(n,r,l,f,p,x,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,R):r.prototype&&r.prototype.isPureReactComponent?!Yo(l,f)||!Yo(p,x):!0}function mm(n,r,l){var f=!1,p=Lr,x=r.contextType;return typeof x=="object"&&x!==null?x=pi(x):(p=jn(r)?is:Dn.current,f=r.contextTypes,x=(f=f!=null)?Ws(n,p):Lr),r=new r(l,x),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=yl,n.stateNode=r,r._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),r}function gm(n,r,l,f){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,f),r.state!==n&&yl.enqueueReplaceState(r,r.state,null)}function Vu(n,r,l,f){var p=n.stateNode;p.props=l,p.state=n.memoizedState,p.refs={},Cu(n);var x=r.contextType;typeof x=="object"&&x!==null?p.context=pi(x):(x=jn(r)?is:Dn.current,p.context=Ws(n,x)),p.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Gu(n,r,x,l),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&yl.enqueueReplaceState(p,p.state,null),hl(n,l,p,f),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Js(n,r){try{var l="",f=r;do l+=xe(f),f=f.return;while(f);var p=l}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:r,stack:p,digest:null}}function Wu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function Xu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var bx=typeof WeakMap=="function"?WeakMap:Map;function vm(n,r,l){l=lr(-1,l),l.tag=3,l.payload={element:null};var f=r.value;return l.callback=function(){bl||(bl=!0,af=f),Xu(n,r)},l}function _m(n,r,l){l=lr(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var p=r.value;l.payload=function(){return f(p)},l.callback=function(){Xu(n,r)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Xu(n,r),typeof f!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),l}function xm(n,r,l){var f=n.pingCache;if(f===null){f=n.pingCache=new bx;var p=new Set;f.set(r,p)}else p=f.get(r),p===void 0&&(p=new Set,f.set(r,p));p.has(l)||(p.add(l),n=Hx.bind(null,n,r,l),r.then(n,n))}function ym(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Sm(n,r,l,f,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=lr(-1,1),r.tag=2,Dr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Rx=P.ReactCurrentOwner,Kn=!1;function Gn(n,r,l,f){r.child=n===null?Hp(r,null,l,f):$s(r,n.child,l,f)}function Mm(n,r,l,f,p){l=l.render;var x=r.ref;return Ks(r,p),f=Fu(n,r,l,f,x,p),l=Ou(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(an&&l&&xu(r),r.flags|=1,Gn(n,r,f,p),r.child)}function wm(n,r,l,f,p){if(n===null){var x=l.type;return typeof x=="function"&&!pf(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=x,Em(n,r,x,f,p)):(n=Il(l.type,null,f,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(x=n.child,(n.lanes&p)===0){var R=x.memoizedProps;if(l=l.compare,l=l!==null?l:Yo,l(R,f)&&n.ref===r.ref)return cr(n,r,p)}return r.flags|=1,n=zr(x,f),n.ref=r.ref,n.return=r,r.child=n}function Em(n,r,l,f,p){if(n!==null){var x=n.memoizedProps;if(Yo(x,f)&&n.ref===r.ref)if(Kn=!1,r.pendingProps=f=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Kn=!0);else return r.lanes=n.lanes,cr(n,r,p)}return qu(n,r,l,f,p)}function Tm(n,r,l){var f=r.pendingProps,p=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Jt(eo,oi),oi|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Jt(eo,oi),oi|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,Jt(eo,oi),oi|=f}else x!==null?(f=x.baseLanes|l,r.memoizedState=null):f=l,Jt(eo,oi),oi|=f;return Gn(n,r,p,l),r.child}function Am(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function qu(n,r,l,f,p){var x=jn(l)?is:Dn.current;return x=Ws(r,x),Ks(r,p),l=Fu(n,r,l,f,x,p),f=Ou(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(an&&f&&xu(r),r.flags|=1,Gn(n,r,l,p),r.child)}function bm(n,r,l,f,p){if(jn(l)){var x=!0;rl(r)}else x=!1;if(Ks(r,p),r.stateNode===null)Ml(n,r),mm(r,l,f),Vu(r,l,f,p),f=!0;else if(n===null){var R=r.stateNode,G=r.memoizedProps;R.props=G;var J=R.context,pe=l.contextType;typeof pe=="object"&&pe!==null?pe=pi(pe):(pe=jn(l)?is:Dn.current,pe=Ws(r,pe));var be=l.getDerivedStateFromProps,Ce=typeof be=="function"||typeof R.getSnapshotBeforeUpdate=="function";Ce||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==f||J!==pe)&&gm(r,R,f,pe),Ir=!1;var Ae=r.memoizedState;R.state=Ae,hl(r,f,R,p),J=r.memoizedState,G!==f||Ae!==J||$n.current||Ir?(typeof be=="function"&&(Gu(r,l,be,f),J=r.memoizedState),(G=Ir||pm(r,l,G,f,Ae,J,pe))?(Ce||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=J),R.props=f,R.state=J,R.context=pe,f=G):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{R=r.stateNode,Vp(n,r),G=r.memoizedProps,pe=r.type===r.elementType?G:Ei(r.type,G),R.props=pe,Ce=r.pendingProps,Ae=R.context,J=l.contextType,typeof J=="object"&&J!==null?J=pi(J):(J=jn(l)?is:Dn.current,J=Ws(r,J));var Ke=l.getDerivedStateFromProps;(be=typeof Ke=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==Ce||Ae!==J)&&gm(r,R,f,J),Ir=!1,Ae=r.memoizedState,R.state=Ae,hl(r,f,R,p);var nt=r.memoizedState;G!==Ce||Ae!==nt||$n.current||Ir?(typeof Ke=="function"&&(Gu(r,l,Ke,f),nt=r.memoizedState),(pe=Ir||pm(r,l,pe,f,Ae,nt,J)||!1)?(be||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(f,nt,J),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(f,nt,J)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&Ae===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ae===n.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=nt),R.props=f,R.state=nt,R.context=J,f=pe):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&Ae===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ae===n.memoizedState||(r.flags|=1024),f=!1)}return Yu(n,r,l,f,x,p)}function Yu(n,r,l,f,p,x){Am(n,r);var R=(r.flags&128)!==0;if(!f&&!R)return p&&Np(r,l,!1),cr(n,r,x);f=r.stateNode,Rx.current=r;var G=R&&typeof l.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,n!==null&&R?(r.child=$s(r,n.child,null,x),r.child=$s(r,null,G,x)):Gn(n,r,G,x),r.memoizedState=f.state,p&&Np(r,l,!0),r.child}function Rm(n){var r=n.stateNode;r.pendingContext?Pp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Pp(n,r.context,!1),Pu(n,r.containerInfo)}function Cm(n,r,l,f,p){return Ys(),wu(p),r.flags|=256,Gn(n,r,l,f),r.child}var $u={dehydrated:null,treeContext:null,retryLane:0};function ju(n){return{baseLanes:n,cachePool:null,transitions:null}}function Pm(n,r,l){var f=r.pendingProps,p=ln.current,x=!1,R=(r.flags&128)!==0,G;if((G=R)||(G=n!==null&&n.memoizedState===null?!1:(p&2)!==0),G?(x=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Jt(ln,p&1),n===null)return Mu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=f.children,n=f.fallback,x?(f=r.mode,x=r.child,R={mode:"hidden",children:R},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=Dl(R,f,0,null),n=hs(n,f,l,null),x.return=r,n.return=r,x.sibling=n,r.child=x,r.child.memoizedState=ju(l),r.memoizedState=$u,n):Ku(r,R));if(p=n.memoizedState,p!==null&&(G=p.dehydrated,G!==null))return Cx(n,r,R,f,G,p,l);if(x){x=f.fallback,R=r.mode,p=n.child,G=p.sibling;var J={mode:"hidden",children:f.children};return(R&1)===0&&r.child!==p?(f=r.child,f.childLanes=0,f.pendingProps=J,r.deletions=null):(f=zr(p,J),f.subtreeFlags=p.subtreeFlags&14680064),G!==null?x=zr(G,x):(x=hs(x,R,l,null),x.flags|=2),x.return=r,f.return=r,f.sibling=x,r.child=f,f=x,x=r.child,R=n.child.memoizedState,R=R===null?ju(l):{baseLanes:R.baseLanes|l,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=n.childLanes&~l,r.memoizedState=$u,f}return x=n.child,n=x.sibling,f=zr(x,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=l),f.return=r,f.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=f,r.memoizedState=null,f}function Ku(n,r){return r=Dl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Sl(n,r,l,f){return f!==null&&wu(f),$s(r,n.child,null,l),n=Ku(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Cx(n,r,l,f,p,x,R){if(l)return r.flags&256?(r.flags&=-257,f=Wu(Error(t(422))),Sl(n,r,R,f)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(x=f.fallback,p=r.mode,f=Dl({mode:"visible",children:f.children},p,0,null),x=hs(x,p,R,null),x.flags|=2,f.return=r,x.return=r,f.sibling=x,r.child=f,(r.mode&1)!==0&&$s(r,n.child,null,R),r.child.memoizedState=ju(R),r.memoizedState=$u,x);if((r.mode&1)===0)return Sl(n,r,R,null);if(p.data==="$!"){if(f=p.nextSibling&&p.nextSibling.dataset,f)var G=f.dgst;return f=G,x=Error(t(419)),f=Wu(x,f,void 0),Sl(n,r,R,f)}if(G=(R&n.childLanes)!==0,Kn||G){if(f=An,f!==null){switch(R&-R){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(f.suspendedLanes|R))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,ar(n,p),bi(f,n,p,-1))}return hf(),f=Wu(Error(t(421))),Sl(n,r,R,f)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=Gx.bind(null,n),p._reactRetry=r,null):(n=x.treeContext,si=Cr(p.nextSibling),ri=r,an=!0,wi=null,n!==null&&(di[hi++]=sr,di[hi++]=or,di[hi++]=rs,sr=n.id,or=n.overflow,rs=r),r=Ku(r,f.children),r.flags|=4096,r)}function Lm(n,r,l){n.lanes|=r;var f=n.alternate;f!==null&&(f.lanes|=r),bu(n.return,r,l)}function Zu(n,r,l,f,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:p}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=p)}function Nm(n,r,l){var f=r.pendingProps,p=f.revealOrder,x=f.tail;if(Gn(n,r,f.children,l),f=ln.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lm(n,l,r);else if(n.tag===19)Lm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Jt(ln,f),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(l=r.child,p=null;l!==null;)n=l.alternate,n!==null&&pl(n)===null&&(p=l),l=l.sibling;l=p,l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),Zu(r,!1,p,l,x);break;case"backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&pl(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}Zu(r,!0,l,null,x);break;case"together":Zu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Ml(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function cr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),cs|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=zr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=zr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function Px(n,r,l){switch(r.tag){case 3:Rm(r),Ys();break;case 5:qp(r);break;case 1:jn(r.type)&&rl(r);break;case 4:Pu(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,p=r.memoizedProps.value;Jt(ul,f._currentValue),f._currentValue=p;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(Jt(ln,ln.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Pm(n,r,l):(Jt(ln,ln.current&1),n=cr(n,r,l),n!==null?n.sibling:null);Jt(ln,ln.current&1);break;case 19:if(f=(l&r.childLanes)!==0,(n.flags&128)!==0){if(f)return Nm(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Jt(ln,ln.current),f)break;return null;case 22:case 23:return r.lanes=0,Tm(n,r,l)}return cr(n,r,l)}var Im,Ju,Dm,Um;Im=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Ju=function(){},Dm=function(n,r,l,f){var p=n.memoizedProps;if(p!==f){n=r.stateNode,as(Gi.current);var x=null;switch(l){case"input":p=mt(n,p),f=mt(n,f),x=[];break;case"select":p=X({},p,{value:void 0}),f=X({},f,{value:void 0}),x=[];break;case"textarea":p=Xe(n,p),f=Xe(n,f),x=[];break;default:typeof p.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=tl)}ge(l,f);var R;l=null;for(pe in p)if(!f.hasOwnProperty(pe)&&p.hasOwnProperty(pe)&&p[pe]!=null)if(pe==="style"){var G=p[pe];for(R in G)G.hasOwnProperty(R)&&(l||(l={}),l[R]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(o.hasOwnProperty(pe)?x||(x=[]):(x=x||[]).push(pe,null));for(pe in f){var J=f[pe];if(G=p!=null?p[pe]:void 0,f.hasOwnProperty(pe)&&J!==G&&(J!=null||G!=null))if(pe==="style")if(G){for(R in G)!G.hasOwnProperty(R)||J&&J.hasOwnProperty(R)||(l||(l={}),l[R]="");for(R in J)J.hasOwnProperty(R)&&G[R]!==J[R]&&(l||(l={}),l[R]=J[R])}else l||(x||(x=[]),x.push(pe,l)),l=J;else pe==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,G=G?G.__html:void 0,J!=null&&G!==J&&(x=x||[]).push(pe,J)):pe==="children"?typeof J!="string"&&typeof J!="number"||(x=x||[]).push(pe,""+J):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(o.hasOwnProperty(pe)?(J!=null&&pe==="onScroll"&&tn("scroll",n),x||G===J||(x=[])):(x=x||[]).push(pe,J))}l&&(x=x||[]).push("style",l);var pe=x;(r.updateQueue=pe)&&(r.flags|=4)}},Um=function(n,r,l,f){l!==f&&(r.flags|=4)};function la(n,r){if(!an)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function Fn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,f|=p.subtreeFlags&14680064,f|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,f|=p.subtreeFlags,f|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=f,n.childLanes=l,r}function Lx(n,r,l){var f=r.pendingProps;switch(yu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(r),null;case 1:return jn(r.type)&&il(),Fn(r),null;case 3:return f=r.stateNode,Zs(),nn($n),nn(Dn),Iu(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(ll(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,wi!==null&&(uf(wi),wi=null))),Ju(n,r),Fn(r),null;case 5:Lu(r);var p=as(ia.current);if(l=r.type,n!==null&&r.stateNode!=null)Dm(n,r,l,f,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return Fn(r),null}if(n=as(Gi.current),ll(r)){f=r.stateNode,l=r.type;var x=r.memoizedProps;switch(f[Hi]=r,f[Jo]=x,n=(r.mode&1)!==0,l){case"dialog":tn("cancel",f),tn("close",f);break;case"iframe":case"object":case"embed":tn("load",f);break;case"video":case"audio":for(p=0;p<jo.length;p++)tn(jo[p],f);break;case"source":tn("error",f);break;case"img":case"image":case"link":tn("error",f),tn("load",f);break;case"details":tn("toggle",f);break;case"input":zt(f,x),tn("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},tn("invalid",f);break;case"textarea":ct(f,x),tn("invalid",f)}ge(l,x),p=null;for(var R in x)if(x.hasOwnProperty(R)){var G=x[R];R==="children"?typeof G=="string"?f.textContent!==G&&(x.suppressHydrationWarning!==!0&&el(f.textContent,G,n),p=["children",G]):typeof G=="number"&&f.textContent!==""+G&&(x.suppressHydrationWarning!==!0&&el(f.textContent,G,n),p=["children",""+G]):o.hasOwnProperty(R)&&G!=null&&R==="onScroll"&&tn("scroll",f)}switch(l){case"input":Me(f),Pt(f,x,!0);break;case"textarea":Me(f),Et(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=tl)}f=p,r.updateQueue=f,f!==null&&(r.flags|=4)}else{R=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Mt(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=R.createElement(l,{is:f.is}):(n=R.createElement(l),l==="select"&&(R=n,f.multiple?R.multiple=!0:f.size&&(R.size=f.size))):n=R.createElementNS(n,l),n[Hi]=r,n[Jo]=f,Im(n,r,!1,!1),r.stateNode=n;e:{switch(R=Pe(l,f),l){case"dialog":tn("cancel",n),tn("close",n),p=f;break;case"iframe":case"object":case"embed":tn("load",n),p=f;break;case"video":case"audio":for(p=0;p<jo.length;p++)tn(jo[p],n);p=f;break;case"source":tn("error",n),p=f;break;case"img":case"image":case"link":tn("error",n),tn("load",n),p=f;break;case"details":tn("toggle",n),p=f;break;case"input":zt(n,f),p=mt(n,f),tn("invalid",n);break;case"option":p=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},p=X({},f,{value:void 0}),tn("invalid",n);break;case"textarea":ct(n,f),p=Xe(n,f),tn("invalid",n);break;default:p=f}ge(l,p),G=p;for(x in G)if(G.hasOwnProperty(x)){var J=G[x];x==="style"?ae(n,J):x==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,J!=null&&_e(n,J)):x==="children"?typeof J=="string"?(l!=="textarea"||J!=="")&&Ze(n,J):typeof J=="number"&&Ze(n,""+J):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?J!=null&&x==="onScroll"&&tn("scroll",n):J!=null&&D(n,x,J,R))}switch(l){case"input":Me(n),Pt(n,f,!1);break;case"textarea":Me(n),Et(n);break;case"option":f.value!=null&&n.setAttribute("value",""+Se(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?Yt(n,!!f.multiple,x,!1):f.defaultValue!=null&&Yt(n,!!f.multiple,f.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=tl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Fn(r),null;case 6:if(n&&r.stateNode!=null)Um(n,r,n.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(l=as(ia.current),as(Gi.current),ll(r)){if(f=r.stateNode,l=r.memoizedProps,f[Hi]=r,(x=f.nodeValue!==l)&&(n=ri,n!==null))switch(n.tag){case 3:el(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&el(f.nodeValue,l,(n.mode&1)!==0)}x&&(r.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Hi]=r,r.stateNode=f}return Fn(r),null;case 13:if(nn(ln),f=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(an&&si!==null&&(r.mode&1)!==0&&(r.flags&128)===0)kp(),Ys(),r.flags|=98560,x=!1;else if(x=ll(r),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Hi]=r}else Ys(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Fn(r),x=!1}else wi!==null&&(uf(wi),wi=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(ln.current&1)!==0?Mn===0&&(Mn=3):hf())),r.updateQueue!==null&&(r.flags|=4),Fn(r),null);case 4:return Zs(),Ju(n,r),n===null&&Ko(r.stateNode.containerInfo),Fn(r),null;case 10:return Au(r.type._context),Fn(r),null;case 17:return jn(r.type)&&il(),Fn(r),null;case 19:if(nn(ln),x=r.memoizedState,x===null)return Fn(r),null;if(f=(r.flags&128)!==0,R=x.rendering,R===null)if(f)la(x,!1);else{if(Mn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(R=pl(n),R!==null){for(r.flags|=128,la(x,!1),f=R.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=l,l=r.child;l!==null;)x=l,n=f,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,n=R.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Jt(ln,ln.current&1|2),r.child}n=n.sibling}x.tail!==null&&on()>to&&(r.flags|=128,f=!0,la(x,!1),r.lanes=4194304)}else{if(!f)if(n=pl(R),n!==null){if(r.flags|=128,f=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),la(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!an)return Fn(r),null}else 2*on()-x.renderingStartTime>to&&l!==1073741824&&(r.flags|=128,f=!0,la(x,!1),r.lanes=4194304);x.isBackwards?(R.sibling=r.child,r.child=R):(l=x.last,l!==null?l.sibling=R:r.child=R,x.last=R)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=on(),r.sibling=null,l=ln.current,Jt(ln,f?l&1|2:l&1),r):(Fn(r),null);case 22:case 23:return df(),f=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(oi&1073741824)!==0&&(Fn(r),r.subtreeFlags&6&&(r.flags|=8192)):Fn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Nx(n,r){switch(yu(r),r.tag){case 1:return jn(r.type)&&il(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Zs(),nn($n),nn(Dn),Iu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Lu(r),null;case 13:if(nn(ln),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ys()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return nn(ln),null;case 4:return Zs(),null;case 10:return Au(r.type._context),null;case 22:case 23:return df(),null;case 24:return null;default:return null}}var wl=!1,On=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,Je=null;function Qs(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){dn(n,r,f)}else l.current=null}function Qu(n,r,l){try{l()}catch(f){dn(n,r,f)}}var Fm=!1;function Dx(n,r){if(fu=Va,n=pp(),iu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var p=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var R=0,G=-1,J=-1,pe=0,be=0,Ce=n,Ae=null;t:for(;;){for(var Ke;Ce!==l||p!==0&&Ce.nodeType!==3||(G=R+p),Ce!==x||f!==0&&Ce.nodeType!==3||(J=R+f),Ce.nodeType===3&&(R+=Ce.nodeValue.length),(Ke=Ce.firstChild)!==null;)Ae=Ce,Ce=Ke;for(;;){if(Ce===n)break t;if(Ae===l&&++pe===p&&(G=R),Ae===x&&++be===f&&(J=R),(Ke=Ce.nextSibling)!==null)break;Ce=Ae,Ae=Ce.parentNode}Ce=Ke}l=G===-1||J===-1?null:{start:G,end:J}}else l=null}l=l||{start:0,end:0}}else l=null;for(du={focusedElem:n,selectionRange:l},Va=!1,Je=r;Je!==null;)if(r=Je,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Je=n;else for(;Je!==null;){r=Je;try{var nt=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,pn=nt.memoizedState,ce=r.stateNode,ee=ce.getSnapshotBeforeUpdate(r.elementType===r.type?rt:Ei(r.type,rt),pn);ce.__reactInternalSnapshotBeforeUpdate=ee}break;case 3:var fe=r.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ue){dn(r,r.return,Ue)}if(n=r.sibling,n!==null){n.return=r.return,Je=n;break}Je=r.return}return nt=Fm,Fm=!1,nt}function ca(n,r,l){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var p=f=f.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&Qu(r,l,x)}p=p.next}while(p!==f)}}function El(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==r)}}function ef(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Om(n){var r=n.alternate;r!==null&&(n.alternate=null,Om(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Hi],delete r[Jo],delete r[gu],delete r[gx],delete r[vx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function km(n){return n.tag===5||n.tag===3||n.tag===4}function Bm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||km(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function tf(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=tl));else if(f!==4&&(n=n.child,n!==null))for(tf(n,r,l),n=n.sibling;n!==null;)tf(n,r,l),n=n.sibling}function nf(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(nf(n,r,l),n=n.sibling;n!==null;)nf(n,r,l),n=n.sibling}var Rn=null,Ti=!1;function Ur(n,r,l){for(l=l.child;l!==null;)zm(n,r,l),l=l.sibling}function zm(n,r,l){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(Z,l)}catch{}switch(l.tag){case 5:On||Qs(l,r);case 6:var f=Rn,p=Ti;Rn=null,Ur(n,r,l),Rn=f,Ti=p,Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Rn.removeChild(l.stateNode));break;case 18:Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?mu(n.parentNode,l):n.nodeType===1&&mu(n,l),Ho(n)):mu(Rn,l.stateNode));break;case 4:f=Rn,p=Ti,Rn=l.stateNode.containerInfo,Ti=!0,Ur(n,r,l),Rn=f,Ti=p;break;case 0:case 11:case 14:case 15:if(!On&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){p=f=f.next;do{var x=p,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&Qu(l,r,R),p=p.next}while(p!==f)}Ur(n,r,l);break;case 1:if(!On&&(Qs(l,r),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(G){dn(l,r,G)}Ur(n,r,l);break;case 21:Ur(n,r,l);break;case 22:l.mode&1?(On=(f=On)||l.memoizedState!==null,Ur(n,r,l),On=f):Ur(n,r,l);break;default:Ur(n,r,l)}}function Hm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Ix),r.forEach(function(f){var p=Vx.bind(null,n,f);l.has(f)||(l.add(f),f.then(p,p))})}}function Ai(n,r){var l=r.deletions;if(l!==null)for(var f=0;f<l.length;f++){var p=l[f];try{var x=n,R=r,G=R;e:for(;G!==null;){switch(G.tag){case 5:Rn=G.stateNode,Ti=!1;break e;case 3:Rn=G.stateNode.containerInfo,Ti=!0;break e;case 4:Rn=G.stateNode.containerInfo,Ti=!0;break e}G=G.return}if(Rn===null)throw Error(t(160));zm(x,R,p),Rn=null,Ti=!1;var J=p.alternate;J!==null&&(J.return=null),p.return=null}catch(pe){dn(p,r,pe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Gm(r,n),r=r.sibling}function Gm(n,r){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ai(r,n),Wi(n),f&4){try{ca(3,n,n.return),El(3,n)}catch(rt){dn(n,n.return,rt)}try{ca(5,n,n.return)}catch(rt){dn(n,n.return,rt)}}break;case 1:Ai(r,n),Wi(n),f&512&&l!==null&&Qs(l,l.return);break;case 5:if(Ai(r,n),Wi(n),f&512&&l!==null&&Qs(l,l.return),n.flags&32){var p=n.stateNode;try{Ze(p,"")}catch(rt){dn(n,n.return,rt)}}if(f&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,R=l!==null?l.memoizedProps:x,G=n.type,J=n.updateQueue;if(n.updateQueue=null,J!==null)try{G==="input"&&x.type==="radio"&&x.name!=null&&It(p,x),Pe(G,R);var pe=Pe(G,x);for(R=0;R<J.length;R+=2){var be=J[R],Ce=J[R+1];be==="style"?ae(p,Ce):be==="dangerouslySetInnerHTML"?_e(p,Ce):be==="children"?Ze(p,Ce):D(p,be,Ce,pe)}switch(G){case"input":sn(p,x);break;case"textarea":j(p,x);break;case"select":var Ae=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var Ke=x.value;Ke!=null?Yt(p,!!x.multiple,Ke,!1):Ae!==!!x.multiple&&(x.defaultValue!=null?Yt(p,!!x.multiple,x.defaultValue,!0):Yt(p,!!x.multiple,x.multiple?[]:"",!1))}p[Jo]=x}catch(rt){dn(n,n.return,rt)}}break;case 6:if(Ai(r,n),Wi(n),f&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(rt){dn(n,n.return,rt)}}break;case 3:if(Ai(r,n),Wi(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Ho(r.containerInfo)}catch(rt){dn(n,n.return,rt)}break;case 4:Ai(r,n),Wi(n);break;case 13:Ai(r,n),Wi(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(of=on())),f&4&&Hm(n);break;case 22:if(be=l!==null&&l.memoizedState!==null,n.mode&1?(On=(pe=On)||be,Ai(r,n),On=pe):Ai(r,n),Wi(n),f&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!be&&(n.mode&1)!==0)for(Je=n,be=n.child;be!==null;){for(Ce=Je=be;Je!==null;){switch(Ae=Je,Ke=Ae.child,Ae.tag){case 0:case 11:case 14:case 15:ca(4,Ae,Ae.return);break;case 1:Qs(Ae,Ae.return);var nt=Ae.stateNode;if(typeof nt.componentWillUnmount=="function"){f=Ae,l=Ae.return;try{r=f,nt.props=r.memoizedProps,nt.state=r.memoizedState,nt.componentWillUnmount()}catch(rt){dn(f,l,rt)}}break;case 5:Qs(Ae,Ae.return);break;case 22:if(Ae.memoizedState!==null){Xm(Ce);continue}}Ke!==null?(Ke.return=Ae,Je=Ke):Xm(Ce)}be=be.sibling}e:for(be=null,Ce=n;;){if(Ce.tag===5){if(be===null){be=Ce;try{p=Ce.stateNode,pe?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(G=Ce.stateNode,J=Ce.memoizedProps.style,R=J!=null&&J.hasOwnProperty("display")?J.display:null,G.style.display=C("display",R))}catch(rt){dn(n,n.return,rt)}}}else if(Ce.tag===6){if(be===null)try{Ce.stateNode.nodeValue=pe?"":Ce.memoizedProps}catch(rt){dn(n,n.return,rt)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;be===Ce&&(be=null),Ce=Ce.return}be===Ce&&(be=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Ai(r,n),Wi(n),f&4&&Hm(n);break;case 21:break;default:Ai(r,n),Wi(n)}}function Wi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(km(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var p=f.stateNode;f.flags&32&&(Ze(p,""),f.flags&=-33);var x=Bm(n);nf(n,x,p);break;case 3:case 4:var R=f.stateNode.containerInfo,G=Bm(n);tf(n,G,R);break;default:throw Error(t(161))}}catch(J){dn(n,n.return,J)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Ux(n,r,l){Je=n,Vm(n)}function Vm(n,r,l){for(var f=(n.mode&1)!==0;Je!==null;){var p=Je,x=p.child;if(p.tag===22&&f){var R=p.memoizedState!==null||wl;if(!R){var G=p.alternate,J=G!==null&&G.memoizedState!==null||On;G=wl;var pe=On;if(wl=R,(On=J)&&!pe)for(Je=p;Je!==null;)R=Je,J=R.child,R.tag===22&&R.memoizedState!==null?qm(p):J!==null?(J.return=R,Je=J):qm(p);for(;x!==null;)Je=x,Vm(x),x=x.sibling;Je=p,wl=G,On=pe}Wm(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Je=x):Wm(n)}}function Wm(n){for(;Je!==null;){var r=Je;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:On||El(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!On)if(l===null)f.componentDidMount();else{var p=r.elementType===r.type?l.memoizedProps:Ei(r.type,l.memoizedProps);f.componentDidUpdate(p,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&Xp(r,x,f);break;case 3:var R=r.updateQueue;if(R!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Xp(r,R,l)}break;case 5:var G=r.stateNode;if(l===null&&r.flags&4){l=G;var J=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":J.autoFocus&&l.focus();break;case"img":J.src&&(l.src=J.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var pe=r.alternate;if(pe!==null){var be=pe.memoizedState;if(be!==null){var Ce=be.dehydrated;Ce!==null&&Ho(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}On||r.flags&512&&ef(r)}catch(Ae){dn(r,r.return,Ae)}}if(r===n){Je=null;break}if(l=r.sibling,l!==null){l.return=r.return,Je=l;break}Je=r.return}}function Xm(n){for(;Je!==null;){var r=Je;if(r===n){Je=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Je=l;break}Je=r.return}}function qm(n){for(;Je!==null;){var r=Je;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{El(4,r)}catch(J){dn(r,l,J)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var p=r.return;try{f.componentDidMount()}catch(J){dn(r,p,J)}}var x=r.return;try{ef(r)}catch(J){dn(r,x,J)}break;case 5:var R=r.return;try{ef(r)}catch(J){dn(r,R,J)}}}catch(J){dn(r,r.return,J)}if(r===n){Je=null;break}var G=r.sibling;if(G!==null){G.return=r.return,Je=G;break}Je=r.return}}var Fx=Math.ceil,Tl=P.ReactCurrentDispatcher,rf=P.ReactCurrentOwner,gi=P.ReactCurrentBatchConfig,Ot=0,An=null,gn=null,Cn=0,oi=0,eo=Pr(0),Mn=0,ua=null,cs=0,Al=0,sf=0,fa=null,Zn=null,of=0,to=1/0,ur=null,bl=!1,af=null,Fr=null,Rl=!1,Or=null,Cl=0,da=0,lf=null,Pl=-1,Ll=0;function Vn(){return(Ot&6)!==0?on():Pl!==-1?Pl:Pl=on()}function kr(n){return(n.mode&1)===0?1:(Ot&2)!==0&&Cn!==0?Cn&-Cn:xx.transition!==null?(Ll===0&&(Ll=Vt()),Ll):(n=st,n!==0||(n=window.event,n=n===void 0?16:$h(n.type)),n)}function bi(n,r,l,f){if(50<da)throw da=0,lf=null,Error(t(185));un(n,l,f),((Ot&2)===0||n!==An)&&(n===An&&((Ot&2)===0&&(Al|=l),Mn===4&&Br(n,Cn)),Jn(n,f),l===1&&Ot===0&&(r.mode&1)===0&&(to=on()+500,sl&&Nr()))}function Jn(n,r){var l=n.callbackNode;Tt(n,r);var f=wt(n,n===An?Cn:0);if(f===0)l!==null&&Fo(l),n.callbackNode=null,n.callbackPriority=0;else if(r=f&-f,n.callbackPriority!==r){if(l!=null&&Fo(l),r===1)n.tag===0?_x($m.bind(null,n)):Ip($m.bind(null,n)),px(function(){(Ot&6)===0&&Nr()}),l=null;else{switch(Bi(f)){case 1:l=Oo;break;case 4:l=za;break;case 16:l=Ds;break;case 536870912:l=L;break;default:l=Ds}l=n0(l,Ym.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Ym(n,r){if(Pl=-1,Ll=0,(Ot&6)!==0)throw Error(t(327));var l=n.callbackNode;if(no()&&n.callbackNode!==l)return null;var f=wt(n,n===An?Cn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||r)r=Nl(n,f);else{r=f;var p=Ot;Ot|=2;var x=Km();(An!==n||Cn!==r)&&(ur=null,to=on()+500,fs(n,r));do try{Bx();break}catch(G){jm(n,G)}while(!0);Tu(),Tl.current=x,Ot=p,gn!==null?r=0:(An=null,Cn=0,r=Mn)}if(r!==0){if(r===2&&(p=Zt(n),p!==0&&(f=p,r=cf(n,p))),r===1)throw l=ua,fs(n,0),Br(n,f),Jn(n,on()),l;if(r===6)Br(n,f);else{if(p=n.current.alternate,(f&30)===0&&!Ox(p)&&(r=Nl(n,f),r===2&&(x=Zt(n),x!==0&&(f=x,r=cf(n,x))),r===1))throw l=ua,fs(n,0),Br(n,f),Jn(n,on()),l;switch(n.finishedWork=p,n.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:ds(n,Zn,ur);break;case 3:if(Br(n,f),(f&130023424)===f&&(r=of+500-on(),10<r)){if(wt(n,0)!==0)break;if(p=n.suspendedLanes,(p&f)!==f){Vn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=pu(ds.bind(null,n,Zn,ur),r);break}ds(n,Zn,ur);break;case 4:if(Br(n,f),(f&4194240)===f)break;for(r=n.eventTimes,p=-1;0<f;){var R=31-oe(f);x=1<<R,R=r[R],R>p&&(p=R),f&=~x}if(f=p,f=on()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*Fx(f/1960))-f,10<f){n.timeoutHandle=pu(ds.bind(null,n,Zn,ur),f);break}ds(n,Zn,ur);break;case 5:ds(n,Zn,ur);break;default:throw Error(t(329))}}}return Jn(n,on()),n.callbackNode===l?Ym.bind(null,n):null}function cf(n,r){var l=fa;return n.current.memoizedState.isDehydrated&&(fs(n,r).flags|=256),n=Nl(n,r),n!==2&&(r=Zn,Zn=l,r!==null&&uf(r)),n}function uf(n){Zn===null?Zn=n:Zn.push.apply(Zn,n)}function Ox(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var p=l[f],x=p.getSnapshot;p=p.value;try{if(!Mi(x(),p))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Br(n,r){for(r&=~sf,r&=~Al,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-oe(r),f=1<<l;n[l]=-1,r&=~f}}function $m(n){if((Ot&6)!==0)throw Error(t(327));no();var r=wt(n,0);if((r&1)===0)return Jn(n,on()),null;var l=Nl(n,r);if(n.tag!==0&&l===2){var f=Zt(n);f!==0&&(r=f,l=cf(n,f))}if(l===1)throw l=ua,fs(n,0),Br(n,r),Jn(n,on()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,ds(n,Zn,ur),Jn(n,on()),null}function ff(n,r){var l=Ot;Ot|=1;try{return n(r)}finally{Ot=l,Ot===0&&(to=on()+500,sl&&Nr())}}function us(n){Or!==null&&Or.tag===0&&(Ot&6)===0&&no();var r=Ot;Ot|=1;var l=gi.transition,f=st;try{if(gi.transition=null,st=1,n)return n()}finally{st=f,gi.transition=l,Ot=r,(Ot&6)===0&&Nr()}}function df(){oi=eo.current,nn(eo)}function fs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,hx(l)),gn!==null)for(l=gn.return;l!==null;){var f=l;switch(yu(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&il();break;case 3:Zs(),nn($n),nn(Dn),Iu();break;case 5:Lu(f);break;case 4:Zs();break;case 13:nn(ln);break;case 19:nn(ln);break;case 10:Au(f.type._context);break;case 22:case 23:df()}l=l.return}if(An=n,gn=n=zr(n.current,null),Cn=oi=r,Mn=0,ua=null,sf=Al=cs=0,Zn=fa=null,os!==null){for(r=0;r<os.length;r++)if(l=os[r],f=l.interleaved,f!==null){l.interleaved=null;var p=f.next,x=l.pending;if(x!==null){var R=x.next;x.next=p,f.next=R}l.pending=f}os=null}return n}function jm(n,r){do{var l=gn;try{if(Tu(),ml.current=xl,gl){for(var f=cn.memoizedState;f!==null;){var p=f.queue;p!==null&&(p.pending=null),f=f.next}gl=!1}if(ls=0,Tn=Sn=cn=null,ra=!1,sa=0,rf.current=null,l===null||l.return===null){Mn=1,ua=r,gn=null;break}e:{var x=n,R=l.return,G=l,J=r;if(r=Cn,G.flags|=32768,J!==null&&typeof J=="object"&&typeof J.then=="function"){var pe=J,be=G,Ce=be.tag;if((be.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Ae=be.alternate;Ae?(be.updateQueue=Ae.updateQueue,be.memoizedState=Ae.memoizedState,be.lanes=Ae.lanes):(be.updateQueue=null,be.memoizedState=null)}var Ke=ym(R);if(Ke!==null){Ke.flags&=-257,Sm(Ke,R,G,x,r),Ke.mode&1&&xm(x,pe,r),r=Ke,J=pe;var nt=r.updateQueue;if(nt===null){var rt=new Set;rt.add(J),r.updateQueue=rt}else nt.add(J);break e}else{if((r&1)===0){xm(x,pe,r),hf();break e}J=Error(t(426))}}else if(an&&G.mode&1){var pn=ym(R);if(pn!==null){(pn.flags&65536)===0&&(pn.flags|=256),Sm(pn,R,G,x,r),wu(Js(J,G));break e}}x=J=Js(J,G),Mn!==4&&(Mn=2),fa===null?fa=[x]:fa.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var ce=vm(x,J,r);Wp(x,ce);break e;case 1:G=J;var ee=x.type,fe=x.stateNode;if((x.flags&128)===0&&(typeof ee.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Fr===null||!Fr.has(fe)))){x.flags|=65536,r&=-r,x.lanes|=r;var Ue=_m(x,G,r);Wp(x,Ue);break e}}x=x.return}while(x!==null)}Jm(l)}catch(ot){r=ot,gn===l&&l!==null&&(gn=l=l.return);continue}break}while(!0)}function Km(){var n=Tl.current;return Tl.current=xl,n===null?xl:n}function hf(){(Mn===0||Mn===3||Mn===2)&&(Mn=4),An===null||(cs&268435455)===0&&(Al&268435455)===0||Br(An,Cn)}function Nl(n,r){var l=Ot;Ot|=2;var f=Km();(An!==n||Cn!==r)&&(ur=null,fs(n,r));do try{kx();break}catch(p){jm(n,p)}while(!0);if(Tu(),Ot=l,Tl.current=f,gn!==null)throw Error(t(261));return An=null,Cn=0,Mn}function kx(){for(;gn!==null;)Zm(gn)}function Bx(){for(;gn!==null&&!ts();)Zm(gn)}function Zm(n){var r=t0(n.alternate,n,oi);n.memoizedProps=n.pendingProps,r===null?Jm(n):gn=r,rf.current=null}function Jm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=Lx(l,r,oi),l!==null){gn=l;return}}else{if(l=Nx(l,r),l!==null){l.flags&=32767,gn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Mn=6,gn=null;return}}if(r=r.sibling,r!==null){gn=r;return}gn=r=n}while(r!==null);Mn===0&&(Mn=5)}function ds(n,r,l){var f=st,p=gi.transition;try{gi.transition=null,st=1,zx(n,r,l,f)}finally{gi.transition=p,st=f}return null}function zx(n,r,l,f){do no();while(Or!==null);if((Ot&6)!==0)throw Error(t(327));l=n.finishedWork;var p=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(tt(n,x),n===An&&(gn=An=null,Cn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Rl||(Rl=!0,n0(Ds,function(){return no(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=gi.transition,gi.transition=null;var R=st;st=1;var G=Ot;Ot|=4,rf.current=null,Dx(n,l),Gm(l,n),ox(du),Va=!!fu,du=fu=null,n.current=l,Ux(l),Xc(),Ot=G,st=R,gi.transition=x}else n.current=l;if(Rl&&(Rl=!1,Or=n,Cl=p),x=n.pendingLanes,x===0&&(Fr=null),le(l.stateNode),Jn(n,on()),r!==null)for(f=n.onRecoverableError,l=0;l<r.length;l++)p=r[l],f(p.value,{componentStack:p.stack,digest:p.digest});if(bl)throw bl=!1,n=af,af=null,n;return(Cl&1)!==0&&n.tag!==0&&no(),x=n.pendingLanes,(x&1)!==0?n===lf?da++:(da=0,lf=n):da=0,Nr(),null}function no(){if(Or!==null){var n=Bi(Cl),r=gi.transition,l=st;try{if(gi.transition=null,st=16>n?16:n,Or===null)var f=!1;else{if(n=Or,Or=null,Cl=0,(Ot&6)!==0)throw Error(t(331));var p=Ot;for(Ot|=4,Je=n.current;Je!==null;){var x=Je,R=x.child;if((Je.flags&16)!==0){var G=x.deletions;if(G!==null){for(var J=0;J<G.length;J++){var pe=G[J];for(Je=pe;Je!==null;){var be=Je;switch(be.tag){case 0:case 11:case 15:ca(8,be,x)}var Ce=be.child;if(Ce!==null)Ce.return=be,Je=Ce;else for(;Je!==null;){be=Je;var Ae=be.sibling,Ke=be.return;if(Om(be),be===pe){Je=null;break}if(Ae!==null){Ae.return=Ke,Je=Ae;break}Je=Ke}}}var nt=x.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var pn=rt.sibling;rt.sibling=null,rt=pn}while(rt!==null)}}Je=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,Je=R;else e:for(;Je!==null;){if(x=Je,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ca(9,x,x.return)}var ce=x.sibling;if(ce!==null){ce.return=x.return,Je=ce;break e}Je=x.return}}var ee=n.current;for(Je=ee;Je!==null;){R=Je;var fe=R.child;if((R.subtreeFlags&2064)!==0&&fe!==null)fe.return=R,Je=fe;else e:for(R=ee;Je!==null;){if(G=Je,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:El(9,G)}}catch(ot){dn(G,G.return,ot)}if(G===R){Je=null;break e}var Ue=G.sibling;if(Ue!==null){Ue.return=G.return,Je=Ue;break e}Je=G.return}}if(Ot=p,Nr(),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(Z,n)}catch{}f=!0}return f}finally{st=l,gi.transition=r}}return!1}function Qm(n,r,l){r=Js(l,r),r=vm(n,r,1),n=Dr(n,r,1),r=Vn(),n!==null&&(un(n,1,r),Jn(n,r))}function dn(n,r,l){if(n.tag===3)Qm(n,n,l);else for(;r!==null;){if(r.tag===3){Qm(r,n,l);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Fr===null||!Fr.has(f))){n=Js(l,n),n=_m(r,n,1),r=Dr(r,n,1),n=Vn(),r!==null&&(un(r,1,n),Jn(r,n));break}}r=r.return}}function Hx(n,r,l){var f=n.pingCache;f!==null&&f.delete(r),r=Vn(),n.pingedLanes|=n.suspendedLanes&l,An===n&&(Cn&l)===l&&(Mn===4||Mn===3&&(Cn&130023424)===Cn&&500>on()-of?fs(n,0):sf|=l),Jn(n,r)}function e0(n,r){r===0&&((n.mode&1)===0?r=1:(r=at,at<<=1,(at&130023424)===0&&(at=4194304)));var l=Vn();n=ar(n,r),n!==null&&(un(n,r,l),Jn(n,l))}function Gx(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),e0(n,l)}function Vx(n,r){var l=0;switch(n.tag){case 13:var f=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),e0(n,l)}var t0;t0=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||$n.current)Kn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Kn=!1,Px(n,r,l);Kn=(n.flags&131072)!==0}else Kn=!1,an&&(r.flags&1048576)!==0&&Dp(r,al,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;Ml(n,r),n=r.pendingProps;var p=Ws(r,Dn.current);Ks(r,l),p=Fu(null,r,f,n,p,l);var x=Ou();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,jn(f)?(x=!0,rl(r)):x=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Cu(r),p.updater=yl,r.stateNode=p,p._reactInternals=r,Vu(r,f,n,l),r=Yu(null,r,f,!0,x,l)):(r.tag=0,an&&x&&xu(r),Gn(null,r,p,l),r=r.child),r;case 16:f=r.elementType;e:{switch(Ml(n,r),n=r.pendingProps,p=f._init,f=p(f._payload),r.type=f,p=r.tag=Xx(f),n=Ei(f,n),p){case 0:r=qu(null,r,f,n,l);break e;case 1:r=bm(null,r,f,n,l);break e;case 11:r=Mm(null,r,f,n,l);break e;case 14:r=wm(null,r,f,Ei(f.type,n),l);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),qu(n,r,f,p,l);case 1:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),bm(n,r,f,p,l);case 3:e:{if(Rm(r),n===null)throw Error(t(387));f=r.pendingProps,x=r.memoizedState,p=x.element,Vp(n,r),hl(r,f,null,l);var R=r.memoizedState;if(f=R.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){p=Js(Error(t(423)),r),r=Cm(n,r,f,l,p);break e}else if(f!==p){p=Js(Error(t(424)),r),r=Cm(n,r,f,l,p);break e}else for(si=Cr(r.stateNode.containerInfo.firstChild),ri=r,an=!0,wi=null,l=Hp(r,null,f,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ys(),f===p){r=cr(n,r,l);break e}Gn(n,r,f,l)}r=r.child}return r;case 5:return qp(r),n===null&&Mu(r),f=r.type,p=r.pendingProps,x=n!==null?n.memoizedProps:null,R=p.children,hu(f,p)?R=null:x!==null&&hu(f,x)&&(r.flags|=32),Am(n,r),Gn(n,r,R,l),r.child;case 6:return n===null&&Mu(r),null;case 13:return Pm(n,r,l);case 4:return Pu(r,r.stateNode.containerInfo),f=r.pendingProps,n===null?r.child=$s(r,null,f,l):Gn(n,r,f,l),r.child;case 11:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),Mm(n,r,f,p,l);case 7:return Gn(n,r,r.pendingProps,l),r.child;case 8:return Gn(n,r,r.pendingProps.children,l),r.child;case 12:return Gn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(f=r.type._context,p=r.pendingProps,x=r.memoizedProps,R=p.value,Jt(ul,f._currentValue),f._currentValue=R,x!==null)if(Mi(x.value,R)){if(x.children===p.children&&!$n.current){r=cr(n,r,l);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var G=x.dependencies;if(G!==null){R=x.child;for(var J=G.firstContext;J!==null;){if(J.context===f){if(x.tag===1){J=lr(-1,l&-l),J.tag=2;var pe=x.updateQueue;if(pe!==null){pe=pe.shared;var be=pe.pending;be===null?J.next=J:(J.next=be.next,be.next=J),pe.pending=J}}x.lanes|=l,J=x.alternate,J!==null&&(J.lanes|=l),bu(x.return,l,r),G.lanes|=l;break}J=J.next}}else if(x.tag===10)R=x.type===r.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(t(341));R.lanes|=l,G=R.alternate,G!==null&&(G.lanes|=l),bu(R,l,r),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===r){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}Gn(n,r,p.children,l),r=r.child}return r;case 9:return p=r.type,f=r.pendingProps.children,Ks(r,l),p=pi(p),f=f(p),r.flags|=1,Gn(n,r,f,l),r.child;case 14:return f=r.type,p=Ei(f,r.pendingProps),p=Ei(f.type,p),wm(n,r,f,p,l);case 15:return Em(n,r,r.type,r.pendingProps,l);case 17:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),Ml(n,r),r.tag=1,jn(f)?(n=!0,rl(r)):n=!1,Ks(r,l),mm(r,f,p),Vu(r,f,p,l),Yu(null,r,f,!0,n,l);case 19:return Nm(n,r,l);case 22:return Tm(n,r,l)}throw Error(t(156,r.tag))};function n0(n,r){return Uo(n,r)}function Wx(n,r,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,r,l,f){return new Wx(n,r,l,f)}function pf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Xx(n){if(typeof n=="function")return pf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===W)return 11;if(n===re)return 14}return 2}function zr(n,r){var l=n.alternate;return l===null?(l=vi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Il(n,r,l,f,p,x){var R=2;if(f=n,typeof n=="function")pf(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case M:return hs(l.children,p,x,r);case A:R=8,p|=8;break;case U:return n=vi(12,l,r,p|2),n.elementType=U,n.lanes=x,n;case k:return n=vi(13,l,r,p),n.elementType=k,n.lanes=x,n;case K:return n=vi(19,l,r,p),n.elementType=K,n.lanes=x,n;case O:return Dl(l,p,x,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case I:R=10;break e;case H:R=9;break e;case W:R=11;break e;case re:R=14;break e;case ne:R=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=vi(R,l,r,p),r.elementType=n,r.type=f,r.lanes=x,r}function hs(n,r,l,f){return n=vi(7,n,f,r),n.lanes=l,n}function Dl(n,r,l,f){return n=vi(22,n,f,r),n.elementType=O,n.lanes=l,n.stateNode={isHidden:!1},n}function mf(n,r,l){return n=vi(6,n,null,r),n.lanes=l,n}function gf(n,r,l){return r=vi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function qx(n,r,l,f,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gt(0),this.expirationTimes=Gt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gt(0),this.identifierPrefix=f,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function vf(n,r,l,f,p,x,R,G,J){return n=new qx(n,r,l,G,J),r===1?(r=1,x===!0&&(r|=8)):r=0,x=vi(3,null,null,r),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cu(x),n}function Yx(n,r,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:f==null?null:""+f,children:n,containerInfo:r,implementation:l}}function i0(n){if(!n)return Lr;n=n._reactInternals;e:{if(Oi(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(jn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(jn(l))return Lp(n,l,r)}return r}function r0(n,r,l,f,p,x,R,G,J){return n=vf(l,f,!0,n,p,x,R,G,J),n.context=i0(null),l=n.current,f=Vn(),p=kr(l),x=lr(f,p),x.callback=r??null,Dr(l,x,p),n.current.lanes=p,un(n,p,f),Jn(n,f),n}function Ul(n,r,l,f){var p=r.current,x=Vn(),R=kr(p);return l=i0(l),r.context===null?r.context=l:r.pendingContext=l,r=lr(x,R),r.payload={element:n},f=f===void 0?null:f,f!==null&&(r.callback=f),n=Dr(p,r,R),n!==null&&(bi(n,p,R,x),dl(n,p,R)),R}function Fl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function s0(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function _f(n,r){s0(n,r),(n=n.alternate)&&s0(n,r)}function $x(){return null}var o0=typeof reportError=="function"?reportError:function(n){console.error(n)};function xf(n){this._internalRoot=n}Ol.prototype.render=xf.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Ul(n,r,null,null)},Ol.prototype.unmount=xf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;us(function(){Ul(null,n,null,null)}),r[ir]=null}};function Ol(n){this._internalRoot=n}Ol.prototype.unstable_scheduleHydration=function(n){if(n){var r=zi();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Ar.length&&r!==0&&r<Ar[l].priority;l++);Ar.splice(l,0,n),l===0&&qh(n)}};function yf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function kl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function a0(){}function jx(n,r,l,f,p){if(p){if(typeof f=="function"){var x=f;f=function(){var pe=Fl(R);x.call(pe)}}var R=r0(r,f,n,0,null,!1,!1,"",a0);return n._reactRootContainer=R,n[ir]=R.current,Ko(n.nodeType===8?n.parentNode:n),us(),R}for(;p=n.lastChild;)n.removeChild(p);if(typeof f=="function"){var G=f;f=function(){var pe=Fl(J);G.call(pe)}}var J=vf(n,0,!1,null,null,!1,!1,"",a0);return n._reactRootContainer=J,n[ir]=J.current,Ko(n.nodeType===8?n.parentNode:n),us(function(){Ul(r,J,l,f)}),J}function Bl(n,r,l,f,p){var x=l._reactRootContainer;if(x){var R=x;if(typeof p=="function"){var G=p;p=function(){var J=Fl(R);G.call(J)}}Ul(r,R,n,p)}else R=jx(l,r,n,p,f);return Fl(R)}xn=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=ut(r.pendingLanes);l!==0&&(_n(r,l|1),Jn(r,on()),(Ot&6)===0&&(to=on()+500,Nr()))}break;case 13:us(function(){var f=ar(n,1);if(f!==null){var p=Vn();bi(f,n,1,p)}}),_f(n,1)}},Er=function(n){if(n.tag===13){var r=ar(n,134217728);if(r!==null){var l=Vn();bi(r,n,134217728,l)}_f(n,134217728)}},Si=function(n){if(n.tag===13){var r=kr(n),l=ar(n,r);if(l!==null){var f=Vn();bi(l,n,r,f)}_f(n,r)}},zi=function(){return st},Lt=function(n,r){var l=st;try{return st=n,r()}finally{st=l}},ve=function(n,r,l){switch(r){case"input":if(sn(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var f=l[r];if(f!==n&&f.form===n.form){var p=nl(f);if(!p)throw Error(t(90));Ne(f),sn(f,p)}}}break;case"textarea":j(n,l);break;case"select":r=l.value,r!=null&&Yt(n,!!l.multiple,r,!1)}},Ie=ff,ze=us;var Kx={usingClientEntryPoint:!1,Events:[Qo,Gs,nl,me,Te,ff]},ha={findFiberByHostInstance:ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zx={bundleType:ha.bundleType,version:ha.version,rendererPackageName:ha.rendererPackageName,rendererConfig:ha.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Do(n),n===null?null:n.stateNode},findFiberByHostInstance:ha.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zl.isDisabled&&zl.supportsFiber)try{Z=zl.inject(Zx),ue=zl}catch{}}return Qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Kx,Qn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yf(r))throw Error(t(200));return Yx(n,r,null,l)},Qn.createRoot=function(n,r){if(!yf(n))throw Error(t(299));var l=!1,f="",p=o0;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=vf(n,1,!1,null,null,l,!1,f,p),n[ir]=r.current,Ko(n.nodeType===8?n.parentNode:n),new xf(r)},Qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Do(r),n=n===null?null:n.stateNode,n},Qn.flushSync=function(n){return us(n)},Qn.hydrate=function(n,r,l){if(!kl(r))throw Error(t(200));return Bl(null,n,r,!0,l)},Qn.hydrateRoot=function(n,r,l){if(!yf(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,p=!1,x="",R=o0;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(R=l.onRecoverableError)),r=r0(r,null,n,1,l??null,p,!1,x,R),n[ir]=r.current,Ko(n),f)for(n=0;n<f.length;n++)l=f[n],p=l._getVersion,p=p(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,p]:r.mutableSourceEagerHydrationData.push(l,p);return new Ol(r)},Qn.render=function(n,r,l){if(!kl(r))throw Error(t(200));return Bl(null,n,r,!1,l)},Qn.unmountComponentAtNode=function(n){if(!kl(n))throw Error(t(40));return n._reactRootContainer?(us(function(){Bl(null,null,n,!1,function(){n._reactRootContainer=null,n[ir]=null})}),!0):!1},Qn.unstable_batchedUpdates=ff,Qn.unstable_renderSubtreeIntoContainer=function(n,r,l,f){if(!kl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Bl(n,r,l,!1,f)},Qn.version="18.3.1-next-f1338f8080-20240426",Qn}var m0;function ly(){if(m0)return wf.exports;m0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),wf.exports=ay(),wf.exports}var g0;function cy(){if(g0)return Hl;g0=1;var s=ly();return Hl.createRoot=s.createRoot,Hl.hydrateRoot=s.hydrateRoot,Hl}var uy=cy();const bc=[{id:"bo",label:"Bo",color:"#3aa0ff",image:"./assets/bo.jpg"},{id:"vanessa",label:"Vanessa",color:"#ff5fa8",image:"./assets/vanessa.jpg"},{id:"lion",label:"Løve",color:"#ffb627",emoji:"🦁"},{id:"fox",label:"Ræv",color:"#ff7a33",emoji:"🦊"},{id:"crown",label:"Konge",color:"#ffd84d",emoji:"👑"},{id:"fire",label:"Ild",color:"#ff4838",emoji:"🔥"},{id:"guitar",label:"Rock",color:"#b56bff",emoji:"🎸"},{id:"beer",label:"Skål",color:"#52d17c",emoji:"🍺"},{id:"bunny",label:"Kanin",color:"#ff7fd4",emoji:"🐰"},{id:"unicorn",label:"Enhjørning",color:"#b084ff",emoji:"🦄"}],La=Object.fromEntries(bc.map(s=>[s.id,s])),xi=1023;function fy(){return{strikes:0,spares:0,gutters:0,bestRoll:0,splitsConverted:0}}function v0(s){return{...s,frames:Array.from({length:10},()=>[]),frame:0,done:!1,aimX:0,stats:fy()}}const dy=[[1,2,4],[0,2,3,4],[0,1,4,5],[1,4,6,7],[0,1,2,3,5,7,8],[2,4,8,9],[3,7],[3,4,6,8],[4,5,7,9],[5,8]];function hv(s){let e=0,t=s&xi;for(;t>0;)e+=t&1,t>>=1;return e}function pv(s){const e=s&xi;if((e&1)!==0)return!1;const t=[];for(let a=0;a<10;a++)(e&1<<a)!==0&&t.push(a);if(t.length<2)return!1;const i=new Set([t[0]]),o=[t[0]];for(;o.length>0;){const a=o.shift();for(const c of dy[a])(e&1<<c)!==0&&!i.has(c)&&(i.add(c),o.push(c))}return i.size<t.length}function mv(s){const e=[];s.forEach(a=>a.forEach(c=>e.push(c)));const t=[];let i=0,o=0;for(let a=0;a<10;a++){const c=s[a]||[];if(!c.length){t.push(null);continue}if(a===9){const u=c[0]===10||c.length>=2&&c[0]+c[1]===10?3:2;if(c.length<u){t.push(null);continue}o+=c.reduce((d,h)=>d+h,0),t.push(o);continue}if(c[0]===10){e.length>i+2?(o+=10+e[i+1]+e[i+2],t.push(o)):t.push(null),i+=1;continue}if(c.length<2){t.push(null),i+=c.length;continue}c[0]+c[1]===10?e.length>i+2?(o+=10+e[i+2],t.push(o)):t.push(null):(o+=c[0]+c[1],t.push(o)),i+=2}for(let a=0;a<10;a++)if(t[a]==null){for(let c=a+1;c<10;c++)t[c]=null;break}return t}function Rc(s){const e=mv(s).filter(t=>t!=null);return e.length?e[e.length-1]:0}function hy(s,e){const t=[],i=u=>u===0?"–":String(u);if(!e)return s[0]===10?["","X"]:(s.length>0&&t.push(i(s[0])),s.length>1&&t.push(s[0]+s[1]===10?"/":i(s[1])),t);const o=s[0],a=s[1],c=s[2];return o!=null&&t.push(o===10?"X":i(o)),a!=null&&t.push(o===10?a===10?"X":i(a):o+a===10?"/":i(a)),c!=null&&t.push(o===10&&a<10?a+c===10?"/":c===10?"X":i(c):c===10?"X":o!==10&&o+a===10?i(c):a===10&&c===10?"X":i(c)),t}function py(s,e){let t=0;for(let i=e;i>=0;i--){const o=s[i];if(!o||o.length===0)break;if(i===9){let a=0;for(let c=o.length-1;c>=0&&o[c]===10;c--)a++;if(a===0)return 0;if(t+=a,a<o.length)return t}else if(o[0]===10)t++;else break}return t}function my(s,e,t,i,o,a,c=!1){const u=s[e],d=u.frame,h=u.frames[d],g=hv(t),_=Math.max(0,Math.min(g,i)),m=o&xi,v=_===g||m===0,w=g===10;h.push(_),_>u.stats.bestRoll&&(u.stats.bestRoll=_);let E="normal";v&&w?(E="strike",u.stats.strikes+=1):v?(E=a?"split_spare":"spare",u.stats.spares+=1,a&&(u.stats.splitsConverted+=1)):_===0&&(E=c?"gutter":"miss",c&&(u.stats.gutters+=1));let S="rack",y=!1;if(d<9)h.length===1&&h[0]===10||h.length===2?y=!0:S="keep";else{const A=h[0],U=h[1];h.length===1?S=A===10?"rack":"keep":h.length===2&&(A===10||A+U===10)?S=A===10&&U<10?"keep":"rack":y=!0}const b=S==="keep"&&pv(m),D=E==="strike"?py(u.frames,d):0;let P=e,N=S==="rack"?xi:m,T=S==="keep"?b:!1,M=!1;if(y){u.frame>=9?u.done=!0:u.frame+=1;const A=s.length;let U=-1;for(let I=1;I<=A;I++){const H=(e+I)%A;if(!s[H].done){U=H;break}}U===-1?M=!0:P=U,N=xi,T=!1}return{nextCur:P,nextStandingMask:N,nextIsSplit:T,gameOver:M,resultKind:E,leftSplit:b,streakCount:D}}const Xn=.68,ei=.96,bd=(Xn+ei)/2,_0=(ei-Xn)/2,zn=11,Kr=zn+1.25,Di=.13,gy=.075,vy=6,Af=1.4,Cc=7.2,Mo=[];for(let s=0;s<4;s++)for(let e=0;e<=s;e++)Mo.push({x:(e-s/2)*.325,z:zn+s*.268});function qt(s,e,t){return Math.max(e,Math.min(t,s))}function gv(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vv(s){const e=[];for(let t=0;t<Mo.length;t++){if((s&1<<t)===0)continue;const i=Mo[t];e.push({i:t,x:i.x,z:i.z,y:0,vx:0,vz:0,vy:0,yaw:0,vyaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0})}return e}function _y(s){let e=0;for(const t of s)t.st===0&&!t.out&&(e|=1<<t.i);return e&xi}function ps(s){return vv(s).map(e=>({i:e.i,x:e.x,z:e.z,y:0,yaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0}))}function bf(s){if(s.st===0)return{x:s.x,z:s.z,r:gy,vx:s.vx,vz:s.vz};const e=Math.sin(s.tilt)*.22;return{x:s.x+s.fx*e,z:s.z+s.fz*e,r:.088,vx:s.vx,vz:s.vz}}function x0(s,e,t,i,o){const a=t.x-s.x,c=t.z-s.z,u=Math.hypot(a,c),d=s.r+t.r;if(u>=d||u<1e-6)return 0;const h=a/u,g=c/u,_=d-u,m=1/e+1/i;s.x-=h*_*(1/e)/m,s.z-=g*_*(1/e)/m,t.x+=h*_*(1/i)/m,t.z+=g*_*(1/i)/m;const v=(t.vx-s.vx)*h+(t.vz-s.vz)*g;if(v>0)return 0;const E=-(1+(o?.58:.68))*v/m;return s.vx-=E*h/e,s.vz-=E*g/e,t.vx+=E*h/i,t.vz+=E*g/i,-v}function _v(s){const e=Number.isFinite(s.x)?qt(s.x,-.54,.54):0,t=Number.isFinite(s.ang)?qt(s.ang,-.2,.2):0,i=Number.isFinite(s.power)?qt(s.power,3.8,11.5):7.5,o=Number.isFinite(s.spin)?qt(s.spin,-1,1):0;return{x:e,ang:t,power:i,spin:o,bumpers:!!s.bumpers}}function Nt(s){return Math.round(s*1e3)/1e3}function xy(s,e,t,i,o=!1){const a=_v(s),c=gv(i),u=1/120,d=4,h=u*d,g=7,_=vv(e&xi),m=_.length,v={x:a.x,z:0,vx:Math.sin(a.ang)*a.power,vz:Math.cos(a.ang)*a.power,spin:a.spin*.52,rot:0,gut:!1,gone:!1,hit:!1},w=[],E=[],S=[];let y=null,b=-1,D=-1;const P=()=>{w.push({x:Nt(v.x),z:Nt(v.z),rot:Nt(v.rot),gut:v.gut,gone:v.gone}),E.push(_.map(ne=>({i:ne.i,x:Nt(ne.x),z:Nt(ne.z),y:Nt(ne.y),yaw:Nt(ne.yaw),st:ne.st,tilt:Nt(ne.tilt),fx:Nt(ne.fx),fz:Nt(ne.fz),out:ne.out,wob:Nt(ne.wob)})))},N=(ne,O,z,Y,X=.7)=>{if(ne.st!==0)return;const B=Math.hypot(O,z)||1;ne.st=1,ne.fx=O/B+(c()-.5)*.42,ne.fz=z/B+(c()-.3)*.32;const te=Math.hypot(ne.fx,ne.fz)||1;ne.fx/=te,ne.fz/=te,ne.tilt=.05,ne.vy=Math.max(ne.vy,qt(X*.28,.28,1.55)),ne.vyaw=(c()-.5)*11,S.push({t:Nt(Y),kind:"topple",power:.7,x:Nt(ne.x),z:Nt(ne.z),pinIndex:ne.i}),c()<.5&&S.push({t:Nt(Y),kind:"clink",power:.65,x:Nt(ne.x),z:Nt(ne.z)})};let T=0,M=0,A=0;for(P();T<g;){if(M++,T=M*u,!v.gone){const O=v.z<Cc?.45:1.85;v.gut||(v.vx+=v.spin*O*u);const z=Math.hypot(v.vx,v.vz);if(z>.01){const Y=v.z<Cc?.14:.24,X=Math.max(0,z-Y*u);v.vx*=X/z,v.vz*=X/z}if(v.x+=v.vx*u,v.z+=v.vz*u,v.rot+=z*u/Di,a.bumpers&&v.z<zn-.35){const Y=Xn-Di*.55;if(Math.abs(v.x)>Y){const X=Math.sign(v.x);v.x=X*Y,(Math.sign(v.vx)===X||Math.abs(v.vx)<.05)&&(v.vx=-v.vx*.84,Math.abs(v.vx)<.35&&(v.vx=-X*.45)),v.spin*=-.4,T-D>.15&&(D=T,S.push({t:Nt(T),kind:"boing",power:.9,x:Nt(v.x),z:Nt(v.z)}))}}else!v.gut&&Math.abs(v.x)>Xn-.015&&v.z<zn-.4&&(v.gut=!0,S.push({t:Nt(T),kind:"gutter",power:1,x:Nt(v.x),z:Nt(v.z)}));if(v.gut){const Y=Math.sign(v.x||1)*bd;v.x+=(Y-v.x)*Math.min(1,20*u),v.vx*=.85}else Math.abs(v.x)>ei-Di&&(v.x=Math.sign(v.x)*(ei-Di),v.vx*=-.25);if((v.z>Kr+.35||z<.35&&v.z>1)&&(v.gone=!0),!v.gut){const Y={x:v.x,z:v.z,r:Di,vx:v.vx,vz:v.vz};for(const X of _){if(X.out)continue;const B=bf(X),te=B.x,Le=B.z,ie=x0(Y,vy,B,Af,!0);ie>0&&(X.x+=B.x-te,X.z+=B.z-Le,X.vx=B.vx,X.vz=B.vz,v.x=Y.x,v.z=Y.z,v.vx=Y.vx,v.vz=Y.vz,v.hit||(v.hit=!0,y=Nt(T)),T-b>.028&&(b=T,S.push({t:Nt(T),kind:"clack",power:Nt(qt(ie/6,.2,1)),x:Nt(X.x),z:Nt(X.z),pinIndex:X.i})),X.st===0?N(X,X.vx,X.vz,T,ie):(X.vy=Math.max(X.vy,qt(ie*.22,.2,1.35)),X.vyaw+=(c()-.5)*8))}}}for(let O=0;O<_.length;O++)for(let z=O+1;z<_.length;z++){const Y=_[O],X=_[z];if(Y.out||X.out||Y.st===0&&X.st===0&&Math.hypot(Y.vx,Y.vz)+Math.hypot(X.vx,X.vz)<.04)continue;const B=bf(Y),te=bf(X),Le=B.x,ie=B.z,xe=te.x,Ee=te.z,Re=x0(B,Af,te,Af,!1);Re>0&&(Y.x+=B.x-Le,Y.z+=B.z-ie,X.x+=te.x-xe,X.z+=te.z-Ee,Y.vx=B.vx,Y.vz=B.vz,X.vx=te.vx,X.vz=te.vz,Re>.32?(T-b>.032&&(b=T,S.push({t:Nt(T),kind:"clack",power:Nt(qt(Re/4,.18,1)),x:Nt((Y.x+X.x)/2),z:Nt((Y.z+X.z)/2)})),Y.st===0&&N(Y,Y.vx,Y.vz,T,Re),X.st===0&&N(X,X.vx,X.vz,T,Re)):(Y.wob=Math.max(Y.wob,.55),X.wob=Math.max(X.wob,.55)))}for(const O of _){if(O.out)continue;O.st===1&&(O.tilt+=(2.7+O.tilt*9.5)*u,O.vx+=O.fx*.95*u,O.vz+=O.fz*.95*u,O.tilt>=Math.PI/2&&(O.tilt=Math.PI/2,O.st=2,S.push({t:Nt(T),kind:"thud",power:.75,x:Nt(O.x+O.fx*.35),z:Nt(O.z+O.fz*.35),pinIndex:O.i})));const z=Math.hypot(O.vx,O.vz),Y=O.st===0?2.9:2.1;if(z>0){const X=Math.max(0,z-Y*u);O.vx*=X/z,O.vz*=X/z}O.x+=O.vx*u,O.z+=O.vz*u,(O.y>0||O.vy>0)&&(O.vy-=9.8*u,O.y+=O.vy*u,O.y<=0&&(O.y=0,Math.abs(O.vy)>.65?O.vy*=-.26:O.vy=0)),Math.abs(O.vyaw)>.05&&(O.yaw+=O.vyaw*u,O.vyaw*=O.st===2?.96:.99),O.wob>0&&(O.wob=Math.max(0,O.wob-u*1.2)),Math.abs(O.x)>Xn+.04&&(O.st===0&&N(O,Math.sign(O.x),.3,T),Math.abs(O.x)>ei&&(O.x=Math.sign(O.x)*ei,O.vx=0)),O.z>Kr+.15&&(O.st===0&&N(O,O.vx,1,T),O.z>Kr+.6&&(O.out=!0)),O.z<zn-2.5&&(O.z=zn-2.5,O.vz=0)}M%d===0&&P();const ne=_.every(O=>O.out||O.st!==1&&Math.hypot(O.vx,O.vz)<.045);if(v.gone&&ne&&T>.9){if(A+=u,A>=.35){M%d!==0&&P();break}}else A=0}const U=_y(_),I=hv(U),H=Math.max(0,m-I),W=I===0,k=m===10;let K="normal";W&&k?K="strike":W?K=o?"split_spare":"spare":H===0&&(K=v.gut?"gutter":"miss");const re=!W&&pv(U);return{playerIndex:t,input:a,seed:i,dt:h,duration:Nt(T),ballFrames:w,pinFrames:E,events:S,knocked:H,standingAfterMask:U,resultKind:K,leftSplit:re,strikeImpactTime:K==="strike"?y:null}}function yy(s,e,t){const i=[];for(let v=0;v<10;v++)(s&1<<v)!==0&&i.push(Mo[v]);const o=e==="easy"?.2:e==="normal"?.085:.025,a=e==="easy"?.055:e==="normal"?.022:.008;let c=t()<.5?.11:-.11;if(i.length>0&&i.length<10){let v=0;for(const w of i)v+=w.x;c=v/i.length}const u=qt((e==="pro"?.18*-Math.sign(c||1):c*.45)+(t()-.5)*o,-.48,.48),d=Math.atan2(c-u,zn),h=e!=="easy"&&i.length===10&&t()<.65,g=h?qt(-Math.sign(u||1)*(.28+t()*.25),-.6,.6):(t()-.5)*.18,_=qt(d+(h?-g*.085:0)+(t()-.5)*a,-.14,.14),m=e==="easy"?6.2+t()*2.8:e==="normal"?7.8+t()*2:8.8+t()*1.4;return _v({x:u,ang:_,power:m,spin:g})}const y0={voice_bo:"./assets/skidespraeller.mp3",voice_vanessa:"./assets/skidespraeller_vanessa.mp3",hit:"./assets/kegle_hit.mp3",bell:"./assets/koklokke.mp3"},S0=["voice_bo","voice_vanessa","hit","bell"],xv="skidespraeller_audio_v3";function Sy(){try{const s=localStorage.getItem(xv);if(s)return{sfxOn:JSON.parse(s).sfxOn!==!1}}catch{}return{sfxOn:!0}}function M0(s){try{localStorage.setItem(xv,JSON.stringify(s))}catch{}}function ma(s,e,t){return Math.max(e,Math.min(t,s))}function w0(s){try{s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}const Gr=s=>440*Math.pow(2,(s-69)/12);class My{constructor(){Be(this,"ac",null);Be(this,"master",null);Be(this,"sfxBus",null);Be(this,"noiseBuf",null);Be(this,"rumbleNode",null);Be(this,"buffers",{});Be(this,"bufferLoading",{});Be(this,"pendingVoice",null);Be(this,"pendingVoiceAt",0);Be(this,"clipPool",{voice_bo:[],voice_vanessa:[],hit:[],bell:[]});Be(this,"clipUnlocked",{voice_bo:!1,voice_vanessa:!1,hit:!1,bell:!1});Be(this,"clipUnlocking",{voice_bo:!1,voice_vanessa:!1,hit:!1,bell:!1});Be(this,"prefs",Sy());Be(this,"lastClack",0);Be(this,"bellNext",0);Be(this,"voiceToggle",0)}get sfxEnabled(){return this.prefs.sfxOn}ensureContext(){if(!this.ac)try{const e=window,t=e.AudioContext||e.webkitAudioContext;if(!t)return null;this.ac=new t;const i=this.ac.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=10,i.ratio.value=4,this.master=this.ac.createGain(),this.master.gain.value=1,this.sfxBus=this.ac.createGain(),this.sfxBus.gain.value=this.prefs.sfxOn?1.1:0,this.sfxBus.connect(this.master),this.master.connect(i),i.connect(this.ac.destination)}catch{this.ac=null}return this.ac&&this.ac.state!=="running"&&w0(this.ac.resume()),this.ac}loadBuffer(e){!this.ac||this.buffers[e]||this.bufferLoading[e]||(this.bufferLoading[e]=!0,fetch(y0[e]).then(t=>t.arrayBuffer()).then(t=>this.ac?this.ac.decodeAudioData(t):(this.bufferLoading[e]=!1,null)).then(t=>{this.bufferLoading[e]=!1,t&&(this.buffers[e]=t,this.pendingVoice===e&&performance.now()-this.pendingVoiceAt<3e3&&(this.pendingVoice=null,this.playBuffer(e,1.3)))}).catch(()=>{this.bufferLoading[e]=!1}))}playBuffer(e,t=1){if(!this.prefs.sfxOn||!this.ac||!this.sfxBus)return!1;const i=this.buffers[e];if(!i)return!1;try{const o=this.ac.createBufferSource();o.buffer=i;const a=this.ac.createGain();return a.gain.value=t,o.connect(a),a.connect(this.sfxBus),o.start(0),!0}catch{return!1}}makeClipEl(e){try{const t=document.createElement("audio");return t.preload="auto",t.setAttribute("playsinline",""),t.playsInline=!0,t.src=y0[e],t.load(),t}catch{return null}}poolFor(e){const t=this.clipPool[e];if(!t.length){const i=this.makeClipEl(e);i&&t.push(i)}return t}unlock(){try{const t=navigator;t.audioSession&&(t.audioSession.type="playback")}catch{}const e=this.ensureContext();if(e){try{const t=e.createBuffer(1,1,22050),i=e.createBufferSource();i.buffer=t,i.connect(e.destination),i.start(0)}catch{}for(const t of S0)this.loadBuffer(t)}["voice_bo","voice_vanessa"].forEach(t=>{if(this.clipUnlocked[t]||this.clipUnlocking[t])return;const i=this.poolFor(t);if(!i.length)return;this.clipUnlocking[t]=!0;const o=i[0],a=c=>{if(c&&o.volume===0)try{o.pause(),o.currentTime=0}catch{}o.volume===0&&(o.volume=1),this.clipUnlocking[t]=!1,c&&(this.clipUnlocked[t]=!0)};try{o.muted=!1,o.volume=0;const c=o.play();c&&typeof c.then=="function"?c.then(()=>a(!0),()=>a(!1)):a(!0)}catch{a(!1)}})}setSfxEnabled(e){if(this.prefs.sfxOn=e,M0(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=e?1.1:0),!e){this.rumbleStop(),this.pendingVoice=null;for(const t of S0)this.clipPool[t].forEach(i=>{try{i.pause()}catch{}})}}playClip(e,t=1){if(!this.prefs.sfxOn)return!1;if(this.playBuffer(e,t))return!0;const i=this.poolFor(e);if(!i.length)return!1;const o=i[0];try{return o.currentTime=0,o.muted=!1,o.volume=ma(t,0,1),w0(o.play()),!0}catch{return!1}}playSkide(e="auto"){if(!this.prefs.sfxOn)return;let t;e==="bo"?t="voice_bo":e==="vanessa"?t="voice_vanessa":(t=this.voiceToggle%2===0?"voice_vanessa":"voice_bo",this.voiceToggle++),!this.playBuffer(t,1.35)&&(this.pendingVoice=t,this.pendingVoiceAt=performance.now(),this.ensureContext(),this.loadBuffer(t),this.playClip(t,1))}testSound(){this.prefs.sfxOn=!0,M0(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=1.1),this.unlock(),this.playSkide("vanessa"),window.setTimeout(()=>this.playBell(.42),1050)}getNoise(){const e=this.ac;if(!this.noiseBuf){this.noiseBuf=e.createBuffer(1,e.sampleRate,e.sampleRate);const t=this.noiseBuf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}return this.noiseBuf}tone(e,t,i={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const o=this.ac.currentTime+(i.delay??0),a=this.ac.createOscillator(),c=this.ac.createGain();a.type=i.type??"sine",a.frequency.setValueAtTime(e,o),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i.vol??.22,o+(i.attack??.012)),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c),c.connect(this.sfxBus),a.start(o),a.stop(o+t+.05)}catch{}}noise(e,t={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const i=this.ac.currentTime+(t.delay??0),o=this.ac.createBufferSource(),a=this.ac.createBiquadFilter(),c=this.ac.createGain();o.buffer=this.getNoise(),o.loop=!0,a.type=t.type??"lowpass",a.Q.value=t.q??1,a.frequency.setValueAtTime(t.f??1200,i),t.to&&a.frequency.exponentialRampToValueAtTime(t.to,i+e),t.attack?(c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(t.vol??.28,i+t.attack)):c.gain.setValueAtTime(t.vol??.28,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),o.connect(a),a.connect(c),c.connect(this.sfxBus),o.start(i),o.stop(i+e+.05)}catch{}}cowbell(e=.28,t=.45,i=0,o=1){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const a=this.ac.currentTime+i,c=this.ac.createBiquadFilter(),u=this.ac.createGain();c.type="bandpass",c.frequency.value=2100*o,c.Q.value=.9,u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(e,a+.003),u.gain.exponentialRampToValueAtTime(e*.32,a+.06),u.gain.exponentialRampToValueAtTime(1e-4,a+t),[562,845].forEach(g=>{const _=this.ac.createOscillator();_.type="square",_.frequency.value=g*o,_.connect(c),_.start(a),_.stop(a+t+.05)});const d=this.ac.createOscillator(),h=this.ac.createGain();d.type="triangle",d.frequency.value=562*o,h.gain.value=.32,d.connect(h),h.connect(u),d.start(a),d.stop(a+t+.05),c.connect(u),u.connect(this.sfxBus),this.noise(.025,{type:"highpass",f:4e3,vol:e*.45,delay:i})}catch{}}playBell(e=.32){if(!this.prefs.sfxOn)return;if(!this.ac){this.playClip("bell",ma(e*2.1,.3,1));return}const t=this.ac.currentTime;this.bellNext=Math.max(this.bellNext,t);const i=this.bellNext-t;i>1.2||(this.cowbell(e,.48,i,.96+Math.random()*.08),this.playBuffer("bell",ma(e*1.9,.3,1)),this.bellNext+=.1)}wood(e,t,i=.12,o=0){[1,1.9,3.1].forEach((a,c)=>this.tone(e*.28*a,i/(1+c*.8),{type:"triangle",vol:t*1.3/(1+c),delay:o,attack:.001}))}click(){this.tone(900,.055,{type:"square",vol:.06})}whoosh(e){this.noise(.42,{type:"bandpass",f:380,to:2200,vol:.18+e*.1,q:1.4}),this.tone(210,.28,{type:"sine",to:90,vol:.12})}clack(e){if(!this.prefs.sfxOn||(this.playBuffer("hit",ma(e,.35,1)),!this.ac))return;const t=this.ac.currentTime;if(t-this.lastClack<.032)return;this.lastClack=t;const i=ma(e,.18,1);this.noise(.065,{type:"highpass",f:3e3,vol:.28*i}),this.wood(1700+Math.random()*1400,.2*i,.12),this.tone(300+Math.random()*100,.1,{type:"sine",to:140,vol:.16*i})}thud(){this.prefs.sfxOn&&(this.playBuffer("hit",.65),this.noise(.11,{type:"bandpass",f:2400,vol:.16,q:1.5}),this.wood(1100+Math.random()*600,.11,.11),this.tone(120,.11,{type:"sine",to:60,vol:.14}))}clink(e=.6){const t=1900+Math.random()*900;this.wood(t,.13*e),this.wood(t*1.13,.08*e,.1,.032),this.noise(.035,{type:"highpass",f:5e3,vol:.1*e})}boing(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(560,t+.08),i.frequency.exponentialRampToValueAtTime(240,t+.16),i.frequency.exponentialRampToValueAtTime(490,t+.24),i.frequency.exponentialRampToValueAtTime(300,t+.36);const a=e.createOscillator(),c=e.createGain();a.frequency.value=26,c.gain.value=34,a.connect(c),c.connect(i.frequency),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.42,t+.015),o.gain.exponentialRampToValueAtTime(1e-4,t+.39),i.connect(o),o.connect(this.sfxBus),i.start(t),a.start(t),i.stop(t+.42),a.stop(t+.42)}catch{}}slideWhistleDown(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(1350,t),i.frequency.exponentialRampToValueAtTime(230,t+.62),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(1e-4,t+.66),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.68),this.noise(.5,{type:"bandpass",f:1800,to:500,vol:.05,q:4})}catch{}}slideWhistleUp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(320,t),i.frequency.exponentialRampToValueAtTime(1450,t+.26),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.22,t+.03),o.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.32)}catch{}}honk(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.17].forEach(t=>{try{const i=e.currentTime+t,o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1080,o.Q.value=2.4;const a=e.createGain();a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.36,i+.012),a.gain.exponentialRampToValueAtTime(1e-4,i+.13),[330,415].forEach(c=>{const u=e.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(c,i),u.frequency.linearRampToValueAtTime(c*.94,i+.12),u.connect(o),u.start(i),u.stop(i+.15)}),o.connect(a),a.connect(this.sfxBus)}catch{}})}fartPffft(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createOscillator(),a=e.createGain(),c=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(76,t),i.frequency.exponentialRampToValueAtTime(42,t+.42),o.type="sine",o.frequency.setValueAtTime(28,t),o.frequency.linearRampToValueAtTime(17,t+.42),a.gain.value=.2,c.type="lowpass",c.frequency.setValueAtTime(340,t),c.frequency.linearRampToValueAtTime(160,t+.42),u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.42,t+.025),u.gain.exponentialRampToValueAtTime(1e-4,t+.44),o.connect(a),a.connect(u.gain),i.connect(c),c.connect(u),u.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.46),o.stop(t+.46),this.noise(.36,{type:"bandpass",f:560,to:210,vol:.16,q:1.6})}catch{}}partyHorn(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(750,t),i.frequency.exponentialRampToValueAtTime(1600,t+.25),i.Q.value=1.8;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.3,t+.03),o.gain.setValueAtTime(.26,t+.34),o.gain.exponentialRampToValueAtTime(1e-4,t+.56),["sawtooth","square"].forEach((a,c)=>{const u=e.createOscillator();u.type=a,u.frequency.setValueAtTime(260+c*8,t),u.frequency.exponentialRampToValueAtTime(520+c*12,t+.2),u.connect(i),u.start(t),u.stop(t+.58)}),i.connect(o),o.connect(this.sfxBus),[76,79,84,88].forEach((a,c)=>this.tone(Gr(a),.2,{type:"triangle",vol:.11,delay:.18+c*.05}))}catch{}}bunnyHop(){this.prefs.sfxOn&&(this.tone(380,.11,{type:"sine",to:880,vol:.22,delay:0}),this.tone(520,.12,{type:"sine",to:1120,vol:.2,delay:.1}))}burp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createOscillator(),a=e.createGain(),c=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(98,t),i.frequency.exponentialRampToValueAtTime(52,t+.52),o.type="sine",o.frequency.value=18,a.gain.value=16,c.type="bandpass",c.frequency.setValueAtTime(420,t),c.frequency.exponentialRampToValueAtTime(760,t+.16),c.frequency.exponentialRampToValueAtTime(260,t+.52),c.Q.value=2.6,u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.45,t+.05),u.gain.exponentialRampToValueAtTime(.32,t+.34),u.gain.exponentialRampToValueAtTime(1e-4,t+.56),o.connect(a),a.connect(i.frequency),i.connect(c),c.connect(u),u.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.58),o.stop(t+.58)}catch{}}duckQuack(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.19,.37].forEach((t,i)=>{try{const o=e.currentTime+t,a=e.createOscillator(),c=e.createBiquadFilter(),u=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(260+i*14,o),a.frequency.linearRampToValueAtTime(220,o+.13),c.type="bandpass",c.frequency.setValueAtTime(920,o),c.frequency.exponentialRampToValueAtTime(1650,o+.05),c.frequency.exponentialRampToValueAtTime(720,o+.13),c.Q.value=3.2,u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(.4,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+.15),a.connect(c),c.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+.16)}catch{}})}mooCow(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createBiquadFilter(),a=e.createBiquadFilter(),c=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(138,t),i.frequency.linearRampToValueAtTime(178,t+.25),i.frequency.linearRampToValueAtTime(155,t+.62),i.frequency.linearRampToValueAtTime(118,t+.92),o.type="bandpass",o.frequency.setValueAtTime(480,t),o.frequency.linearRampToValueAtTime(600,t+.35),o.frequency.linearRampToValueAtTime(380,t+.92),o.Q.value=3,a.type="bandpass",a.frequency.value=1080,a.Q.value=4,c.gain.setValueAtTime(.001,t),c.gain.exponentialRampToValueAtTime(.38,t+.12),c.gain.setValueAtTime(.34,t+.65),c.gain.exponentialRampToValueAtTime(1e-4,t+.96),i.connect(o),i.connect(a),o.connect(c),a.connect(c),c.connect(this.sfxBus),i.start(t),i.stop(t+1)}catch{}}squeakyToy(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.18].forEach((t,i)=>{try{const o=e.currentTime+t,a=e.createOscillator(),c=e.createGain();a.type="sine",a.frequency.setValueAtTime(1450+i*140,o),a.frequency.exponentialRampToValueAtTime(2450,o+.05),a.frequency.exponentialRampToValueAtTime(1180,o+.13),c.gain.setValueAtTime(.001,o),c.gain.exponentialRampToValueAtTime(.26,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+.15),a.connect(c),c.connect(this.sfxBus),a.start(o),a.stop(o+.16)}catch{}})}sadTrombone(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{m:58,t:0,d:.34,sag:-.6},{m:57,t:.36,d:.34,sag:-.6},{m:56,t:.72,d:.34,sag:-.6},{m:55,t:1.08,d:.85,sag:-1.8}];for(const i of t)try{const o=e.currentTime+i.t,a=e.createOscillator(),c=e.createBiquadFilter(),u=e.createGain(),d=Gr(i.m);a.type="sawtooth",a.frequency.setValueAtTime(d,o),a.frequency.exponentialRampToValueAtTime(d*Math.pow(2,i.sag/12),o+i.d),c.type="lowpass",c.frequency.setValueAtTime(950,o),c.frequency.exponentialRampToValueAtTime(420,o+i.d),u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(.22,o+.03),u.gain.setValueAtTime(.18,o+i.d*.7),u.gain.exponentialRampToValueAtTime(1e-4,o+i.d),a.connect(c),c.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+i.d+.04)}catch{}}giggle(){this.prefs.sfxOn&&[520,620,560,720,860].forEach((e,t)=>{this.tone(e,.09,{type:"sine",to:e*1.32,vol:.19,delay:t*.095})})}woohoo(){this.prefs.sfxOn&&(this.tone(340,.2,{type:"triangle",to:620,vol:.22,delay:0}),this.tone(520,.34,{type:"sine",to:980,vol:.24,delay:.16}),this.tone(680,.28,{type:"triangle",to:1120,vol:.1,delay:.18}))}popPlop(){this.prefs.sfxOn&&(this.tone(240,.09,{type:"sine",to:760,vol:.32,attack:.004}),this.noise(.03,{type:"highpass",f:2600,vol:.15}))}laserZap(){this.prefs.sfxOn&&(this.tone(1380,.22,{type:"sawtooth",to:185,vol:.13,attack:.005}),this.tone(1520,.18,{type:"sine",to:260,vol:.18,attack:.004}))}cartoonSlip(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1420,t+.12),i.frequency.exponentialRampToValueAtTime(260,t+.48),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.28,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+.5),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.52)}catch{}}frogRibbit(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.22].forEach(t=>{try{const i=e.currentTime+t,o=e.createOscillator(),a=e.createOscillator(),c=e.createGain(),u=e.createBiquadFilter(),d=e.createGain();o.type="sawtooth",o.frequency.setValueAtTime(210,i),o.frequency.exponentialRampToValueAtTime(440,i+.07),o.frequency.exponentialRampToValueAtTime(175,i+.16),a.frequency.value=32,c.gain.value=28,u.type="bandpass",u.frequency.value=680,u.Q.value=2.6,d.gain.setValueAtTime(.001,i),d.gain.exponentialRampToValueAtTime(.32,i+.018),d.gain.exponentialRampToValueAtTime(1e-4,i+.17),a.connect(c),c.connect(o.frequency),o.connect(u),u.connect(d),d.connect(this.sfxBus),o.start(i),a.start(i),o.stop(i+.19),a.stop(i+.19)}catch{}})}baDumTss(){this.prefs.sfxOn&&(this.tone(185,.14,{type:"triangle",to:90,vol:.34,delay:0,attack:.004}),this.tone(140,.18,{type:"triangle",to:65,vol:.36,delay:.17,attack:.004}),this.noise(.06,{type:"highpass",f:1800,vol:.16,delay:.17}),this.noise(.38,{type:"highpass",f:4200,vol:.22,delay:.34}))}playThrowFlair(e,t){this.prefs.sfxOn&&(e>=10.2?this.slideWhistleUp():Math.abs(t)>=.45?this.laserZap():e<=5.5&&(Math.random()<.5?this.squeakyToy():this.frogRibbit()))}playPinBonus(e){if(!this.prefs.sfxOn||Math.random()>.36)return;const t=e?[()=>this.giggle(),()=>this.squeakyToy(),()=>this.popPlop(),()=>this.duckQuack(),()=>this.mooCow()]:[()=>this.popPlop(),()=>this.squeakyToy(),()=>this.duckQuack(),()=>this.mooCow(),()=>this.frogRibbit()];t[Math.floor(Math.random()*t.length)]()}playBumperBounce(){if(!this.prefs.sfxOn)return;const e=Math.random();e<.65?this.boing():e<.85?this.squeakyToy():this.popPlop()}playRollOutcomeFlair(e,t,i,o){if(this.prefs.sfxOn){if(i){Math.random()<.5?this.baDumTss():this.honk();return}if(e==="spare"||e==="split_spare"){window.setTimeout(()=>this.woohoo(),320);return}if(e==="normal"&&t>=7){o&&Math.random()<.5?this.giggle():this.woohoo();return}if(e==="normal"&&t>=1&&t<=3){const a=[()=>this.baDumTss(),()=>this.duckQuack(),()=>this.frogRibbit(),()=>this.burp(),()=>this.honk(),()=>this.squeakyToy()];a[Math.floor(Math.random()*a.length)]()}}}taDa(){this.prefs.sfxOn&&([60,64,67].forEach(e=>this.tone(Gr(e),.22,{type:"triangle",vol:.14,delay:0})),[67,71,74,79].forEach(e=>this.tone(Gr(e),.85,{type:"triangle",vol:.16,delay:.18})),this.partyHorn())}gutter(){this.noise(.35,{type:"lowpass",f:400,to:120,vol:.35}),this.tone(140,.3,{type:"square",to:70,vol:.06}),Math.random()<.5?this.slideWhistleDown():this.cartoonSlip();const e=Math.random();e<.16?window.setTimeout(()=>this.fartPffft(),380):e<.28?window.setTimeout(()=>this.duckQuack(),380):e<.4?window.setTimeout(()=>this.burp(),380):e<.5?window.setTimeout(()=>this.honk(),380):e<.6?window.setTimeout(()=>this.frogRibbit(),380):e<.7&&window.setTimeout(()=>this.mooCow(),380)}sad(){Math.random()<.65?this.sadTrombone():this.baDumTss()}crowdCheer(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{f0:560,f1:1580,q:1.4,vol:.2},{f0:1050,f1:2350,q:1.8,vol:.14}];for(const i of t)try{const o=e.currentTime,a=e.createBufferSource();a.buffer=this.getNoise(),a.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.Q.value=i.q,c.frequency.setValueAtTime(i.f0,o),c.frequency.exponentialRampToValueAtTime(i.f1,o+.45),c.frequency.exponentialRampToValueAtTime(i.f0*1.25,o+1.5);const u=e.createGain();u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(i.vol,o+.22),u.gain.setValueAtTime(i.vol*.85,o+.82),u.gain.exponentialRampToValueAtTime(1e-4,o+1.58),a.connect(c),c.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+1.62)}catch{}}balloonPops(){this.prefs.sfxOn&&[.14,.34,.56].forEach((e,t)=>{this.tone(580+t*65,.08,{type:"sine",to:120,vol:.28,delay:e,attack:.002}),this.noise(.045,{type:"highpass",f:2200,vol:.18,delay:e})})}spare(){this.cowbell(.32,.3,0),this.cowbell(.36,1.1,.16),this.partyHorn(),[67,72,76,79].forEach((e,t)=>this.tone(Gr(e),.28,{type:"triangle",vol:.13,delay:t*.08}))}strike(e=1){const t=Math.min(4,Math.max(0,(e-1)*2));this.crowdCheer(),this.balloonPops(),[0,.11,.22,.33].forEach(o=>this.cowbell(.32,.3,o)),this.cowbell(.42,1.9,.46),window.setTimeout(()=>this.partyHorn(),280);const i=this.ac;if(i&&this.sfxBus&&this.prefs.sfxOn){const o=[{m:60+t,t:0,d:.16},{m:64+t,t:.11,d:.16},{m:67+t,t:.22,d:.18},{m:72+t,t:.36,d:.95},{m:76+t,t:.36,d:.95},{m:79+t,t:.36,d:.95}];for(const a of o)try{const c=i.currentTime+a.t,u=i.createOscillator(),d=i.createBiquadFilter(),h=i.createGain();u.type="sawtooth",u.frequency.setValueAtTime(Gr(a.m),c),d.type="lowpass",d.frequency.setValueAtTime(2200,c),d.frequency.exponentialRampToValueAtTime(900,c+a.d),h.gain.setValueAtTime(.001,c),h.gain.exponentialRampToValueAtTime(.11,c+.02),h.gain.exponentialRampToValueAtTime(1e-4,c+a.d),u.connect(d),d.connect(h),h.connect(this.sfxBus),u.start(c),u.stop(c+a.d+.05)}catch{}}[76,79,83,84,88].forEach((o,a)=>{this.tone(Gr(o+t),.42,{type:"sine",vol:.13,delay:.38+a*.075})})}sweep(){this.noise(.85,{type:"bandpass",f:300,to:900,vol:.18,q:1,attack:.18})}over(){this.taDa(),[60,64,67,72,67,72,76,79].forEach((e,t)=>this.tone(Gr(e),.3,{type:"triangle",vol:.12,delay:t*.12}))}rumbleStart(){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn||this.rumbleNode))try{const e=this.ac.createBufferSource(),t=this.ac.createBiquadFilter(),i=this.ac.createGain();e.buffer=this.getNoise(),e.loop=!0,t.type="lowpass",t.frequency.value=160,t.Q.value=2,i.gain.value=1e-4,e.connect(t),t.connect(i),i.connect(this.sfxBus),e.start(),this.rumbleNode={s:e,g:i,fl:t}}catch{}}rumbleSet(e){if(this.rumbleNode&&this.ac)try{this.rumbleNode.g.gain.setTargetAtTime(e*.5,this.ac.currentTime,.05),this.rumbleNode.fl.frequency.setTargetAtTime(120+e*140,this.ac.currentTime,.1)}catch{}}rumbleStop(){if(this.rumbleNode){try{this.ac&&this.rumbleNode.g.gain.setTargetAtTime(1e-4,this.ac.currentTime,.08);const e=this.rumbleNode.s;window.setTimeout(()=>{try{e.stop()}catch{}},360)}catch{}this.rumbleNode=null}}}const Ye=new My,wy=[{id:"vanessa",label:"👧 Vanessa"},{id:"bo",label:"👨 Bo"},{id:"fart",label:"💨 Prut"},{id:"burp",label:"🤢 Bøvs"},{id:"duck",label:"🦆 Rap-rap"},{id:"moo",label:"🐮 Muh"},{id:"trombone",label:"🎺 Wah-wah"},{id:"squeak",label:"🧸 Piv"},{id:"horn",label:"📯 Trut"},{id:"honk",label:"🤡 Dyt"},{id:"boing",label:"🐰 Boing"},{id:"giggle",label:"😂 Grin"}];function Ey({showMenuBtn:s,sfxOn:e,kidsMode:t,onToggleSfx:i,onToggleKidsMode:o,onPlayFunny:a,onTestSound:c,onMenu:u}){const[d,h]=Ft.useState(!1);return Q.jsxs("div",{className:"corner-controls",children:[s&&Q.jsxs(Q.Fragment,{children:[Q.jsx("button",{type:"button",className:`round-btn ${t?"kids-active":""}`,style:{fontSize:20},onClick:o,"aria-label":t?"Slå børne-sjov fra":"Slå børne-sjov til",title:"Børne-sjov (kaniner, regnbue & bander)",children:"🐰"}),Q.jsx("button",{type:"button",className:"round-btn",onClick:()=>{h(!1),u()},"aria-label":"Til forsiden",children:"Menu"})]}),Q.jsxs("div",{style:{position:"relative"},children:[Q.jsx("button",{type:"button",className:"round-btn",style:{opacity:e?1:.6,fontSize:18},onClick:()=>h(g=>!g),"aria-label":"Lydindstillinger",children:e?"🔊":"🔇"}),d&&Q.jsxs("div",{className:"audio-popover",children:[Q.jsxs("button",{type:"button",className:"audio-toggle",onClick:i,children:[Q.jsx("span",{children:"Lyd"}),Q.jsx("span",{children:e?"TIL":"FRA"})]}),Q.jsxs("button",{type:"button",className:"audio-toggle",style:{background:"rgba(50,155,65,0.45)"},onClick:c,children:[Q.jsx("span",{children:"Test lyd"}),Q.jsx("span",{children:"🔔"})]}),Q.jsx("div",{className:"soundboard-label",children:"Stemmer & sjove lyde:"}),Q.jsx("div",{className:"soundboard-grid",children:wy.map(g=>Q.jsx("button",{type:"button",className:"funny-btn",onClick:()=>a(g.id),children:g.label},g.id))})]})]})]})}function Ss({avatar:s,size:e,active:t,color:i}){const o=La[s]??La.bo,a=t?i||o.color:"#ffb627";return Q.jsx("div",{className:"avatar-circle",style:{width:e,height:e,border:`${e>=50?3:2.5}px solid ${a}`,boxShadow:t?`0 0 12px ${a}`:"0 2px 0 rgba(0,0,0,0.3)",fontSize:Math.round(e*.56)},children:o.image?Q.jsx("img",{src:o.image,alt:o.label}):Q.jsx("span",{"aria-hidden":"true",children:o.emoji||"🎳"})})}function Ty({players:s,isOnline:e,isHost:t,newRecord:i,onRematch:o,onMenu:a}){var g;const c=s.map(_=>({p:_,score:Rc(_.frames)})).sort((_,m)=>m.score-_.score),u=((g=c[0])==null?void 0:g.score)??0,d=c.filter(_=>_.score===u),h=d.length>1?"Uafgjort! 🤝":`${d[0].p.name} vinder! 🏆`;return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[i&&Q.jsx("div",{style:{display:"inline-block",background:"#c8102e",color:"#fff",fontWeight:900,fontSize:12.5,padding:"3px 11px",borderRadius:999,marginBottom:6},children:"🔥 NY HIGHSCORE!"}),Q.jsx("h2",{style:{fontSize:30},children:h}),Q.jsx("div",{className:"stack",style:{marginTop:10,marginBottom:14},children:c.map(({p:_,score:m},v)=>{const w=m===u;return Q.jsxs("div",{className:"roster-item",style:{borderColor:w?"#c8102e":"#e0a542",borderWidth:w?3:2,background:w?"rgba(255,248,220,0.96)":"rgba(255,255,255,0.72)"},children:[Q.jsx("div",{style:{fontWeight:900,fontSize:18,width:28,textAlign:"center"},children:v===0?"🥇":v===1?"🥈":v===2?"🥉":`#${v+1}`}),Q.jsx(Ss,{avatar:_.avatar,size:w?48:38,active:w,color:_.color}),Q.jsxs("div",{style:{flex:1,minWidth:0},children:[Q.jsxs("div",{style:{fontWeight:900,fontSize:16},children:[_.name,_.isAi?" (AI)":""]}),Q.jsxs("div",{style:{fontSize:12,opacity:.78},children:[_.stats.strikes," strikes · ",_.stats.spares," spares · ",_.stats.gutters," render"]})]}),Q.jsx("div",{style:{fontWeight:900,fontSize:24,color:"#c8102e"},children:m})]},_.id)})}),!e||t?Q.jsx("button",{type:"button",className:"btn-primary",onClick:o,children:"En omgang til! 🎳"}):Q.jsx("div",{style:{fontWeight:800,fontSize:14,color:"#7d3600",marginBottom:6},children:"Venter på at værten starter en omgang til..."}),Q.jsx("button",{type:"button",className:"btn-ghost",style:{marginTop:10,width:"100%"},onClick:a,children:"Til forsiden"})]})})}const Ay=[{id:"p1",name:"Bo",avatar:"bo",isAi:!1,aiLevel:"normal"},{id:"p2",name:"Vanessa",avatar:"vanessa",isAi:!1,aiLevel:"normal"}],E0=["lion","fox","crown","fire"];function by({onStart:s,onCancel:e}){const[t,i]=Ft.useState(Ay),[o,a]=Ft.useState(null),c=(g,_)=>{i(m=>m.map((v,w)=>w===g?{...v,..._}:v))},u=()=>{if(t.length>=4)return;const g=t.length;i(_=>[..._,{id:`p${Date.now()}-${g}`,name:`Spiller ${g+1}`,avatar:E0[(g-2)%E0.length]||"lion",isAi:!1,aiLevel:"normal"}])},d=g=>{t.length<=2||(i(_=>_.filter((m,v)=>v!==g)),a(null))},h=()=>{const g=t.map((_,m)=>({id:_.id,name:_.name.trim()||`Spiller ${m+1}`,avatar:_.avatar,color:La[_.avatar].color,isAi:_.isAi,aiLevel:_.aiLevel}));s(g)};return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"👥 Lokal kamp"}),Q.jsx("div",{style:{fontSize:13.5,marginBottom:10},children:"2–4 spillere skiftes på samme iPhone/iPad (eller spil mod AI)"}),Q.jsx("div",{className:"stack",children:t.map((g,_)=>Q.jsxs("div",{style:{background:"rgba(255,255,255,0.78)",border:"2px solid #d4902b",borderRadius:16,padding:9,display:"flex",flexDirection:"column",gap:7},children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[Q.jsx("button",{type:"button",onClick:()=>a(o===_?null:_),style:{background:"none",border:"none",padding:0,cursor:"pointer"},"aria-label":"Vælg billede",children:Q.jsx(Ss,{avatar:g.avatar,size:40,active:!0})}),Q.jsx("input",{className:"text-input",value:g.name,maxLength:18,onChange:m=>c(_,{name:m.target.value}),placeholder:`Spiller ${_+1}`,style:{flex:1,padding:"7px 10px"}}),t.length>2&&Q.jsx("button",{type:"button",className:"btn-chip",onClick:()=>d(_),"aria-label":"Fjern spiller",children:"✕"})]}),o===_&&Q.jsx("div",{className:"avatar-picker",children:bc.map(m=>Q.jsx("button",{type:"button",className:`avatar-opt ${g.avatar===m.id?"selected":""}`,style:{borderColor:m.color},onClick:()=>{c(_,{avatar:m.id}),a(null)},children:m.image?Q.jsx("img",{src:m.image,alt:m.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):m.emoji},m.id))}),Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,justifyContent:"space-between"},children:[Q.jsx("button",{type:"button",className:"btn-chip",style:{background:g.isAi?"#3aa0ff":"rgba(255,255,255,0.9)",color:g.isAi?"#fff":"#5a2a08",borderColor:g.isAi?"#1e6ec7":"#d4902b"},onClick:()=>c(_,{isAi:!g.isAi}),children:g.isAi?"🤖 AI-spiller":"🧑 Menneske"}),g.isAi&&Q.jsx("div",{style:{display:"flex",gap:4},children:["easy","normal","pro"].map(m=>Q.jsx("button",{type:"button",className:"btn-chip",style:{padding:"5px 9px",background:g.aiLevel===m?"#c8102e":"rgba(255,255,255,0.9)",color:g.aiLevel===m?"#fff":"#5a2a08",borderColor:g.aiLevel===m?"#6a0a18":"#d4902b"},onClick:()=>c(_,{aiLevel:m}),children:m==="easy"?"Let":m==="normal"?"Normal":"Pro"},m))})]})]},g.id))}),t.length<4&&Q.jsxs("button",{type:"button",className:"btn-chip",style:{marginTop:9,width:"100%"},onClick:u,children:["+ Tilføj spiller (",t.length,"/4)"]}),Q.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:e,children:"Tilbage"}),Q.jsx("button",{type:"button",className:"btn-primary",onClick:h,children:"Start kamp! 🎳"})]})]})})}const yv="skidespraeller_highscores_v2",Sv="skidespraeller_profile_v2";function Mv(){try{const s=localStorage.getItem(yv);if(s){const e=JSON.parse(s);return{boWins:e.boWins??0,vanessaWins:e.vanessaWins??0,draws:e.draws??0,gamesPlayed:e.gamesPlayed??0,topScores:Array.isArray(e.topScores)?e.topScores.slice(0,8):[]}}}catch{}return{boWins:0,vanessaWins:0,draws:0,gamesPlayed:0,topScores:[]}}function T0(s){var d;const e=Mv(),t=((d=e.topScores[0])==null?void 0:d.score)??0;let i=!1;e.gamesPlayed+=1;const o=s.map(h=>({p:h,score:Rc(h.frames)})).sort((h,g)=>g.score-h.score),a=o.find(h=>h.p.avatar==="bo"||h.p.name.toLowerCase()==="bo"),c=o.find(h=>h.p.avatar==="vanessa"||h.p.name.toLowerCase()==="vanessa");a&&c&&(a.score>c.score?e.boWins+=1:c.score>a.score?e.vanessaWins+=1:e.draws+=1);const u=new Date().toLocaleDateString("da-DK",{day:"numeric",month:"short"});for(const h of o)h.p.isAi||(h.score>t&&h.score>0&&(i=!0),h.score>0&&e.topScores.push({name:h.p.name,avatar:h.p.avatar,score:h.score,strikes:h.p.stats.strikes,date:u}));e.topScores.sort((h,g)=>g.score-h.score),e.topScores=e.topScores.slice(0,8);try{localStorage.setItem(yv,JSON.stringify(e))}catch{}return i}function Ry(){try{const s=localStorage.getItem(Sv);if(s){const e=JSON.parse(s);if(e.name&&e.avatar)return{name:e.name,avatar:e.avatar}}}catch{}return{name:"Bo",avatar:"bo"}}function Rf(s,e){try{localStorage.setItem(Sv,JSON.stringify({name:s,avatar:e}))}catch{}}function Cy({kidsMode:s,onToggleKidsMode:e,onQuickPlay:t,onOpenOnline:i,onOpenLocalSetup:o,onTestSound:a}){const[c,u]=Ft.useState(!1),[d,h]=Ft.useState(!1),g=Mv();return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("div",{className:"duo-frame",children:Q.jsx("img",{src:"./assets/duo.jpg",alt:"Bo og Vanessa"})}),Q.jsxs("h1",{className:"game-title",children:["Skidespræller",Q.jsx("br",{}),"Bowling"]}),Q.jsx("div",{className:"game-sub",children:"Bo & Vanessa · v2 Multiplayer"}),Q.jsxs("div",{className:"stack",children:[Q.jsx("button",{className:"btn-primary",onClick:t,children:"🎳 Hurtigt spil (Bo vs Vanessa)"}),Q.jsx("button",{className:"btn-amber",onClick:i,children:"🌐 Online Multiplayer (iPhone / iPad)"}),Q.jsx("button",{className:"btn-amber",onClick:o,children:"👥 Lokal kamp (2–4 spillere / AI)"}),Q.jsxs("button",{type:"button",className:`btn-kids-toggle ${s?"on":""}`,onClick:e,children:["🐰 Børne-sjov (kaniner & bander): ",s?"TIL":"FRA"]})]}),Q.jsxs("div",{className:"row-btns",children:[Q.jsx("button",{className:"btn-green",onClick:a,children:"🔊 Test lyd"}),Q.jsx("button",{className:"btn-ghost",onClick:()=>u(_=>!_),children:"🏆 Highscore"})]}),c&&Q.jsxs("div",{style:{marginTop:10,padding:10,borderRadius:16,background:"rgba(255,255,255,0.75)",border:"2px solid #d4902b",textAlign:"left",fontSize:13.5},children:[Q.jsxs("div",{style:{fontWeight:900,marginBottom:4,textAlign:"center"},children:["Bo ",g.boWins," – ",g.vanessaWins," Vanessa (",g.draws," uafgjort)"]}),g.topScores.length===0?Q.jsx("div",{style:{textAlign:"center",opacity:.75},children:"Ingen kampe gemt endnu."}):Q.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:g.topScores.slice(0,5).map((_,m)=>Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[Q.jsxs("b",{style:{width:16},children:["#",m+1]}),Q.jsx(Ss,{avatar:_.avatar,size:22}),Q.jsx("span",{style:{flex:1,fontWeight:800},children:_.name}),Q.jsxs("span",{style:{opacity:.7,fontSize:12},children:[_.strikes," X"]}),Q.jsx("b",{style:{color:"#c8102e"},children:_.score})]},`${_.name}-${m}-${_.score}`))})]}),Q.jsx("button",{onClick:()=>h(_=>!_),style:{marginTop:10,background:"none",border:"none",color:"#7d3600",fontWeight:800,fontSize:13,cursor:"pointer",textDecoration:"underline"},children:"📱 Tip: Sådan gemmer I den som app på iPhone/iPad"}),d&&Q.jsxs("div",{style:{fontSize:12.5,lineHeight:1.4,marginTop:4,opacity:.9},children:["Åbn i ",Q.jsx("b",{children:"Safari"})," → tryk på ",Q.jsx("b",{children:"Del"}),"-knappen → vælg ",Q.jsx("b",{children:"Føj til hjemmeskærm"}),". Så kører den i fuldskærm som en rigtig app!"]})]})})}var io={},Cf,A0;function Py(){return A0||(A0=1,Cf=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Cf}var Pf={},Vr={},b0;function bs(){if(b0)return Vr;b0=1;let s;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Vr.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Vr.getSymbolTotalCodewords=function(i){return e[i]},Vr.getBCHDigit=function(t){let i=0;for(;t!==0;)i++,t>>>=1;return i},Vr.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');s=i},Vr.isKanjiModeEnabled=function(){return typeof s<"u"},Vr.toSJIS=function(i){return s(i)},Vr}var Lf={},R0;function gh(){return R0||(R0=1,(function(s){s.L={bit:1},s.M={bit:0},s.Q={bit:3},s.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return s.L;case"m":case"medium":return s.M;case"q":case"quartile":return s.Q;case"h":case"high":return s.H;default:throw new Error("Unknown EC Level: "+t)}}s.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},s.from=function(i,o){if(s.isValid(i))return i;try{return e(i)}catch{return o}}})(Lf)),Lf}var Nf,C0;function Ly(){if(C0)return Nf;C0=1;function s(){this.buffer=[],this.length=0}return s.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let i=0;i<t;i++)this.putBit((e>>>t-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},Nf=s,Nf}var If,P0;function Ny(){if(P0)return If;P0=1;function s(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return s.prototype.set=function(e,t,i,o){const a=e*this.size+t;this.data[a]=i,o&&(this.reservedBit[a]=!0)},s.prototype.get=function(e,t){return this.data[e*this.size+t]},s.prototype.xor=function(e,t,i){this.data[e*this.size+t]^=i},s.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},If=s,If}var Df={},L0;function Iy(){return L0||(L0=1,(function(s){const e=bs().getSymbolSize;s.getRowColCoords=function(i){if(i===1)return[];const o=Math.floor(i/7)+2,a=e(i),c=a===145?26:Math.ceil((a-13)/(2*o-2))*2,u=[a-7];for(let d=1;d<o-1;d++)u[d]=u[d-1]-c;return u.push(6),u.reverse()},s.getPositions=function(i){const o=[],a=s.getRowColCoords(i),c=a.length;for(let u=0;u<c;u++)for(let d=0;d<c;d++)u===0&&d===0||u===0&&d===c-1||u===c-1&&d===0||o.push([a[u],a[d]]);return o}})(Df)),Df}var Uf={},N0;function Dy(){if(N0)return Uf;N0=1;const s=bs().getSymbolSize,e=7;return Uf.getPositions=function(i){const o=s(i);return[[0,0],[o-e,0],[0,o-e]]},Uf}var Ff={},I0;function Uy(){return I0||(I0=1,(function(s){s.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};s.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},s.from=function(o){return s.isValid(o)?parseInt(o,10):void 0},s.getPenaltyN1=function(o){const a=o.size;let c=0,u=0,d=0,h=null,g=null;for(let _=0;_<a;_++){u=d=0,h=g=null;for(let m=0;m<a;m++){let v=o.get(_,m);v===h?u++:(u>=5&&(c+=e.N1+(u-5)),h=v,u=1),v=o.get(m,_),v===g?d++:(d>=5&&(c+=e.N1+(d-5)),g=v,d=1)}u>=5&&(c+=e.N1+(u-5)),d>=5&&(c+=e.N1+(d-5))}return c},s.getPenaltyN2=function(o){const a=o.size;let c=0;for(let u=0;u<a-1;u++)for(let d=0;d<a-1;d++){const h=o.get(u,d)+o.get(u,d+1)+o.get(u+1,d)+o.get(u+1,d+1);(h===4||h===0)&&c++}return c*e.N2},s.getPenaltyN3=function(o){const a=o.size;let c=0,u=0,d=0;for(let h=0;h<a;h++){u=d=0;for(let g=0;g<a;g++)u=u<<1&2047|o.get(h,g),g>=10&&(u===1488||u===93)&&c++,d=d<<1&2047|o.get(g,h),g>=10&&(d===1488||d===93)&&c++}return c*e.N3},s.getPenaltyN4=function(o){let a=0;const c=o.data.length;for(let d=0;d<c;d++)a+=o.data[d];return Math.abs(Math.ceil(a*100/c/5)-10)*e.N4};function t(i,o,a){switch(i){case s.Patterns.PATTERN000:return(o+a)%2===0;case s.Patterns.PATTERN001:return o%2===0;case s.Patterns.PATTERN010:return a%3===0;case s.Patterns.PATTERN011:return(o+a)%3===0;case s.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case s.Patterns.PATTERN101:return o*a%2+o*a%3===0;case s.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case s.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}s.applyMask=function(o,a){const c=a.size;for(let u=0;u<c;u++)for(let d=0;d<c;d++)a.isReserved(d,u)||a.xor(d,u,t(o,d,u))},s.getBestMask=function(o,a){const c=Object.keys(s.Patterns).length;let u=0,d=1/0;for(let h=0;h<c;h++){a(h),s.applyMask(h,o);const g=s.getPenaltyN1(o)+s.getPenaltyN2(o)+s.getPenaltyN3(o)+s.getPenaltyN4(o);s.applyMask(h,o),g<d&&(d=g,u=h)}return u}})(Ff)),Ff}var Gl={},D0;function wv(){if(D0)return Gl;D0=1;const s=gh(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Gl.getBlocksCount=function(o,a){switch(a){case s.L:return e[(o-1)*4+0];case s.M:return e[(o-1)*4+1];case s.Q:return e[(o-1)*4+2];case s.H:return e[(o-1)*4+3];default:return}},Gl.getTotalCodewordsCount=function(o,a){switch(a){case s.L:return t[(o-1)*4+0];case s.M:return t[(o-1)*4+1];case s.Q:return t[(o-1)*4+2];case s.H:return t[(o-1)*4+3];default:return}},Gl}var Of={},ga={},U0;function Fy(){if(U0)return ga;U0=1;const s=new Uint8Array(512),e=new Uint8Array(256);return(function(){let i=1;for(let o=0;o<255;o++)s[o]=i,e[i]=o,i<<=1,i&256&&(i^=285);for(let o=255;o<512;o++)s[o]=s[o-255]})(),ga.log=function(i){if(i<1)throw new Error("log("+i+")");return e[i]},ga.exp=function(i){return s[i]},ga.mul=function(i,o){return i===0||o===0?0:s[e[i]+e[o]]},ga}var F0;function Oy(){return F0||(F0=1,(function(s){const e=Fy();s.mul=function(i,o){const a=new Uint8Array(i.length+o.length-1);for(let c=0;c<i.length;c++)for(let u=0;u<o.length;u++)a[c+u]^=e.mul(i[c],o[u]);return a},s.mod=function(i,o){let a=new Uint8Array(i);for(;a.length-o.length>=0;){const c=a[0];for(let d=0;d<o.length;d++)a[d]^=e.mul(o[d],c);let u=0;for(;u<a.length&&a[u]===0;)u++;a=a.slice(u)}return a},s.generateECPolynomial=function(i){let o=new Uint8Array([1]);for(let a=0;a<i;a++)o=s.mul(o,new Uint8Array([1,e.exp(a)]));return o}})(Of)),Of}var kf,O0;function ky(){if(O0)return kf;O0=1;const s=Oy();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(i){this.degree=i,this.genPoly=s.generateECPolynomial(this.degree)},e.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const o=new Uint8Array(i.length+this.degree);o.set(i);const a=s.mod(o,this.genPoly),c=this.degree-a.length;if(c>0){const u=new Uint8Array(this.degree);return u.set(a,c),u}return a},kf=e,kf}var Bf={},zf={},Hf={},k0;function Ev(){return k0||(k0=1,Hf.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),Hf}var Xi={},B0;function Tv(){if(B0)return Xi;B0=1;const s="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;Xi.KANJI=new RegExp(t,"g"),Xi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),Xi.BYTE=new RegExp(i,"g"),Xi.NUMERIC=new RegExp(s,"g"),Xi.ALPHANUMERIC=new RegExp(e,"g");const o=new RegExp("^"+t+"$"),a=new RegExp("^"+s+"$"),c=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return Xi.testKanji=function(d){return o.test(d)},Xi.testNumeric=function(d){return a.test(d)},Xi.testAlphanumeric=function(d){return c.test(d)},Xi}var z0;function Rs(){return z0||(z0=1,(function(s){const e=Ev(),t=Tv();s.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},s.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},s.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},s.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},s.MIXED={bit:-1},s.getCharCountIndicator=function(a,c){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!e.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?a.ccBits[0]:c<27?a.ccBits[1]:a.ccBits[2]},s.getBestModeForData=function(a){return t.testNumeric(a)?s.NUMERIC:t.testAlphanumeric(a)?s.ALPHANUMERIC:t.testKanji(a)?s.KANJI:s.BYTE},s.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},s.isValid=function(a){return a&&a.bit&&a.ccBits};function i(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return s.NUMERIC;case"alphanumeric":return s.ALPHANUMERIC;case"kanji":return s.KANJI;case"byte":return s.BYTE;default:throw new Error("Unknown mode: "+o)}}s.from=function(a,c){if(s.isValid(a))return a;try{return i(a)}catch{return c}}})(zf)),zf}var H0;function By(){return H0||(H0=1,(function(s){const e=bs(),t=wv(),i=gh(),o=Rs(),a=Ev(),c=7973,u=e.getBCHDigit(c);function d(m,v,w){for(let E=1;E<=40;E++)if(v<=s.getCapacity(E,w,m))return E}function h(m,v){return o.getCharCountIndicator(m,v)+4}function g(m,v){let w=0;return m.forEach(function(E){const S=h(E.mode,v);w+=S+E.getBitsLength()}),w}function _(m,v){for(let w=1;w<=40;w++)if(g(m,w)<=s.getCapacity(w,v,o.MIXED))return w}s.from=function(v,w){return a.isValid(v)?parseInt(v,10):w},s.getCapacity=function(v,w,E){if(!a.isValid(v))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=o.BYTE);const S=e.getSymbolTotalCodewords(v),y=t.getTotalCodewordsCount(v,w),b=(S-y)*8;if(E===o.MIXED)return b;const D=b-h(E,v);switch(E){case o.NUMERIC:return Math.floor(D/10*3);case o.ALPHANUMERIC:return Math.floor(D/11*2);case o.KANJI:return Math.floor(D/13);case o.BYTE:default:return Math.floor(D/8)}},s.getBestVersionForData=function(v,w){let E;const S=i.from(w,i.M);if(Array.isArray(v)){if(v.length>1)return _(v,S);if(v.length===0)return 1;E=v[0]}else E=v;return d(E.mode,E.getLength(),S)},s.getEncodedBits=function(v){if(!a.isValid(v)||v<7)throw new Error("Invalid QR Code version");let w=v<<12;for(;e.getBCHDigit(w)-u>=0;)w^=c<<e.getBCHDigit(w)-u;return v<<12|w}})(Bf)),Bf}var Gf={},G0;function zy(){if(G0)return Gf;G0=1;const s=bs(),e=1335,t=21522,i=s.getBCHDigit(e);return Gf.getEncodedBits=function(a,c){const u=a.bit<<3|c;let d=u<<10;for(;s.getBCHDigit(d)-i>=0;)d^=e<<s.getBCHDigit(d)-i;return(u<<10|d)^t},Gf}var Vf={},Wf,V0;function Hy(){if(V0)return Wf;V0=1;const s=Rs();function e(t){this.mode=s.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let o,a,c;for(o=0;o+3<=this.data.length;o+=3)a=this.data.substr(o,3),c=parseInt(a,10),i.put(c,10);const u=this.data.length-o;u>0&&(a=this.data.substr(o),c=parseInt(a,10),i.put(c,u*3+1))},Wf=e,Wf}var Xf,W0;function Gy(){if(W0)return Xf;W0=1;const s=Rs(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(i){this.mode=s.ALPHANUMERIC,this.data=i}return t.getBitsLength=function(o){return 11*Math.floor(o/2)+6*(o%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(o){let a;for(a=0;a+2<=this.data.length;a+=2){let c=e.indexOf(this.data[a])*45;c+=e.indexOf(this.data[a+1]),o.put(c,11)}this.data.length%2&&o.put(e.indexOf(this.data[a]),6)},Xf=t,Xf}var qf,X0;function Vy(){if(X0)return qf;X0=1;const s=Rs();function e(t){this.mode=s.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(i){return i*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let i=0,o=this.data.length;i<o;i++)t.put(this.data[i],8)},qf=e,qf}var Yf,q0;function Wy(){if(q0)return Yf;q0=1;const s=Rs(),e=bs();function t(i){this.mode=s.KANJI,this.data=i}return t.getBitsLength=function(o){return o*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let o;for(o=0;o<this.data.length;o++){let a=e.toSJIS(this.data[o]);if(a>=33088&&a<=40956)a-=33088;else if(a>=57408&&a<=60351)a-=49472;else throw new Error("Invalid SJIS character: "+this.data[o]+`
Make sure your charset is UTF-8`);a=(a>>>8&255)*192+(a&255),i.put(a,13)}},Yf=t,Yf}var $f={exports:{}},Y0;function Xy(){return Y0||(Y0=1,(function(s){var e={single_source_shortest_paths:function(t,i,o){var a={},c={};c[i]=0;var u=e.PriorityQueue.make();u.push(i,0);for(var d,h,g,_,m,v,w,E,S;!u.empty();){d=u.pop(),h=d.value,_=d.cost,m=t[h]||{};for(g in m)m.hasOwnProperty(g)&&(v=m[g],w=_+v,E=c[g],S=typeof c[g]>"u",(S||E>w)&&(c[g]=w,u.push(g,w),a[g]=h))}if(typeof o<"u"&&typeof c[o]>"u"){var y=["Could not find a path from ",i," to ",o,"."].join("");throw new Error(y)}return a},extract_shortest_path_from_predecessor_list:function(t,i){for(var o=[],a=i;a;)o.push(a),t[a],a=t[a];return o.reverse(),o},find_path:function(t,i,o){var a=e.single_source_shortest_paths(t,i,o);return e.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(t){var i=e.PriorityQueue,o={},a;t=t||{};for(a in i)i.hasOwnProperty(a)&&(o[a]=i[a]);return o.queue=[],o.sorter=t.sorter||i.default_sorter,o},default_sorter:function(t,i){return t.cost-i.cost},push:function(t,i){var o={value:t,cost:i};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};s.exports=e})($f)),$f.exports}var $0;function qy(){return $0||($0=1,(function(s){const e=Rs(),t=Hy(),i=Gy(),o=Vy(),a=Wy(),c=Tv(),u=bs(),d=Xy();function h(y){return unescape(encodeURIComponent(y)).length}function g(y,b,D){const P=[];let N;for(;(N=y.exec(D))!==null;)P.push({data:N[0],index:N.index,mode:b,length:N[0].length});return P}function _(y){const b=g(c.NUMERIC,e.NUMERIC,y),D=g(c.ALPHANUMERIC,e.ALPHANUMERIC,y);let P,N;return u.isKanjiModeEnabled()?(P=g(c.BYTE,e.BYTE,y),N=g(c.KANJI,e.KANJI,y)):(P=g(c.BYTE_KANJI,e.BYTE,y),N=[]),b.concat(D,P,N).sort(function(M,A){return M.index-A.index}).map(function(M){return{data:M.data,mode:M.mode,length:M.length}})}function m(y,b){switch(b){case e.NUMERIC:return t.getBitsLength(y);case e.ALPHANUMERIC:return i.getBitsLength(y);case e.KANJI:return a.getBitsLength(y);case e.BYTE:return o.getBitsLength(y)}}function v(y){return y.reduce(function(b,D){const P=b.length-1>=0?b[b.length-1]:null;return P&&P.mode===D.mode?(b[b.length-1].data+=D.data,b):(b.push(D),b)},[])}function w(y){const b=[];for(let D=0;D<y.length;D++){const P=y[D];switch(P.mode){case e.NUMERIC:b.push([P,{data:P.data,mode:e.ALPHANUMERIC,length:P.length},{data:P.data,mode:e.BYTE,length:P.length}]);break;case e.ALPHANUMERIC:b.push([P,{data:P.data,mode:e.BYTE,length:P.length}]);break;case e.KANJI:b.push([P,{data:P.data,mode:e.BYTE,length:h(P.data)}]);break;case e.BYTE:b.push([{data:P.data,mode:e.BYTE,length:h(P.data)}])}}return b}function E(y,b){const D={},P={start:{}};let N=["start"];for(let T=0;T<y.length;T++){const M=y[T],A=[];for(let U=0;U<M.length;U++){const I=M[U],H=""+T+U;A.push(H),D[H]={node:I,lastCount:0},P[H]={};for(let W=0;W<N.length;W++){const k=N[W];D[k]&&D[k].node.mode===I.mode?(P[k][H]=m(D[k].lastCount+I.length,I.mode)-m(D[k].lastCount,I.mode),D[k].lastCount+=I.length):(D[k]&&(D[k].lastCount=I.length),P[k][H]=m(I.length,I.mode)+4+e.getCharCountIndicator(I.mode,b))}}N=A}for(let T=0;T<N.length;T++)P[N[T]].end=0;return{map:P,table:D}}function S(y,b){let D;const P=e.getBestModeForData(y);if(D=e.from(b,P),D!==e.BYTE&&D.bit<P.bit)throw new Error('"'+y+'" cannot be encoded with mode '+e.toString(D)+`.
 Suggested mode is: `+e.toString(P));switch(D===e.KANJI&&!u.isKanjiModeEnabled()&&(D=e.BYTE),D){case e.NUMERIC:return new t(y);case e.ALPHANUMERIC:return new i(y);case e.KANJI:return new a(y);case e.BYTE:return new o(y)}}s.fromArray=function(b){return b.reduce(function(D,P){return typeof P=="string"?D.push(S(P,null)):P.data&&D.push(S(P.data,P.mode)),D},[])},s.fromString=function(b,D){const P=_(b,u.isKanjiModeEnabled()),N=w(P),T=E(N,D),M=d.find_path(T.map,"start","end"),A=[];for(let U=1;U<M.length-1;U++)A.push(T.table[M[U]].node);return s.fromArray(v(A))},s.rawSplit=function(b){return s.fromArray(_(b,u.isKanjiModeEnabled()))}})(Vf)),Vf}var j0;function Yy(){if(j0)return Pf;j0=1;const s=bs(),e=gh(),t=Ly(),i=Ny(),o=Iy(),a=Dy(),c=Uy(),u=wv(),d=ky(),h=By(),g=zy(),_=Rs(),m=qy();function v(T,M){const A=T.size,U=a.getPositions(M);for(let I=0;I<U.length;I++){const H=U[I][0],W=U[I][1];for(let k=-1;k<=7;k++)if(!(H+k<=-1||A<=H+k))for(let K=-1;K<=7;K++)W+K<=-1||A<=W+K||(k>=0&&k<=6&&(K===0||K===6)||K>=0&&K<=6&&(k===0||k===6)||k>=2&&k<=4&&K>=2&&K<=4?T.set(H+k,W+K,!0,!0):T.set(H+k,W+K,!1,!0))}}function w(T){const M=T.size;for(let A=8;A<M-8;A++){const U=A%2===0;T.set(A,6,U,!0),T.set(6,A,U,!0)}}function E(T,M){const A=o.getPositions(M);for(let U=0;U<A.length;U++){const I=A[U][0],H=A[U][1];for(let W=-2;W<=2;W++)for(let k=-2;k<=2;k++)W===-2||W===2||k===-2||k===2||W===0&&k===0?T.set(I+W,H+k,!0,!0):T.set(I+W,H+k,!1,!0)}}function S(T,M){const A=T.size,U=h.getEncodedBits(M);let I,H,W;for(let k=0;k<18;k++)I=Math.floor(k/3),H=k%3+A-8-3,W=(U>>k&1)===1,T.set(I,H,W,!0),T.set(H,I,W,!0)}function y(T,M,A){const U=T.size,I=g.getEncodedBits(M,A);let H,W;for(H=0;H<15;H++)W=(I>>H&1)===1,H<6?T.set(H,8,W,!0):H<8?T.set(H+1,8,W,!0):T.set(U-15+H,8,W,!0),H<8?T.set(8,U-H-1,W,!0):H<9?T.set(8,15-H-1+1,W,!0):T.set(8,15-H-1,W,!0);T.set(U-8,8,1,!0)}function b(T,M){const A=T.size;let U=-1,I=A-1,H=7,W=0;for(let k=A-1;k>0;k-=2)for(k===6&&k--;;){for(let K=0;K<2;K++)if(!T.isReserved(I,k-K)){let re=!1;W<M.length&&(re=(M[W]>>>H&1)===1),T.set(I,k-K,re),H--,H===-1&&(W++,H=7)}if(I+=U,I<0||A<=I){I-=U,U=-U;break}}}function D(T,M,A){const U=new t;A.forEach(function(K){U.put(K.mode.bit,4),U.put(K.getLength(),_.getCharCountIndicator(K.mode,T)),K.write(U)});const I=s.getSymbolTotalCodewords(T),H=u.getTotalCodewordsCount(T,M),W=(I-H)*8;for(U.getLengthInBits()+4<=W&&U.put(0,4);U.getLengthInBits()%8!==0;)U.putBit(0);const k=(W-U.getLengthInBits())/8;for(let K=0;K<k;K++)U.put(K%2?17:236,8);return P(U,T,M)}function P(T,M,A){const U=s.getSymbolTotalCodewords(M),I=u.getTotalCodewordsCount(M,A),H=U-I,W=u.getBlocksCount(M,A),k=U%W,K=W-k,re=Math.floor(U/W),ne=Math.floor(H/W),O=ne+1,z=re-ne,Y=new d(z);let X=0;const B=new Array(W),te=new Array(W);let Le=0;const ie=new Uint8Array(T.buffer);for(let V=0;V<W;V++){const $=V<K?ne:O;B[V]=ie.slice(X,X+$),te[V]=Y.encode(B[V]),X+=$,Le=Math.max(Le,$)}const xe=new Uint8Array(U);let Ee=0,Re,Se;for(Re=0;Re<Le;Re++)for(Se=0;Se<W;Se++)Re<B[Se].length&&(xe[Ee++]=B[Se][Re]);for(Re=0;Re<z;Re++)for(Se=0;Se<W;Se++)xe[Ee++]=te[Se][Re];return xe}function N(T,M,A,U){let I;if(Array.isArray(T))I=m.fromArray(T);else if(typeof T=="string"){let re=M;if(!re){const ne=m.rawSplit(T);re=h.getBestVersionForData(ne,A)}I=m.fromString(T,re||40)}else throw new Error("Invalid data");const H=h.getBestVersionForData(I,A);if(!H)throw new Error("The amount of data is too big to be stored in a QR Code");if(!M)M=H;else if(M<H)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+H+`.
`);const W=D(M,A,I),k=s.getSymbolSize(M),K=new i(k);return v(K,M),w(K),E(K,M),y(K,A,0),M>=7&&S(K,M),b(K,W),isNaN(U)&&(U=c.getBestMask(K,y.bind(null,K,A))),c.applyMask(U,K),y(K,A,U),{modules:K,version:M,errorCorrectionLevel:A,maskPattern:U,segments:I}}return Pf.create=function(M,A){if(typeof M>"u"||M==="")throw new Error("No input text");let U=e.M,I,H;return typeof A<"u"&&(U=e.from(A.errorCorrectionLevel,e.M),I=h.from(A.version),H=c.from(A.maskPattern),A.toSJISFunc&&s.setToSJISFunction(A.toSJISFunc)),N(M,I,U,H)},Pf}var jf={},Kf={},K0;function Av(){return K0||(K0=1,(function(s){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let i=t.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+t);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(a){return[a,a]}))),i.length===6&&i.push("F","F");const o=parseInt(i.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+i.slice(0,6).join("")}}s.getOptions=function(i){i||(i={}),i.color||(i.color={});const o=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,a=i.width&&i.width>=21?i.width:void 0,c=i.scale||4;return{width:a,scale:a?4:c,margin:o,color:{dark:e(i.color.dark||"#000000ff"),light:e(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},s.getScale=function(i,o){return o.width&&o.width>=i+o.margin*2?o.width/(i+o.margin*2):o.scale},s.getImageWidth=function(i,o){const a=s.getScale(i,o);return Math.floor((i+o.margin*2)*a)},s.qrToImageData=function(i,o,a){const c=o.modules.size,u=o.modules.data,d=s.getScale(c,a),h=Math.floor((c+a.margin*2)*d),g=a.margin*d,_=[a.color.light,a.color.dark];for(let m=0;m<h;m++)for(let v=0;v<h;v++){let w=(m*h+v)*4,E=a.color.light;if(m>=g&&v>=g&&m<h-g&&v<h-g){const S=Math.floor((m-g)/d),y=Math.floor((v-g)/d);E=_[u[S*c+y]?1:0]}i[w++]=E.r,i[w++]=E.g,i[w++]=E.b,i[w]=E.a}}})(Kf)),Kf}var Z0;function $y(){return Z0||(Z0=1,(function(s){const e=Av();function t(o,a,c){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=c,a.width=c,a.style.height=c+"px",a.style.width=c+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}s.render=function(a,c,u){let d=u,h=c;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),c||(h=i()),d=e.getOptions(d);const g=e.getImageWidth(a.modules.size,d),_=h.getContext("2d"),m=_.createImageData(g,g);return e.qrToImageData(m.data,a,d),t(_,h,g),_.putImageData(m,0,0),h},s.renderToDataURL=function(a,c,u){let d=u;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),d||(d={});const h=s.render(a,c,d),g=d.type||"image/png",_=d.rendererOpts||{};return h.toDataURL(g,_.quality)}})(jf)),jf}var Zf={},J0;function jy(){if(J0)return Zf;J0=1;const s=Av();function e(o,a){const c=o.a/255,u=a+'="'+o.hex+'"';return c<1?u+" "+a+'-opacity="'+c.toFixed(2).slice(1)+'"':u}function t(o,a,c){let u=o+a;return typeof c<"u"&&(u+=" "+c),u}function i(o,a,c){let u="",d=0,h=!1,g=0;for(let _=0;_<o.length;_++){const m=Math.floor(_%a),v=Math.floor(_/a);!m&&!h&&(h=!0),o[_]?(g++,_>0&&m>0&&o[_-1]||(u+=h?t("M",m+c,.5+v+c):t("m",d,0),d=0,h=!1),m+1<a&&o[_+1]||(u+=t("h",g),g=0)):d++}return u}return Zf.render=function(a,c,u){const d=s.getOptions(c),h=a.modules.size,g=a.modules.data,_=h+d.margin*2,m=d.color.light.a?"<path "+e(d.color.light,"fill")+' d="M0 0h'+_+"v"+_+'H0z"/>':"",v="<path "+e(d.color.dark,"stroke")+' d="'+i(g,h,d.margin)+'"/>',w='viewBox="0 0 '+_+" "+_+'"',S='<svg xmlns="http://www.w3.org/2000/svg" '+(d.width?'width="'+d.width+'" height="'+d.width+'" ':"")+w+' shape-rendering="crispEdges">'+m+v+`</svg>
`;return typeof u=="function"&&u(null,S),S},Zf}var Q0;function Ky(){if(Q0)return io;Q0=1;const s=Py(),e=Yy(),t=$y(),i=jy();function o(a,c,u,d,h){const g=[].slice.call(arguments,1),_=g.length,m=typeof g[_-1]=="function";if(!m&&!s())throw new Error("Callback required as last argument");if(m){if(_<2)throw new Error("Too few arguments provided");_===2?(h=u,u=c,c=d=void 0):_===3&&(c.getContext&&typeof h>"u"?(h=d,d=void 0):(h=d,d=u,u=c,c=void 0))}else{if(_<1)throw new Error("Too few arguments provided");return _===1?(u=c,c=d=void 0):_===2&&!c.getContext&&(d=u,u=c,c=void 0),new Promise(function(v,w){try{const E=e.create(u,d);v(a(E,c,d))}catch(E){w(E)}})}try{const v=e.create(u,d);h(null,a(v,c,d))}catch(v){h(v)}}return io.create=e.create,io.toCanvas=o.bind(null,t.render),io.toDataURL=o.bind(null,t.renderToDataURL),io.toString=o.bind(null,function(a,c,u){return i.render(a,u)}),io}var Zy=Ky();const Jy=ty(Zy),Jf="skidespraeller_session_v2";function bv(){const s="https://skidespraeller-bowling.onrender.com".trim();if(s){let t=s.replace(/\/+$/,"");return/^https:\/\//i.test(t)?t="wss://"+t.slice(8):/^http:\/\//i.test(t)?t="ws://"+t.slice(7):/^wss?:\/\//i.test(t)||(t=(location.protocol==="https:"?"wss://":"ws://")+t),t.endsWith("/ws")?t:`${t}/ws`}return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws`}function Qy(){return bv().replace(/\/ws$/,"").replace(/^wss:/i,"https:").replace(/^ws:/i,"http:")}class eS{constructor(){Be(this,"ws",null);Be(this,"listeners",{});Be(this,"connState","disconnected");Be(this,"reconnectAttempts",0);Be(this,"reconnectTimer",null);Be(this,"pingTimer",null);Be(this,"manualClose",!1);Be(this,"code",null);Be(this,"playerId",null);const e=this.loadSession();e&&(this.code=e.code,this.playerId=e.playerId)}loadSession(){try{const e=sessionStorage.getItem(Jf);if(!e)return null;const t=JSON.parse(e);if(t.code&&t.playerId)return{code:t.code,playerId:t.playerId}}catch{}return null}saveSession(e,t){this.code=e,this.playerId=t;try{sessionStorage.setItem(Jf,JSON.stringify({code:e,playerId:t}))}catch{}}clearSession(){this.code=null,this.playerId=null;try{sessionStorage.removeItem(Jf)}catch{}}setListeners(e){this.listeners=e}setConn(e){var t,i;this.connState=e,(i=(t=this.listeners).onConnChange)==null||i.call(t,e)}get connectionState(){return this.connState}connect(){if(this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;this.manualClose=!1,this.setConn("connecting");const e=bv();try{const t=new WebSocket(e);this.ws=t,t.onopen=()=>{this.reconnectAttempts=0,this.setConn("connected"),this.startPing(),this.code&&this.playerId&&this.send({type:"reconnect",code:this.code,playerId:this.playerId})},t.onmessage=i=>{this.handleMessage(typeof i.data=="string"?i.data:"")},t.onclose=()=>{this.stopPing(),this.ws=null,this.setConn("disconnected"),!this.manualClose&&this.code&&this.playerId&&this.scheduleReconnect()},t.onerror=()=>{}}catch{this.setConn("disconnected"),this.scheduleReconnect()}}scheduleReconnect(){if(this.reconnectTimer!==null)return;const e=Math.min(8e3,600*Math.pow(1.6,this.reconnectAttempts));this.reconnectAttempts++,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.manualClose||this.connect()},e)}startPing(){this.stopPing(),this.pingTimer=window.setInterval(()=>{var e;((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN&&this.send({type:"ping"})},2e4)}stopPing(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}handleMessage(e){var i,o,a,c,u,d,h,g,_,m,v,w;let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case"room_joined":this.saveSession(t.code,t.playerId),(o=(i=this.listeners).onRoomJoined)==null||o.call(i,t.code,t.playerId,t.state);break;case"room_state":(c=(a=this.listeners).onRoomState)==null||c.call(a,t.state);break;case"aim_update":(d=(u=this.listeners).onAimUpdate)==null||d.call(u,t.playerIndex,t.aimX);break;case"throw_broadcast":(g=(h=this.listeners).onThrowBroadcast)==null||g.call(h,t.replay,t.streakCount,t.reaction);break;case"reaction":(m=(_=this.listeners).onReaction)==null||m.call(_,t.reaction);break;case"error":(w=(v=this.listeners).onError)==null||w.call(v,t.message);break}}send(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return!1;try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}}leaveRoom(){this.send({type:"leave_room"}),this.clearSession()}disconnect(){if(this.manualClose=!0,this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.stopPing(),this.ws){try{this.ws.close()}catch{}this.ws=null}this.setConn("disconnected")}}function tS({initialCode:s,connState:e,room:t,playerId:i,error:o,onCreateRoom:a,onJoinRoom:c,onUpdateProfile:u,onAddAi:d,onRemovePlayer:h,onStartGame:g,onLeave:_,onBack:m}){const v=Ry(),[w,E]=Ft.useState(s?"join":"create"),[S,y]=Ft.useState(v.name),[b,D]=Ft.useState(v.avatar),[P,N]=Ft.useState((s||"").toUpperCase()),[T,M]=Ft.useState(""),[A,U]=Ft.useState(""),[I,H]=Ft.useState(!1),W=!!(t&&i&&t.hostId===i),[k,K]=Ft.useState(!1);Ft.useEffect(()=>{if(e==="connected"){K(!1);return}const z=window.setTimeout(()=>K(!0),4e3);return()=>window.clearTimeout(z)},[e]),Ft.useEffect(()=>{if(!t){M(""),U("");return}let z=!1;return(async()=>{let X=window.location.origin;if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")try{const xe=await(await fetch(`${Qy()}/api/info`)).json();if(xe.lanIps&&xe.lanIps.length>0){const Ee=window.location.port?`:${window.location.port}`:"";X=`${window.location.protocol}//${xe.lanIps[0]}${Ee}`}}catch{}const te=window.location.pathname.replace(/index\.html$/,""),Le=`${X}${te}?room=${t.code}`;if(!z){U(Le);try{const ie=await Jy.toDataURL(Le,{width:180,margin:1,color:{dark:"#2a1206",light:"#ffffff"}});z||M(ie)}catch{}}})(),()=>{z=!0}},[t==null?void 0:t.code]);const re=()=>{const z=S.trim()||"Bo";Rf(z,b),a(z,b)},ne=()=>{const z=S.trim()||"Vanessa",Y=P.trim().toUpperCase();Y&&(Rf(z,b),c(Y,z,b))},O=async()=>{if(!(!A||!t)){if(navigator.share)try{await navigator.share({title:"Skidespræller Bowling",text:`Kom med i mit bowlingrum! Kode: ${t.code}`,url:A});return}catch{}try{await navigator.clipboard.writeText(A),H(!0),window.setTimeout(()=>H(!1),2e3)}catch{}}};return t?Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"🎳 Bowlingrum"}),Q.jsx("div",{style:{fontSize:13,fontWeight:800},children:"Del koden eller scan med iPhone/iPad:"}),Q.jsx("div",{className:"room-code-box",children:t.code}),T&&Q.jsxs("div",{className:"qr-box",children:[Q.jsx("img",{src:T,alt:`QR-kode til rum ${t.code}`}),Q.jsx("div",{style:{fontSize:11.5,color:"#5a2a08",fontWeight:700,wordBreak:"break-all"},children:A})]}),Q.jsx("button",{type:"button",className:"btn-amber",onClick:O,style:{marginBottom:10},children:I?"✅ Link kopieret!":"📤 Del link / invitér"}),o&&Q.jsx("div",{className:"error-banner",children:o}),Q.jsxs("div",{style:{textAlign:"left",fontWeight:900,fontSize:13.5,marginBottom:5},children:["Spillere (",t.players.length,"/4):"]}),Q.jsx("div",{className:"stack",children:t.players.map(z=>Q.jsxs("div",{className:"roster-item",children:[Q.jsx(Ss,{avatar:z.avatar,size:36,active:z.id===i,color:z.color}),Q.jsxs("div",{style:{flex:1,minWidth:0},children:[Q.jsxs("div",{style:{fontWeight:900,fontSize:15,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[z.name,z.id===i?" (dig)":"",z.isAi?" · AI":"",z.isHost?" 👑":""]}),Q.jsx("div",{style:{fontSize:11.5,opacity:.78},children:z.isAi?`Sværhed: ${z.aiLevel==="easy"?"Let":z.aiLevel==="pro"?"Pro":"Normal"}`:z.connected?"Online":"Forbinder..."})]}),Q.jsx("span",{className:"status-dot",style:{background:z.isAi||z.connected?"#28b849":"#d83c3c"}}),W&&z.id!==i&&Q.jsx("button",{type:"button",className:"btn-chip",onClick:()=>h(z.id),"aria-label":`Fjern ${z.name}`,children:"✕"})]},z.id))}),W&&t.players.length<4&&Q.jsxs("div",{style:{display:"flex",gap:6,marginTop:9},children:[Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("easy"),children:"+ AI Let"}),Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("normal"),children:"+ AI Normal"}),Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("pro"),children:"+ AI Pro"})]}),Q.jsxs("div",{style:{marginTop:10},children:[Q.jsx("div",{style:{fontSize:12,fontWeight:800,marginBottom:4},children:"Skift dit billede:"}),Q.jsx("div",{className:"avatar-picker",children:bc.map(z=>{var Y;return Q.jsx("button",{type:"button",className:`avatar-opt ${((Y=t.players.find(X=>X.id===i))==null?void 0:Y.avatar)===z.id?"selected":""}`,style:{borderColor:z.color,width:34,height:34,fontSize:17},onClick:()=>{const X=t.players.find(B=>B.id===i);Rf((X==null?void 0:X.name)||S,z.id),u((X==null?void 0:X.name)||S,z.id)},children:z.image?Q.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id)})})]}),Q.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:_,children:"Forlad"}),W?Q.jsx("button",{type:"button",className:"btn-primary",disabled:t.players.length<2,onClick:g,children:"Start kamp! 🎳"}):Q.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13.5,color:"#7d3600"},children:"Venter på værten..."})]})]})}):Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"🌐 Online Multiplayer"}),e!=="connected"&&Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,color:"#9c4a00",marginBottom:6},children:k?"Vækker serveren… (op til ~50 sek.)":e==="connecting"?"Forbinder til spilserver...":"Ingen forbindelse til spilserver."}),Q.jsxs("div",{className:"tab-bar",children:[Q.jsx("button",{type:"button",className:`tab-btn ${w==="create"?"active":""}`,onClick:()=>E("create"),children:"Opret rum"}),Q.jsx("button",{type:"button",className:`tab-btn ${w==="join"?"active":""}`,onClick:()=>E("join"),children:"Deltag med kode"})]}),Q.jsxs("div",{className:"stack",style:{textAlign:"left"},children:[Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Dit navn"}),Q.jsx("input",{className:"text-input",value:S,maxLength:18,onChange:z=>y(z.target.value),placeholder:"Fx Bo eller Vanessa"})]}),Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:5},children:"Vælg avatar"}),Q.jsx("div",{className:"avatar-picker",children:bc.map(z=>Q.jsx("button",{type:"button",className:`avatar-opt ${b===z.id?"selected":""}`,style:{borderColor:z.color},onClick:()=>{D(z.id),(S==="Bo"||S==="Vanessa"||!S.trim())&&(z.id==="bo"&&y("Bo"),z.id==="vanessa"&&y("Vanessa"))},children:z.image?Q.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id))})]}),w==="join"&&Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Rumkode (4 tegn)"}),Q.jsx("input",{className:"text-input code-input",value:P,maxLength:4,onChange:z=>N(z.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"")),placeholder:"AB12"})]})]}),o&&Q.jsx("div",{className:"error-banner",children:o}),Q.jsxs("div",{className:"row-btns",style:{marginTop:14},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:m,children:"Tilbage"}),w==="create"?Q.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected",onClick:re,children:"Opret rum"}):Q.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected"||P.trim().length<4,onClick:ne,children:"Deltag!"})]})]})})}function nS({player:s,active:e}){const t=mv(s.frames);return Q.jsx("div",{className:"frame-grid",style:{border:`2.5px solid ${e?s.color:"#ffb627"}`},children:s.frames.map((i,o)=>{const a=o===9,c=hy(i,a),u=a?3:2,d=e&&s.frame===o;return Q.jsxs("div",{className:`frame-cell ${d?"current":""}`,children:[Q.jsx("div",{className:"frame-cell-head",children:o+1}),Q.jsx("div",{className:"frame-cell-marks",children:Array.from({length:u},(h,g)=>Q.jsx("span",{style:{flex:`0 0 ${a?33.33:50}%`},children:c[g]||""},g))}),Q.jsx("div",{className:"frame-cell-total",children:t[o]!=null?t[o]:""})]},o)})})}function iS({players:s,cur:e,roomCode:t,isMyTurn:i,isOver:o}){const[a,c]=Ft.useState(!1),u=s[e]??s[0],d=u?Math.max(1,Math.min(3,(u.frames[u.frame]||[]).length+1)):1;return Q.jsxs(Q.Fragment,{children:[Q.jsxs("div",{className:"hud-top",children:[Q.jsx("div",{className:"hud-pills",onClick:()=>c(!0),role:"button","aria-label":"Åbn fuld pointtavle",children:s.map((h,g)=>{const _=g===e&&!o;return Q.jsxs("div",{className:`player-pill ${_?"active":""}`,style:{borderColor:_?h.color:"#ffb627",boxShadow:_?`0 0 14px ${h.color}`:void 0},children:[Q.jsx(Ss,{avatar:h.avatar,size:28,active:_,color:h.color}),Q.jsx("span",{className:"p-name",children:h.name}),Q.jsx("span",{className:"p-score",children:Rc(h.frames)})]},h.id)})}),!o&&u&&Q.jsxs("div",{className:"turn-badge",onClick:()=>c(!0),children:[i?Q.jsx("span",{style:{color:"#7cff6b"},children:"Din tur · "}):Q.jsxs("span",{children:[u.name,u.isAi?" (AI)":""," ·"," "]}),"Runde ",Q.jsx("b",{style:{color:"#ffb627"},children:u.frame+1})," · Kast"," ",Q.jsx("b",{style:{color:"#ffb627"},children:d}),t?` · #${t}`:"",Q.jsx("span",{style:{opacity:.72,marginLeft:5,fontSize:11.5},children:"▾ tavle"})]})]}),a&&Q.jsx("div",{className:"overlay-backdrop",onClick:()=>c(!1),children:Q.jsxs("div",{className:"pub-card",style:{maxWidth:640},onClick:h=>h.stopPropagation(),children:[Q.jsx("h2",{children:"📋 Pointtavle"}),Q.jsx("div",{className:"stack",children:s.map((h,g)=>Q.jsxs("div",{style:{textAlign:"left"},children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,marginBottom:3,fontWeight:900},children:[Q.jsx(Ss,{avatar:h.avatar,size:28,active:g===e,color:h.color}),Q.jsxs("span",{style:{flex:1},children:[h.name,h.isAi?" (AI)":""]}),Q.jsxs("span",{style:{fontSize:12.5,opacity:.75},children:[h.stats.strikes," X · ",h.stats.spares," /"]}),Q.jsxs("span",{style:{color:"#c8102e",fontSize:17},children:[Rc(h.frames)," p"]})]}),Q.jsx(nS,{player:h,active:g===e&&!o})]},h.id))}),Q.jsx("button",{type:"button",className:"btn-primary",style:{marginTop:14},onClick:()=>c(!1),children:"Luk pointtavle"})]})})]})}function Ri(s){return s[Math.floor(Math.random()*s.length)]}function rS(s,e,t,i,o){var d;const a=s[e],c=s.length>1?(e+1)%s.length:e,u=((d=s[c])==null?void 0:d.avatar)==="vanessa";return t==="strike"?o>=3?{who:c,text:Ri(["TURKEY!! Er du blevet pro?!","STOP DIG SELV! 🦃"])}:o===2?{who:c,text:Ri(["DOUBLE?! Nu må det stoppe!","To i træk! Vildt! 🔥"])}:u?{who:c,text:Ri(["HVAD?! Så du det?!","Nej nej nej!",`Det er snyd, ${a.name}!`])}:{who:c,text:Ri([`Hold da op, ${a.name}!`,"Okay, den sad lige i skabet!","STEEERKE saker!"])}:t==="split_spare"?{who:c,text:Ri(["DU KLAREDE SPLITTET?! 🤯","Helt umuligt!!"])}:t==="spare"?u?{who:c,text:Ri(["Spare?! Seriøst?","Hmm, ikke dårligt..."])}:{who:c,text:Ri([`Flot spare, ${a.name}!`,"Stærkt samlet op!"])}:t==="gutter"?a.avatar==="vanessa"?{who:e,text:Ri(["Hvad skete der lige?! 😳","Kuglen ville ikke!","Ups..."])}:{who:c,text:Ri([`Haha, renden kalder, ${a.name}! 😳`,`Så du det?! ${a.name} i renden!`,`Åh nej, ${a.name}...`])}:t==="miss"?{who:e,text:Ri(["Øv, lige ved siden af!","Den gled forbi!"])}:i>=8?{who:e,text:Ri(["Tæt på!","Næsten strike!"])}:null}function sS(s,e,t,i,o){return s==="strike"?i>=3?{title:"TURKEY! 🦃",subtitle:`${i} strikes i træk af ${e}!`}:i===2?{title:"DOUBLE! 🔥",subtitle:`To strikes i træk af ${e}!`}:{title:"STRIKE! 🎳",subtitle:`${e} væltede alle keglerne!`}:s==="split_spare"?{title:"SPLIT KLARET! 🤯",subtitle:`Vanvittigt kast, ${e}!`}:s==="spare"?{title:"SPARE! ✨",subtitle:`Flot klaret, ${e}!`}:s==="gutter"?{title:"RENDE! 😬",subtitle:"Kuglen tog en svømmetur"}:s==="miss"?{title:"ØV! 🙈",subtitle:"Ingen kegler væltet"}:o?{title:`${t} kegler · SPLIT!`,subtitle:"Held og lykke med næste kast!"}:{title:`${t} ${t===1?"kegle":"kegler"}`,subtitle:`${e} er på vej`}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vh="188",oS=0,eg=1,aS=2,xc=1,lS=2,Ta=3,Ms=0,qn=1,Ui=2,yo=0,ba=1,tg=2,ng=3,ig=4,cS=5,xo=100,uS=101,fS=102,dS=103,hS=104,pS=200,mS=201,gS=202,vS=203,Rv=204,Cv=205,_S=206,xS=207,yS=208,SS=209,MS=210,wS=211,ES=212,TS=213,AS=214,Rd=0,Cd=1,Pd=2,Na=3,Ld=4,Nd=5,Id=6,Dd=7,_h=0,bS=1,RS=2,yr=0,Pv=1,Lv=2,Nv=3,xh=4,Iv=5,Dv=6,Uv=7,Fv=300,Jr=301,ws=302,yc=303,Sc=304,Es=1e3,_r=1001,Ud=1002,hn=1003,Qf=1004,rg=1005,ni=1006,CS=1007,wo=1008,fi=1009,Ov=1010,kv=1011,Ia=1012,yh=1013,er=1014,yi=1015,tr=1016,Sh=1017,Mh=1018,Eo=1020,Bv=35902,zv=35899,Hv=1021,Gv=1022,Ji=1023,Mr=1026,vr=1027,wh=1028,Eh=1029,Ts=1030,Th=1031,Ah=1033,Mc=33776,wc=33777,Ec=33778,Tc=33779,Fd=35840,Od=35841,kd=35842,Bd=35843,zd=36196,Hd=37492,Gd=37496,Vd=37488,Wd=37489,Pc=37490,Xd=37491,qd=37808,Yd=37809,$d=37810,jd=37811,Kd=37812,Zd=37813,Jd=37814,Qd=37815,eh=37816,th=37817,nh=37818,ih=37819,rh=37820,sh=37821,oh=36492,ah=36494,lh=36495,ch=36283,uh=36284,Lc=36285,fh=36286,PS=3200,Nc=0,LS=1,$r="",mn="srgb",Ic="srgb-linear",Dc="linear",Xt="srgb",ed=7680,NS=519,IS=512,DS=513,US=514,Vv=515,FS=516,OS=517,Wv=518,Xv=519,kS=35044,sg="300 es",Fi=2e3,Da=2001;function BS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Uc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zS(){const s=Uc("canvas");return s.style.display="block",s}const og={};function ag(...s){const e="THREE."+s.shift();console.log(e,...s)}function qv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function vt(...s){s=qv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Bt(...s){s=qv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function xr(...s){const e=s.join(" ");e in og||(og[e]=!0,vt(...s))}function HS(s,e,t){return new Promise(function(i,o){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const GS={[Rd]:Rd,[Pd]:Id,[Ld]:Ld,[Na]:Nd,[Cd]:Cd,[Id]:Pd,[Dd]:Dd,[Nd]:Na};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lg=1234567;const Ra=Math.PI/180,To=180/Math.PI;function Co(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function bh(s,e){return(s%e+e)%e}function VS(s,e,t,i,o){return i+(s-e)*(o-i)/(t-e)}function WS(s,e,t){return s!==e?(t-s)/(e-s):0}function Ca(s,e,t){return(1-t)*s+t*e}function XS(s,e,t,i){return Ca(s,e,1-Math.exp(-t*i))}function qS(s,e=1){return e-Math.abs(bh(s,e*2)-e)}function YS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $S(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function jS(s,e){return s+Math.floor(Math.random()*(e-s+1))}function KS(s,e){return s+Math.random()*(e-s)}function ZS(s){return s*(.5-Math.random())}function JS(s){s!==void 0&&(lg=s);let e=lg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function QS(s){return s*Ra}function eM(s){return s*To}function tM(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function nM(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Fc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function iM(s,e,t,i,o){const a=Math.cos,c=Math.sin,u=a(t/2),d=c(t/2),h=a((e+i)/2),g=c((e+i)/2),_=a((e-i)/2),m=c((e-i)/2),v=a((i-e)/2),w=c((i-e)/2);switch(o){case"XYX":s.set(u*g,d*_,d*m,u*h);break;case"YZY":s.set(d*m,u*g,d*_,u*h);break;case"ZXZ":s.set(d*_,d*m,u*g,u*h);break;case"XZX":s.set(u*g,d*w,d*v,u*h);break;case"YXY":s.set(d*v,u*g,d*w,u*h);break;case"ZYZ":s.set(d*w,d*v,u*g,u*h);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function $v(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Vl={DEG2RAD:Ra,RAD2DEG:To,generateUUID:Co,clamp:Ct,euclideanModulo:bh,mapLinear:VS,inverseLerp:WS,lerp:Ca,damp:XS,pingpong:qS,smoothstep:YS,smootherstep:$S,randInt:jS,randFloat:KS,randFloatSpread:ZS,seededRandom:JS,degToRad:QS,radToDeg:eM,isPowerOfTwo:tM,ceilPowerOfTwo:nM,floorPowerOfTwo:Fc,setQuaternionFromProperEuler:iM,normalize:$v,denormalize:Yv},Hh=class Hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*o+e.x,this.y=a*o+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;let xt=Hh;class Qr{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,a,c,u){let d=i[o+0],h=i[o+1],g=i[o+2],_=i[o+3],m=a[c+0],v=a[c+1],w=a[c+2],E=a[c+3];if(_!==E||d!==m||h!==v||g!==w){let S=d*m+h*v+g*w+_*E;S<0&&(m=-m,v=-v,w=-w,E=-E,S=-S);let y=1-u;if(S<.9995){const b=Math.acos(S),D=Math.sin(b);y=Math.sin(y*b)/D,u=Math.sin(u*b)/D,d=d*y+m*u,h=h*y+v*u,g=g*y+w*u,_=_*y+E*u}else{d=d*y+m*u,h=h*y+v*u,g=g*y+w*u,_=_*y+E*u;const b=1/Math.sqrt(d*d+h*h+g*g+_*_);d*=b,h*=b,g*=b,_*=b}}e[t]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,o,a,c){const u=i[o],d=i[o+1],h=i[o+2],g=i[o+3],_=a[c],m=a[c+1],v=a[c+2],w=a[c+3];return e[t]=u*w+g*_+d*v-h*m,e[t+1]=d*w+g*m+h*_-u*v,e[t+2]=h*w+g*v+u*m-d*_,e[t+3]=g*w-u*_-d*m-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(i/2),g=u(o/2),_=u(a/2),m=d(i/2),v=d(o/2),w=d(a/2);switch(c){case"XYZ":this._x=m*g*_+h*v*w,this._y=h*v*_-m*g*w,this._z=h*g*w+m*v*_,this._w=h*g*_-m*v*w;break;case"YXZ":this._x=m*g*_+h*v*w,this._y=h*v*_-m*g*w,this._z=h*g*w-m*v*_,this._w=h*g*_+m*v*w;break;case"ZXY":this._x=m*g*_-h*v*w,this._y=h*v*_+m*g*w,this._z=h*g*w+m*v*_,this._w=h*g*_-m*v*w;break;case"ZYX":this._x=m*g*_-h*v*w,this._y=h*v*_+m*g*w,this._z=h*g*w-m*v*_,this._w=h*g*_+m*v*w;break;case"YZX":this._x=m*g*_+h*v*w,this._y=h*v*_+m*g*w,this._z=h*g*w-m*v*_,this._w=h*g*_-m*v*w;break;case"XZY":this._x=m*g*_-h*v*w,this._y=h*v*_-m*g*w,this._z=h*g*w+m*v*_,this._w=h*g*_+m*v*w;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],a=t[8],c=t[1],u=t[5],d=t[9],h=t[2],g=t[6],_=t[10],m=i+u+_;if(m>0){const v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(g-d)*v,this._y=(a-h)*v,this._z=(c-o)*v}else if(i>u&&i>_){const v=2*Math.sqrt(1+i-u-_);this._w=(g-d)/v,this._x=.25*v,this._y=(o+c)/v,this._z=(a+h)/v}else if(u>_){const v=2*Math.sqrt(1+u-i-_);this._w=(a-h)/v,this._x=(o+c)/v,this._y=.25*v,this._z=(d+g)/v}else{const v=2*Math.sqrt(1+_-i-u);this._w=(c-o)/v,this._x=(a+h)/v,this._y=(d+g)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,a=e._z,c=e._w,u=t._x,d=t._y,h=t._z,g=t._w;return this._x=i*g+c*u+o*h-a*d,this._y=o*g+c*d+a*u-i*h,this._z=a*g+c*h+i*d-o*u,this._w=c*g-i*u-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,o=e._y,a=e._z,c=e._w,u=this.dot(e);u<0&&(i=-i,o=-o,a=-a,c=-c,u=-u);let d=1-t;if(u<.9995){const h=Math.acos(u),g=Math.sin(h);d=Math.sin(d*h)/g,t=Math.sin(t*h)/g,this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gh=class Gh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*o,this.y=a[1]*t+a[4]*i+a[7]*o,this.z=a[2]*t+a[5]*i+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,a=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*o-u*i),g=2*(u*t-a*o),_=2*(a*i-c*t);return this.x=t+d*h+c*_-u*g,this.y=i+d*g+u*h-a*_,this.z=o+d*_+a*g-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o,this.y=a[1]*t+a[5]*i+a[9]*o,this.z=a[2]*t+a[6]*i+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=o*d-a*u,this.y=a*c-i*d,this.z=i*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return td.copy(this).projectOnVector(e),this.sub(td)}reflect(e){return this.sub(td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;let se=Gh;const td=new se,cg=new Qr,Vh=class Vh{constructor(e,t,i,o,a,c,u,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,c,u,d,h)}set(e,t,i,o,a,c,u,d,h){const g=this.elements;return g[0]=e,g[1]=o,g[2]=u,g[3]=t,g[4]=a,g[5]=d,g[6]=i,g[7]=c,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,c=i[0],u=i[3],d=i[6],h=i[1],g=i[4],_=i[7],m=i[2],v=i[5],w=i[8],E=o[0],S=o[3],y=o[6],b=o[1],D=o[4],P=o[7],N=o[2],T=o[5],M=o[8];return a[0]=c*E+u*b+d*N,a[3]=c*S+u*D+d*T,a[6]=c*y+u*P+d*M,a[1]=h*E+g*b+_*N,a[4]=h*S+g*D+_*T,a[7]=h*y+g*P+_*M,a[2]=m*E+v*b+w*N,a[5]=m*S+v*D+w*T,a[8]=m*y+v*P+w*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],g=e[8];return t*c*g-t*u*h-i*a*g+i*u*d+o*a*h-o*c*d}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],g=e[8],_=g*c-u*h,m=u*d-g*a,v=h*a-c*d,w=t*_+i*m+o*v;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=_*E,e[1]=(o*h-g*i)*E,e[2]=(u*i-o*c)*E,e[3]=m*E,e[4]=(g*t-o*d)*E,e[5]=(o*a-u*t)*E,e[6]=v*E,e[7]=(i*d-h*t)*E,e[8]=(c*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,a,c,u){const d=Math.cos(a),h=Math.sin(a);return this.set(i*d,i*h,-i*(d*c+h*u)+c+e,-o*h,o*d,-o*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nd.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nd.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;let St=Vh;const nd=new St,ug=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fg=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rM(){const s={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Xt&&(o.r=Sr(o.r),o.g=Sr(o.g),o.b=Sr(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Xt&&(o.r=So(o.r),o.g=So(o.g),o.b=So(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===$r?Dc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ic]:{primaries:e,whitePoint:i,transfer:Dc,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}const Dt=rM();function Sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function So(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ro;class sM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Uc("canvas")),ro.width=e.width,ro.height=e.height;const o=ro.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Uc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=Sr(a[c]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oM=0;class Ch{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(id(o[c].image)):a.push(id(o[c]))}else a=id(o);i.url=a}return t||(e.images[this.uuid]=i),i}}function id(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let aM=0;const rd=new se;class Hn extends Cs{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,i=_r,o=_r,a=ni,c=wo,u=Ji,d=fi,h=Hn.DEFAULT_ANISOTROPY,g=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Co(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Fv;Hn.DEFAULT_ANISOTROPY=1;const Wh=class Wh{constructor(e=0,t=0,i=0,o=1){this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ct(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,o,a;const d=e.elements,h=d[0],g=d[4],_=d[8],m=d[1],v=d[5],w=d[9],E=d[2],S=d[6],y=d[10];if(Math.abs(g-m)<.01&&Math.abs(_-E)<.01&&Math.abs(w-S)<.01){if(Math.abs(g+m)<.1&&Math.abs(_+E)<.1&&Math.abs(w+S)<.1&&Math.abs(h+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(h+1)/2,P=(v+1)/2,N=(y+1)/2,T=(g+m)/4,M=(_+E)/4,A=(w+S)/4;return D>P&&D>N?D<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(D),o=T/i,a=M/i):P>N?P<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(P),i=T/o,a=A/o):N<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(N),i=M/a,o=A/a),this.set(i,o,a,t),this}let b=Math.sqrt((S-w)*(S-w)+(_-E)*(_-E)+(m-g)*(m-g));return Math.abs(b)<.001&&(b=1),this.x=(S-w)/b,this.y=(_-E)/b,this.z=(m-g)/b,this.w=Math.acos((h+v+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;let rn=Wh;class lM extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=new Hn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,c=this.textures.length;a<c;a++){const u=this.textures[a],d=u.images?u.images[0]:u.image;d.width=e,d.height=t,d.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=d.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends lM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class jv extends Hn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cM extends Hn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const zc=class zc{constructor(e,t,i,o,a,c,u,d,h,g,_,m,v,w,E,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,c,u,d,h,g,_,m,v,w,E,S)}set(e,t,i,o,a,c,u,d,h,g,_,m,v,w,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=o,y[1]=a,y[5]=c,y[9]=u,y[13]=d,y[2]=h,y[6]=g,y[10]=_,y[14]=m,y[3]=v,y[7]=w,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,o=1/so.setFromMatrixColumn(e,0).length(),a=1/so.setFromMatrixColumn(e,1).length(),c=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,a=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(o),h=Math.sin(o),g=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){const m=c*g,v=c*_,w=u*g,E=u*_;t[0]=d*g,t[4]=-d*_,t[8]=h,t[1]=v+w*h,t[5]=m-E*h,t[9]=-u*d,t[2]=E-m*h,t[6]=w+v*h,t[10]=c*d}else if(e.order==="YXZ"){const m=d*g,v=d*_,w=h*g,E=h*_;t[0]=m+E*u,t[4]=w*u-v,t[8]=c*h,t[1]=c*_,t[5]=c*g,t[9]=-u,t[2]=v*u-w,t[6]=E+m*u,t[10]=c*d}else if(e.order==="ZXY"){const m=d*g,v=d*_,w=h*g,E=h*_;t[0]=m-E*u,t[4]=-c*_,t[8]=w+v*u,t[1]=v+w*u,t[5]=c*g,t[9]=E-m*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const m=c*g,v=c*_,w=u*g,E=u*_;t[0]=d*g,t[4]=w*h-v,t[8]=m*h+E,t[1]=d*_,t[5]=E*h+m,t[9]=v*h-w,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const m=c*d,v=c*h,w=u*d,E=u*h;t[0]=d*g,t[4]=E-m*_,t[8]=w*_+v,t[1]=_,t[5]=c*g,t[9]=-u*g,t[2]=-h*g,t[6]=v*_+w,t[10]=m-E*_}else if(e.order==="XZY"){const m=c*d,v=c*h,w=u*d,E=u*h;t[0]=d*g,t[4]=-_,t[8]=h*g,t[1]=m*_+E,t[5]=c*g,t[9]=v*_-w,t[2]=w*_-v,t[6]=u*g,t[10]=E*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uM,e,fM)}lookAt(e,t,i){const o=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Wr.crossVectors(i,ai),Wr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Wr.crossVectors(i,ai)),Wr.normalize(),Wl.crossVectors(ai,Wr),o[0]=Wr.x,o[4]=Wl.x,o[8]=ai.x,o[1]=Wr.y,o[5]=Wl.y,o[9]=ai.y,o[2]=Wr.z,o[6]=Wl.z,o[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,c=i[0],u=i[4],d=i[8],h=i[12],g=i[1],_=i[5],m=i[9],v=i[13],w=i[2],E=i[6],S=i[10],y=i[14],b=i[3],D=i[7],P=i[11],N=i[15],T=o[0],M=o[4],A=o[8],U=o[12],I=o[1],H=o[5],W=o[9],k=o[13],K=o[2],re=o[6],ne=o[10],O=o[14],z=o[3],Y=o[7],X=o[11],B=o[15];return a[0]=c*T+u*I+d*K+h*z,a[4]=c*M+u*H+d*re+h*Y,a[8]=c*A+u*W+d*ne+h*X,a[12]=c*U+u*k+d*O+h*B,a[1]=g*T+_*I+m*K+v*z,a[5]=g*M+_*H+m*re+v*Y,a[9]=g*A+_*W+m*ne+v*X,a[13]=g*U+_*k+m*O+v*B,a[2]=w*T+E*I+S*K+y*z,a[6]=w*M+E*H+S*re+y*Y,a[10]=w*A+E*W+S*ne+y*X,a[14]=w*U+E*k+S*O+y*B,a[3]=b*T+D*I+P*K+N*z,a[7]=b*M+D*H+P*re+N*Y,a[11]=b*A+D*W+P*ne+N*X,a[15]=b*U+D*k+P*O+N*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[12],c=e[1],u=e[5],d=e[9],h=e[13],g=e[2],_=e[6],m=e[10],v=e[14],w=e[3],E=e[7],S=e[11],y=e[15],b=d*v-h*m,D=u*v-h*_,P=u*m-d*_,N=c*v-h*g,T=c*m-d*g,M=c*_-u*g;return t*(E*b-S*D+y*P)-i*(w*b-S*N+y*T)+o*(w*D-E*N+y*M)-a*(w*P-E*T+S*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[1],c=e[5],u=e[9],d=e[2],h=e[6],g=e[10];return t*(c*g-u*h)-i*(a*g-u*d)+o*(a*h-c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],g=e[8],_=e[9],m=e[10],v=e[11],w=e[12],E=e[13],S=e[14],y=e[15],b=t*u-i*c,D=t*d-o*c,P=t*h-a*c,N=i*d-o*u,T=i*h-a*u,M=o*h-a*d,A=g*E-_*w,U=g*S-m*w,I=g*y-v*w,H=_*S-m*E,W=_*y-v*E,k=m*y-v*S,K=b*k-D*W+P*H+N*I-T*U+M*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const re=1/K;return e[0]=(u*k-d*W+h*H)*re,e[1]=(o*W-i*k-a*H)*re,e[2]=(E*M-S*T+y*N)*re,e[3]=(m*T-_*M-v*N)*re,e[4]=(d*I-c*k-h*U)*re,e[5]=(t*k-o*I+a*U)*re,e[6]=(S*P-w*M-y*D)*re,e[7]=(g*M-m*P+v*D)*re,e[8]=(c*W-u*I+h*A)*re,e[9]=(i*I-t*W-a*A)*re,e[10]=(w*T-E*P+y*b)*re,e[11]=(_*P-g*T-v*b)*re,e[12]=(u*U-c*H-d*A)*re,e[13]=(t*H-i*U+o*A)*re,e[14]=(E*D-w*N-S*b)*re,e[15]=(g*N-_*D+m*b)*re,this}scale(e){const t=this.elements,i=e.x,o=e.y,a=e.z;return t[0]*=i,t[4]*=o,t[8]*=a,t[1]*=i,t[5]*=o,t[9]*=a,t[2]*=i,t[6]*=o,t[10]*=a,t[3]*=i,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),a=1-i,c=e.x,u=e.y,d=e.z,h=a*c,g=a*u;return this.set(h*c+i,h*u-o*d,h*d+o*u,0,h*u+o*d,g*u+i,g*d-o*c,0,h*d-o*u,g*d+o*c,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,a,c){return this.set(1,i,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,h=a+a,g=c+c,_=u+u,m=a*h,v=a*g,w=a*_,E=c*g,S=c*_,y=u*_,b=d*h,D=d*g,P=d*_,N=i.x,T=i.y,M=i.z;return o[0]=(1-(E+y))*N,o[1]=(v+P)*N,o[2]=(w-D)*N,o[3]=0,o[4]=(v-P)*T,o[5]=(1-(m+y))*T,o[6]=(S+b)*T,o[7]=0,o[8]=(w+D)*M,o[9]=(S-b)*M,o[10]=(1-(m+E))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let c=so.set(o[0],o[1],o[2]).length();const u=so.set(o[4],o[5],o[6]).length(),d=so.set(o[8],o[9],o[10]).length();a<0&&(c=-c),Ci.copy(this);const h=1/c,g=1/u,_=1/d;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=g,Ci.elements[5]*=g,Ci.elements[6]*=g,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,t.setFromRotationMatrix(Ci),i.x=c,i.y=u,i.z=d,this}makePerspective(e,t,i,o,a,c,u=Fi,d=!1){const h=this.elements,g=2*a/(t-e),_=2*a/(i-o),m=(t+e)/(t-e),v=(i+o)/(i-o);let w,E;if(d)w=a/(c-a),E=c*a/(c-a);else if(u===Fi)w=-(c+a)/(c-a),E=-2*c*a/(c-a);else if(u===Da)w=-c/(c-a),E=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=g,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=_,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,a,c,u=Fi,d=!1){const h=this.elements,g=2/(t-e),_=2/(i-o),m=-(t+e)/(t-e),v=-(i+o)/(i-o);let w,E;if(d)w=1/(c-a),E=c/(c-a);else if(u===Fi)w=-2/(c-a),E=-(c+a)/(c-a);else if(u===Da)w=-1/(c-a),E=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=g,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=_,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};zc.prototype.isMatrix4=!0;let jt=zc;const so=new se,Ci=new jt,uM=new se(0,0,0),fM=new se(1,1,1),Wr=new se,Wl=new se,ai=new se,dg=new jt,hg=new Qr;class wr{constructor(e=0,t=0,i=0,o=wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,a=o[0],c=o[4],u=o[8],d=o[1],h=o[5],g=o[9],_=o[2],m=o[6],v=o[10];switch(t){case"XYZ":this._y=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-g,v),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(u,v),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,v),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-Ct(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(u,v));break;case"XZY":this._z=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-g,v),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hg.setFromEuler(this),this.setFromQuaternion(hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wr.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dM=0;const pg=new se,oo=new Qr,fr=new jt,Xl=new se,va=new se,hM=new se,pM=new Qr,mg=new se(1,0,0),gg=new se(0,1,0),vg=new se(0,0,1),_g={type:"added"},mM={type:"removed"},ao={type:"childadded",child:null},sd={type:"childremoved",child:null};let od=!0,ad=!0;class Ln extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new se,t=new wr,i=new Qr,o=new se(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new jt},normalMatrix:{value:new St}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=od,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(vg,e)}translateOnAxis(e,t){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(va,Xl,this.up):fr.lookAt(Xl,va,this.up),this.quaternion.setFromRotationMatrix(fr),o&&(fr.extractRotation(o.matrixWorld),oo.setFromRotationMatrix(fr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_g),ao.child=e,this.dispatchEvent(ao),ao.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mM),sd.child=e,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_g),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,hM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,pM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*o,a[13]+=i-a[1]*t-a[5]*i-a[9]*o,a[14]+=o-a[2]*t-a[6]*i-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let c=0,u=a.length;c<u;c++)a[c].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(u=>({...u})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,g=d.length;h<g;h++){const _=d[h];a(e.shapes,_)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(a(e.materials,this.material[d]));o.material=u}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];o.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),g=c(e.images),_=c(e.shapes),m=c(e.skeletons),v=c(e.animations),w=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),g.length>0&&(i.images=g),_.length>0&&(i.shapes=_),m.length>0&&(i.skeletons=m),v.length>0&&(i.animations=v),w.length>0&&(i.nodes=w)}return i.object=o,i;function c(u){const d=[];for(const h in u){const g=u[h];delete g.metadata,d.push(g)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=e}}Ln.DEFAULT_UP=new se(0,1,0);class ti extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,a=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),y=this._getHandJoint(h,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],m=g.position.distanceTo(_.position),v=.02,w=.005;h.inputState.pinching&&m>v+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=v-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function cd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class bt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=Dt.workingColorSpace){if(e=bh(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=cd(c,a,e+1/3),this.g=cd(c,a,e),this.b=cd(c,a,e-1/3)}return Dt.colorSpaceToWorking(this,o),this}setStyle(e,t=mn){function i(a){a!==void 0&&parseFloat(a)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=Kv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Dt.workingToColorSpace(Bn.copy(this),e),Math.round(Ct(Bn.r*255,0,255))*65536+Math.round(Ct(Bn.g*255,0,255))*256+Math.round(Ct(Bn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Bn.copy(this),t);const i=Bn.r,o=Bn.g,a=Bn.b,c=Math.max(i,o,a),u=Math.min(i,o,a);let d,h;const g=(u+c)/2;if(u===c)d=0,h=0;else{const _=c-u;switch(h=g<=.5?_/(c+u):_/(2-c-u),c){case i:d=(o-a)/_+(o<a?6:0);break;case o:d=(a-i)/_+2;break;case a:d=(i-o)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=g,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=mn){Dt.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,i=Bn.g,o=Bn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(ms),Pi.s===0&&(Pi.h=ms.h),ms.s===0&&(ms.h=Pi.h);const i=Ca(Pi.h,ms.h,t),o=Ca(Pi.s,ms.s,t),a=Ca(Pi.l,ms.l,t);return this.setHSL(i,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*o,this.g=a[1]*t+a[4]*i+a[7]*o,this.b=a[2]*t+a[5]*i+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new bt;bt.NAMES=Kv;class Lh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(e),this.near=t,this.far=i}clone(){return new Lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zv extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new se,dr=new se,ud=new se,hr=new se,lo=new se,co=new se,xg=new se,fd=new se,dd=new se,hd=new se,pd=new rn,md=new rn,gd=new rn;class jr{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Li.subVectors(e,t),o.cross(Li);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,i,o,a){Li.subVectors(o,t),dr.subVectors(i,t),ud.subVectors(e,t);const c=Li.dot(Li),u=Li.dot(dr),d=Li.dot(ud),h=dr.dot(dr),g=dr.dot(ud),_=c*h-u*u;if(_===0)return a.set(0,0,0),null;const m=1/_,v=(h*d-u*g)*m,w=(c*g-u*d)*m;return a.set(1-v-w,w,v)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,o,a,c,u,d){return this.getBarycoord(e,t,i,o,hr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,hr.x),d.addScaledVector(c,hr.y),d.addScaledVector(u,hr.z),d)}static getInterpolatedAttribute(e,t,i,o,a,c){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,t),md.fromBufferAttribute(e,i),gd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(pd,a.x),c.addScaledVector(md,a.y),c.addScaledVector(gd,a.z),c}static isFrontFacing(e,t,i,o){return Li.subVectors(i,t),dr.subVectors(e,t),Li.cross(dr).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Li.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,a){return jr.getInterpolation(e,this.a,this.b,this.c,t,i,o,a)}containsPoint(e){return jr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,a=this.c;let c,u;lo.subVectors(o,i),co.subVectors(a,i),fd.subVectors(e,i);const d=lo.dot(fd),h=co.dot(fd);if(d<=0&&h<=0)return t.copy(i);dd.subVectors(e,o);const g=lo.dot(dd),_=co.dot(dd);if(g>=0&&_<=g)return t.copy(o);const m=d*_-g*h;if(m<=0&&d>=0&&g<=0&&d-g>0)return c=d/(d-g),t.copy(i).addScaledVector(lo,c);hd.subVectors(e,a);const v=lo.dot(hd),w=co.dot(hd);if(w>=0&&v<=w)return t.copy(a);const E=v*h-d*w;if(E<=0&&h>=0&&w<=0)return u=h/(h-w),t.copy(i).addScaledVector(co,u);const S=g*w-v*_;if(S<=0&&_-g>=0&&v-w>=0)return xg.subVectors(a,o),u=(_-g)/(_-g+(v-w)),t.copy(o).addScaledVector(xg,u);const y=1/(S+E+m);return c=E*y,u=m*y,t.copy(i).addScaledVector(lo,c).addScaledVector(co,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ni):Ni.fromBufferAttribute(a,c),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),Yl.subVectors(this.max,_a),uo.subVectors(e.a,_a),fo.subVectors(e.b,_a),ho.subVectors(e.c,_a),!vd(vM,uo,fo,ho,Yl)))return!1;Xr.subVectors(fo,uo),qr.subVectors(ho,fo),gs.subVectors(uo,ho);let t=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-gs.z,gs.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,gs.z,0,-gs.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-gs.y,gs.x,0];return vd(t,uo,fo,ho,Yl)?($l.crossVectors(Xr,qr),t=[$l.x,$l.y,$l.z],vd(t,uo,fo,ho,Yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new se,new se,new se,new se,new se,new se,new se,new se],Ni=new se,ql=new Ps,uo=new se,fo=new se,ho=new se,Xr=new se,qr=new se,gs=new se,_a=new se,Yl=new se,$l=new se,vs=new se,vM=[1,0,0,0,1,0,0,0,1];function vd(s,e,t,i,o){for(let a=0,c=s.length-3;a<=c;a+=3){vs.fromArray(s,a);const u=o.x*Math.abs(vs.x)+o.y*Math.abs(vs.y)+o.z*Math.abs(vs.z),d=e.dot(vs),h=t.dot(vs),g=i.dot(vs);if(Math.max(-Math.max(d,h,g),Math.min(d,h,g))>u)return!1}return!0}const vn=new se,jl=new xt;let _M=0;class Zr extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_M++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kS,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$v(e,this.array)}}class Jv extends Zr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qv extends Zr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kt extends Zr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const xM=new Ps,xa=new se,_d=new se;class Po{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xM.setFromPoints(e).getCenter(i);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(xa,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_d.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(_d)),this.expandByPoint(xa.copy(e.center).sub(_d))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yM=0;const _i=new jt,xd=new Ln,po=new se,li=new Ps,ya=new Ps,qi=new se,Kl=new se,Zl=new se;class Yn extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(BS(e)?Qv:Jv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new St().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return xd.lookAt(e),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const a=t[i];li.setFromBufferAttribute(a),this.morphTargetsRelative?(Kl.addVectors(this.boundingBox.min,li.min),Zl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Kl),this.boundingBox.expandByPoint(Zl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];ya.setFromBufferAttribute(u),this.morphTargetsRelative?(Kl.addVectors(li.min,ya.min),Zl.addVectors(li.max,ya.max),li.expandByPoint(Kl),li.expandByPoint(Zl)):(li.expandByPoint(ya.min),li.expandByPoint(ya.max))}li.getCenter(i);let o=0;for(let a=0,c=e.count;a<c;a++)qi.fromBufferAttribute(e,a),o=Math.max(o,i.distanceToSquared(qi));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let h=0,g=u.count;h<g;h++)qi.fromBufferAttribute(u,h),d&&(po.fromBufferAttribute(e,h),qi.add(po)),o=Math.max(o,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,a=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Zr(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));const u=[],d=[],h=new Uint8Array(i.count);for(let U=0;U<i.count;U++)u[U]=new se,d[U]=new se;const g=new se,_=new se,m=new se,v=new xt,w=new xt,E=new xt,S=new se,y=new se;function b(U,I,H){h[U]=h[I]=h[H]=1,g.fromBufferAttribute(i,U),_.fromBufferAttribute(i,I),m.fromBufferAttribute(i,H),v.fromBufferAttribute(a,U),w.fromBufferAttribute(a,I),E.fromBufferAttribute(a,H),_.sub(g),m.sub(g),w.sub(v),E.sub(v);const W=1/(w.x*E.y-E.x*w.y);isFinite(W)&&(S.copy(_).multiplyScalar(E.y).addScaledVector(m,-w.y).multiplyScalar(W),y.copy(m).multiplyScalar(w.x).addScaledVector(_,-E.x).multiplyScalar(W),u[U].add(S),u[I].add(S),u[H].add(S),d[U].add(y),d[I].add(y),d[H].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let U=0,I=D.length;U<I;++U){const H=D[U],W=H.start,k=H.count;for(let K=W,re=Math.min(e.count,W+k);K<re;K+=3)b(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const P=new se,N=new se,T=new se,M=new se;function A(U){T.fromBufferAttribute(o,U),M.copy(T);const I=u[U];P.copy(I),P.sub(T.multiplyScalar(T.dot(I))).normalize(),P.lengthSq()===0&&(Math.abs(M.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(M,P).normalize()),N.crossVectors(M,I);const W=N.dot(d[U])<0?-1:1;c.setXYZW(U,P.x,P.y,P.z,W)}for(let U=0,I=i.count;U<I;++U)h[U]&&A(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,v=i.count;m<v;m++)i.setXYZ(m,0,0,0);const o=new se,a=new se,c=new se,u=new se,d=new se,h=new se,g=new se,_=new se;if(e)for(let m=0,v=e.count;m<v;m+=3){const w=e.getX(m+0),E=e.getX(m+1),S=e.getX(m+2);o.fromBufferAttribute(t,w),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),g.subVectors(c,a),_.subVectors(o,a),g.cross(_),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),u.add(g),d.add(g),h.add(g),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(S,h.x,h.y,h.z)}else for(let m=0,v=t.count;m<v;m+=3)o.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),c.fromBufferAttribute(t,m+2),g.subVectors(c,a),_.subVectors(o,a),g.cross(_),i.setXYZ(m+0,g.x,g.y,g.z),i.setXYZ(m+1,g.x,g.y,g.z),i.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qi.fromBufferAttribute(e,t),qi.normalize(),e.setXYZ(t,qi.x,qi.y,qi.z)}toNonIndexed(){function e(u,d){const h=u.array,g=u.itemSize,_=u.normalized,m=new h.constructor(d.length*g);let v=0,w=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?v=d[E]*u.data.stride+u.offset:v=d[E]*g;for(let y=0;y<g;y++)m[w++]=h[v++]}return new Zr(m,g,_)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yn,i=this.index.array,o=this.attributes;for(const u in o){const d=o[u],h=e(d,i);t.setAttribute(u,h)}const a=this.morphAttributes;for(const u in a){const d=[],h=a[u];for(let g=0,_=h.length;g<_;g++){const m=h[g],v=e(m,i);d.push(v)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],g=[];for(let _=0,m=h.length;_<m;_++){const v=h[_];g.push(v.toJSON(e.data))}g.length>0&&(o[d]=g,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const h in o){const g=o[h];this.setAttribute(h,g.clone(t))}const a=e.morphAttributes;for(const h in a){const g=[],_=a[h];for(let m=0,v=_.length;m<v;m++)g.push(_[m].clone(t));this.morphAttributes[h]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,g=c.length;h<g;h++){const _=c[h];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yd=new se,SM=new se,MM=new St;class gr{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=yd.subVectors(i,t).cross(SM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const o=e.delta(yd),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||MM.getNormalMatrix(e),o=this.coplanarPoint(yd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wM=0;class Ls extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=ba,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rv,this.blendDst=Cv,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ed,this.stencilZFail=ed,this.stencilZPass=ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector2&&i&&i.isVector2||o&&o.isEuler&&i&&i.isEuler||o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mr=new se,Sd=new se,Jl=new se,Ql=new se;class Nh{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Sd.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(Sd);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Jl),u=Ql.dot(this.direction),d=-Ql.dot(Jl),h=Ql.lengthSq(),g=Math.abs(1-c*c);let _,m,v,w;if(g>0)if(_=c*d-u,m=c*u-d,w=a*g,_>=0)if(m>=-w)if(m<=w){const E=1/g;_*=E,m*=E,v=_*(_+c*m+2*u)+m*(c*_+m+2*d)+h}else m=a,_=Math.max(0,-(c*m+u)),v=-_*_+m*(m+2*d)+h;else m=-a,_=Math.max(0,-(c*m+u)),v=-_*_+m*(m+2*d)+h;else m<=-w?(_=Math.max(0,-(-c*a+u)),m=_>0?-a:Math.min(Math.max(-a,-d),a),v=-_*_+m*(m+2*d)+h):m<=w?(_=0,m=Math.min(Math.max(-a,-d),a),v=m*(m+2*d)+h):(_=Math.max(0,-(c*a+u)),m=_>0?a:Math.min(Math.max(-a,-d),a),v=-_*_+m*(m+2*d)+h);else m=c>0?-a:a,_=Math.max(0,-(c*m+u)),v=-_*_+m*(m+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Sd).addScaledVector(Jl,m),v}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const i=mr.dot(this.direction),o=mr.dot(mr)-i*i,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,a,c,u,d;const h=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,o=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,o=(e.min.x-m.x)*h),g>=0?(a=(e.min.y-m.y)*g,c=(e.max.y-m.y)*g):(a=(e.max.y-m.y)*g,c=(e.min.y-m.y)*g),i>c||a>o||((a>i||isNaN(i))&&(i=a),(c<o||isNaN(o))&&(o=c),_>=0?(u=(e.min.z-m.z)*_,d=(e.max.z-m.z)*_):(u=(e.max.z-m.z)*_,d=(e.min.z-m.z)*_),i>d||u>o)||((u>i||i!==i)&&(i=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,i,o,a){const c=this.origin,u=this.direction,d=u.x,h=u.y,g=u.z,_=e.x-c.x,m=e.y-c.y,v=e.z-c.z,w=t.x-c.x,E=t.y-c.y,S=t.z-c.z,y=i.x-c.x,b=i.y-c.y,D=i.z-c.z,P=Math.abs(d),N=Math.abs(h),T=Math.abs(g);let M,A,U,I,H,W,k,K,re,ne,O,z;if(P>=N&&P>=T?(U=d,W=_,re=w,z=y,d>=0?(M=h,A=g,I=m,H=v,k=E,K=S,ne=b,O=D):(M=g,A=h,I=v,H=m,k=S,K=E,ne=D,O=b)):N>=T?(U=h,W=m,re=E,z=b,h>=0?(M=g,A=d,I=v,H=_,k=S,K=w,ne=D,O=y):(M=d,A=g,I=_,H=v,k=w,K=S,ne=y,O=D)):(U=g,W=v,re=S,z=D,g>=0?(M=d,A=h,I=_,H=m,k=w,K=E,ne=y,O=b):(M=h,A=d,I=m,H=_,k=E,K=w,ne=b,O=y)),U===0)return null;const Y=M/U,X=A/U,B=1/U,te=I-Y*W,Le=H-X*W,ie=k-Y*re,xe=K-X*re,Ee=ne-Y*z,Re=O-X*z,Se=Ee*xe-Re*ie,V=te*Re-Le*Ee,$=ie*Le-xe*te;if(o){if(Se<0||V<0||$<0)return null}else if((Se<0||V<0||$<0)&&(Se>0||V>0||$>0))return null;const Me=Se+V+$;if(Me===0)return null;const Ne=B*(Se*W+V*re+$*z);return(Me>0?Ne<0:Ne>0)?null:this.at(Ne/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ki extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yg=new jt,_s=new Nh,ec=new Po,Sg=new se,tc=new se,nc=new se,ic=new se,Mg=new se,wg=new se,Eg=new se,rc=new xt,sc=new xt,oc=new xt,Md=new rn,ac=new rn,Tg=new se,lc=new se;class lt extends Ln{constructor(e=new Yn,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const o=this.geometry,a=o.attributes[e],c=o.morphAttributes[e],u=o.morphTargetsRelative;i.fromBufferAttribute(a,t);const d=this.morphTargetInfluences;if(c&&d){ac.setScalar(0);for(let h=0,g=c.length;h<g;h++){const _=d[h];_!==0&&(Md.fromBufferAttribute(c[h],t),u?ac.addScaledVector(Md,_):ac.addScaledVector(Md.sub(i),_))}i.add(ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(a),_s.copy(e.ray).recast(e.near),!(ec.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ec,Sg)===null||_s.origin.distanceToSquared(Sg)>(e.far-e.near)**2))&&(yg.copy(a).invert(),_s.copy(e.ray).applyMatrix4(yg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let o;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,h=a.attributes.uv,g=a.attributes.uv1,_=a.attributes.normal,m=a.groups,v=a.drawRange;if(u!==null)if(Array.isArray(c))for(let w=0,E=m.length;w<E;w++){const S=m[w],y=c[S.materialIndex],b=Math.max(S.start,v.start),D=Math.min(u.count,Math.min(S.start+S.count,v.start+v.count));for(let P=b,N=D;P<N;P+=3){const T=u.getX(P),M=u.getX(P+1),A=u.getX(P+2);o=cc(this,y,e,i,h,g,_,T,M,A),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,v.start),E=Math.min(u.count,v.start+v.count);for(let S=w,y=E;S<y;S+=3){const b=u.getX(S),D=u.getX(S+1),P=u.getX(S+2);o=cc(this,c,e,i,h,g,_,b,D,P),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let w=0,E=m.length;w<E;w++){const S=m[w],y=c[S.materialIndex],b=Math.max(S.start,v.start),D=Math.min(d.count,Math.min(S.start+S.count,v.start+v.count));for(let P=b,N=D;P<N;P+=3){const T=P,M=P+1,A=P+2;o=cc(this,y,e,i,h,g,_,T,M,A),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,v.start),E=Math.min(d.count,v.start+v.count);for(let S=w,y=E;S<y;S+=3){const b=S,D=S+1,P=S+2;o=cc(this,c,e,i,h,g,_,b,D,P),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function EM(s,e,t,i,o,a,c,u){let d;if(e.side===qn?d=i.intersectTriangle(c,a,o,!0,u):d=i.intersectTriangle(o,a,c,e.side===Ms,u),d===null)return null;lc.copy(u),lc.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(lc);return h<t.near||h>t.far?null:{distance:h,point:lc.clone(),object:s}}function cc(s,e,t,i,o,a,c,u,d,h){s.getVertexAttribute("position",u,tc),s.getVertexAttribute("position",d,nc),s.getVertexAttribute("position",h,ic);const g=EM(s,e,t,i,tc,nc,ic,Tg);if(g){const _=new se;jr.getBarycoord(Tg,tc,nc,ic,_),o&&(s.getVertexAttribute("uv",u,rc),s.getVertexAttribute("uv",d,sc),s.getVertexAttribute("uv",h,oc),g.uv=new xt().addScaledVector(rc,_.x).addScaledVector(sc,_.y).addScaledVector(oc,_.z)),a&&(s.getVertexAttribute("uv1",u,rc),s.getVertexAttribute("uv1",d,sc),s.getVertexAttribute("uv1",h,oc),g.uv1=new xt().addScaledVector(rc,_.x).addScaledVector(sc,_.y).addScaledVector(oc,_.z)),c&&(s.getVertexAttribute("normal",u,Mg),s.getVertexAttribute("normal",d,wg),s.getVertexAttribute("normal",h,Eg),g.normal=new se().addScaledVector(Mg,_.x).addScaledVector(wg,_.y).addScaledVector(Eg,_.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));const m={a:u,b:d,c:h,normal:new se,materialIndex:0};jr.getNormal(tc,nc,ic,m.normal),g.face=m,g.barycoord=_}return g}class e_ extends Hn{constructor(e=null,t=1,i=1,o,a,c,u,d,h=hn,g=hn,_,m){super(null,c,u,d,h,g,o,a,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ag extends Zr{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new jt,bg=new jt,uc=[],Rg=new Ps,TM=new jt,Sa=new lt,Ma=new Po;class AM extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ag(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,TM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Rg.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Rg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ma.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let u=0;u<i.length;u++)i[u]=o[c+u]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,mo),bg.multiplyMatrices(i,mo),Sa.matrixWorld=bg,Sa.raycast(e,uc);for(let c=0,u=uc.length;c<u;c++){const d=uc[c];d.instanceId=a,d.object=this,t.push(d)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ag(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new e_(new Float32Array(o*this.count),o,this.count,wh,yi));const a=this.morphTexture.source.data.data;let c=0;for(let h=0;h<i.length;h++)c+=i[h];const u=this.geometry.morphTargetsRelative?1:1-c,d=o*e;return a[d]=u,a.set(i,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xs=new Po,bM=new xt(.5,.5),fc=new se;class Ua{constructor(e=new gr,t=new gr,i=new gr,o=new gr,a=new gr,c=new gr){this.planes=[e,t,i,o,a,c]}set(e,t,i,o,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const o=this.planes,a=e.elements,c=a[0],u=a[1],d=a[2],h=a[3],g=a[4],_=a[5],m=a[6],v=a[7],w=a[8],E=a[9],S=a[10],y=a[11],b=a[12],D=a[13],P=a[14],N=a[15];if(o[0].setComponents(h-c,v-g,y-w,N-b).normalize(),o[1].setComponents(h+c,v+g,y+w,N+b).normalize(),o[2].setComponents(h+u,v+_,y+E,N+D).normalize(),o[3].setComponents(h-u,v-_,y-E,N-D).normalize(),i)o[4].setComponents(d,m,S,P).normalize(),o[5].setComponents(h-d,v-m,y-S,N-P).normalize();else if(o[4].setComponents(h-d,v-m,y-S,N-P).normalize(),t===Fi)o[5].setComponents(h+d,v+m,y+S,N+P).normalize();else if(t===Da)o[5].setComponents(d,m,S,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=bM.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(fc.x=o.normal.x>0?e.max.x:e.min.x,fc.y=o.normal.y>0?e.max.y:e.min.y,fc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cg=new jt;class Ih{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let o=0;o<t.length;o++){const a=t[o];Cg.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[o]===void 0&&(i[o]=new Ua),i[o].setFromProjectionMatrix(Cg,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Ua),t[o].copy(i[o]);return this._count=e._count,this}clone(){return new Ih().copy(this)}}class t_ extends Ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oc=new se,kc=new se,Pg=new jt,wa=new Nh,dc=new Po,wd=new se,Lg=new se;class RM extends Ln{constructor(e=new Yn,t=new t_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,a=t.count;o<a;o++)Oc.fromBufferAttribute(t,o-1),kc.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Oc.distanceTo(kc);e.setAttribute("lineDistance",new Kt(i,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(o),dc.radius+=a,e.ray.intersectsSphere(dc)===!1)return;Pg.copy(o).invert(),wa.copy(e.ray).applyMatrix4(Pg);const u=a/o.getMaxScaleOnAxis(),d=u*u,h=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const v=Math.max(0,c.start),w=Math.min(g.count,c.start+c.count);for(let E=v,S=w-1;E<S;E+=h){const y=g.getX(E),b=g.getX(E+1),D=hc(this,e,wa,d,y,b,E);D&&t.push(D)}if(this.isLineLoop){const E=g.getX(w-1),S=g.getX(v),y=hc(this,e,wa,d,E,S,w-1);y&&t.push(y)}}else{const v=Math.max(0,c.start),w=Math.min(m.count,c.start+c.count);for(let E=v,S=w-1;E<S;E+=h){const y=hc(this,e,wa,d,E,E+1,E);y&&t.push(y)}if(this.isLineLoop){const E=hc(this,e,wa,d,w-1,v,w-1);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function hc(s,e,t,i,o,a,c){const u=s.geometry.attributes.position;if(Oc.fromBufferAttribute(u,o),kc.fromBufferAttribute(u,a),t.distanceSqToSegment(Oc,kc,wd,Lg)>i)return;wd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(wd);if(!(h<e.near||h>e.far))return{distance:h,point:Lg.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class n_ extends Hn{constructor(e=[],t=Jr,i,o,a,c,u,d,h,g){super(e,t,i,o,a,c,u,d,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nr extends Hn{constructor(e,t,i,o,a,c,u,d,h){super(e,t,i,o,a,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ao extends Hn{constructor(e,t,i=er,o,a,c,u=hn,d=hn,h,g=Mr,_=1){if(g!==Mr&&g!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:_};super(m,o,a,c,u,d,g,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class i_ extends Ao{constructor(e,t=er,i=Jr,o,a,c=hn,u=hn,d,h=Mr){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,t,i,o,a,c,u,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class r_ extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pn extends Yn{constructor(e=1,t=1,i=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:a,depthSegments:c};const u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const d=[],h=[],g=[],_=[];let m=0,v=0;w("z","y","x",-1,-1,i,t,e,c,a,0),w("z","y","x",1,-1,i,t,-e,c,a,1),w("x","z","y",1,1,e,i,t,o,c,2),w("x","z","y",1,-1,e,i,-t,o,c,3),w("x","y","z",1,-1,e,t,i,o,a,4),w("x","y","z",-1,-1,e,t,-i,o,a,5),this.setIndex(d),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(_,2));function w(E,S,y,b,D,P,N,T,M,A,U){const I=P/M,H=N/A,W=P/2,k=N/2,K=T/2,re=M+1,ne=A+1;let O=0,z=0;const Y=new se;for(let X=0;X<ne;X++){const B=X*H-k;for(let te=0;te<re;te++){const Le=te*I-W;Y[E]=Le*b,Y[S]=B*D,Y[y]=K,h.push(Y.x,Y.y,Y.z),Y[E]=0,Y[S]=0,Y[y]=T>0?1:-1,g.push(Y.x,Y.y,Y.z),_.push(te/M),_.push(1-X/A),O+=1}}for(let X=0;X<A;X++)for(let B=0;B<M;B++){const te=m+B+re*X,Le=m+B+re*(X+1),ie=m+(B+1)+re*(X+1),xe=m+(B+1)+re*X;d.push(te,Le,xe),d.push(Le,ie,xe),z+=6}u.addGroup(v,z,U),v+=z,m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bo extends Yn{constructor(e=1,t=1,i=4,o=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),a=Math.max(1,Math.floor(a));const c=[],u=[],d=[],h=[],g=t/2,_=Math.PI/2*e,m=t,v=2*_+m,w=i*2+a,E=o+1,S=new se,y=new se;for(let b=0;b<=w;b++){let D=0,P=0,N=0,T=0;if(b<=i){const U=b/i,I=U*Math.PI/2;P=-g-e*Math.cos(I),N=e*Math.sin(I),T=-e*Math.cos(I),D=U*_}else if(b<=i+a){const U=(b-i)/a;P=-g+U*t,N=e,T=0,D=_+U*m}else{const U=(b-i-a)/i,I=U*Math.PI/2;P=g+e*Math.sin(I),N=e*Math.cos(I),T=e*Math.sin(I),D=_+m+U*_}const M=Math.max(0,Math.min(1,D/v));let A=0;b===0?A=-.5/o:b===w&&(A=.5/o);for(let U=0;U<=o;U++){const I=U/o,H=I*Math.PI*2,W=Math.sin(H),k=Math.cos(H);y.x=-N*k,y.y=P,y.z=N*W,u.push(y.x,y.y,y.z),S.set(-N*k,T,N*W),S.normalize(),d.push(S.x,S.y,S.z),h.push(I+A,M)}if(b>0){const U=(b-1)*E;for(let I=0;I<o;I++){const H=U+I,W=U+I+1,k=b*E+I,K=b*E+I+1;c.push(H,W,k),c.push(W,K,k)}}}this.setIndex(c),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ys extends Yn{constructor(e=1,t=1,i=1,o=32,a=1,c=!1,u=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:a,openEnded:c,thetaStart:u,thetaLength:d};const h=this;o=Math.floor(o),a=Math.floor(a);const g=[],_=[],m=[],v=[];let w=0;const E=[],S=i/2;let y=0;b(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new Kt(_,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(v,2));function b(){const P=new se,N=new se;let T=0;const M=(t-e)/i;for(let A=0;A<=a;A++){const U=[],I=A/a,H=I*(t-e)+e;for(let W=0;W<=o;W++){const k=W/o,K=k*d+u,re=Math.sin(K),ne=Math.cos(K);N.x=H*re,N.y=-I*i+S,N.z=H*ne,_.push(N.x,N.y,N.z),P.set(re,M,ne).normalize(),m.push(P.x,P.y,P.z),v.push(k,1-I),U.push(w++)}E.push(U)}for(let A=0;A<o;A++)for(let U=0;U<a;U++){const I=E[U][A],H=E[U+1][A],W=E[U+1][A+1],k=E[U][A+1];(e>0||U!==0)&&(g.push(I,H,k),T+=3),(t>0||U!==a-1)&&(g.push(H,W,k),T+=3)}h.addGroup(y,T,0),y+=T}function D(P){const N=w,T=new xt,M=new se;let A=0;const U=P===!0?e:t,I=P===!0?1:-1;for(let W=1;W<=o;W++)_.push(0,S*I,0),m.push(0,I,0),v.push(.5,.5),w++;const H=w;for(let W=0;W<=o;W++){const K=W/o*d+u,re=Math.cos(K),ne=Math.sin(K);M.x=U*ne,M.y=S*I,M.z=U*re,_.push(M.x,M.y,M.z),m.push(0,I,0),T.x=re*.5+.5,T.y=ne*.5*I+.5,v.push(T.x,T.y),w++}for(let W=0;W<o;W++){const k=N+W,K=H+W;P===!0?g.push(K,K+1,k):g.push(K+1,K,k),A+=3}h.addGroup(y,A,P===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dh extends ys{constructor(e=1,t=1,i=32,o=1,a=!1,c=0,u=Math.PI*2){super(0,e,t,i,o,a,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:u}}static fromJSON(e){return new Dh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uh extends Yn{constructor(e=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],t=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:o},t=Math.floor(t),o=Ct(o,0,Math.PI*2);const a=[],c=[],u=[],d=[],h=[],g=1/t,_=new se,m=new xt,v=new se,w=new se,E=new se;let S=0,y=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:S=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,v.x=y*1,v.y=-S,v.z=y*0,E.copy(v),v.normalize(),d.push(v.x,v.y,v.z);break;case e.length-1:E.normalize(),d.push(E.x,E.y,E.z);break;default:S=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,v.x=y*1,v.y=-S,v.z=y*0,w.copy(v),v.x+=E.x,v.y+=E.y,v.z+=E.z,v.normalize(),d.push(v.x,v.y,v.z),E.copy(w)}for(let b=0;b<=t;b++){const D=i+b*g*o,P=Math.sin(D),N=Math.cos(D);for(let T=0;T<=e.length-1;T++){_.x=e[T].x*P,_.y=e[T].y,_.z=e[T].x*N,c.push(_.x,_.y,_.z),m.x=b/t,m.y=T/(e.length-1),u.push(m.x,m.y);const M=d[3*T+0]*P,A=d[3*T+1],U=d[3*T+0]*N;h.push(M,A,U)}}for(let b=0;b<t;b++)for(let D=0;D<e.length-1;D++){const P=D+b*e.length,N=P,T=P+e.length,M=P+e.length+1,A=P+1;a.push(N,T,A),a.push(M,A,T)}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("uv",new Kt(u,2)),this.setAttribute("normal",new Kt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uh(e.points,e.segments,e.phiStart,e.phiLength)}}class Ii extends Yn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const a=e/2,c=t/2,u=Math.floor(i),d=Math.floor(o),h=u+1,g=d+1,_=e/u,m=t/d,v=[],w=[],E=[],S=[];for(let y=0;y<g;y++){const b=y*m-c;for(let D=0;D<h;D++){const P=D*_-a;w.push(P,-b,0),E.push(0,0,1),S.push(D/u),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let b=0;b<u;b++){const D=b+h*y,P=b+h*(y+1),N=b+1+h*(y+1),T=b+1+h*y;v.push(D,P,T),v.push(P,N,T)}this.setIndex(v),this.setAttribute("position",new Kt(w,3)),this.setAttribute("normal",new Kt(E,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fh extends Yn{constructor(e=.5,t=1,i=32,o=1,a=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:a,thetaLength:c},i=Math.max(3,i),o=Math.max(1,o);const u=[],d=[],h=[],g=[];let _=e;const m=(t-e)/o,v=new se,w=new xt;for(let E=0;E<=o;E++){for(let S=0;S<=i;S++){const y=a+S/i*c;v.x=_*Math.cos(y),v.y=_*Math.sin(y),d.push(v.x,v.y,v.z),h.push(0,0,1),w.x=(v.x/t+1)/2,w.y=(v.y/t+1)/2,g.push(w.x,w.y)}_+=m}for(let E=0;E<o;E++){const S=E*(i+1);for(let y=0;y<i;y++){const b=y+S,D=b,P=b+i+1,N=b+i+2,T=b+1;u.push(D,P,T),u.push(P,N,T)}}this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends Yn{constructor(e=1,t=32,i=16,o=0,a=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:a,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+u,Math.PI);let h=0;const g=[],_=new se,m=new se,v=[],w=[],E=[],S=[];for(let y=0;y<=i;y++){const b=[],D=y/i,P=c+D*u,N=e*Math.cos(P),T=Math.sqrt(e*e-N*N);let M=0;y===0&&c===0?M=.5/t:y===i&&d===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const U=A/t,I=o+U*a;_.x=-T*Math.cos(I),_.y=N,_.z=T*Math.sin(I),w.push(_.x,_.y,_.z),m.copy(_).normalize(),E.push(m.x,m.y,m.z),S.push(U+M,1-D),b.push(h++)}g.push(b)}for(let y=0;y<i;y++)for(let b=0;b<t;b++){const D=g[y][b+1],P=g[y][b],N=g[y+1][b],T=g[y+1][b+1];(y!==0||c>0)&&v.push(D,P,T),(y!==i-1||d<Math.PI)&&v.push(P,N,T)}this.setIndex(v),this.setAttribute("position",new Kt(w,3)),this.setAttribute("normal",new Kt(E,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oh extends Yn{constructor(e=1,t=.4,i=12,o=48,a=Math.PI*2,c=0,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:a,thetaStart:c,thetaLength:u},i=Math.floor(i),o=Math.floor(o);const d=[],h=[],g=[],_=[],m=new se,v=new se,w=new se;for(let E=0;E<=i;E++){const S=c+E/i*u;for(let y=0;y<=o;y++){const b=y/o*a;v.x=(e+t*Math.cos(S))*Math.cos(b),v.y=(e+t*Math.cos(S))*Math.sin(b),v.z=t*Math.sin(S),h.push(v.x,v.y,v.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),w.subVectors(v,m).normalize(),g.push(w.x,w.y,w.z),_.push(y/o),_.push(E/i)}}for(let E=1;E<=i;E++)for(let S=1;S<=o;S++){const y=(o+1)*E+S-1,b=(o+1)*(E-1)+S-1,D=(o+1)*(E-1)+S,P=(o+1)*E+S;d.push(y,b,P),d.push(b,D,P)}this.setIndex(d),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ro(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const o=s[t][i];if(Ng(o))o.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone();else if(Array.isArray(o))if(Ng(o[0])){const a=[];for(let c=0,u=o.length;c<u;c++)a[c]=o[c].clone();e[t][i]=a}else e[t][i]=o.slice();else e[t][i]=o}}return e}function Wn(s){const e={};for(let t=0;t<s.length;t++){const i=Ro(s[t]);for(const o in i)e[o]=i[o]}return e}function Ng(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function CM(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function s_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const PM={clone:Ro,merge:Wn};var LM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LM,this.fragmentShader=NM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=CM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const o=e.uniforms[i];switch(this.uniforms[i]={},o.type){case"t":this.uniforms[i].value=t[o.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(o.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(o.value);break;case"v3":this.uniforms[i].value=new se().fromArray(o.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(o.value);break;case"m3":this.uniforms[i].value=new St().fromArray(o.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(o.value);break;default:this.uniforms[i].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class IM extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wt extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class DM extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class UM extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=PS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FM extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hc extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class OM extends Hc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ed=new jt,Ig=new se,Dg=new se;class kh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Dg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,o){Ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ed,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,c=o?o.z/a.x:1,u=o?o.w/a.y:1,d=o?o.x/a.x:0,h=o?o.y/a.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*c,0,0,.5*c+d,0,.5*u,0,.5*u+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+d,0,.5*u,0,.5*u+h,0,0,.5,.5,0,0,0,1),t.multiply(Ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pc=new se,mc=new Qr,Yi=new se;class o_ extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const o=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(pc,mc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Yi.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Yr=new se,Ug=new xt,Fg=new xt;class ui extends o_{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,Ug,Fg),t.subVectors(Fg,Ug)}setViewOffset(e,t,i,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/d,t-=c.offsetY*i/h,o*=c.width/d,i*=c.height/h}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kM extends kh{constructor(){super(new ui(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=To*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Og extends Hc{constructor(e,t,i=0,o=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=i,this.angle=o,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new kM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class BM extends kh{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class dh extends Hc{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new BM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class a_ extends o_{constructor(e=-1,t=1,i=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=i-e,c=i+e,u=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,u-=g*this.view.offsetY,d=u-g*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zM extends kh{constructor(){super(new a_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class HM extends Hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new zM}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const go=-90,vo=1;class Bh extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ui(go,vo,e,t);o.layers=this.layers,this.add(o);const a=new ui(go,vo,e,t);a.layers=this.layers,this.add(a);const c=new ui(go,vo,e,t);c.layers=this.layers,this.add(c);const u=new ui(go,vo,e,t);u.layers=this.layers,this.add(u);const d=new ui(go,vo,e,t);d.layers=this.layers,this.add(d);const h=new ui(go,vo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,a,c,u,d]=t;for(const h of t)this.remove(h);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,h,g]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(i,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(_,m,v),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}}class GM extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const kg=new jt;class VM{constructor(e,t,i=0,o=1/0){this.ray=new Nh(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kg),this}intersectObject(e,t=!0,i=[]){return hh(e,this,i,t),i.sort(Bg),i}intersectObjects(e,t=!0,i=[]){for(let o=0,a=e.length;o<a;o++)hh(e[o],this,i,t);return i.sort(Bg),i}}function Bg(s,e){return s.distance-e.distance}function hh(s,e,t,i){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const a=s.children;for(let c=0,u=a.length;c<u;c++)hh(a[c],e,t,!0)}}function zg(s,e,t,i){const o=WM(i);switch(t){case Hv:return s*e;case wh:return s*e/o.components*o.byteLength;case Eh:return s*e/o.components*o.byteLength;case Ts:return s*e*2/o.components*o.byteLength;case Th:return s*e*2/o.components*o.byteLength;case Gv:return s*e*3/o.components*o.byteLength;case Ji:return s*e*4/o.components*o.byteLength;case Ah:return s*e*4/o.components*o.byteLength;case Mc:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Od:case Bd:return Math.max(s,16)*Math.max(e,8)/4;case Fd:case kd:return Math.max(s,8)*Math.max(e,8)/2;case zd:case Hd:case Vd:case Wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gd:case Pc:case Xd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ch:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Lc:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function WM(s){switch(s){case fi:case Ov:return{byteLength:1,components:1};case Ia:case kv:case tr:return{byteLength:2,components:1};case Sh:case Mh:return{byteLength:2,components:4};case er:case yh:case yi:return{byteLength:4,components:1};case Bv:case zv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l_(){let s=null,e=!1,t=null,i=null;function o(a,c){i=s.requestAnimationFrame(o),t(a,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function XM(s){const e=new WeakMap;function t(d,h){const g=d.array,_=d.usage,m=g.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,g,_),d.onUploadCallback();let w;if(g instanceof Float32Array)w=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)w=s.HALF_FLOAT;else if(g instanceof Uint16Array)w=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)w=s.SHORT;else if(g instanceof Uint32Array)w=s.UNSIGNED_INT;else if(g instanceof Int32Array)w=s.INT;else if(g instanceof Int8Array)w=s.BYTE;else if(g instanceof Uint8Array)w=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)w=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:w,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function i(d,h,g){const _=h.array,m=h.updateRanges;if(s.bindBuffer(g,d),m.length===0)s.bufferSubData(g,0,_);else{m.sort(o);let v=0;for(let w=1;w<m.length;w++){const E=m[v],S=m[w];S.start<=E.start+E.count+1?E.count=Math.max(E.count,S.start+S.count-E.start):(++v,m[v]=S)}m.length=v+1;for(let w=0,E=m.length;w<E;w++){const S=m[w];s.bufferSubData(g,S.start*_.BYTES_PER_ELEMENT,_,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d,h){return d.start-h.start}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,t(d,h));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,d,h),g.version=d.version}}return{get:a,remove:c,update:u}}var qM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YM=`#ifdef USE_ALPHAHASH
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
#endif`,$M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,QM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,O1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,W1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ew=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tw=`#if defined( USE_POINTS_UV )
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
#endif`,nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sw=`#if defined( USE_MORPHCOLORS )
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
#endif`,ow=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`#ifdef USE_MORPHTARGETS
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
#endif`,lw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pw=`#ifdef USE_NORMALMAP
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
#endif`,mw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_w=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ww=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ew=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Aw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pw=`float getShadowMask() {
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
}`,Lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nw=`#ifdef USE_SKINNING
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
#endif`,Iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dw=`#ifdef USE_SKINNING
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
#endif`,Uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ow=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bw=`#ifdef USE_TRANSMISSION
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
#endif`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qw=`uniform sampler2D t2D;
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`#include <common>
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
}`,Jw=`#if DEPTH_PACKING == 3200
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
}`,Qw=`#define DISTANCE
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
}`,eE=`#define DISTANCE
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`uniform float scale;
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
}`,rE=`uniform vec3 diffuse;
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
}`,sE=`#include <common>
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
}`,oE=`uniform vec3 diffuse;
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
}`,aE=`#define LAMBERT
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
}`,lE=`#define LAMBERT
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
}`,cE=`#define MATCAP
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
}`,uE=`#define MATCAP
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
}`,fE=`#define NORMAL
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
}`,dE=`#define NORMAL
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
}`,hE=`#define PHONG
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
}`,pE=`#define PHONG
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
}`,mE=`#define STANDARD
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
}`,gE=`#define STANDARD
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
}`,vE=`#define TOON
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
}`,_E=`#define TOON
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
}`,xE=`uniform float size;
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
}`,yE=`uniform vec3 diffuse;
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
}`,SE=`#include <common>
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
}`,ME=`uniform vec3 color;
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
}`,wE=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:qM,alphahash_pars_fragment:YM,alphamap_fragment:$M,alphamap_pars_fragment:jM,alphatest_fragment:KM,alphatest_pars_fragment:ZM,aomap_fragment:JM,aomap_pars_fragment:QM,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:f1,color_pars_fragment:d1,color_pars_vertex:h1,color_vertex:p1,common:m1,defaultnormal_vertex:g1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:x1,emissivemap_pars_fragment:y1,colorspace_fragment:S1,colorspace_pars_fragment:M1,envmap_fragment:w1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:b1,fog_vertex:R1,fog_pars_vertex:C1,fog_fragment:P1,fog_pars_fragment:L1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:I1,lights_lambert_fragment:D1,lights_lambert_pars_fragment:U1,lights_pars_begin:F1,lights_toon_fragment:k1,lights_toon_pars_fragment:B1,lights_phong_fragment:z1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,lightprobes_pars_fragment:Y1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:Q1,map_particle_fragment:ew,map_particle_pars_fragment:tw,metalnessmap_fragment:nw,metalnessmap_pars_fragment:iw,morphinstance_vertex:rw,morphcolor_vertex:sw,morphnormal_vertex:ow,morphtarget_pars_vertex:aw,morphtarget_vertex:lw,normal_fragment_begin:cw,normal_fragment_maps:uw,normal_pars_fragment:fw,normal_pars_vertex:dw,normal_vertex:hw,normalmap_pars_fragment:pw,clearcoat_normal_fragment_begin:mw,clearcoat_normal_fragment_maps:gw,clearcoat_pars_fragment:vw,iridescence_pars_fragment:_w,opaque_fragment:xw,packing:yw,premultiplied_alpha_fragment:Sw,project_vertex:Mw,dithering_fragment:ww,dithering_pars_fragment:Ew,roughnessmap_fragment:Tw,roughnessmap_pars_fragment:Aw,shadowmap_pars_fragment:bw,shadowmap_pars_vertex:Rw,shadowmap_vertex:Cw,shadowmask_pars_fragment:Pw,skinbase_vertex:Lw,skinning_pars_vertex:Nw,skinning_vertex:Iw,skinnormal_vertex:Dw,specularmap_fragment:Uw,specularmap_pars_fragment:Fw,tonemapping_fragment:Ow,tonemapping_pars_fragment:kw,transmission_fragment:Bw,transmission_pars_fragment:zw,uv_pars_fragment:Hw,uv_pars_vertex:Gw,uv_vertex:Vw,worldpos_vertex:Ww,background_vert:Xw,background_frag:qw,backgroundCube_vert:Yw,backgroundCube_frag:$w,cube_vert:jw,cube_frag:Kw,depth_vert:Zw,depth_frag:Jw,distance_vert:Qw,distance_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:rE,meshbasic_vert:sE,meshbasic_frag:oE,meshlambert_vert:aE,meshlambert_frag:lE,meshmatcap_vert:cE,meshmatcap_frag:uE,meshnormal_vert:fE,meshnormal_frag:dE,meshphong_vert:hE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:gE,meshtoon_vert:vE,meshtoon_frag:_E,points_vert:xE,points_frag:yE,shadow_vert:SE,shadow_frag:ME,sprite_vert:wE,sprite_frag:EE};class zh extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new n_(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Pn(5,5,5),a=new As({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:yo});a.uniforms.tEquirect.value=t;const c=new lt(o,a),u=t.minFilter;return t.minFilter===wo&&(t.minFilter=ni),new Bh(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,o);e.setRenderTarget(a)}}class c_{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bh(1,10,null),this._boxMesh=new lt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Jr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const o=this._boxMesh,a=this._cubeCamera;o.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bc(s,e,t){return new zh(s,{minFilter:wo,generateMipmaps:e,type:tr,colorSpace:Ic,depthBuffer:t})}function Lo(s,e,t){return new As({name:s,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:qn,blending:yo,depthTest:!1,depthWrite:!1})}function Hg(s){return Lo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(s){return Lo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const TE=256,Vg=256,AE=512;class bE{constructor(e){this._cubeMapGenerator=new c_(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const o=t*9-1,a=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(Fc(6/a),16),TE),u=Math.min(2*c,Vg),d=2/u,h=2/c,g=Math.max(Math.sqrt(Math.max(a*a-h*h/3-d*d/6,0)),.25*h);i!==null&&i.width!==c&&(i.dispose(),i=null),i===null&&(i=Bc(c,!1,!1),i.texture.minFilter=ni);const _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=RE());const m=this._blurMaterial.uniforms;return m.envMap.value=_.texture,m.falloff.value=-.5/(g*g),m.level.value=Math.log2(_.width/u),m.sourceSize.value=u,m.radius.value=c>16?Math.ceil(4*g/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Jr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Fc(o),Vg),AE);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function RE(){return Lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const qe={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new bt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Wn([qe.points,qe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Wn([qe.common,qe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Wn([qe.sprite,qe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Wn([qe.common,qe.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Wn([qe.lights,qe.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const gc={r:0,b:0,g:0},CE=new jt,u_=new St;u_.set(-1,0,0,0,1,0,0,0,1);function PE(s,e,t,i,o,a){const c=new bt(0);let u=o===!0?0:1,d,h,g=null,_=0,m=null,v=new WeakMap,w=null;function E(N){let T=N.isScene===!0?N.background:null;if(T&&T.isTexture){const M=T.mapping;(M===Jr||M===ws||M===yc||M===Sc)&&N.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=S(N):T=e.get(T)}return T}function S(N){const T=N.background;let M=v.get(N);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},v.set(N,M));const A=N.backgroundBlurriness;if(M.texture!==T||M.version!==T.pmremVersion||M.blurriness!==A){const U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;w===null&&(w=new bE(s)),M.renderTarget=w.fromTexture(T,A,M.renderTarget),M.texture!==T&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),T.addEventListener("dispose",M.onTextureDispose),M.texture=T),M.version=T.pmremVersion,M.blurriness=A}return M.renderTarget.texture}function y(N){let T=!1;const M=E(N);M===null?D(c,u):M&&M.isColor&&(D(M,1),T=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(N,T){const M=E(T);M&&M.isCubeTexture?(h===void 0&&(h=new lt(new Pn(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:Ro(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(CE.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(u_),h.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Xt,(g!==M||_!==M.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,g=M,_=M.version,m=s.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new lt(new Ii(2,2),new As({name:"BackgroundMaterial",uniforms:Ro(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(g!==M||_!==M.version||m!==s.toneMapping)&&(d.material.needsUpdate=!0,g=M,_=M.version,m=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function D(N,T){N.getRGB(gc,s_(s)),t.buffers.color.setClear(gc.r,gc.g,gc.b,T,a)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),v=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return c},setClearColor:function(N,T=1){c.set(N),u=T,D(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(N){u=N,D(c,u)},render:y,addToRenderList:b,dispose:P}}function LE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=m(null);let a=o,c=!1;function u(H,W,k,K,re){let ne=!1;const O=_(H,K,k,W);a!==O&&(a=O,h(a.object)),ne=v(H,K,k,re),ne&&w(H,K,k,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(ne||c)&&(c=!1,P(H,W,k,K),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function d(){return s.createVertexArray()}function h(H){return s.bindVertexArray(H)}function g(H){return s.deleteVertexArray(H)}function _(H,W,k,K){const re=K.wireframe===!0;let ne=i[W.id];ne===void 0&&(ne={},i[W.id]=ne);const O=H.isInstancedMesh===!0?H.id:0;let z=ne[O];z===void 0&&(z={},ne[O]=z);let Y=z[k.id];Y===void 0&&(Y={},z[k.id]=Y);let X=Y[re];return X===void 0&&(X=m(d()),Y[re]=X),X}function m(H){const W=[],k=[],K=[];for(let re=0;re<t;re++)W[re]=0,k[re]=0,K[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:K,object:H,attributes:{},index:null}}function v(H,W,k,K){const re=a.attributes,ne=W.attributes;let O=0;const z=k.getAttributes();for(const Y in z)if(z[Y].location>=0){const B=re[Y];let te=ne[Y];if(te===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(te=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(te=H.instanceColor)),B===void 0||B.attribute!==te||te&&B.data!==te.data)return!0;O++}return a.attributesNum!==O||a.index!==K}function w(H,W,k,K){const re={},ne=W.attributes;let O=0;const z=k.getAttributes();for(const Y in z)if(z[Y].location>=0){let B=ne[Y];B===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(B=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(B=H.instanceColor));const te={};te.attribute=B,B&&B.data&&(te.data=B.data),re[Y]=te,O++}a.attributes=re,a.attributesNum=O,a.index=K}function E(){const H=a.newAttributes;for(let W=0,k=H.length;W<k;W++)H[W]=0}function S(H){y(H,0)}function y(H,W){const k=a.newAttributes,K=a.enabledAttributes,re=a.attributeDivisors;k[H]=1,K[H]===0&&(s.enableVertexAttribArray(H),K[H]=1),re[H]!==W&&(s.vertexAttribDivisor(H,W),re[H]=W)}function b(){const H=a.newAttributes,W=a.enabledAttributes;for(let k=0,K=W.length;k<K;k++)W[k]!==H[k]&&(s.disableVertexAttribArray(k),W[k]=0)}function D(H,W,k,K,re,ne,O){O===!0?s.vertexAttribIPointer(H,W,k,re,ne):s.vertexAttribPointer(H,W,k,K,re,ne)}function P(H,W,k,K){E();const re=K.attributes,ne=k.getAttributes(),O=W.defaultAttributeValues;for(const z in ne){const Y=ne[z];if(Y.location>=0){let X=re[z];if(X===void 0&&(z==="instanceMatrix"&&H.instanceMatrix&&(X=H.instanceMatrix),z==="instanceColor"&&H.instanceColor&&(X=H.instanceColor)),X!==void 0){const B=X.normalized,te=X.itemSize,Le=e.get(X);if(Le===void 0)continue;const ie=Le.buffer,xe=Le.type,Ee=Le.bytesPerElement,Re=xe===s.INT||xe===s.UNSIGNED_INT||X.gpuType===yh;if(X.isInterleavedBufferAttribute){const Se=X.data,V=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,$=X.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)y(Y.location+Me,Se.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Me=0;Me<Y.locationSize;Me++)S(Y.location+Me);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Me=0;Me<Y.locationSize;Me++)D(Y.location+Me,te/Y.locationSize,xe,B,V*Ee,($+te/Y.locationSize*Me)*Ee,Re)}else{if(X.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)y(Y.location+Se,X.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Se=0;Se<Y.locationSize;Se++)S(Y.location+Se);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Se=0;Se<Y.locationSize;Se++)D(Y.location+Se,te/Y.locationSize,xe,B,te*Ee,te/Y.locationSize*Se*Ee,Re)}}else if(O!==void 0){const B=O[z];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(Y.location,B);break;case 3:s.vertexAttrib3fv(Y.location,B);break;case 4:s.vertexAttrib4fv(Y.location,B);break;default:s.vertexAttrib1fv(Y.location,B)}}}}b()}function N(){U();for(const H in i){const W=i[H];for(const k in W){const K=W[k];for(const re in K){const ne=K[re];for(const O in ne)g(ne[O].object),delete ne[O];delete K[re]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;const W=i[H.id];for(const k in W){const K=W[k];for(const re in K){const ne=K[re];for(const O in ne)g(ne[O].object),delete ne[O];delete K[re]}}delete i[H.id]}function M(H){for(const W in i){const k=i[W];for(const K in k){const re=k[K];if(re[H.id]===void 0)continue;const ne=re[H.id];for(const O in ne)g(ne[O].object),delete ne[O];delete re[H.id]}}}function A(H){for(const W in i){const k=i[W],K=H.isInstancedMesh===!0?H.id:0,re=k[K];if(re!==void 0){for(const ne in re){const O=re[ne];for(const z in O)g(O[z].object),delete O[z];delete re[ne]}delete k[K],Object.keys(k).length===0&&delete i[W]}}}function U(){I(),c=!0,a!==o&&(a=o,h(a.object))}function I(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:U,resetDefaultState:I,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:E,enableAttribute:S,disableUnusedAttributes:b}}function NE(s,e,t){let i;function o(d){i=d}function a(d,h){s.drawArrays(i,d,h),t.update(h,i,1)}function c(d,h,g){g!==0&&(s.drawArraysInstanced(i,d,h,g),t.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,g);let m=0;for(let v=0;v<g;v++)m+=h[v];t.update(m,i,1)}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function IE(s,e,t,i){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(M){return!(M!==Ji&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(M){const A=M===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==fi&&M!==yi&&!A&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const g=d(h);g!==h&&(vt("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:b,maxVaryings:D,maxFragmentUniforms:P,maxSamples:N,samples:T}}function DE(s){const e=this;let t=null,i=0,o=!1,a=!1;const c=new gr,u=new St,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){const v=_.length!==0||m||i!==0||o;return o=m,i=_.length,v},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,m){t=g(_,m,0)},this.setState=function(_,m,v){const w=_.clippingPlanes,E=_.clipIntersection,S=_.clipShadows,y=s.get(_);if(!o||w===null||w.length===0||a&&!S)a?g(null):h();else{const b=a?0:i,D=b*4;let P=y.clippingState||null;d.value=P,P=g(w,m,D,v);for(let N=0;N!==D;++N)P[N]=t[N];y.clippingState=P,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(_,m,v,w){const E=_!==null?_.length:0;let S=null;if(E!==0){if(S=d.value,w!==!0||S===null){const y=v+E*4,b=m.matrixWorldInverse;u.getNormalMatrix(b),(S===null||S.length<y)&&(S=new Float32Array(y));for(let D=0,P=v;D!==E;++D,P+=4)c.copy(_[D]).applyMatrix4(b,u),c.normal.toArray(S,P),S[P+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}const Wg=256,UE=3,FE=20,f_=256,d_=16,OE=3,kE=new se,BE=new bt;class Fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new c_(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,o=100,a={}){const{size:c=256,position:u=kE}=a,d=this._renderer;this._setSize(c);const h=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const _=d.autoClear,m=d.autoClearColor,v=d.autoClearDepth,w=d.autoClearStencil,E=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,E===null&&(e.background=d.getClearColor(BE));const S=new Bh(i,o,g);return S.position.copy(u),S.update(d,e),d.autoClear=_,d.autoClearColor=m,d.autoClearDepth=v,d.autoClearStencil=w,e.background=E,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wg,Fc(e))}_fromTexture(e,t){e.mapping===Jr||e.mapping===ws?this._setSize(e.image.length===0?Wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bc(e,!1,!1),i=Math.log2(e)-UE;for(let o=0;o<=i;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zE(),this._integrationMaterial=HE());const t=this._cubeSize,i=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/d_);for(let c=0;c<=i;c++){const u=Fa.lodToRoughness(c,i);if(c>i-OE)a.roughness.value=u,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const d=u>0?Math.log2(t)+.5*Math.log2(6/(f_*Math.pow(u,4)))+.5:0;o.roughness.value=u,o.lodBias.value=d,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GE());const i=this._blurMaterial,o=i.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),o.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function zE(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f_}u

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
	`)}function HE(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`)}function GE(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FE}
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
	`)}function VE(s){let e=new WeakMap,t=new WeakMap,i=null;function o(m,v=!1){return m==null?null:v?c(m):a(m)}function a(m){if(m&&m.isTexture){const v=m.mapping;if(v===yc||v===Sc)if(e.has(m)){const w=e.get(m).texture;return u(w,m.mapping)}else{const w=m.image;if(w&&w.height>0){const E=new zh(w.height);return E.fromEquirectangularTexture(s,m),e.set(m,E),m.addEventListener("dispose",h),u(E.texture,m.mapping)}else return null}}return m}function c(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const v=m.mapping,w=v===yc||v===Sc,E=v===Jr||v===ws;if(w||E){let S=t.get(m);const y=S!==void 0?S.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new Fa(s)),S=w?i.fromEquirectangular(m,S):i.fromCubemap(m,S),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),S.texture;if(S!==void 0)return S.texture;{const b=m.image;return w&&b&&b.height>0||E&&b&&d(b)?(i===null&&(i=new Fa(s)),S=w?i.fromEquirectangular(m):i.fromCubemap(m),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),m.addEventListener("dispose",g),S.texture):null}}}return m}function u(m,v){return v===yc?m.mapping=Jr:v===Sc&&(m.mapping=ws),m}function d(m){let v=0;const w=6;for(let E=0;E<w;E++)m[E]!==void 0&&v++;return v===w}function h(m){const v=m.target;v.removeEventListener("dispose",h);const w=e.get(v);w!==void 0&&(e.delete(v),w.dispose())}function g(m){const v=m.target;v.removeEventListener("dispose",g);const w=t.get(v);w!==void 0&&(t.delete(v),w.dispose())}function _(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:_}}function WE(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const o=s.getExtension(i);return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&xr("WebGLRenderer: "+i+" extension not supported."),o}}}function XE(s,e,t,i){const o={},a=new WeakMap,c=new FinalizationRegistry(w=>delete o[w]);function u(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(const S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",u),delete o[w.id],c.unregister(w);const E=a.get(w);E&&(e.remove(E),a.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function h(w,E){return o[E.id]!==void 0||(E.addEventListener("dispose",u),o[E.id]=new WeakRef(E),c.register(E,E.id,E),t.memory.geometries++),E}function g(w){const E=w.attributes;for(const S in E)e.update(E[S],s.ARRAY_BUFFER)}function _(w){const E=w.index,S=w.attributes.position;let y=0;if(S===void 0)return;const b=E!==null?E.count:S.count-1,D=S.count>=65535?Qv:Jv,P=new D(Math.ceil(b/3)*6,1),N=P.array;if(E!==null){const M=E.array;y=E.version;for(let A=0,U=0;A<b;A+=3){const I=M[A+0],H=M[A+1],W=M[A+2];N[U++]=I,N[U++]=H,N[U++]=H,N[U++]=W,N[U++]=W,N[U++]=I}}else{y=S.version;for(let M=0,A=0;M<b;M+=3){const U=M+0,I=M+1,H=M+2;N[A++]=U,N[A++]=I,N[A++]=I,N[A++]=H,N[A++]=H,N[A++]=U}}P.version=y;const T=a.get(w);T&&e.remove(T),a.set(w,P)}function m(w){const E=a.get(w);if(E){const S=w.index;S!==null&&E.version<S.version&&_(w)}else _(w);return a.get(w)}function v(){for(const w in o){const E=o[w].deref();E!==void 0&&d(E)}}return{get:h,update:g,getWireframeAttribute:m,dispose:v}}function qE(s,e,t){let i;function o(_){i=_}let a,c;function u(_){a=_.type,c=_.bytesPerElement}function d(_,m){s.drawElements(i,m,a,_*c),t.update(m,i,1)}function h(_,m,v){v!==0&&(s.drawElementsInstanced(i,m,a,_*c,v),t.update(m,i,v))}function g(_,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,_,0,v);let E=0;for(let S=0;S<v;S++)E+=m[S];t.update(E,i,1)}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=g}function YE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,u){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=u*(a/3);break;case s.LINES:t.lines+=u*(a/2);break;case s.LINE_STRIP:t.lines+=u*(a-1);break;case s.LINE_LOOP:t.lines+=u*a;break;case s.POINTS:t.points+=u*a;break;default:Bt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function $E(s,e,t){const i=new WeakMap,o=new rn;function a(c,u,d){const h=c.morphTargetInfluences,g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=g!==void 0?g.length:0;let m=i.get(u);if(m===void 0||m.count!==_){let I=function(){A.dispose(),i.delete(u),u.removeEventListener("dispose",I)};var v=I;m!==void 0&&m.texture.dispose();const w=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],D=u.morphAttributes.color||[];let P=0;w===!0&&(P=1),E===!0&&(P=2),S===!0&&(P=3);let N=u.attributes.position.count*P,T=1;N>e.maxTextureSize&&(T=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const M=new Float32Array(N*T*4*_),A=new jv(M,N,T,_);A.type=yi,A.needsUpdate=!0;const U=P*4;for(let H=0;H<_;H++){const W=y[H],k=b[H],K=D[H],re=N*T*4*H;for(let ne=0;ne<W.count;ne++){const O=ne*U;w===!0&&(o.fromBufferAttribute(W,ne),M[re+O+0]=o.x,M[re+O+1]=o.y,M[re+O+2]=o.z,M[re+O+3]=0),E===!0&&(o.fromBufferAttribute(k,ne),M[re+O+4]=o.x,M[re+O+5]=o.y,M[re+O+6]=o.z,M[re+O+7]=0),S===!0&&(o.fromBufferAttribute(K,ne),M[re+O+8]=o.x,M[re+O+9]=o.y,M[re+O+10]=o.z,M[re+O+11]=K.itemSize===4?o.w:1)}}m={count:_,texture:A,size:new xt(N,T)},i.set(u,m),u.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let w=0;for(let S=0;S<h.length;S++)w+=h[S];const E=u.morphTargetsRelative?1:1-w;d.getUniforms().setValue(s,"morphTargetBaseInfluence",E),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:a}}function jE(s,e,t,i,o){let a=new WeakMap;function c(h){const g=o.render.frame,_=h.geometry,m=e.get(h,_);if(a.get(m)!==g&&(e.update(m),a.set(m,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==g&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,g))),h.isSkinnedMesh){const v=h.skeleton;a.get(v)!==g&&(v.update(),a.set(v,g))}return m}function u(){a=new WeakMap}function d(h){const g=h.target;g.removeEventListener("dispose",d),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:c,dispose:u}}const KE={[Pv]:"LINEAR_TONE_MAPPING",[Lv]:"REINHARD_TONE_MAPPING",[Nv]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[Dv]:"AGX_TONE_MAPPING",[Uv]:"NEUTRAL_TONE_MAPPING",[Iv]:"CUSTOM_TONE_MAPPING"};function ZE(s,e,t,i,o,a){const c=new Qi(e,t,{type:s,depthBuffer:o,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,d=null,h=null;const g=new Yn;g.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const _=new IM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new lt(g,_),v=new a_(-1,1,1,-1,0,1);let w=null,E=null,S=!1,y,b=null,D=[],P=!1,N=performance.now();this.setSize=function(T,M){c.setSize(T,M),u!==null&&u.setSize(T,M),d!==null&&d.setSize(T,M);for(let A=0;A<D.length;A++){const U=D[A];U.setSize&&U.setSize(T,M)}},this.setEffects=function(T){D=T,P=D.length>0&&D[0].isRenderPass===!0;const M=c.width,A=c.height;D.length>0&&u===null&&(u=new Qi(M,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}),d=new Qi(M,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}));const U=o===!0&&D.some(I=>I.needsDepthTexture===!0);U!==(c.depthTexture!==null)&&(U===!0&&h===null&&(h=new Ao(M,A),a===!0&&(h.format=vr,h.type=Eo)),c.dispose(),c.depthTexture=U?h:null,c.resolveDepthBuffer=U,c.storeMultisampledDepthBuffer=U);for(let I=0;I<D.length;I++){const H=D[I];H.setSize&&H.setSize(M,A),U&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(T,M){if(S||T.toneMapping===yr&&D.length===0)return!1;if(b=M,M!==null){const A=M.width,U=M.height;(c.width!==A||c.height!==U)&&this.setSize(A,U)}return P===!1&&T.setRenderTarget(c),y=T.toneMapping,T.toneMapping=yr,!0},this.hasRenderPass=function(){return P},this.end=function(T){T.toneMapping=y,S=!0;const M=performance.now(),A=(M-N)/1e3;N=M;let U=c,I=u;for(let H=0;H<D.length;H++){const W=D[H];W.enabled!==!1&&(W.render(T,I,U,A),W.needsSwap!==!1&&(U=I,I=I===u?d:u))}if(w!==T.outputColorSpace||E!==T.toneMapping){w=T.outputColorSpace,E=T.toneMapping,_.defines={},Dt.getTransfer(w)===Xt&&(_.defines.SRGB_TRANSFER="");const H=KE[E];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(b),T.render(m,v),b=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),g.dispose(),_.dispose()}}const h_=new Hn,p_=new Ao(1,1),m_=new i_(1),g_=new jv,v_=new cM,__=new n_,Xg=[],qg=[],Yg=new Float32Array(16),$g=new Float32Array(9),jg=new Float32Array(4);function No(s,e,t){const i=s[0];if(i<=0||i>0)return s;const o=e*t;let a=Xg[o];if(a===void 0&&(a=new Float32Array(o),Xg[o]=a),e!==0){i.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,s[c].toArray(a,u)}return a}function wn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function En(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Gc(s,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function JE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function QE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2fv(this.addr,e),En(t,e)}}function eT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;s.uniform3fv(this.addr,e),En(t,e)}}function tT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4fv(this.addr,e),En(t,e)}}function nT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;jg.set(i),s.uniformMatrix2fv(this.addr,!1,jg),En(t,i)}}function iT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;$g.set(i),s.uniformMatrix3fv(this.addr,!1,$g),En(t,i)}}function rT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;Yg.set(i),s.uniformMatrix4fv(this.addr,!1,Yg),En(t,i)}}function sT(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function oT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2iv(this.addr,e),En(t,e)}}function aT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3iv(this.addr,e),En(t,e)}}function lT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4iv(this.addr,e),En(t,e)}}function cT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function uT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2uiv(this.addr,e),En(t,e)}}function fT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3uiv(this.addr,e),En(t,e)}}function dT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4uiv(this.addr,e),En(t,e)}}function Vc(s){return s.version===0&&(s.compareFunction=Xv,s.needsUpdate=!0),s}function hT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_2D_SHADOW?a=Vc(p_):a=h_,t.setTexture2D(e||a,o)}function pT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||v_,o)}function mT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vc(m_):a=__,t.setTextureCube(e||a,o)}function gT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||g_,o)}function vT(s){switch(s){case 5126:return JE;case 35664:return QE;case 35665:return eT;case 35666:return tT;case 35674:return nT;case 35675:return iT;case 35676:return rT;case 5124:case 35670:return sT;case 35667:case 35671:return oT;case 35668:case 35672:return aT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return uT;case 36295:return fT;case 36296:return dT;case 35678:case 36198:case 36298:case 36306:case 35682:return hT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}function _T(s,e){s.uniform1fv(this.addr,e)}function xT(s,e){const t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function yT(s,e){const t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function ST(s,e){const t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function MT(s,e){const t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wT(s,e){const t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ET(s,e){const t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function TT(s,e){s.uniform1iv(this.addr,e)}function AT(s,e){s.uniform2iv(this.addr,e)}function bT(s,e){s.uniform3iv(this.addr,e)}function RT(s,e){s.uniform4iv(this.addr,e)}function CT(s,e){s.uniform1uiv(this.addr,e)}function PT(s,e){s.uniform2uiv(this.addr,e)}function LT(s,e){s.uniform3uiv(this.addr,e)}function NT(s,e){s.uniform4uiv(this.addr,e)}function IT(s,e,t){const i=this.cache,o=e.length,a=Gc(t,o);wn(i,a)||(s.uniform1iv(this.addr,a),En(i,a));let c;this.type===s.SAMPLER_2D_SHADOW?c=Vc(p_):c=h_;for(let u=0;u!==o;++u)t.setTexture2D(e[u]||c,a[u])}function DT(s,e,t){const i=this.cache,o=e.length,a=Gc(t,o);wn(i,a)||(s.uniform1iv(this.addr,a),En(i,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||v_,a[c])}function UT(s,e,t){const i=this.cache,o=e.length,a=Gc(t,o);wn(i,a)||(s.uniform1iv(this.addr,a),En(i,a));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Vc(m_):c=__;for(let u=0;u!==o;++u)t.setTextureCube(e[u]||c,a[u])}function FT(s,e,t){const i=this.cache,o=e.length,a=Gc(t,o);wn(i,a)||(s.uniform1iv(this.addr,a),En(i,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||g_,a[c])}function OT(s){switch(s){case 5126:return _T;case 35664:return xT;case 35665:return yT;case 35666:return ST;case 35674:return MT;case 35675:return wT;case 35676:return ET;case 5124:case 35670:return TT;case 35667:case 35671:return AT;case 35668:case 35672:return bT;case 35669:case 35673:return RT;case 5125:return CT;case 36294:return PT;case 36295:return LT;case 36296:return NT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return FT}}class kT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vT(t.type)}}class BT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OT(t.type)}}class zT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const u=o[a];u.setValue(e,t[u.id],i)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function Kg(s,e){s.seq.push(e),s.map[e.id]=e}function HT(s,e,t){const i=s.name,o=i.length;for(Td.lastIndex=0;;){const a=Td.exec(i),c=Td.lastIndex;let u=a[1];const d=a[2]==="]",h=a[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===o){Kg(t,h===void 0?new kT(u,s,e):new BT(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new zT(u),Kg(t,_)),t=_}}}class Ac{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const u=e.getActiveUniform(t,c),d=e.getUniformLocation(t,u.name);HT(u,d,this)}const o=[],a=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):a.push(c);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&i.push(c)}return i}}function Zg(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const GT=37297;let VT=0;function WT(s,e){const t=s.split(`
`),i=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const Jg=new St;function XT(s){Dt._getMatrix(Jg,Dt.workingColorSpace,s);const e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Dc:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qg(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const u=parseInt(c[1]);return t.toUpperCase()+`

`+a+`

`+WT(s.getShaderSource(e),u)}else return a}function qT(s,e){const t=XT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const YT={[Pv]:"Linear",[Lv]:"Reinhard",[Nv]:"Cineon",[xh]:"ACESFilmic",[Dv]:"AgX",[Uv]:"Neutral",[Iv]:"Custom"};function $T(s,e){const t=YT[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vc=new se;function jT(){Dt.getLuminanceCoefficients(vc);const s=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function ZT(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JT(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=s.getActiveAttrib(e,o),c=a.name;let u=1;a.type===s.FLOAT_MAT2&&(u=2),a.type===s.FLOAT_MAT3&&(u=3),a.type===s.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:s.getAttribLocation(e,c),locationSize:u}}return t}function Aa(s){return s!==""}function ev(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(s){return s.replace(QT,eA)}function eA(s,e){const t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}const tA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nv(s){return s.replace(tA,nA)}function nA(s,e,t,i){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function iv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const iA={[xc]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function rA(s){return iA[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sA={[ws]:"ENVMAP_MODE_REFRACTION"};function oA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aA={[_h]:"ENVMAP_BLENDING_MULTIPLY",[bS]:"ENVMAP_BLENDING_MIX",[RS]:"ENVMAP_BLENDING_ADD"};function lA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":aA[s.combine]||"ENVMAP_BLENDING_NONE"}function cA(s,e,t,i){const o=s.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=rA(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=oA(t),_=lA(t),m=KT(t),v=ZT(a),w=o.createProgram();let E,S,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Aa).join(`
`),E.length>0&&(E+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Aa).join(`
`),S.length>0&&(S+=`
`)):(E=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),S=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?At.tonemapping_pars_fragment:"",t.toneMapping!==yr?$T("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,qT("linearToOutputTexel",t.outputColorSpace),jT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),c=ph(c),c=ev(c,t),c=tv(c,t),u=ph(u),u=ev(u,t),u=tv(u,t),c=nv(c),u=nv(u),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,S=["#define varying in",t.glslVersion===sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const b=y+E+c,D=y+S+u,P=Zg(o,o.VERTEX_SHADER,b),N=Zg(o,o.FRAGMENT_SHADER,D);o.attachShader(w,P),o.attachShader(w,N),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function T(I){if(s.debug.checkShaderErrors){const H=o.getProgramInfoLog(w)||"",W=o.getShaderInfoLog(P)||"",k=o.getShaderInfoLog(N)||"",K=H.trim(),re=W.trim(),ne=k.trim();let O=!0,z=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,P,N);else{const Y=Qg(o,P,"vertex"),X=Qg(o,N,"fragment");Bt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+Y+`
`+X)}else K!==""?vt("WebGLProgram: Program Info Log:",K):(re===""||ne==="")&&(z=!1);z&&(I.diagnostics={runnable:O,programLog:K,vertexShader:{log:re,prefix:E},fragmentShader:{log:ne,prefix:S}})}o.deleteShader(P),o.deleteShader(N),M=new Ac(o,w),A=JT(o,w)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=o.getProgramParameter(w,GT)),U},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VT++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=P,this.fragmentShader=N,this}let uA=0;class fA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(i)===!1&&(o.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new dA(e),t.set(e,i)),i}}class dA{constructor(e){this.id=uA++,this.code=e,this.usedTimes=0}}function hA(s){return s===Ts||s===Pc||s===Lc}function pA(s,e,t,i,o,a){const c=new Ph,u=new fA,d=new Set,h=[],g=new Map,_=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return d.add(M),M===0?"uv":`uv${M}`}function w(M,A,U,I,H,W){const k=I.fog,K=H.geometry,re=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,O=e.get(M.envMap||re,ne),z=m[M.type];let Y=i.precision;M.precision!==null&&(Y=i.getMaxPrecision(M.precision),Y!==M.precision&&vt("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));const X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,B=X!==void 0?X.length:0;let te=0;K.morphAttributes.position!==void 0&&(te=1),K.morphAttributes.normal!==void 0&&(te=2),K.morphAttributes.color!==void 0&&(te=3);let Le,ie,xe,Ee;if(z){const Ve=Zi[z];Le=Ve.vertexShader,ie=Ve.fragmentShader}else{Le=M.vertexShader,ie=M.fragmentShader;const Ve=u.getVertexShaderStage(M),_t=u.getFragmentShaderStage(M);u.update(M,Ve,_t),xe=Ve.id,Ee=_t.id}const Re=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),V=H.isInstancedMesh===!0,$=H.isBatchedMesh===!0,Me=!!M.map,Ne=!!M.matcap,ft=!!O,mt=ft&&O.isPMREMTexture===!0,zt=!!M.aoMap,It=!!M.lightMap,sn=!!M.bumpMap&&M.wireframe===!1,Pt=!!M.normalMap,Qt=!!M.displacementMap,Ht=!!M.emissiveMap,Yt=!!M.metalnessMap,Xe=!!M.roughnessMap,ct=M.anisotropy>0,j=M.clearcoat>0,Et=M.diffuseRoughness>0,Mt=M.dispersion>0,He=M.retroreflectivity>0,de=M.iridescence>0,_e=M.sheen>0,Ze=M.transmission>0,$e=ct&&!!M.anisotropyMap,F=j&&!!M.clearcoatMap,C=j&&!!M.clearcoatNormalMap,ae=j&&!!M.clearcoatRoughnessMap,ye=Et&&!!M.diffuseRoughnessMap,ge=de&&!!M.iridescenceMap,Pe=de&&!!M.iridescenceThicknessMap,Fe=_e&&!!M.sheenColorMap,he=_e&&!!M.sheenRoughnessMap,ve=!!M.specularMap,De=!!M.specularColorMap,je=!!M.specularIntensityMap,q=Ze&&!!M.transmissionMap,me=Ze&&!!M.thicknessMap,Te=!!M.gradientMap,Ie=!!M.alphaMap,ze=M.alphaTest>0,Ge=!!M.alphaHash,dt=!!M.extensions;let we=yr;M.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(we=s.toneMapping);const yt=mt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Qe={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Le,fragmentShader:ie,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:$,batchingColor:$&&H._colorsTexture!==null,instancing:V,instancingColor:V&&H.instanceColor!==null,instancingMorph:V&&H.morphTexture!==null,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:Ne,envMap:ft,envMapMode:ft&&O.mapping,envMapPMREM:mt,envMapMaxLod:mt?yt.length-1:null,envMapSize:mt?yt[0].width:null,aoMap:zt,lightMap:It,bumpMap:sn,normalMap:Pt,displacementMap:Qt,emissiveMap:Ht,normalMapObjectSpace:Pt&&M.normalMapType===LS,normalMapTangentSpace:Pt&&M.normalMapType===Nc,packedNormalMap:Pt&&M.normalMapType===Nc&&hA(M.normalMap.format),metalnessMap:Yt,roughnessMap:Xe,anisotropy:ct,anisotropyMap:$e,clearcoat:j,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:ae,diffuseRoughness:Et,diffuseRoughnessMap:ye,dispersion:Mt,retroreflection:He,iridescence:de,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:_e,sheenColorMap:Fe,sheenRoughnessMap:he,specularMap:ve,specularColorMap:De,specularIntensityMap:je,transmission:Ze,transmissionMap:q,thicknessMap:me,gradientMap:Te,opaque:M.transparent===!1&&M.blending===ba&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ze,alphaHash:Ge,combine:M.combine,mapUv:Me&&v(M.map.channel),aoMapUv:zt&&v(M.aoMap.channel),lightMapUv:It&&v(M.lightMap.channel),bumpMapUv:sn&&v(M.bumpMap.channel),normalMapUv:Pt&&v(M.normalMap.channel),displacementMapUv:Qt&&v(M.displacementMap.channel),emissiveMapUv:Ht&&v(M.emissiveMap.channel),metalnessMapUv:Yt&&v(M.metalnessMap.channel),roughnessMapUv:Xe&&v(M.roughnessMap.channel),anisotropyMapUv:$e&&v(M.anisotropyMap.channel),clearcoatMapUv:F&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&v(M.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&v(M.sheenRoughnessMap.channel),specularMapUv:ve&&v(M.specularMap.channel),specularColorMapUv:De&&v(M.specularColorMap.channel),specularIntensityMapUv:je&&v(M.specularIntensityMap.channel),transmissionMapUv:q&&v(M.transmissionMap.channel),thicknessMapUv:me&&v(M.thicknessMap.channel),alphaMapUv:Ie&&v(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Pt||ct),vertexNormals:!!K.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(Me||Ie),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||K.attributes.normal===void 0&&Pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&Dt.getTransfer(M.map.colorSpace)===Xt,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(M.emissiveMap.colorSpace)===Xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ui,flipSided:M.side===qn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||$)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=d.has(1),Qe.vertexUv2s=d.has(2),Qe.vertexUv3s=d.has(3),d.clear(),Qe}function E(M){const A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)A.push(U),A.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(S(A,M),y(A,M)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function y(M,A){c.disableAll(),A.instancing&&c.enable(0),A.instancingColor&&c.enable(1),A.instancingMorph&&c.enable(2),A.matcap&&c.enable(3),A.envMap&&c.enable(4),A.normalMapObjectSpace&&c.enable(5),A.normalMapTangentSpace&&c.enable(6),A.clearcoat&&c.enable(7),A.iridescence&&c.enable(8),A.alphaTest&&c.enable(9),A.vertexColors&&c.enable(10),A.vertexAlphas&&c.enable(11),A.vertexUv1s&&c.enable(12),A.vertexUv2s&&c.enable(13),A.vertexUv3s&&c.enable(14),A.vertexTangents&&c.enable(15),A.anisotropy&&c.enable(16),A.alphaHash&&c.enable(17),A.batching&&c.enable(18),A.dispersion&&c.enable(19),A.retroreflection&&c.enable(24),A.diffuseRoughness&&c.enable(25),A.batchingColor&&c.enable(20),A.gradientMap&&c.enable(21),A.packedNormalMap&&c.enable(22),A.vertexNormals&&c.enable(23),M.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reversedDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),A.numLightProbeGrids>0&&c.enable(22),A.hasPositionAttribute&&c.enable(23),M.push(c.mask)}function b(M){const A=m[M.type];let U;if(A){const I=Zi[A];U=PM.clone(I.uniforms)}else U=M.uniforms;return U}function D(M,A){let U=g.get(A);return U!==void 0?++U.usedTimes:(U=new cA(s,A,M,o),h.push(U),g.set(A,U)),U}function P(M){if(--M.usedTimes===0){const A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),g.delete(M.cacheKey),M.destroy()}}function N(M){u.remove(M)}function T(){u.dispose()}return{getParameters:w,getProgramCacheKey:E,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:N,programs:h,dispose:T}}function mA(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function o(c,u,d){s.get(c)[u]=d}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:a}}function gA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function rv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sv(){const s=[];let e=0;const t=[],i=[],o=[];function a(){e=0,t.length=0,i.length=0,o.length=0}function c(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function u(m,v,w,E,S,y){let b=s[e];return b===void 0?(b={id:m.id,object:m,geometry:v,material:w,materialVariant:c(m),groupOrder:E,renderOrder:m.renderOrder,z:S,group:y},s[e]=b):(b.id=m.id,b.object=m,b.geometry=v,b.material=w,b.materialVariant=c(m),b.groupOrder=E,b.renderOrder=m.renderOrder,b.z=S,b.group=y),e++,b}function d(m,v,w,E,S,y,b){b.reversedDepth===!0&&(S=-S);const D=u(m,v,w,E,S,y);w.transmission>0?i.push(D):w.transparent===!0?o.push(D):t.push(D)}function h(m,v,w,E,S,y){const b=u(m,v,w,E,S,y);w.transmission>0?i.unshift(b):w.transparent===!0?o.unshift(b):t.unshift(b)}function g(m,v){t.length>1&&t.sort(m||gA),i.length>1&&i.sort(v||rv),o.length>1&&o.sort(v||rv)}function _(){for(let m=e,v=s.length;m<v;m++){const w=s[m];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:d,unshift:h,finish:_,sort:g}}function vA(){let s=new WeakMap;function e(i,o){const a=s.get(i);let c;return a===void 0?(c=new sv,s.set(i,[c])):o>=a.length?(c=new sv,a.push(c)):c=a[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function _A(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new bt};break;case"SpotLight":t={position:new se,direction:new se,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new se,halfWidth:new se,halfHeight:new se};break}return s[e.id]=t,t}}}function xA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let yA=0;function SA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function MA(s){const e=new _A,t=xA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new se,a=new jt,c=new jt;function u(h){let g=0,_=0,m=0,v=0,w=0,E=0,S=0,y=0,b=0,D=0,P=0,N=0,T=0,M=0,A=0,U=0;h.sort(SA);for(let H=0,W=h.length;H<W;H++){const k=h[H],K=k.color,re=k.intensity,ne=k.distance;let O=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ts?O=k.shadow.map.texture:O=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)g+=K.r*re,_+=K.g*re,m+=K.b*re;else if(k.isSunLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,X=t.get(k);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[w]=X,i.sunShadowMap[w]=O;const B=Y.getViewportCount();for(let te=0;te<B;te++)i.sunShadowMatrix[E+te]=Y.getMatrix(te),i.sunShadowCascade[E+te]=Y._cascadeData[te];E+=B,w++}i.sun[v]=z,v++}else if(k.isDirectionalLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,X=t.get(k);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.directionalShadow[S]=X,i.directionalShadowMap[S]=O,i.directionalShadowMatrix[S]=k.shadow.matrix,N++}i.directional[S]=z,S++}else if(k.isSpotLight){const z=e.get(k);z.position.setFromMatrixPosition(k.matrixWorld),z.color.copy(K).multiplyScalar(re),z.distance=ne,z.coneCos=Math.cos(k.angle),z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),z.decay=k.decay,i.spot[b]=z;const Y=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,Y.updateMatrices(k),k.castShadow&&U++),i.spotLightMatrix[b]=Y.matrix,k.castShadow){const X=t.get(k);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=O,M++}b++}else if(k.isRectAreaLight){const z=e.get(k);z.color.copy(K).multiplyScalar(re),z.halfWidth.set(k.width*.5,0,0),z.halfHeight.set(0,k.height*.5,0),i.rectArea[D]=z,D++}else if(k.isPointLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),z.distance=k.distance,z.decay=k.decay,k.castShadow){const Y=k.shadow,X=t.get(k);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,i.pointShadow[y]=X,i.pointShadowMap[y]=O,i.pointShadowMatrix[y]=k.shadow.matrix,T++}i.point[y]=z,y++}else if(k.isHemisphereLight){const z=e.get(k);z.skyColor.copy(k.color).multiplyScalar(re),z.groundColor.copy(k.groundColor).multiplyScalar(re),i.hemi[P]=z,P++}}D>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=_,i.ambient[2]=m;const I=i.hash;(I.sunLength!==v||I.directionalLength!==S||I.pointLength!==y||I.spotLength!==b||I.rectAreaLength!==D||I.hemiLength!==P||I.numSunShadows!==w||I.numDirectionalShadows!==N||I.numPointShadows!==T||I.numSpotShadows!==M||I.numSpotMaps!==A)&&(i.sun.length=v,i.directional.length=S,i.spot.length=b,i.rectArea.length=D,i.point.length=y,i.hemi.length=P,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+A-U,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=U,I.sunLength=v,I.directionalLength=S,I.pointLength=y,I.spotLength=b,I.rectAreaLength=D,I.hemiLength=P,I.numSunShadows=w,I.numDirectionalShadows=N,I.numPointShadows=T,I.numSpotShadows=M,I.numSpotMaps=A,i.version=yA++)}function d(h,g){let _=0,m=0,v=0,w=0,E=0,S=0;const y=g.matrixWorldInverse;for(let b=0,D=h.length;b<D;b++){const P=h[b];if(P.isSunLight){const N=i.sun[_];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),_++}else if(P.isDirectionalLight){const N=i.directional[m];N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),m++}else if(P.isSpotLight){const N=i.spot[w];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),w++}else if(P.isRectAreaLight){const N=i.rectArea[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),c.identity(),a.copy(P.matrixWorld),a.premultiply(y),c.extractRotation(a),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),E++}else if(P.isPointLight){const N=i.point[v];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),v++}else if(P.isHemisphereLight){const N=i.hemi[S];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),S++}}}return{setup:u,setupView:d,state:i}}function ov(s){const e=new MA(s),t=[],i=[],o=[];function a(_){g.camera=_,t.length=0,i.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):t.push(_)}function u(_){i.push(_)}function d(){e.setup(t),o.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function h(_){e.setupView(t,_)}const g={lightsArray:t,shadowsArray:i,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:g,setupLights:d,setupLightsView:h,pushLight:c,pushShadow:u}}function wA(s){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let u;return c===void 0?(u=new ov(s),e.set(o,[u])):a>=c.length?(u=new ov(s),c.push(u)):u=c[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}const EA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TA=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,AA=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],bA=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],av=new jt,Ea=new se,Ad=new se;function RA(s,e,t){let i=new Ua;const o=new xt,a=new xt,c=new rn,u=new UM,d=new FM,h={},g=t.maxTextureSize,_={[Ms]:qn,[qn]:Ms,[Ui]:Ui},m=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:EA,fragmentShader:TA}),v=m.clone();v.defines.HORIZONTAL_PASS=1;const w=new Yn;w.setAttribute("position",new Zr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new lt(w,m),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let y=this.type;this.render=function(T,M,A){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||T.length===0)return;this.type===lS&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);const U=s.getRenderTarget(),I=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),W=s.state;W.setBlending(yo),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const k=y!==this.type;k&&M.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(re=>re.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,re=T.length;K<re;K++){const ne=T[K],O=ne.shadow;if(O===void 0){vt("WebGLShadowMap:",ne,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;o.copy(O.mapSize);const z=O.getFrameExtents();o.multiply(z),a.copy(O.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(a.x=Math.floor(g/z.x),o.x=a.x*z.x,O.mapSize.x=a.x),o.y>g&&(a.y=Math.floor(g/z.y),o.y=a.y*z.y,O.mapSize.y=a.y));const Y=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Y,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ta){if(ne.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Qi(o.x,o.y,{format:Ts,type:tr,minFilter:ni,magFilter:ni,generateMipmaps:!1}),O.map.texture.name=ne.name+".shadowMap",O.map.depthTexture=new Ao(o.x,o.y,yi),O.map.depthTexture.name=ne.name+".shadowMapDepth",O.map.depthTexture.format=Mr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn}else ne.isPointLight?(O.map=new zh(o.x),O.map.depthTexture=new i_(o.x,er)):(O.map=new Qi(o.x,o.y),O.map.depthTexture=new Ao(o.x,o.y,er)),O.map.depthTexture.name=ne.name+".shadowMap",O.map.depthTexture.format=Mr,this.type===xc?(O.map.depthTexture.compareFunction=Y?Wv:Vv,O.map.depthTexture.minFilter=ni,O.map.depthTexture.magFilter=ni):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==o.x||O.map.height!==o.y)&&O.map.setSize(o.x,o.y);const X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();ne.isPointLight!==!0&&O.updateMatrices(ne,A);const B=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:A.layers;for(let te=0;te<X;te++){const Le=O.getCamera(te);if(ne.isPointLight){const ie=O.camera,xe=O.matrix,Ee=ne.distance||ie.far;Ee!==ie.far&&(ie.far=Ee,ie.updateProjectionMatrix()),Ea.setFromMatrixPosition(ne.matrixWorld),ie.position.copy(Ea),Ad.copy(ie.position),Ad.add(AA[te]),ie.up.copy(bA[te]),ie.lookAt(Ad),ie.updateMatrixWorld(),xe.makeTranslation(-Ea.x,-Ea.y,-Ea.z),av.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),O._frustum.setFromProjectionMatrix(av,ie.coordinateSystem,ie.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,te),s.clear();else{te===0&&(s.setRenderTarget(O.map),s.clear());const ie=O.getViewport(te);c.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),W.viewport(c)}i=O.getFrustum(te),P(M,A,Le,ne,B,this.type)}O.isPointLightShadow!==!0&&this.type===Ta&&b(O,A),O.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(U,I,H)};function b(T,M){const A=e.update(E);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,v.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qi(o.x,o.y,{format:Ts,type:tr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,A,m,E,null),v.uniforms.shadow_pass.value=T.mapPass.texture,v.uniforms.resolution.value.set(T.map.width,T.map.height),v.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,A,v,E,null)}function D(T,M,A,U){let I=null;const H=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)I=H;else if(I=A.isPointLight===!0?d:u,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const W=I.uuid,k=M.uuid;let K=h[W];K===void 0&&(K={},h[W]=K);let re=K[k];re===void 0&&(re=I.clone(),K[k]=re,M.addEventListener("dispose",N)),I=re}if(I.visible=M.visible,I.wireframe=M.wireframe,U===Ta?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:_[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=s.properties.get(I);W.light=A}return I}function P(T,M,A,U,I,H){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Ta)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const K=e.update(T),re=T.material;if(Array.isArray(re)){const ne=K.groups;for(let O=0,z=ne.length;O<z;O++){const Y=ne[O],X=re[Y.materialIndex];if(X&&X.visible){const B=D(T,X,U,H);T.onBeforeShadow(s,T,M,A,K,B,Y),s.renderBufferDirect(A,null,K,B,T,Y),T.onAfterShadow(s,T,M,A,K,B,Y)}}}else if(re.visible){const ne=D(T,re,U,H);T.onBeforeShadow(s,T,M,A,K,ne,null),s.renderBufferDirect(A,null,K,ne,T,null),T.onAfterShadow(s,T,M,A,K,ne,null)}}const k=T.children;for(let K=0,re=k.length;K<re;K++)P(k[K],M,A,U,I,H)}function N(T){T.target.removeEventListener("dispose",N);for(const A in h){const U=h[A],I=T.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function CA(s,e){function t(){let q=!1;const me=new rn;let Te=null;const Ie=new rn(0,0,0,0);return{setMask:function(ze){Te!==ze&&!q&&(s.colorMask(ze,ze,ze,ze),Te=ze)},setLocked:function(ze){q=ze},setClear:function(ze,Ge,dt,we,yt){yt===!0&&(ze*=we,Ge*=we,dt*=we),me.set(ze,Ge,dt,we),Ie.equals(me)===!1&&(s.clearColor(ze,Ge,dt,we),Ie.copy(me))},reset:function(){q=!1,Te=null,Ie.set(-1,0,0,0)}}}function i(){let q=!1,me=!1,Te=null,Ie=null,ze=null;return{setReversed:function(Ge){if(me!==Ge){const dt=e.get("EXT_clip_control");Ge?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),me=Ge;const we=ze;ze=null,this.setClear(we)}},getReversed:function(){return me},setTest:function(Ge){Ge?Se(s.DEPTH_TEST):V(s.DEPTH_TEST)},setMask:function(Ge){Te!==Ge&&!q&&(s.depthMask(Ge),Te=Ge)},setFunc:function(Ge){if(me&&(Ge=GS[Ge]),Ie!==Ge){switch(Ge){case Rd:s.depthFunc(s.NEVER);break;case Cd:s.depthFunc(s.ALWAYS);break;case Pd:s.depthFunc(s.LESS);break;case Na:s.depthFunc(s.LEQUAL);break;case Ld:s.depthFunc(s.EQUAL);break;case Nd:s.depthFunc(s.GEQUAL);break;case Id:s.depthFunc(s.GREATER);break;case Dd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=Ge}},setLocked:function(Ge){q=Ge},setClear:function(Ge){ze!==Ge&&(ze=Ge,me&&(Ge=1-Ge),s.clearDepth(Ge))},reset:function(){q=!1,Te=null,Ie=null,ze=null,me=!1}}}function o(){let q=!1,me=null,Te=null,Ie=null,ze=null,Ge=null,dt=null,we=null,yt=null;return{setTest:function(Qe){q||(Qe?Se(s.STENCIL_TEST):V(s.STENCIL_TEST))},setMask:function(Qe){me!==Qe&&!q&&(s.stencilMask(Qe),me=Qe)},setFunc:function(Qe,Ve,_t){(Te!==Qe||Ie!==Ve||ze!==_t)&&(s.stencilFunc(Qe,Ve,_t),Te=Qe,Ie=Ve,ze=_t)},setOp:function(Qe,Ve,_t){(Ge!==Qe||dt!==Ve||we!==_t)&&(s.stencilOp(Qe,Ve,_t),Ge=Qe,dt=Ve,we=_t)},setLocked:function(Qe){q=Qe},setClear:function(Qe){yt!==Qe&&(s.clearStencil(Qe),yt=Qe)},reset:function(){q=!1,me=null,Te=null,Ie=null,ze=null,Ge=null,dt=null,we=null,yt=null}}}const a=new t,c=new i,u=new o;let d={};const h=new WeakMap;let g={},_={},m={},v=new WeakMap,w=[],E=null,S=!1,y=null,b=null,D=null,P=null,N=null,T=null,M=null,A=new bt(0,0,0),U=0,I=!1,H=null,W=null,k=null,K=null,re=null;const ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=z>=2);let X=null,B={};const te=s.getParameter(s.SCISSOR_BOX),Le=s.getParameter(s.VIEWPORT),ie=new rn().fromArray(te),xe=new rn().fromArray(Le);function Ee(q,me,Te,Ie){const ze=new Uint8Array(4),Ge=s.createTexture();s.bindTexture(q,Ge),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<Te;dt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,ze):s.texImage2D(me+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ze);return Ge}const Re={};Re[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Se(s.DEPTH_TEST),c.setFunc(Na),Pt(!1),Qt(eg),Se(s.CULL_FACE),It(yo);function Se(q){g[q]!==!0&&(s.enable(q),g[q]=!0)}function V(q){g[q]!==!1&&(s.disable(q),g[q]=!1)}function $(q,me){return q===s.FRAMEBUFFER?m[s.DRAW_FRAMEBUFFER]===me&&m[s.READ_FRAMEBUFFER]===me?!1:(s.bindFramebuffer(s.FRAMEBUFFER,me),m[s.DRAW_FRAMEBUFFER]=me,m[s.READ_FRAMEBUFFER]=me,!0):m[q]===me?!1:(s.bindFramebuffer(q,me),m[q]=me,!0)}function Me(q){return q===s.FRAMEBUFFER&&(q=s.DRAW_FRAMEBUFFER),m[q]||null}function Ne(q,me){let Te=w,Ie=!1;if(q){Te=v.get(me),Te===void 0&&(Te=[],v.set(me,Te));const ze=q.textures;if(Te.length!==ze.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let Ge=0,dt=ze.length;Ge<dt;Ge++)Te[Ge]=s.COLOR_ATTACHMENT0+Ge;Te.length=ze.length,Ie=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(Te)}function ft(q){return E!==q?(s.useProgram(q),E=q,!0):!1}const mt={[xo]:s.FUNC_ADD,[uS]:s.FUNC_SUBTRACT,[fS]:s.FUNC_REVERSE_SUBTRACT};mt[dS]=s.MIN,mt[hS]=s.MAX;const zt={[pS]:s.ZERO,[mS]:s.ONE,[gS]:s.SRC_COLOR,[Rv]:s.SRC_ALPHA,[MS]:s.SRC_ALPHA_SATURATE,[yS]:s.DST_COLOR,[_S]:s.DST_ALPHA,[vS]:s.ONE_MINUS_SRC_COLOR,[Cv]:s.ONE_MINUS_SRC_ALPHA,[SS]:s.ONE_MINUS_DST_COLOR,[xS]:s.ONE_MINUS_DST_ALPHA,[wS]:s.CONSTANT_COLOR,[ES]:s.ONE_MINUS_CONSTANT_COLOR,[TS]:s.CONSTANT_ALPHA,[AS]:s.ONE_MINUS_CONSTANT_ALPHA};function It(q,me,Te,Ie,ze,Ge,dt,we,yt,Qe){if(q===yo){S===!0&&(V(s.BLEND),S=!1);return}if(S===!1&&(Se(s.BLEND),S=!0),q!==cS){if(q!==y||Qe!==I){if((b!==xo||N!==xo)&&(s.blendEquation(s.FUNC_ADD),b=xo,N=xo),Qe)switch(q){case ba:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tg:s.blendFunc(s.ONE,s.ONE);break;case ng:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ig:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",q);break}else switch(q){case ba:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tg:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ng:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ig:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",q);break}D=null,P=null,T=null,M=null,A.set(0,0,0),U=0,y=q,I=Qe}return}ze=ze||me,Ge=Ge||Te,dt=dt||Ie,(me!==b||ze!==N)&&(s.blendEquationSeparate(mt[me],mt[ze]),b=me,N=ze),(Te!==D||Ie!==P||Ge!==T||dt!==M)&&(s.blendFuncSeparate(zt[Te],zt[Ie],zt[Ge],zt[dt]),D=Te,P=Ie,T=Ge,M=dt),(we.equals(A)===!1||yt!==U)&&(s.blendColor(we.r,we.g,we.b,yt),A.copy(we),U=yt),y=q,I=!1}function sn(q,me){q.side===Ui?V(s.CULL_FACE):Se(s.CULL_FACE);let Te=q.side===qn;me&&(Te=!Te),Pt(Te),q.blending===ba&&q.transparent===!1?It(yo):It(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),c.setFunc(q.depthFunc),c.setTest(q.depthTest),c.setMask(q.depthWrite),a.setMask(q.colorWrite);const Ie=q.stencilWrite;u.setTest(Ie),Ie&&(u.setMask(q.stencilWriteMask),u.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),u.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Yt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):V(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(q){H!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),H=q)}function Qt(q){q!==oS?(Se(s.CULL_FACE),q!==W&&(q===eg?s.cullFace(s.BACK):q===aS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):V(s.CULL_FACE),W=q}function Ht(q){q!==k&&(O&&s.lineWidth(q),k=q)}function Yt(q,me,Te){q?(Se(s.POLYGON_OFFSET_FILL),(K!==me||re!==Te)&&(K=me,re=Te,c.getReversed()&&(me=-me,Te=-Te),s.polygonOffset(me,Te))):V(s.POLYGON_OFFSET_FILL)}function Xe(q){q?Se(s.SCISSOR_TEST):V(s.SCISSOR_TEST)}function ct(q){q===void 0&&(q=s.TEXTURE0+ne-1),X!==q&&(s.activeTexture(q),X=q)}function j(q,me,Te){Te===void 0&&(X===null?Te=s.TEXTURE0+ne-1:Te=X);let Ie=B[Te];Ie===void 0&&(Ie={type:void 0,texture:void 0},B[Te]=Ie),(Ie.type!==q||Ie.texture!==me)&&(X!==Te&&(s.activeTexture(Te),X=Te),s.bindTexture(q,me||Re[q]),Ie.type=q,Ie.texture=me)}function Et(){const q=B[X];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function He(){try{s.compressedTexImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function de(){try{s.texSubImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function _e(){try{s.texSubImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function F(){try{s.texStorage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function C(){try{s.texStorage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function ae(){try{s.texImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function ye(){try{s.texImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function ge(q){return _[q]!==void 0?_[q]:s.getParameter(q)}function Pe(q,me){_[q]!==me&&(s.pixelStorei(q,me),_[q]=me)}function Fe(q){ie.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ie.copy(q))}function he(q){xe.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),xe.copy(q))}function ve(q,me){let Te=h.get(me);Te===void 0&&(Te=new WeakMap,h.set(me,Te));let Ie=Te.get(q);Ie===void 0&&(Ie=s.getUniformBlockIndex(me,q.name),s.uniformBlockBinding(me,Ie,Ie),Te.set(q,Ie))}function De(q,me,Te){const ze=h.get(me).get(q);d[ze]!==Te&&(s.bindBufferBase(s.UNIFORM_BUFFER,ze,Te),d[ze]=Te)}function je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},_={},X=null,B={},m={},d={},v=new WeakMap,w=[],E=null,S=!1,y=null,b=null,D=null,P=null,N=null,T=null,M=null,A=new bt(0,0,0),U=0,I=!1,H=null,W=null,k=null,K=null,re=null,ie.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:Se,disable:V,bindFramebuffer:$,getBoundFramebuffer:Me,drawBuffers:Ne,useProgram:ft,setBlending:It,setMaterial:sn,setFlipSided:Pt,setCullFace:Qt,setLineWidth:Ht,setPolygonOffset:Yt,setScissorTest:Xe,activeTexture:ct,bindTexture:j,unbindTexture:Et,compressedTexImage2D:Mt,compressedTexImage3D:He,texImage2D:ae,texImage3D:ye,pixelStorei:Pe,getParameter:ge,updateUBOMapping:ve,uniformBlockBinding:De,texStorage2D:F,texStorage3D:C,texSubImage2D:de,texSubImage3D:_e,compressedTexSubImage2D:Ze,compressedTexSubImage3D:$e,scissor:Fe,viewport:he,reset:je}}function PA(s,e,t,i,o,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,g=new WeakMap,_=new Set;let m;const v=new WeakMap,w=new Set,E=new FinalizationRegistry(F=>w.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,C){return S?new OffscreenCanvas(F,C):Uc("canvas")}function b(F,C,ae){let ye=1;const ge=$e(F);if((ge.width>ae||ge.height>ae)&&(ye=ae/Math.max(ge.width,ge.height)),ye<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Pe=Math.floor(ye*ge.width),Fe=Math.floor(ye*ge.height);m===void 0&&(m=y(Pe,Fe));const he=C?y(Pe,Fe):m;return he.width=Pe,he.height=Fe,he.getContext("2d").drawImage(F,0,0,Pe,Fe),vt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Pe+"x"+Fe+")."),he}else return"data"in F&&vt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function D(F){return F.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function P(F){s.generateMipmap(F)}function N(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,C,ae,ye,ge,Pe=!1){if(F!==null){if(s[F]!==void 0)return s[F];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Fe;ye&&(Fe=e.get("EXT_texture_norm16"),Fe||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=C;if(C===s.RED&&(ae===s.FLOAT&&(he=s.R32F),ae===s.HALF_FLOAT&&(he=s.R16F),ae===s.UNSIGNED_BYTE&&(he=s.R8),ae===s.UNSIGNED_SHORT&&Fe&&(he=Fe.R16_EXT),ae===s.SHORT&&Fe&&(he=Fe.R16_SNORM_EXT)),C===s.RED_INTEGER&&(ae===s.UNSIGNED_BYTE&&(he=s.R8UI),ae===s.UNSIGNED_SHORT&&(he=s.R16UI),ae===s.UNSIGNED_INT&&(he=s.R32UI),ae===s.BYTE&&(he=s.R8I),ae===s.SHORT&&(he=s.R16I),ae===s.INT&&(he=s.R32I)),C===s.RG&&(ae===s.FLOAT&&(he=s.RG32F),ae===s.HALF_FLOAT&&(he=s.RG16F),ae===s.UNSIGNED_BYTE&&(he=s.RG8),ae===s.UNSIGNED_SHORT&&Fe&&(he=Fe.RG16_EXT),ae===s.SHORT&&Fe&&(he=Fe.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(ae===s.UNSIGNED_BYTE&&(he=s.RG8UI),ae===s.UNSIGNED_SHORT&&(he=s.RG16UI),ae===s.UNSIGNED_INT&&(he=s.RG32UI),ae===s.BYTE&&(he=s.RG8I),ae===s.SHORT&&(he=s.RG16I),ae===s.INT&&(he=s.RG32I)),C===s.RGB_INTEGER&&(ae===s.UNSIGNED_BYTE&&(he=s.RGB8UI),ae===s.UNSIGNED_SHORT&&(he=s.RGB16UI),ae===s.UNSIGNED_INT&&(he=s.RGB32UI),ae===s.BYTE&&(he=s.RGB8I),ae===s.SHORT&&(he=s.RGB16I),ae===s.INT&&(he=s.RGB32I)),C===s.RGBA_INTEGER&&(ae===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),ae===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),ae===s.UNSIGNED_INT&&(he=s.RGBA32UI),ae===s.BYTE&&(he=s.RGBA8I),ae===s.SHORT&&(he=s.RGBA16I),ae===s.INT&&(he=s.RGBA32I)),C===s.RGB&&(ae===s.UNSIGNED_SHORT&&Fe&&(he=Fe.RGB16_EXT),ae===s.SHORT&&Fe&&(he=Fe.RGB16_SNORM_EXT),ae===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),ae===s.UNSIGNED_INT_10F_11F_11F_REV&&(he=s.R11F_G11F_B10F)),C===s.RGBA){const ve=Pe?Dc:Dt.getTransfer(ge);ae===s.FLOAT&&(he=s.RGBA32F),ae===s.HALF_FLOAT&&(he=s.RGBA16F),ae===s.UNSIGNED_BYTE&&(he=ve===Xt?s.SRGB8_ALPHA8:s.RGBA8),ae===s.UNSIGNED_SHORT&&Fe&&(he=Fe.RGBA16_EXT),ae===s.SHORT&&Fe&&(he=Fe.RGBA16_SNORM_EXT),ae===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),ae===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function M(F,C){let ae;return F?C===null||C===er||C===Eo?ae=s.DEPTH24_STENCIL8:C===yi?ae=s.DEPTH32F_STENCIL8:C===Ia&&(ae=s.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===er||C===Eo?ae=s.DEPTH_COMPONENT24:C===yi?ae=s.DEPTH_COMPONENT32F:C===Ia&&(ae=s.DEPTH_COMPONENT16),ae}function A(F,C){return D(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==ni?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function U(F){const C=new WeakRef(F);i.get(F).__ref=C,w.add(C),E.register(F,C,C)}function I(F){const C=i.get(F).__ref;C!==void 0&&(w.delete(C),E.unregister(C))}function H(F){k(F.target)}function W(F){K(F.target)}function k(F){F.removeEventListener("dispose",H),I(F),ne(F),F.isVideoTexture&&g.delete(F),F.isHTMLTexture&&_.delete(F)}function K(F){F.removeEventListener("dispose",W),I(F),z(F)}function re(){for(const F of w){const C=F.deref();C!==void 0&&(C.isRenderTarget===!0?K(C):k(C))}w.clear(),_.clear()}function ne(F){const C=i.get(F);if(C.__webglInit===void 0)return;const ae=F.source,ye=v.get(ae);if(ye){const ge=ye[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(F),Object.keys(ye).length===0&&v.delete(ae)}i.remove(F)}function O(F){const C=i.get(F);s.deleteTexture(C.__webglTexture);const ae=F.source,ye=v.get(ae);delete ye[C.__cacheKey],c.memory.textures--}function z(F){const C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();const ae=F.depthTexture;if(ae&&ae.renderTarget===F&&k(ae),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Pe=0;Pe<C.__webglFramebuffer[ge].length;Pe++)s.deleteFramebuffer(C.__webglFramebuffer[ge][Pe]);else s.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)s.deleteFramebuffer(C.__webglFramebuffer[ge]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ye=F.textures;for(let ge=0,Pe=ye.length;ge<Pe;ge++){const Fe=i.get(ye[ge]);Fe.__webglTexture&&(s.deleteTexture(Fe.__webglTexture),c.memory.textures--),i.remove(ye[ge])}i.remove(F)}let Y=0;function X(){Y=0}function B(){return Y}function te(F){Y=F}function Le(){const F=Y;return F>=o.maxTextures&&vt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,F}function ie(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function xe(F,C){const ae=i.get(F);if(F.isVideoTexture&&_e(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ae.__version!==F.version){const ye=F.image;if(ye===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(ae,F,C);return}}else F.isExternalTexture&&(ae.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture,s.TEXTURE0+C)}function Ee(F,C){const ae=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ae.__version!==F.version){It(ae,F,C);return}else F.isExternalTexture&&(ae.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ae.__webglTexture,s.TEXTURE0+C)}function Re(F,C){const ae=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ae.__version!==F.version){It(ae,F,C);return}t.bindTexture(s.TEXTURE_3D,ae.__webglTexture,s.TEXTURE0+C)}function Se(F,C){const ae=i.get(F);if(F.version>0&&ae.__version!==F.version){sn(ae,F,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture,s.TEXTURE0+C)}const V={[Es]:s.REPEAT,[_r]:s.CLAMP_TO_EDGE,[Ud]:s.MIRRORED_REPEAT},$={[hn]:s.NEAREST,[Qf]:s.NEAREST_MIPMAP_NEAREST,[rg]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[CS]:s.LINEAR_MIPMAP_NEAREST,[wo]:s.LINEAR_MIPMAP_LINEAR},Me={[IS]:s.NEVER,[Xv]:s.ALWAYS,[DS]:s.LESS,[Vv]:s.LEQUAL,[US]:s.EQUAL,[Wv]:s.GEQUAL,[FS]:s.GREATER,[OS]:s.NOTEQUAL};function Ne(F,C){let ae=C.magFilter,ye=C.minFilter;if(C.type===yi&&C.format!==Mr&&C.format!==vr&&e.has("OES_texture_float_linear")===!1&&((ae!==hn||ye!==hn&&ye!==Qf)&&xr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ae=hn,ye=ye!==hn&&ye!==ni&&C.mipmaps.length>0?Qf:hn),s.texParameteri(F,s.TEXTURE_WRAP_S,V[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,V[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,V[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,$[ae]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,$[ye]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Me[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hn||C.minFilter!==rg&&C.minFilter!==wo||C.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ft(F,C){let ae=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",H),U(C));const ye=C.source;let ge=v.get(ye);ge===void 0&&(ge={},v.set(ye,ge));const Pe=ie(C);if(Pe!==F.__cacheKey){ge[Pe]===void 0&&(ge[Pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ae=!0),ge[Pe].usedTimes++;const Fe=ge[F.__cacheKey];Fe!==void 0&&(ge[F.__cacheKey].usedTimes--,Fe.usedTimes===0&&O(C)),F.__cacheKey=Pe,F.__webglTexture=ge[Pe].texture}return ae}function mt(F,C,ae){return Math.floor(Math.floor(F/ae)/C)}function zt(F,C,ae,ye){const Pe=F.updateRanges;if(Pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,ae,ye,C.data);else{Pe.sort((je,q)=>je.start-q.start);let Fe=0;for(let je=1;je<Pe.length;je++){const q=Pe[Fe],me=Pe[je],Te=q.start+q.count,Ie=mt(me.start,C.width,4),ze=mt(q.start,C.width,4);me.start<=Te+1&&Ie===ze&&mt(me.start+me.count-1,C.width,4)===Ie?q.count=Math.max(q.count,me.start+me.count-q.start):(++Fe,Pe[Fe]=me)}Pe.length=Fe+1;const he=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),De=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let je=0,q=Pe.length;je<q;je++){const me=Pe[je],Te=Math.floor(me.start/4),Ie=Math.ceil(me.count/4),ze=Te%C.width,Ge=Math.floor(Te/C.width),dt=Ie,we=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(s.TEXTURE_2D,0,ze,Ge,dt,we,ae,ye,C.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,he),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function It(F,C,ae){let ye=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ye=s.TEXTURE_3D);const ge=ft(F,C),Pe=C.source;t.bindTexture(ye,F.__webglTexture,s.TEXTURE0+ae);const Fe=i.get(Pe);if(Pe.version!==Fe.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ae),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const we=Dt.getPrimaries(Dt.workingColorSpace),yt=C.colorSpace===$r?null:Dt.getPrimaries(C.colorSpace),Qe=C.colorSpace===$r||we===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ve=b(C.image,!1,o.maxTextureSize);ve=Ze(C,ve);const De=a.convert(C.format,C.colorSpace),je=a.convert(C.type);let q=T(C.internalFormat,De,je,C.normalized,C.colorSpace,C.isVideoTexture);Ne(ye,C);let me;const Te=C.mipmaps,Ie=C.isVideoTexture!==!0,ze=Fe.__version===void 0||ge===!0,Ge=Pe.dataReady,dt=A(C,ve);if(C.isDepthTexture)q=M(C.format===vr,C.type),ze&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,q,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,q,ve.width,ve.height,0,De,je,null));else if(C.isDataTexture)if(Te.length>0){Ie&&ze&&t.texStorage2D(s.TEXTURE_2D,dt,q,Te[0].width,Te[0].height);for(let we=0,yt=Te.length;we<yt;we++)me=Te[we],Ie?Ge&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,De,je,me.data):t.texImage2D(s.TEXTURE_2D,we,q,me.width,me.height,0,De,je,me.data);C.generateMipmaps=!1}else Ie?(ze&&t.texStorage2D(s.TEXTURE_2D,dt,q,ve.width,ve.height),Ge&&zt(C,ve,De,je)):t.texImage2D(s.TEXTURE_2D,0,q,ve.width,ve.height,0,De,je,ve.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ie&&ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,q,Te[0].width,Te[0].height,ve.depth);for(let we=0,yt=Te.length;we<yt;we++)if(me=Te[we],C.format!==Ji)if(De!==null)if(Ie){if(Ge)if(C.layerUpdates.size>0){const Qe=zg(me.width,me.height,C.format,C.type);for(const Ve of C.layerUpdates){const _t=me.data.subarray(Ve*Qe/me.data.BYTES_PER_ELEMENT,(Ve+1)*Qe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,Ve,me.width,me.height,1,De,_t)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,ve.depth,De,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,we,q,me.width,me.height,ve.depth,0,me.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,ve.depth,De,je,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,we,q,me.width,me.height,ve.depth,0,De,je,me.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ie&&ze&&t.texStorage2D(s.TEXTURE_2D,dt,q,Te[0].width,Te[0].height);for(let we=0,yt=Te.length;we<yt;we++)me=Te[we],C.format!==Ji?De!==null?Ie?Ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,De,me.data):t.compressedTexImage2D(s.TEXTURE_2D,we,q,me.width,me.height,0,me.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ge&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,De,je,me.data):t.texImage2D(s.TEXTURE_2D,we,q,me.width,me.height,0,De,je,me.data)}else if(C.isDataArrayTexture)if(Ie){if(ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,q,ve.width,ve.height,ve.depth),Ge)if(C.layerUpdates.size>0){const we=zg(ve.width,ve.height,C.format,C.type);for(const yt of C.layerUpdates){const Qe=ve.data.subarray(yt*we/ve.data.BYTES_PER_ELEMENT,(yt+1)*we/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,yt,ve.width,ve.height,1,De,je,Qe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,De,je,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,q,ve.width,ve.height,ve.depth,0,De,je,ve.data);else if(C.isData3DTexture)Ie?(ze&&t.texStorage3D(s.TEXTURE_3D,dt,q,ve.width,ve.height,ve.depth),Ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,De,je,ve.data)):t.texImage3D(s.TEXTURE_3D,0,q,ve.width,ve.height,ve.depth,0,De,je,ve.data);else if(C.isFramebufferTexture){if(ze)if(Ie)t.texStorage2D(s.TEXTURE_2D,dt,q,ve.width,ve.height);else{let we=ve.width,yt=ve.height;for(let Qe=0;Qe<dt;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,q,we,yt,0,De,je,null),we>>=1,yt>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const we=s.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==we){we.appendChild(ve),_.add(C),we.onpaint=_t=>{const en=_t.changedElements;for(const Nn of _)en.includes(Nn.image)&&(Nn.needsUpdate=!0)},we.requestPaint();return}let yt;try{yt=we.getElementImageDefaultSize(ve)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;we.requestPaint();return}const Qe=Math.ceil(yt.width),Ve=Math.ceil(yt.height);if(Qe===0||Ve===0)return;(ze||F.__width!==Qe||F.__height!==Ve)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qe,Ve,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Qe,F.__height=Ve),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ve,{width:Qe,height:Ve}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ie&&ze){const we=$e(Te[0]);t.texStorage2D(s.TEXTURE_2D,dt,q,we.width,we.height)}for(let we=0,yt=Te.length;we<yt;we++)me=Te[we],Ie?Ge&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,De,je,me):t.texImage2D(s.TEXTURE_2D,we,q,De,je,me);C.generateMipmaps=!1}else if(Ie){if(ze){const we=$e(ve);t.texStorage2D(s.TEXTURE_2D,dt,q,we.width,we.height)}Ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,je,ve)}else t.texImage2D(s.TEXTURE_2D,0,q,De,je,ve);D(C)&&C.mipmapsAutoUpdate===!0&&P(ye),Fe.__version=Pe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function sn(F,C,ae){if(C.image.length!==6)return;const ye=ft(F,C),ge=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ae);const Pe=i.get(ge);if(ge.version!==Pe.__version||ye===!0){t.activeTexture(s.TEXTURE0+ae);const Fe=Dt.getPrimaries(Dt.workingColorSpace),he=C.colorSpace===$r?null:Dt.getPrimaries(C.colorSpace),ve=C.colorSpace===$r||Fe===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const De=C.isCompressedTexture||C.image[0].isCompressedTexture,je=C.image[0]&&C.image[0].isDataTexture,q=[];for(let Ve=0;Ve<6;Ve++)!De&&!je?q[Ve]=b(C.image[Ve],!0,o.maxCubemapSize):q[Ve]=je?C.image[Ve].image:C.image[Ve],q[Ve]=Ze(C,q[Ve]);const me=q[0],Te=a.convert(C.format,C.colorSpace),Ie=a.convert(C.type);let ze=T(C.internalFormat,Te,Ie,C.normalized,C.colorSpace);const Ge=C.isVideoTexture!==!0,dt=Pe.__version===void 0||ye===!0,we=ge.dataReady;let yt=A(C,me);Ne(s.TEXTURE_CUBE_MAP,C);let Qe;if(C.isDepthTexture){if(ze=M(C.format===vr,C.type),dt)if(Ge)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ze,me.width,me.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ze,me.width,me.height,0,Te,Ie,null)}else if(De){Ge&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ze,me.width,me.height);for(let Ve=0;Ve<6;Ve++){Qe=q[Ve].mipmaps;for(let _t=0;_t<Qe.length;_t++){const en=Qe[_t];C.format!==Ji?Te!==null?Ge?we&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t,0,0,en.width,en.height,Te,en.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t,ze,en.width,en.height,0,en.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t,0,0,en.width,en.height,Te,Ie,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t,ze,en.width,en.height,0,Te,Ie,en.data)}}}else{if(Qe=C.mipmaps,Ge&&dt){Qe.length>0&&yt++;const Ve=$e(q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ze,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(je){Ge?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,q[Ve].width,q[Ve].height,Te,Ie,q[Ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ze,q[Ve].width,q[Ve].height,0,Te,Ie,q[Ve].data);for(let _t=0;_t<Qe.length;_t++){const Nn=Qe[_t].image[Ve].image;Ge?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t+1,0,0,Nn.width,Nn.height,Te,Ie,Nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t+1,ze,Nn.width,Nn.height,0,Te,Ie,Nn.data)}}else{Ge?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Te,Ie,q[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ze,Te,Ie,q[Ve]);for(let _t=0;_t<Qe.length;_t++){const en=Qe[_t];Ge?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t+1,0,0,Te,Ie,en.image[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,_t+1,ze,Te,Ie,en.image[Ve])}}}D(C)&&C.mipmapsAutoUpdate===!0&&P(s.TEXTURE_CUBE_MAP),Pe.__version=ge.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Pt(F,C,ae,ye,ge,Pe){const Fe=a.convert(ae.format,ae.colorSpace),he=a.convert(ae.type),ve=T(ae.internalFormat,Fe,he,ae.normalized,ae.colorSpace),De=i.get(C),je=i.get(ae);if(je.__renderTarget=C,!De.__hasExternalTextures){const q=Math.max(1,C.width>>Pe),me=Math.max(1,C.height>>Pe);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Pe,ve,q,me,C.depth,0,Fe,he,null):t.texImage2D(ge,Pe,ve,q,me,0,Fe,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),de(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ge,je.__webglTexture,0,He(C)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,ge,je.__webglTexture,Pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(F,C,ae){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){const ye=C.depthTexture,ge=ye&&ye.isDepthTexture?ye.type:null,Pe=M(C.stencilBuffer,ge),Fe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;de(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He(C),Pe,C.width,C.height):ae?s.renderbufferStorageMultisample(s.RENDERBUFFER,He(C),Pe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,F)}else{const ye=C.textures;for(let ge=0;ge<ye.length;ge++){const Pe=ye[ge],Fe=a.convert(Pe.format,Pe.colorSpace),he=a.convert(Pe.type),ve=T(Pe.internalFormat,Fe,he,Pe.normalized,Pe.colorSpace);de(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He(C),ve,C.width,C.height):ae?s.renderbufferStorageMultisample(s.RENDERBUFFER,He(C),ve,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ve,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(F,C,ae){const ye=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=i.get(C.depthTexture);ge.__renderTarget=C;const Pe=ye?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Pe.width!==C.width||Pe.height!==C.height)&&(Pe.width=C.width,Pe.height=C.height,C.depthTexture.needsUpdate=!0),ye?Se(C.depthTexture,0):xe(C.depthTexture,0);const Fe=ge.__webglTexture,he=He(C),ve=ye?s.TEXTURE_CUBE_MAP_POSITIVE_X+ae:s.TEXTURE_2D,De=C.depthTexture.format===vr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Mr)de(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,ve,Fe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,De,ve,Fe,0);else if(C.depthTexture.format===vr)de(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,ve,Fe,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,De,ve,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(F){const C=i.get(F),ae=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const ye=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ye){const ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ye.removeEventListener("dispose",ge)};ye.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=ye}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(ae)for(let ye=0;ye<6;ye++)Ht(C.__webglFramebuffer[ye],F,ye);else F.texture.mipmaps.length>0?Ht(C.__webglFramebuffer[0],F,0):Ht(C.__webglFramebuffer,F,0);else if(ae){C.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ye]),C.__webglDepthbuffer[ye]===void 0)C.__webglDepthbuffer[ye]=s.createRenderbuffer(),Qt(C.__webglDepthbuffer[ye],F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Pe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Qt(C.__webglDepthbuffer,F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(F,C,ae){const ye=i.get(F);C!==void 0&&Pt(ye.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ae!==void 0&&Yt(F)}function ct(F){const C=F.texture,ae=i.get(F),ye=i.get(C);F.addEventListener("dispose",W),U(F);const ge=F.textures,Pe=F.isWebGLCubeRenderTarget===!0,Fe=ge.length>1;if(Fe||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=C.version,c.memory.textures++),Pe){ae.__webglFramebuffer=[];for(let he=0;he<6;he++)if(C.mipmaps.length>0){ae.__webglFramebuffer[he]=[];for(let ve=0;ve<C.mipmaps.length;ve++)ae.__webglFramebuffer[he][ve]=s.createFramebuffer()}else ae.__webglFramebuffer[he]=s.createFramebuffer()}else{if(C.mipmaps.length>0){ae.__webglFramebuffer=[];for(let he=0;he<C.mipmaps.length;he++)ae.__webglFramebuffer[he]=s.createFramebuffer()}else ae.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let he=0,ve=ge.length;he<ve;he++){const De=i.get(ge[he]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&de(F)===!1){ae.__webglMultisampledFramebuffer=s.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let he=0;he<ge.length;he++){const ve=ge[he];ae.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ae.__webglColorRenderbuffer[he]);const De=a.convert(ve.format,ve.colorSpace),je=a.convert(ve.type),q=T(ve.internalFormat,De,je,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),me=He(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,me,q,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,ae.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ae.__webglDepthRenderbuffer=s.createRenderbuffer(),Qt(ae.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,C);for(let he=0;he<6;he++)if(C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)Pt(ae.__webglFramebuffer[he][ve],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve);else Pt(ae.__webglFramebuffer[he],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);D(C)?P(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let he=0,ve=ge.length;he<ve;he++){const De=ge[he],je=i.get(De);let q=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,je.__webglTexture),Ne(q,De),Pt(ae.__webglFramebuffer,F,De,s.COLOR_ATTACHMENT0+he,q,0),D(De)&&P(q)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,ye.__webglTexture),Ne(he,C),C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)Pt(ae.__webglFramebuffer[ve],F,C,s.COLOR_ATTACHMENT0,he,ve);else Pt(ae.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,he,0);D(C)?P(he):C.mipmaps.length>0&&s.texParameteri(he,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Yt(F)}function j(F){const C=F.textures;for(let ae=0,ye=C.length;ae<ye;ae++){const ge=C[ae];if(D(ge)&&ge.mipmapsAutoUpdate===!0){const Pe=N(F),Fe=i.get(ge).__webglTexture;t.bindTexture(Pe,Fe),P(Pe),t.unbindTexture()}}}const Et=[];function Mt(F){if(F.samples>0){if(de(F)===!1){const C=F.textures,ae=F.width,ye=F.height;let ge=s.COLOR_BUFFER_BIT;const Pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=i.get(F),he=C.length>1;if(he)for(let De=0;De<C.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<C.length;De++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);const je=i.get(C[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,je,0)}s.blitFramebuffer(0,0,ae,ye,0,0,ae,ye,ge,s.NEAREST),d===!0&&(Et.length=0,Et.push(s.COLOR_ATTACHMENT0+De),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Et.push(Pe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<C.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);const je=i.get(C[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&d){const C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function He(F){return Math.min(o.maxSamples,F.samples)}function de(F){const C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _e(F){const C=c.render.frame;g.get(F)!==C&&(g.set(F,C),F.update())}function Ze(F,C){const ae=F.colorSpace,ye=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ae!==Ic&&ae!==$r&&(Dt.getTransfer(ae)===Xt?(ye!==Ji||ge!==fi)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",ae)),C}function $e(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=Le,this.resetTextureUnits=X,this.getTextureUnits=B,this.setTextureUnits=te,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=Se,this.rebindTextures=Xe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=de,this.dispose=re}function LA(s,e){function t(i,o=$r){let a;const c=Dt.getTransfer(o);if(i===fi)return s.UNSIGNED_BYTE;if(i===Sh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bv)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===zv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ov)return s.BYTE;if(i===kv)return s.SHORT;if(i===Ia)return s.UNSIGNED_SHORT;if(i===yh)return s.INT;if(i===er)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===tr)return s.HALF_FLOAT;if(i===Hv)return s.ALPHA;if(i===Gv)return s.RGB;if(i===Ji)return s.RGBA;if(i===Mr)return s.DEPTH_COMPONENT;if(i===vr)return s.DEPTH_STENCIL;if(i===wh)return s.RED;if(i===Eh)return s.RED_INTEGER;if(i===Ts)return s.RG;if(i===Th)return s.RG_INTEGER;if(i===Ah)return s.RGBA_INTEGER;if(i===Mc||i===wc||i===Ec||i===Tc)if(c===Xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Mc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Mc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fd||i===Od||i===kd||i===Bd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Od)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Pc||i===Xd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zd||i===Hd)return c===Xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vd)return a.COMPRESSED_R11_EAC;if(i===Wd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Pc)return a.COMPRESSED_RG11_EAC;if(i===Xd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qd||i===Yd||i===$d||i===jd||i===Kd||i===Zd||i===Jd||i===Qd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===qd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$d)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===ah||i===lh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===oh)return c===Xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===uh||i===Lc||i===fh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ch)return a.COMPRESSED_RED_RGTC1_EXT;if(i===uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const NA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IA=`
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

}`;class DA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new r_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new As({vertexShader:NA,fragmentShader:IA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UA extends Cs{constructor(e,t){super();const i=this;let o=null,a=1,c=null,u="local-floor",d=1,h=null,g=null,_=null,m=null,v=null,w=null;const E=typeof XRWebGLBinding<"u",S=new DA,y={},b=t.getContextAttributes();let D=null,P=null;const N=[],T=[],M=new xt;let A=null,U=null;const I=new ui;I.viewport=new rn;const H=new ui;H.viewport=new rn;const W=[I,H],k=new GM;let K=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let xe=N[ie];return xe===void 0&&(xe=new ld,N[ie]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ie){let xe=N[ie];return xe===void 0&&(xe=new ld,N[ie]=xe),xe.getGripSpace()},this.getHand=function(ie){let xe=N[ie];return xe===void 0&&(xe=new ld,N[ie]=xe),xe.getHandSpace()};function ne(ie){const xe=T.indexOf(ie.inputSource);if(xe===-1)return;const Ee=N[xe];Ee!==void 0&&(Ee.update(ie.inputSource,ie.frame,h||c),Ee.dispatchEvent({type:ie.type,data:ie.inputSource}))}function O(){o.removeEventListener("select",ne),o.removeEventListener("selectstart",ne),o.removeEventListener("selectend",ne),o.removeEventListener("squeeze",ne),o.removeEventListener("squeezestart",ne),o.removeEventListener("squeezeend",ne),o.removeEventListener("end",O),o.removeEventListener("inputsourceschange",z);for(let ie=0;ie<N.length;ie++){const xe=T[ie];xe!==null&&(T[ie]=null,N[ie].disconnect(xe))}K=null,re=null,S.reset();for(const ie in y)delete y[ie];if(e.setRenderTarget(D),v=null,m=null,_=null,o=null,P=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),U!==null){const ie=U.camera;ie.fov=U.fov,ie.zoom=U.zoom,ie.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){u=ie,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(o,t)),_},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(D=e.getRenderTarget(),o.addEventListener("select",ne),o.addEventListener("selectstart",ne),o.addEventListener("selectend",ne),o.addEventListener("squeeze",ne),o.addEventListener("squeezestart",ne),o.addEventListener("squeezeend",ne),o.addEventListener("end",O),o.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=b.stencil?vr:Mr,Re=b.stencil?Eo:er);const V={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};_=this.getBinding(),m=_.createProjectionLayer(V),o.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new Qi(m.textureWidth,m.textureHeight,{format:Ji,type:fi,depthTexture:new Ao(m.textureWidth,m.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const Ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),P=new Qi(v.framebufferWidth,v.framebufferHeight,{format:Ji,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(u),Le.setContext(o),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(ie){for(let xe=0;xe<ie.removed.length;xe++){const Ee=ie.removed[xe],Re=T.indexOf(Ee);Re>=0&&(T[Re]=null,N[Re].disconnect(Ee))}for(let xe=0;xe<ie.added.length;xe++){const Ee=ie.added[xe];let Re=T.indexOf(Ee);if(Re===-1){for(let V=0;V<N.length;V++)if(V>=T.length){T.push(Ee),Re=V;break}else if(T[V]===null){T[V]=Ee,Re=V;break}if(Re===-1)break}const Se=N[Re];Se&&Se.connect(Ee)}}function Y(ie,xe){xe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(xe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let xe=ie.near,Ee=ie.far;S.texture!==null&&(S.depthNear>0&&(xe=S.depthNear),S.depthFar>0&&(Ee=S.depthFar)),k.near=H.near=I.near=xe,k.far=H.far=I.far=Ee,(K!==k.near||re!==k.far)&&(o.updateRenderState({depthNear:k.near,depthFar:k.far}),K=k.near,re=k.far),k.layers.mask=ie.layers.mask|6,I.layers.mask=k.layers.mask&-5,H.layers.mask=k.layers.mask&-3;const Re=ie.parent,Se=k.cameras;Y(k,Re);for(let V=0;V<Se.length;V++)Y(Se[V],Re);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&ie.isPerspectiveCamera&&(U={camera:ie,fov:ie.fov,zoom:ie.zoom}),X(ie,k,Re)};function X(ie,xe,Ee){Ee===null?ie.matrix.copy(xe.matrixWorld):(ie.matrix.copy(Ee.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(xe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(xe.projectionMatrix),ie.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=To*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(m===null&&v===null))return d},this.setFoveation=function(ie){d=ie,m!==null&&(m.fixedFoveation=ie),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ie)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(k)},this.getCameraTexture=function(ie){return y[ie]};let B=null;function te(ie,xe){if(g=xe.getViewerPose(h||c),w=xe,g!==null){const Ee=g.views;v!==null&&(e.setRenderTargetFramebuffer(P,v.framebuffer),e.setRenderTarget(P));let Re=!1;Ee.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let Me=0;Me<Ee.length;Me++){const Ne=Ee[Me];let ft=null;if(v!==null)ft=v.getViewport(Ne);else{const zt=_.getViewSubImage(m,Ne);ft=zt.viewport,Me===0&&(e.setRenderTargetTextures(P,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(P))}let mt=W[Me];mt===void 0&&(mt=new ui,mt.layers.enable(Me),mt.viewport=new rn,W[Me]=mt),mt.matrix.fromArray(Ne.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ne.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ft.x,ft.y,ft.width,ft.height),Me===0&&(k.matrix.copy(mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(mt)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){_=i.getBinding();const Me=_.getDepthInformation(Ee[0]);Me&&Me.isValid&&Me.texture&&S.init(Me,o.renderState)}if(Se&&Se.includes("camera-access")&&E){e.state.unbindTexture(),_=i.getBinding();for(let Me=0;Me<Ee.length;Me++){const Ne=Ee[Me].camera;if(Ne){let ft=y[Ne];ft||(ft=new r_,y[Ne]=ft);const mt=_.getCameraImage(Ne);ft.sourceTexture=mt}}}}for(let Ee=0;Ee<N.length;Ee++){const Re=T[Ee],Se=N[Ee];Re!==null&&Se!==void 0&&Se.update(Re,xe,h||c)}B&&B(ie,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),w=null}const Le=new l_;Le.setAnimationLoop(te),this.setAnimationLoop=function(ie){B=ie},this.dispose=function(){}}}const FA=new jt,x_=new St;x_.set(-1,0,0,0,1,0,0,0,1);function OA(s,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function i(S,y){y.color.getRGB(S.fogColor.value,s_(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,b,D,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(S,y):y.isMeshLambertMaterial?(a(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(S,y),_(S,y)):y.isMeshPhongMaterial?(a(S,y),g(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(S,y),m(S,y),y.isMeshPhysicalMaterial&&v(S,y,P)):y.isMeshMatcapMaterial?(a(S,y),w(S,y)):y.isMeshDepthMaterial?a(S,y):y.isMeshDistanceMaterial?(a(S,y),E(S,y)):y.isMeshNormalMaterial?a(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&u(S,y)):y.isPointsMaterial?d(S,y,b,D):y.isSpriteMaterial?h(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===qn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===qn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const b=e.get(y),D=b.envMap,P=b.envMapRotation;D&&(S.envMap.value=D,S.envMapRotation.value.setFromMatrix4(FA.makeRotationFromEuler(P)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(x_),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function u(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,b,D){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*b,S.scale.value=D*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function m(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function v(S,y,b){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===qn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=b.texture,S.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const b=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(b.matrixWorld),S.nearDistance.value=b.shadow.camera.near,S.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function kA(s,e,t,i){let o={},a={};function c(b,D){const P=D.program;i.uniformBlockBinding(b,P,o[b.id])}function u(b,D){let P=o[b.id];P===void 0&&(w(b),P=d(b),o[b.id]=P,b.addEventListener("dispose",S));const N=D.program;i.updateUBOMapping(b,N);const T=e.render.frame;a[b.id]!==T&&(h(b),a[b.id]=T)}function d(b){const D=s.createBuffer(),P=b.__size,N=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,P,N),s.bindBuffer(s.UNIFORM_BUFFER,null),D}function h(b){const D=o[b.id],P=b.uniforms,N=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let T=0,M=P.length;T<M;T++){const A=P[T];if(Array.isArray(A))for(let U=0,I=A.length;U<I;U++)g(A[U],T,U,N);else g(A,T,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(b,D,P,N){if(m(b,D,P,N)===!0){const T=b.__offset,M=b.value;if(Array.isArray(M)){let A=0;for(let U=0;U<M.length;U++){const I=M[U],H=E(I,!0);_(I,b.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function _(b,D,P){typeof b=="number"||typeof b=="boolean"?D[P]=b:b.isMatrix3?(D[P]=b.elements[0],D[P+1]=b.elements[1],D[P+2]=b.elements[2],D[P+3]=0,D[P+4]=b.elements[3],D[P+5]=b.elements[4],D[P+6]=b.elements[5],D[P+7]=0,D[P+8]=b.elements[6],D[P+9]=b.elements[7],D[P+10]=b.elements[8],D[P+11]=0):ArrayBuffer.isView(b)?D.set(b.subarray(0,D.length-P),P):b.toArray(D,P)}function m(b,D,P,N){const T=b.value,M=D+"_"+P;if(Array.isArray(T)){N[M]===void 0&&(N[M]=[]);const A=N[M];let U=!1;for(let I=0;I<T.length;I++)v(T[I],A,I)===!0&&(U=!0);return U}return v(T,N,M)}function v(b,D,P){if(D[P]===void 0)return typeof b=="number"||typeof b=="boolean"?D[P]=b:ArrayBuffer.isView(b)?D[P]=b.slice():D[P]=b.clone(),!0;{const N=D[P];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return D[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function w(b){const D=b.uniforms;let P=0;const N=16;for(let M=0,A=D.length;M<A;M++){const U=Array.isArray(D[M])?D[M]:[D[M]];for(let I=0,H=U.length;I<H;I++){const W=U[I],k=Array.isArray(W.value)?W.value:[W.value],K=Array.isArray(D[M])||Array.isArray(W.value);let re=P;for(let O=0,z=k.length;O<z;O++){const Y=k[O],X=E(Y,K),B=P%N,te=B%X.boundary,Le=B+te;P+=te,Le!==0&&N-Le<X.storage&&(P+=N-Le),O===0&&(re=P),P+=X.storage}const ne=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ne((P-re)/Float32Array.BYTES_PER_ELEMENT),W.__offset=re}}const T=P%N;return T>0&&(P+=N-T),b.__size=P,b.__cache={},this}function E(b,D){const P={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(P.boundary=4,P.storage=4):b.isVector2?(P.boundary=8,P.storage=8):b.isVector3||b.isColor?(P.boundary=16,P.storage=12):b.isVector4?(P.boundary=16,P.storage=16):b.isMatrix3?(P.boundary=16,P.storage=48):b.isMatrix4?(P.boundary=16,P.storage=64):b.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(P.boundary=16,P.storage=b.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",b),D===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function S(b){const D=b.target;D.removeEventListener("dispose",S),s.deleteBuffer(o[D.id]),delete o[D.id],delete a[D.id]}function y(){for(const b in o)s.deleteBuffer(o[b]);o={},a={}}return{bind:c,update:u,dispose:y}}const BA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function zA(){return $i===null&&($i=new e_(BA,16,16,Ts,tr),$i.name="DFG_LUT",$i.minFilter=ni,$i.magFilter=ni,$i.wrapS=_r,$i.wrapT=_r,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class HA{constructor(e={}){const{canvas:t=zS(),context:i=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:v=fi}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=c;const E=v,S=new Set([Ah,Th,Eh]),y=new Set([fi,er,Ia,Eo,Sh,Mh]),b=new Uint32Array(4),D=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,T=null;const M=[],A=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let H=!1,W=null,k=null,K=null,re=null;this._outputColorSpace=mn;let ne=0,O=0,z=null,Y=-1,X=null;const B=new rn,te=new rn;let Le=null;const ie=new bt(0);let xe=0,Ee=t.width,Re=t.height,Se=1,V=null,$=null;const Me=new rn(0,0,Ee,Re),Ne=new rn(0,0,Ee,Re);let ft=!1;const mt=new Ua,zt=new Ih;let It=!1,sn=!1;const Pt=new jt,Qt=new se,Ht=new rn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function ct(){return z===null?Se:1}let j=i;function Et(L,Z){return t.getContext(L,Z)}let Mt,He,de,_e,Ze,$e,F,C,ae,ye,ge,Pe,Fe,he,ve,De,je,q,me,Te,Ie,ze,Ge;try{const L={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vh}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),j===null){const Z="webgl2";if(j=Et(Z,L),j===null)throw Et(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(L){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Bt("WebGLRenderer: "+L.message),L}function dt(){Mt=new WE(j),Mt.init(),Ie=new LA(j,Mt),He=new IE(j,Mt,e,Ie),de=new CA(j,Mt),He.reversedDepthBuffer&&m&&de.buffers.depth.setReversed(!0),k=j.createFramebuffer(),K=j.createFramebuffer(),re=j.createFramebuffer(),_e=new YE(j),Ze=new mA,$e=new PA(j,Mt,de,Ze,He,Ie,_e),F=new VE(I),C=new XM(j),ze=new LE(j,C),ae=new XE(j,C,_e,ze),ye=new jE(j,ae,C,ze,_e),q=new $E(j,He,$e),ve=new DE(Ze),ge=new pA(I,F,Mt,He,ze,ve),Pe=new OA(I,Ze),Fe=new vA,he=new wA(Mt),je=new PE(I,F,de,ye,w,d),De=new RA(I,ye,He),Ge=new kA(j,_e,He,de),me=new NE(j,Mt,_e),Te=new qE(j,Mt,_e),_e.programs=ge.programs,I.capabilities=He,I.extensions=Mt,I.properties=Ze,I.renderLists=Fe,I.shadowMap=De,I.state=de,I.info=_e}E!==fi&&(U=new ZE(E,t.width,t.height,u,o,a));const we=new UA(I,j);this.xr=we,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const L=Mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(L){L===void 0||L===Se||(Se=L,this.setSize(Ee,Re,!1))},this.getSize=function(L){return L.set(Ee,Re)},this.setSize=function(L,Z,ue=!0){if(we.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=L,Re=Z,t.width=Math.floor(L*Se),t.height=Math.floor(Z*Se),ue===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(Ee*Se,Re*Se).floor()},this.setDrawingBufferSize=function(L,Z,ue){Ee=L,Re=Z,Se=ue,t.width=Math.floor(L*ue),t.height=Math.floor(Z*ue),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(E===fi){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(Me)},this.setViewport=function(L,Z,ue,le){L.isVector4?Me.set(L.x,L.y,L.z,L.w):Me.set(L,Z,ue,le),de.viewport(B.copy(Me).multiplyScalar(ct()).round())},this.getScissor=function(L){return L.copy(Ne)},this.setScissor=function(L,Z,ue,le){L.isVector4?Ne.set(L.x,L.y,L.z,L.w):Ne.set(L,Z,ue,le),de.scissor(te.copy(Ne).multiplyScalar(ct()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(L){de.setScissorTest(ft=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ue=!0){let le=0;if(L){let oe=!1;if(z!==null){const Oe=z.texture.format;oe=S.has(Oe)}if(oe){const Oe=z.texture.type,et=y.has(Oe),ke=je.getClearColor(),We=je.getClearAlpha(),at=ke.r,ut=ke.g,wt=ke.b;et?(b[0]=at,b[1]=ut,b[2]=wt,b[3]=We,j.clearBufferuiv(j.COLOR,0,b)):(D[0]=at,D[1]=ut,D[2]=wt,D[3]=We,j.clearBufferiv(j.COLOR,0,D))}else le|=j.COLOR_BUFFER_BIT}Z&&(le|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(le|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&j.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),W=L},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),U!==null&&U.dispose(),je.dispose(),Fe.dispose(),he.dispose(),$e.dispose(),Ze.dispose(),F.dispose(),ye.dispose(),ae.dispose(),ze.dispose(),Ge.dispose(),ge.dispose(),we.dispose(),we.removeEventListener("sessionstart",Oa),we.removeEventListener("sessionend",Oi),ki.stop()};function yt(L){L.preventDefault(),ag("WebGLRenderer: Context Lost."),H=!0}function Qe(){ag("WebGLRenderer: Context Restored."),H=!1;const L=_e.autoReset,Z=De.enabled,ue=De.autoUpdate,le=De.needsUpdate,oe=De.type;dt(),_e.autoReset=L,De.enabled=Z,De.autoUpdate=ue,De.needsUpdate=le,De.type=oe}function Ve(L){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){const Z=L.target;Z.removeEventListener("dispose",_t),en(Z)}function en(L){Nn(L),Ze.remove(L)}function Nn(L){const Z=Ze.get(L).programs;Z!==void 0&&(Z.forEach(function(ue){ge.releaseProgram(ue)}),(L.isShaderMaterial||L.isNodeMaterial)&&ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ue,le,oe,Oe){Z===null&&(Z=Yt);const et=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,ke=Oo(L,Z,ue,le,oe);de.setMaterial(le,et);let We=ue.index,at=1;if(le.wireframe===!0){if(We=ae.getWireframeAttribute(ue),We===void 0)return;at=2}const ut=ue.drawRange,wt=ue.attributes.position;let it=ut.start*at,Tt=(ut.start+ut.count)*at;Oe!==null&&(it=Math.max(it,Oe.start*at),Tt=Math.min(Tt,(Oe.start+Oe.count)*at)),We!==null?(it=Math.max(it,0),Tt=Math.min(Tt,We.count)):wt!=null&&(it=Math.max(it,0),Tt=Math.min(Tt,wt.count));const Zt=Tt-it;if(Zt<0||Zt===1/0)return;ze.setup(oe,le,ke,ue,We);let Vt,Gt=me;if(We!==null&&(Vt=C.get(We),Gt=Te,Gt.setIndex(Vt)),oe.isMesh)le.wireframe===!0?(de.setLineWidth(le.wireframeLinewidth*ct()),Gt.setMode(j.LINES)):Gt.setMode(j.TRIANGLES);else if(oe.isLine){let un=le.linewidth;un===void 0&&(un=1),de.setLineWidth(un*ct()),oe.isLineSegments?Gt.setMode(j.LINES):oe.isLineLoop?Gt.setMode(j.LINE_LOOP):Gt.setMode(j.LINE_STRIP)}else oe.isPoints?Gt.setMode(j.POINTS):oe.isSprite&&Gt.setMode(j.TRIANGLES);if(oe.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const un=oe._multiDrawStarts,tt=oe._multiDrawCounts,_n=oe._multiDrawCount,st=We?C.get(We).bytesPerElement:1,Bi=Ze.get(le).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)Bi.setValue(j,"_gl_DrawID",xn),Gt.render(un[xn]/st,tt[xn])}else if(oe.isInstancedMesh)Gt.renderInstances(it,Zt,oe.count);else if(ue.isInstancedBufferGeometry){const un=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,tt=Math.min(ue.instanceCount,un);Gt.renderInstances(it,Zt,tt)}else Gt.render(it,Zt)};function Ns(L,Z,ue,le){W!==null&&L.isNodeMaterial&&W.setObject(le,L),It===!0&&ve.setState(L,ue,!1),L.transparent===!0&&L.side===Ui&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,ts(L,Z,le),L.side=Ms,L.needsUpdate=!0,ts(L,Z,le),L.side=Ui):ts(L,Z,le)}this.compile=function(L,Z,ue=null){ue===null&&(ue=L),W!==null&&W.renderStart(L,Z,ue),T=he.get(ue),T.init(Z),A.push(T),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(T.pushLight(oe),oe.castShadow&&T.pushShadow(oe))}),L!==ue&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(T.pushLight(oe),oe.castShadow&&T.pushShadow(oe))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),sn=this.localClippingEnabled,It=ve.init(this.clippingPlanes,sn),It===!0&&ve.setGlobalState(this.clippingPlanes,Z),W!==null&&De.render(T.state.shadowsArray,ue,Z);const le=new Set;return L.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Oe=oe.material;if(Oe)if(Array.isArray(Oe))for(let et=0;et<Oe.length;et++){const ke=Oe[et];Ns(ke,ue,Z,oe),le.add(ke)}else Ns(Oe,ue,Z,oe),le.add(Oe)}),T=A.pop(),W!==null&&W.renderEnd(),le},this.compileAsync=function(L,Z,ue=null){const le=this.compile(L,Z,ue);return new Promise(oe=>{function Oe(){if(le.forEach(function(et){const We=Ze.get(et).currentProgram;(We===void 0||We.isReady())&&le.delete(et)}),le.size===0){oe(L);return}setTimeout(Oe,10)}Mt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Io=null;function Wc(L){Io&&Io(L)}function Oa(){ki.stop()}function Oi(){ki.start()}const ki=new l_;ki.setAnimationLoop(Wc),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(L){Io=L,we.setAnimationLoop(L),L===null?ki.stop():ki.start()},we.addEventListener("sessionstart",Oa),we.addEventListener("sessionend",Oi),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;W!==null&&W.renderStart(L,Z);const ue=we.enabled===!0&&we.isPresenting===!0,le=U!==null&&(z===null||ue)&&U.begin(I,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Z),Z=we.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,Z,z),T=he.get(L,A.length),T.init(Z),T.state.textureUnits=$e.getTextureUnits(),A.push(T),Pt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?zt.setFromArrayCamera(Z):mt.setFromProjectionMatrix(Pt,Fi,Z.reversedDepth),sn=this.localClippingEnabled,It=ve.init(this.clippingPlanes,sn),N=Fe.get(L,M.length),N.init(),M.push(N),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const et=I.xr.getDepthSensingMesh();et!==null&&Is(et,Z,-1/0,I.sortObjects)}Is(L,Z,0,I.sortObjects),N.finish(),W!==null&&W.updateLights(T.state.lightsArray),I.sortObjects===!0&&N.sort(V,$),Xe=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Xe&&je.addToRenderList(N,L),this.info.autoReset===!0&&this.info.reset(),It===!0&&ve.beginShadows();const oe=T.state.shadowsArray;if(De.render(oe,L,Z),It===!0&&ve.endShadows(),(le&&U.hasRenderPass())===!1){const et=N.opaque,ke=N.transmissive;if(T.setupLights(),Z.isArrayCamera){const We=Z.cameras;if(ke.length>0)for(let at=0,ut=We.length;at<ut;at++){const wt=We[at];Do(et,ke,L,wt)}Xe&&je.render(L);for(let at=0,ut=We.length;at<ut;at++){const wt=We[at];ka(N,L,wt,wt.viewport)}}else ke.length>0&&Do(et,ke,L,Z),Xe&&je.render(L),ka(N,L,Z)}z!==null&&O===0&&($e.updateMultisampleRenderTarget(z),$e.updateRenderTargetMipmap(z)),le&&U.end(I),L.isScene===!0&&L.onAfterRender(I,L,Z),ze.resetDefaultState(),Y=-1,X=null,A.pop(),A.length>0?(T=A[A.length-1],$e.setTextureUnits(T.state.textureUnits),It===!0&&ve.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?N=M[M.length-1]:N=null,W!==null&&W.renderEnd()};function Is(L,Z,ue,le){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){const et=Z.isArrayCamera?zt:mt;if(!L.frustumCulled||L.intersectsFrustum(et)){le&&Ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Pt);const ke=ye.update(L),We=L.material;We.visible&&N.push(L,ke,We,ue,Ht.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){const et=Z.isArrayCamera?zt:mt;if(!L.frustumCulled||L.intersectsFrustum(et)){const ke=ye.update(L),We=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ht.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ht.copy(ke.boundingSphere.center)),Ht.applyMatrix4(L.matrixWorld).applyMatrix4(Pt)),Array.isArray(We)){const at=ke.groups;for(let ut=0,wt=at.length;ut<wt;ut++){const it=at[ut],Tt=We[it.materialIndex];Tt&&Tt.visible&&N.push(L,ke,Tt,ue,Ht.z,it,Z)}}else We.visible&&N.push(L,ke,We,ue,Ht.z,null,Z)}}}const Oe=L.children;for(let et=0,ke=Oe.length;et<ke;et++)Is(Oe[et],Z,ue,le)}function ka(L,Z,ue,le){const{opaque:oe,transmissive:Oe,transparent:et}=L;T.setupLightsView(ue),It===!0&&ve.setGlobalState(I.clippingPlanes,ue),le&&de.viewport(B.copy(le)),oe.length>0&&es(oe,Z,ue),Oe.length>0&&es(Oe,Z,ue),et.length>0&&es(et,Z,ue),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Do(L,Z,ue,le){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[le.id]===void 0){const it=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[le.id]=new Qi(1,1,{generateMipmaps:!0,type:it?tr:fi,minFilter:wo,samples:Math.max(4,He.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Oe=T.state.transmissionRenderTarget[le.id],et=le.viewport||B;Oe.setSize(et.z*I.transmissionResolutionScale,et.w*I.transmissionResolutionScale);const ke=I.getRenderTarget(),We=I.getActiveCubeFace(),at=I.getActiveMipmapLevel();I.setRenderTarget(Oe),I.getClearColor(ie),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),Xe&&je.render(ue);const ut=I.toneMapping;I.toneMapping=yr;const wt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),T.setupLightsView(le),It===!0&&ve.setGlobalState(I.clippingPlanes,le),es(L,ue,le),$e.updateMultisampleRenderTarget(Oe),$e.updateRenderTargetMipmap(Oe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Tt=0,Zt=Z.length;Tt<Zt;Tt++){const Vt=Z[Tt],{object:Gt,geometry:un,material:tt,group:_n}=Vt;if(tt.side===Ui&&Gt.layers.test(le.layers)){const st=tt.side;tt.side=qn,tt.needsUpdate=!0,Uo(Gt,ue,le,un,tt,_n),tt.side=st,tt.needsUpdate=!0,it=!0}}it===!0&&($e.updateMultisampleRenderTarget(Oe),$e.updateRenderTargetMipmap(Oe))}I.setRenderTarget(ke,We,at),I.setClearColor(ie,xe),wt!==void 0&&(le.viewport=wt),I.toneMapping=ut}function es(L,Z,ue){const le=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,Oe=L.length;oe<Oe;oe++){const et=L[oe],{object:ke,geometry:We,group:at}=et;let ut=et.material;ut.allowOverride===!0&&le!==null&&(ut=le),ke.layers.test(ue.layers)&&Uo(ke,Z,ue,We,ut,at)}}function Uo(L,Z,ue,le,oe,Oe){W!==null&&oe.isNodeMaterial&&W.setObject(L,oe),L.onBeforeRender(I,Z,ue,le,oe,Oe),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(I,Z,ue,le,L,Oe),oe.transparent===!0&&oe.side===Ui&&oe.forceSinglePass===!1?(oe.side=qn,oe.needsUpdate=!0,I.renderBufferDirect(ue,Z,le,oe,L,Oe),oe.side=Ms,oe.needsUpdate=!0,I.renderBufferDirect(ue,Z,le,oe,L,Oe),oe.side=Ui):I.renderBufferDirect(ue,Z,le,oe,L,Oe),L.onAfterRender(I,Z,ue,le,oe,Oe)}function Fo(L){let Z=0;for(const ue of L)ue.texture!==null&&Z++;return Z}function ts(L,Z,ue){Z.isScene!==!0&&(Z=Yt);const le=Ze.get(L),oe=T.state.lights,Oe=T.state.shadowsArray,et=oe.state.version,ke=ge.getParameters(L,oe.state,Oe,Z,ue,T.state.lightProbeGridArray),We=ge.getProgramCacheKey(ke);let at=le.programs;le.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,le.fog=Z.fog;const ut=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;le.envMap=F.get(L.envMap||le.environment,ut),le.envMapRotation=le.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",_t),at=new Map,le.programs=at,le.programVariants=new Map);let wt=at.get(We);if(wt!==void 0){if(le.currentProgram===wt&&le.lightsStateVersion===et)return Ba(L,ke),wt}else ke.uniforms=ge.getUniforms(L),W!==null&&L.isNodeMaterial&&W.build(L,ue,ke),L.onBeforeCompile(ke,I),wt=ge.acquireProgram(ke,We),at.set(We,wt),le.uniforms=ke.uniforms;const it=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(it.clippingPlanes=ve.uniform),Ba(L,ke),le.needsLights=Ds(L),le.lightsStateVersion=et,le.needsLights&&(it.ambientLightColor.value=oe.state.ambient,it.sunLights.value=oe.state.sun,it.sunLightShadows.value=oe.state.sunShadow,it.directionalLights.value=oe.state.directional,it.directionalLightShadows.value=oe.state.directionalShadow,it.spotLights.value=oe.state.spot,it.spotLightShadows.value=oe.state.spotShadow,it.rectAreaLights.value=oe.state.rectArea,it.ltc_1.value=oe.state.rectAreaLTC1,it.ltc_2.value=oe.state.rectAreaLTC2,it.pointLights.value=oe.state.point,it.pointLightShadows.value=oe.state.pointShadow,it.hemisphereLights.value=oe.state.hemi,it.sunShadowMatrix.value=oe.state.sunShadowMatrix,it.sunShadowCascade.value=oe.state.sunShadowCascade,it.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,it.spotLightMatrix.value=oe.state.spotLightMatrix,it.spotLightMap.value=oe.state.spotLightMap,it.pointShadowMatrix.value=oe.state.pointShadowMatrix),le.numLightProbeGrids=Fo(T.state.lightProbeGridArray),le.currentProgram=wt,le.uniformsList=null,wt}function Xc(L,Z,ue,le,oe){const Oe=Ze.get(L),et=Oe.currentProgram.id+","+le+","+oe;let ke=Oe.programVariants.get(et);return ke===void 0?(ke=ts(L,Z,ue),Oe.programVariants.set(et,ke)):(Oe.currentProgram=ke,Oe.uniformsList=null,Oe.outputColorSpace=le,Oe.toneMapping=oe),ke}function on(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=Ac.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Ba(L,Z){const ue=Ze.get(L);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function Oo(L,Z,ue,le,oe){Z.isScene!==!0&&(Z=Yt),$e.resetTextureUnits();const Oe=Z.fog,et=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Z.environment:null,ke=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Dt.workingColorSpace,We=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,at=F.get(le.envMap||et,We),ut=le.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,wt=!!ue.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),it=!!ue.morphAttributes.position,Tt=!!ue.morphAttributes.normal,Zt=!!ue.morphAttributes.color;let Vt=yr;le.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=I.toneMapping);const Gt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,un=Gt!==void 0?Gt.length:0,tt=Ze.get(le),_n=T.state.lights;if(It===!0&&(sn===!0||L!==X)){const Ut=L===X&&le.id===Y;ve.setState(le,L,Ut)}let st=!1,Bi=!1;le.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==_n.state.version||oe.isBatchedMesh&&tt.batching===!1||!oe.isBatchedMesh&&tt.batching===!0||oe.isBatchedMesh&&tt.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&tt.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&tt.instancing===!1||!oe.isInstancedMesh&&tt.instancing===!0||oe.isSkinnedMesh&&tt.skinning===!1||!oe.isSkinnedMesh&&tt.skinning===!0||oe.isInstancedMesh&&tt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&tt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&tt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&tt.instancingMorph===!1&&oe.morphTexture!==null||tt.envMap!==at||le.fog===!0&&tt.fog!==Oe||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==ve.numPlanes||tt.numIntersection!==ve.numIntersection)||tt.vertexAlphas!==ut||tt.vertexTangents!==wt||tt.morphTargets!==it||tt.morphNormals!==Tt||tt.morphColors!==Zt||tt.morphTargetsCount!==un||tt.numLightProbeGrids!==Fo(T.state.lightProbeGridArray)?st=!0:(tt.outputColorSpace!==ke||tt.toneMapping!==Vt)&&(Bi=!0):(st=!0,tt.__version=le.version);let xn=tt.currentProgram;(st===!0||Bi===!0)&&(xn=Bi===!0?Xc(le,Z,oe,ke,Vt):ts(le,Z,oe),W&&le.isNodeMaterial&&W.onUpdateProgram(le,xn,tt));let Er=!1,Si=!1,zi=!1;const Lt=xn.getUniforms(),fn=tt.uniforms;if(de.useProgram(xn.program)&&(Er=!0,Si=!0,zi=!0),le.id!==Y&&(Y=le.id,Si=!0),Er||X!==L){de.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Lt.setValue(j,"projectionMatrix",L.projectionMatrix),Lt.setValue(j,"viewMatrix",L.matrixWorldInverse);const $t=Lt.map.cameraPosition;$t!==void 0&&$t.setValue(j,Qt.setFromMatrixPosition(L.matrixWorld)),He.logarithmicDepthBuffer&&Lt.setValue(j,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Lt.setValue(j,"isOrthographic",L.isOrthographicCamera===!0),X!==L&&(X=L,Si=!0,zi=!0)}if(tt.needsLights&&(_n.state.sunShadowMap.length>0&&Lt.setValue(j,"sunShadowMap",_n.state.sunShadowMap,$e),_n.state.directionalShadowMap.length>0&&Lt.setValue(j,"directionalShadowMap",_n.state.directionalShadowMap,$e),_n.state.spotShadowMap.length>0&&Lt.setValue(j,"spotShadowMap",_n.state.spotShadowMap,$e),_n.state.pointShadowMap.length>0&&Lt.setValue(j,"pointShadowMap",_n.state.pointShadowMap,$e)),oe.isSkinnedMesh){Lt.setOptional(j,oe,"bindMatrix"),Lt.setOptional(j,oe,"bindMatrixInverse");const Ut=oe.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Lt.setValue(j,"boneTexture",Ut.boneTexture,$e))}oe.isBatchedMesh&&(Lt.setOptional(j,oe,"batchingTexture"),Lt.setValue(j,"batchingTexture",oe._matricesTexture,$e),Lt.setOptional(j,oe,"batchingIdTexture"),Lt.setValue(j,"batchingIdTexture",oe._indirectTexture,$e),Lt.setOptional(j,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Lt.setValue(j,"batchingColorTexture",oe._colorsTexture,$e));const In=ue.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&q.update(oe,ue,xn),(Si||tt.receiveShadow!==oe.receiveShadow)&&(tt.receiveShadow=oe.receiveShadow,Lt.setValue(j,"receiveShadow",oe.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Z.environment!==null&&(fn.envMapIntensity.value=Z.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=zA()),Si){if(Lt.setValue(j,"toneMappingExposure",I.toneMappingExposure),tt.needsLights&&za(fn,zi),Oe&&le.fog===!0&&Pe.refreshFogUniforms(fn,Oe),Pe.refreshMaterialUniforms(fn,le,Se,Re,T.state.transmissionRenderTarget[L.id]),tt.needsLights&&tt.numLightProbeGrids>0){const Ut=P;let $t=0;for(const yn of T.state.lightProbeGridArray)yn.texture!==null&&(Ut.textures[$t]=yn.texture,Ut.min[$t]=yn.boundingBox.min,Ut.max[$t]=yn.boundingBox.max,Ut.resolution[$t]=yn.resolution,Ut.intensity[$t]=yn.intensity,$t++);for(const yn in Ut)Ut[yn].length=$t;fn.probesSH.value=Ut.textures,fn.probesMin.value=Ut.min,fn.probesMax.value=Ut.max,fn.probesResolution.value=Ut.resolution,fn.probesIntensity.value=Ut.intensity}Ac.upload(j,on(tt),fn,$e)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ac.upload(j,on(tt),fn,$e),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Lt.setValue(j,"center",oe.center),Lt.setValue(j,"modelViewMatrix",oe.modelViewMatrix),Lt.setValue(j,"normalMatrix",oe.normalMatrix),Lt.setValue(j,"modelMatrix",oe.matrixWorld),le.uniformsGroups!==void 0){const Ut=le.uniformsGroups;for(let $t=0,yn=Ut.length;$t<yn;$t++){const Tr=Ut[$t];Ge.update(Tr,xn),Ge.bind(Tr,xn)}}return xn}function za(L,Z){L.ambientLightColor.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Ds(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,Z,ue){const le=Ze.get(L);le.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ze.get(L.texture).__webglTexture=Z,Ze.get(L.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ue,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){const ue=Ze.get(L);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ue=0){z=L,ne=Z,O=ue;let le=null,oe=!1,Oe=!1;if(L){const ke=Ze.get(L);if(ke.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(j.FRAMEBUFFER,ke.__webglFramebuffer),B.copy(L.viewport),te.copy(L.scissor),Le=L.scissorTest,de.viewport(B),de.scissor(te),de.setScissorTest(Le),Y=-1;return}else if(ke.__webglFramebuffer===void 0)$e.setupRenderTarget(L);else if(ke.__hasExternalTextures)$e.rebindTextures(L,Ze.get(L.texture).__webglTexture,Ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ut=L.depthTexture;if(ke.__boundDepthTexture!==ut){if(ut!==null&&Ze.has(ut)&&(L.width!==ut.image.width||L.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(L)}}const We=L.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);const at=Ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(at[Z])?le=at[Z][ue]:le=at[Z],oe=!0):L.samples>0&&$e.useMultisampledRTT(L)===!1?le=Ze.get(L).__webglMultisampledFramebuffer:Array.isArray(at)?le=at[ue]:le=at,B.copy(L.viewport),te.copy(L.scissor),Le=L.scissorTest}else B.copy(Me).multiplyScalar(Se).round(),te.copy(Ne).multiplyScalar(Se).round(),Le=ft;if(ue!==0&&(le=k),de.bindFramebuffer(j.FRAMEBUFFER,le)&&de.drawBuffers(L,le),de.viewport(B),de.scissor(te),de.setScissorTest(Le),oe){const ke=Ze.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ke.__webglTexture,ue)}else if(Oe){const ke=Z;for(let We=0;We<L.textures.length;We++){const at=Ze.get(L.textures[We]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+We,at.__webglTexture,ue,ke)}}else if(L!==null&&ue!==0){const ke=Ze.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ke.__webglTexture,ue)}Y=-1};function Ha(L){const Z=Ze.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=He.textureFormatReadable(L.format),Z.__typeReadable=He.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,ue,le,oe,Oe,et,ke=0){if(!(L&&L.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(We=We[et]),Array.isArray(We)&&(We=We[0]),We){const at=de.getBoundFramebuffer(j.READ_FRAMEBUFFER);de.bindFramebuffer(j.READ_FRAMEBUFFER,We);try{const ut=L.textures[ke],wt=ut.format,it=ut.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ke);const Tt=Ha(ut);if(Tt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-le&&ue>=0&&ue<=L.height-oe&&j.readPixels(Z,ue,le,oe,Ie.convert(wt),Ie.convert(it),Oe)}finally{de.bindFramebuffer(j.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ue,le,oe,Oe,et,ke=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(We=We[et]),Array.isArray(We)&&(We=We[0]),We)if(Z>=0&&Z<=L.width-le&&ue>=0&&ue<=L.height-oe){const at=de.getBoundFramebuffer(j.READ_FRAMEBUFFER);de.bindFramebuffer(j.READ_FRAMEBUFFER,We);const ut=L.textures[ke],wt=ut.format,it=ut.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ke);const Tt=Ha(ut);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Zt),j.bufferData(j.PIXEL_PACK_BUFFER,Oe.byteLength,j.STREAM_READ),j.readPixels(Z,ue,le,oe,Ie.convert(wt),Ie.convert(it),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(j.READ_FRAMEBUFFER,at);const Vt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await HS(j,Vt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Zt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Oe),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Zt),j.deleteSync(Vt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ue=0){const le=Math.pow(2,-ue),oe=Math.floor(L.image.width*le),Oe=Math.floor(L.image.height*le),et=Z!==null?Z.x:0,ke=Z!==null?Z.y:0;$e.setTexture2D(L,0),de.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,ue,0,0,et,ke,oe,Oe),de.unbindTexture()},this.copyTextureToTexture=function(L,Z,ue=null,le=null,oe=0,Oe=0){let et,ke,We,at,ut,wt,it,Tt,Zt;const Vt=L.isCompressedTexture?L.mipmaps[Oe]:L.image;if(ue!==null)et=ue.max.x-ue.min.x,ke=ue.max.y-ue.min.y,We=ue.isBox3?ue.max.z-ue.min.z:1,at=ue.min.x,ut=ue.min.y,wt=ue.isBox3?ue.min.z:0;else{const Lt=Math.pow(2,-oe);et=Math.floor(L.width*Lt),ke=Math.floor(L.height*Lt),L.isDataArrayTexture?We=Vt.depth:L.isData3DTexture?We=Math.floor(Vt.depth*Lt):We=1,at=0,ut=0,wt=0}le!==null?(it=le.x,Tt=le.y,Zt=le.z):(it=0,Tt=0,Zt=0);const Gt=Ie.convert(Z.format),un=Ie.convert(Z.type);let tt;Z.isData3DTexture?($e.setTexture3D(Z,0),tt=j.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?($e.setTexture2DArray(Z,0),tt=j.TEXTURE_2D_ARRAY):($e.setTexture2D(Z,0),tt=j.TEXTURE_2D),de.activeTexture(j.TEXTURE0),de.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Z.flipY),de.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),de.pixelStorei(j.UNPACK_ALIGNMENT,Z.unpackAlignment);const _n=de.getParameter(j.UNPACK_ROW_LENGTH),st=de.getParameter(j.UNPACK_IMAGE_HEIGHT),Bi=de.getParameter(j.UNPACK_SKIP_PIXELS),xn=de.getParameter(j.UNPACK_SKIP_ROWS),Er=de.getParameter(j.UNPACK_SKIP_IMAGES);de.pixelStorei(j.UNPACK_ROW_LENGTH,Vt.width),de.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Vt.height),de.pixelStorei(j.UNPACK_SKIP_PIXELS,at),de.pixelStorei(j.UNPACK_SKIP_ROWS,ut),de.pixelStorei(j.UNPACK_SKIP_IMAGES,wt);const Si=L.isDataArrayTexture||L.isData3DTexture,zi=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const Lt=Ze.get(L),fn=Ze.get(Z),In=Ze.get(Lt.__renderTarget),Ut=Ze.get(fn.__renderTarget);de.bindFramebuffer(j.READ_FRAMEBUFFER,In.__webglFramebuffer),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let $t=0;$t<We;$t++)Si&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ze.get(L).__webglTexture,oe,wt+$t),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ze.get(Z).__webglTexture,Oe,Zt+$t)),j.blitFramebuffer(at,ut,at+et,ut+ke,it,Tt,it+et,Tt+ke,j.DEPTH_BUFFER_BIT,j.NEAREST);de.bindFramebuffer(j.READ_FRAMEBUFFER,null),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(oe!==0||L.isRenderTargetTexture||Ze.has(L)){const Lt=Ze.get(L),fn=Ze.get(Z);de.bindFramebuffer(j.READ_FRAMEBUFFER,K),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,re);for(let In=0;In<We;In++)Si?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Lt.__webglTexture,oe,wt+In):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Lt.__webglTexture,oe),zi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,fn.__webglTexture,Oe,Zt+In):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,fn.__webglTexture,Oe),oe!==0?j.blitFramebuffer(at,ut,at+et,ut+ke,it,Tt,it+et,Tt+ke,j.COLOR_BUFFER_BIT,j.NEAREST):zi?j.copyTexSubImage3D(tt,Oe,it,Tt,Zt+In,at,ut,et,ke):j.copyTexSubImage2D(tt,Oe,it,Tt,at,ut,et,ke);de.bindFramebuffer(j.READ_FRAMEBUFFER,null),de.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zi?L.isDataTexture||L.isData3DTexture?j.texSubImage3D(tt,Oe,it,Tt,Zt,et,ke,We,Gt,un,Vt.data):Z.isCompressedArrayTexture?j.compressedTexSubImage3D(tt,Oe,it,Tt,Zt,Vt.width,Vt.height,We,Gt,Vt.data):j.texSubImage3D(tt,Oe,it,Tt,Zt,et,ke,We,Gt,un,Vt):L.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Oe,it,Tt,et,ke,Gt,un,Vt.data):L.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Oe,it,Tt,Vt.width,Vt.height,Gt,Vt.data):j.texSubImage2D(j.TEXTURE_2D,Oe,it,Tt,et,ke,Gt,un,Vt);de.pixelStorei(j.UNPACK_ROW_LENGTH,_n),de.pixelStorei(j.UNPACK_IMAGE_HEIGHT,st),de.pixelStorei(j.UNPACK_SKIP_PIXELS,Bi),de.pixelStorei(j.UNPACK_SKIP_ROWS,xn),de.pixelStorei(j.UNPACK_SKIP_IMAGES,Er),Oe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&j.generateMipmap(tt),de.unbindTexture()},this.initRenderTarget=function(L){Ze.get(L).__webglFramebuffer===void 0&&$e.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?$e.setTextureCube(L,0):L.isData3DTexture?$e.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?$e.setTexture2DArray(L,0):$e.setTexture2D(L,0),de.unbindTexture()},this.resetState=function(){ne=0,O=0,z=null,de.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class GA extends Zv{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Pn;e.deleteAttribute("uv");const t=new Wt({side:qn}),i=new Wt,o=new dh(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new lt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const c=new AM(e,i,6),u=new Ln;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),c.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),c.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),c.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),c.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),c.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),c.setMatrixAt(5,u.matrix),this.add(c);const d=new lt(e,_o(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const h=new lt(e,_o(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const g=new lt(e,_o(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new lt(e,_o(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new lt(e,_o(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const v=new lt(e,_o(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _o(s){return new DM({color:0,emissive:16777215,emissiveIntensity:s})}const _c=["#ff4f7a","#ffd23f","#4fc3ff","#7cff6b","#ff9a3f","#c27bff","#ffffff"],lv=["#ff3f7f","#ffd43b","#39b8ff","#52f088","#c26eff","#ff8e30","#ff6ac1"];function VA(s,e){s.beginPath();for(let t=0;t<10;t++){const i=t%2===0?e:e*.45,o=t*Math.PI/5-Math.PI/2;t===0?s.moveTo(Math.cos(o)*i,Math.sin(o)*i):s.lineTo(Math.cos(o)*i,Math.sin(o)*i)}s.closePath(),s.fill()}function Pa(s,e,t,i,o,a){const c=Math.min(a??o/2,i/2,o/2);s.beginPath(),s.moveTo(e+c,t),s.arcTo(e+i,t,e+i,t+o,c),s.arcTo(e+i,t+o,e,t+o,c),s.arcTo(e,t+o,e,t,c),s.arcTo(e,t,e+i,t,c),s.closePath()}function cv(s){if(!s||s.mode!=="aim"||s.pts.length<2)return null;const e=s.pts[s.pts.length-1],t=e.x-s.sx,i=e.y-s.sy,o=Math.hypot(t,i);if(i>-12||o<16)return null;const a=s.pts[Math.floor(s.pts.length/2)],c=Math.atan2(a.x-s.sx,-(a.y-s.sy)||1),u=Math.atan2(e.x-a.x,-(e.y-a.y)||1),d=s.pts.length>4?qt((u-c)*.9,-1,1):0;return{ang:qt(Math.atan2(t,-i)*.22,-.15,.15),pow:qt(o/230,.18,1),spin:d}}function WA(s,e){if(s.mode!=="aim")return null;const t=s.pts,i=t[t.length-1];let o=t.length-1;for(;o>0&&i.t-t[o-1].t<150;)o--;const a=t[Math.max(0,Math.min(o,t.length-2))],c=i.x-a.x,u=i.y-a.y,d=Math.max(16,i.t-a.t)/1e3,h=i.x-s.sx,g=i.y-s.sy,_=Math.hypot(h,g);if(g>-28||_<34)return null;const m=Math.hypot(c,u)/d,v=qt(4.6+m*.0044+Math.min(_,300)*.0042,4.6,11.4),w=qt(Math.atan2(h,-g)*.22,-.15,.15),E=t[Math.floor(t.length/2)],S=Math.atan2(E.x-s.sx,-(E.y-s.sy)||1),y=Math.atan2(i.x-E.x,-(i.y-E.y)||1),b=t.length>5?qt((y-S)*.9,-1,1):0;return{x:qt(e,-.4,.4),ang:w,power:v,spin:b}}function XA(s,e){const t=Math.max(0,s.ballFrames.length-1),i=qt(e/s.dt,0,t),o=Math.floor(i),a=Math.min(t,o+1),c=i-o,u=s.ballFrames[o],d=s.ballFrames[a],h={x:u.x+(d.x-u.x)*c,z:u.z+(d.z-u.z)*c,rot:u.rot+(d.rot-u.rot)*c,gut:u.gut||d.gut,gone:c>.5?d.gone:u.gone},g=s.pinFrames[o],_=s.pinFrames[a],m=g.map((v,w)=>{const E=_[w]??v,S=v.y??0,y=E.y??0,b=v.yaw??0,D=E.yaw??0;return{i:v.i,x:v.x+(E.x-v.x)*c,z:v.z+(E.z-v.z)*c,y:S+(y-S)*c,yaw:b+(D-b)*c,st:c>.5?E.st:v.st,tilt:v.tilt+(E.tilt-v.tilt)*c,fx:v.fx+(E.fx-v.fx)*c,fz:v.fz+(E.fz-v.fz)*c,out:v.out||E.out,wob:v.wob+(E.wob-v.wob)*c}});return{ball:h,pins:m}}function qA(s){const i=document.createElement("canvas");i.width=512,i.height=1024;const o=i.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=1024;const c=a.getContext("2d"),u=-3.5,d=Kr,h=P=>(d-P)/(d-u)*1024,g=39,_=512/g;for(let P=0;P<g;P++){const N=Math.sin(P*12.9898)*43758.5453,T=N-Math.floor(N),M=27+(T-.5)*5,A=66+(T-.5)*14,U=31+(T-.5)*12;o.fillStyle=`hsl(${M}, ${A}%, ${U}%)`,o.fillRect(P*_,0,_+.6,1024),o.fillStyle=`hsla(${M-3}, ${A+6}%, ${U-12}%, 0.28)`;for(let W=0;W<4;W++){const k=P*_+(W+T)/4*_;o.fillRect(k,0,1.4,1024)}const I=3;for(let W=0;W<I;W++){const k=(T*731+W*517)%1024;o.fillStyle="rgba(40,18,4,0.45)",o.fillRect(P*_,k,_,2.4);const K=W%2===0?4:-4;o.fillStyle=`hsla(${M}, ${A}%, ${U+K}%, 0.16)`,o.fillRect(P*_,k,_,360)}o.fillStyle="rgba(38,16,4,0.34)",o.fillRect(P*_,0,1.4,1024);const H=Math.round(34+T*22);c.fillStyle=`rgb(${H},${H},${H})`,c.fillRect(P*_,0,_+.6,1024)}const m=o.createLinearGradient(0,h(0),0,1024);m.addColorStop(0,"rgba(40,16,4,0)"),m.addColorStop(1,"rgba(25,10,2,0.35)"),o.fillStyle=m,o.fillRect(0,h(0),512,1024-h(0));const v=h(Cc),w=c.createLinearGradient(0,v+120,0,v-220);w.addColorStop(0,"rgba(40,40,40,0)"),w.addColorStop(1,"rgba(135,135,135,0.85)"),c.fillStyle=w,c.fillRect(0,0,512,v+120);const E=o.createLinearGradient(0,0,512,0);E.addColorStop(0,"rgba(255,215,150,0)"),E.addColorStop(.5,"rgba(255,235,190,0.16)"),E.addColorStop(1,"rgba(255,215,150,0)"),o.fillStyle=E,o.fillRect(0,0,512,h(0));const S=h(zn-.45);o.fillStyle="rgba(255,232,190,0.16)",o.fillRect(0,0,512,S),o.fillStyle="#331608";for(let P=-3;P<=3;P++){const N=256+P*.135/(Xn*2)*512,T=h(-.6);o.beginPath(),o.arc(N,T,P===0?11:7.5,0,Math.PI*2),o.fill()}for(let P=-3;P<=3;P++){const N=256+P*.13/(Xn*2)*512,T=4.2+Math.abs(P)*.34,M=h(T+.54),A=h(T);o.fillStyle=P===0?"#ffd23f":"#ff2e4c",o.beginPath(),o.moveTo(N,M),o.lineTo(N+22,A),o.lineTo(N,A-16),o.lineTo(N-22,A),o.closePath(),o.fill(),o.strokeStyle="#fff4d4",o.lineWidth=3,o.stroke()}o.fillStyle="rgba(70,32,8,0.65)";for(const P of Mo){const N=256+P.x/(Xn*2)*512,T=h(P.z);o.beginPath(),o.ellipse(N,T,22,11,0,0,Math.PI*2),o.fill()}const y=h(0);o.fillStyle="#1a0406",o.fillRect(0,y-5,512,10),o.fillStyle="#ff2b3a",o.fillRect(0,y-3,512,6);const b=new nr(i);b.colorSpace=mn,b.anisotropy=s;const D=new nr(a);return D.anisotropy=s,{map:b,roughnessMap:D}}function YA(s){const i=document.createElement("canvas");i.width=256,i.height=256;const o=i.getContext("2d"),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fdfbf6"),a.addColorStop(.75,"#f5efe3"),a.addColorStop(1,"#dfd3be"),o.fillStyle=a,o.fillRect(0,0,256,256);const c=(d,h,g)=>{const _=(1-h)*256,m=(h-d)*256;o.fillStyle=g,o.fillRect(0,_,256,m)};c(.665,.715,"#d81928"),c(.722,.73,"#ffb627"),c(.738,.788,"#d81928"),c(0,.032,"#4a3320");const u=new nr(i);return u.colorSpace=mn,u.anisotropy=s,u}function $A(s){const i=document.createElement("canvas");i.width=512,i.height=256;const o=i.getContext("2d");o.fillStyle="#060609",o.fillRect(0,0,512,256);const a=o.createRadialGradient(512*.36,256*.5,20,512*.36,256*.5,512*.42);a.addColorStop(0,"rgba(255,140,20,0.45)"),a.addColorStop(.55,"rgba(180,45,8,0.18)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,512,256);const c=(h,g,_,m,v,w,E)=>{const S=o.createLinearGradient(h,g,h+_,g);S.addColorStop(0,w),S.addColorStop(.55,E),S.addColorStop(1,"rgba(255,90,0,0)"),o.fillStyle=S,o.beginPath(),o.moveTo(h,g-m),o.bezierCurveTo(h+_*.3,g-m*1.1+v,h+_*.72,g-m*.25-v,h+_,g+v*.2),o.bezierCurveTo(h+_*.68,g+m*.35-v,h+_*.28,g+m*1.15+v,h,g+m),o.closePath(),o.fill()};for(let h=0;h<14;h++){const g=h/14*Math.PI*2,_=256*.5+Math.sin(g)*(256*.34),m=h*79%512-60,v=290+h%4*95,w=20+h%3*10,E=(h%2===0?1:-1)*(32+h%3*16);c(m,_,v,w,E,"#ff4a0e","#ff9e14"),c(m+18,_,v*.78,w*.56,E*.85,"#ffae24","#fff49e")}const u=(h,g,_)=>{o.fillStyle="rgba(255,215,140,0.35)",o.beginPath(),o.arc(h,g,_+4,0,Math.PI*2),o.fill(),o.fillStyle="#020203",o.beginPath(),o.arc(h,g,_,0,Math.PI*2),o.fill()};u(512*.56,256*.3,17),u(512*.61,256*.31,17),u(512*.585,256*.44,21);const d=new nr(i);return d.colorSpace=mn,d.anisotropy=s,d}function jA(s){const i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d");o.fillStyle="#160c08",o.fillRect(0,0,512,512);const a=12,c=6,u=512/a,d=512/c;for(let _=0;_<a;_++){const m=_%2*(d*.5);for(let v=-1;v<=c;v++){const w=Math.sin(_*41.3+v*19.7)*43758.54,E=w-Math.floor(w),S=Math.round(13+E*11),y=Math.round(32+E*16);o.fillStyle=`hsl(18, ${y}%, ${S}%)`,o.fillRect(v*d+m+3,_*u+3,d-6,u-6)}}const h=o.createLinearGradient(0,512*.72,0,512);h.addColorStop(0,"#1c0e07"),h.addColorStop(1,"#0d0603"),o.fillStyle=h,o.fillRect(0,512*.72,512,512*.28);const g=new nr(i);return g.colorSpace=mn,g.wrapS=Es,g.wrapT=Es,g.repeat.set(3,1.4),g.anisotropy=s,g}function KA(s,e,t){const i=document.createElement("canvas");i.width=1024,i.height=192;const o=i.getContext("2d");o.fillStyle="#160805",o.fillRect(0,0,i.width,i.height),o.strokeStyle=e,o.lineWidth=8,o.shadowColor=t,o.shadowBlur=24,Pa(o,18,18,i.width-36,i.height-36,28),o.stroke(),o.font='900 84px ui-rounded, "SF Pro Rounded", system-ui, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle=e,o.shadowBlur=32,o.fillText(s,i.width/2,i.height/2+4),o.shadowBlur=8,o.fillStyle="#fff7df",o.fillText(s,i.width/2,i.height/2+2);const a=new nr(i);return a.colorSpace=mn,a}function ZA(s){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),s==="heart"?(t.strokeStyle="#ff4aa8",t.shadowColor="#ff2b8f",t.shadowBlur=24,t.lineWidth=12,t.beginPath(),t.moveTo(128,200),t.bezierCurveTo(30,130,36,52,96,62),t.bezierCurveTo(116,65,128,86,128,92),t.bezierCurveTo(128,86,140,65,160,62),t.bezierCurveTo(220,52,226,130,128,200),t.stroke()):(t.strokeStyle="#ffc43d",t.shadowColor="#ff9618",t.shadowBlur=24,t.lineWidth=11,Pa(t,68,84,96,118,16),t.stroke(),t.beginPath(),t.arc(164,142,30,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.arc(92,72,22,Math.PI,0),t.arc(124,66,24,Math.PI,0),t.arc(150,74,18,Math.PI,0),t.stroke());const i=new nr(e);return i.colorSpace=mn,i}function JA(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,30);return t.addColorStop(0,"rgba(18,7,2,0.52)"),t.addColorStop(.55,"rgba(18,7,2,0.22)"),t.addColorStop(1,"rgba(18,7,2,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new nr(s)}function QA(){const e=[[0,0],[.044,0],[.056,.03],[.072,.09],[.088,.17],[.094,.25],[.092,.34],[.082,.43],[.064,.51],[.046,.57],[.038,.62],[.039,.665],[.046,.705],[.055,.745],[.057,.79],[.048,.828],[.03,.85],[0,.86]].map(([t,i])=>new xt(t,i));return new Uh(e,18)}function eb(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],i=32;for(let a=0;a<s.width;a+=i)e.fillStyle=t[a/i%t.length],e.fillRect(a,0,i,s.height);const o=new nr(s);return o.colorSpace=mn,o.wrapS=Es,o.wrapT=Es,o.repeat.set(6,1),o}function tb(s,e){const t=new ti,i=new Wt({color:s,roughness:.46,metalness:.04}),o=new Wt({color:e,roughness:.55}),a=new Wt({color:"#151114",roughness:.1,metalness:.2}),c=new Wt({color:"#fffdf9",roughness:.7}),u=new lt(new ci(.145,12,10),i);u.scale.set(.95,1.12,.92),u.position.set(0,.155,0),t.add(u);const d=new lt(new ci(.055,8,8),c);d.position.set(0,.11,-.135),t.add(d);for(const w of[-1,1]){const E=new lt(new ci(.048,8,8),c);E.scale.set(.9,.65,1.35),E.position.set(w*.072,.03,.08),t.add(E)}const h=new lt(new ci(.118,12,10),i);h.position.set(0,.34,.02),t.add(h);for(const w of[-1,1]){const E=new lt(new ci(.017,6,6),a);E.position.set(w*.044,.355,.125),t.add(E)}const g=new lt(new ci(.016,6,6),o);g.scale.set(1.2,.85,.9),g.position.set(0,.325,.136),t.add(g);const _=w=>{const E=new ti;E.position.set(w*.052,.43,.01);const S=new lt(new bo(.029,.155,4,8),i);S.position.set(0,.095,0),E.add(S);const y=new lt(new bo(.016,.115,3,6),o);return y.position.set(0,.095,.017),E.add(y),E.rotation.z=-w*.16,E.rotation.x=.06,t.add(E),E},m=_(-1),v=_(1);return{group:t,earL:m,earR:v}}function nb(s,e){const t=new ti,i=new Wt({color:s,roughness:.32,metalness:.05}),o=new Wt({color:e,roughness:.45});for(const a of[-1,1]){const c=new lt(new bo(.02,.13,4,6),i);c.position.set(a*.03,.9,0),c.rotation.z=-a*.24,t.add(c);const u=new lt(new bo(.011,.09,3,5),o);u.position.set(a*.03,.9,.014),u.rotation.z=-a*.24,t.add(u)}return t}class ib{constructor(e,t){Be(this,"webglCanvas");Be(this,"hudCanvas");Be(this,"hudCtx");Be(this,"renderer");Be(this,"scene");Be(this,"camera");Be(this,"pmrem");Be(this,"W",390);Be(this,"H",844);Be(this,"DPR",1);Be(this,"t",0);Be(this,"shake",0);Be(this,"emberTimer",0);Be(this,"baseCamPos",new se(0,1.95,2.85));Be(this,"baseLook",new se(0,-1.7,-9.4));Be(this,"curCamPos",new se(0,1.95,2.85));Be(this,"curLook",new se(0,-1.7,-9.4));Be(this,"ballMesh");Be(this,"ballShadow");Be(this,"ballGlowRing");Be(this,"ballGlowMat");Be(this,"pinMeshes",[]);Be(this,"pinShadows",[]);Be(this,"pinEars",[]);Be(this,"railLedMats",[]);Be(this,"aimMarkers",[]);Be(this,"sweeperGroup");Be(this,"sparkGroup");Be(this,"sparks",[]);Be(this,"sparkMats",[]);Be(this,"sparkGeo");Be(this,"sparkCursor",0);Be(this,"kidsGroup");Be(this,"bunnies",[]);Be(this,"balloons",[]);Be(this,"bumperMeshes",[]);Be(this,"bunnyCelebrateTimer",0);Be(this,"strikePartyTimer",0);Be(this,"deckSpot");Be(this,"hudWasActive",!0);Be(this,"targetPos",new se);Be(this,"targetLook",new se);Be(this,"pinLookup",new Array(10));Be(this,"screenCanvas");Be(this,"screenCtx");Be(this,"screenTex");Be(this,"lastScreenKey","");Be(this,"boImg");Be(this,"vanessaImg");Be(this,"confetti",[]);Be(this,"risingBalloons",[]);Be(this,"raycaster",new VM);Be(this,"floorPlane",new gr(new se(0,1,0),0));Be(this,"tmpAxis",new se);Be(this,"tmpQuatTilt",new Qr);Be(this,"tmpQuatYaw",new Qr);Be(this,"tmpUp",new se(0,1,0));this.webglCanvas=e,this.hudCanvas=t;const i=t.getContext("2d");if(!i)throw new Error("HUD 2D context unavailable");this.hudCtx=i,this.boImg=new Image,this.boImg.src="./assets/bo.jpg",this.vanessaImg=new Image,this.vanessaImg.src="./assets/vanessa.jpg",this.renderer=new HA({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=xh,this.renderer.toneMappingExposure=.96,this.renderer.shadowMap.enabled=!1,this.renderer.outputColorSpace=mn;const o=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());this.scene=new Zv,this.scene.background=new bt("#0e0603"),this.scene.fog=new Lh("#120703",12,26),this.pmrem=new Fa(this.renderer);const a=new GA,c=this.pmrem.fromScene(a,.04).texture;a.dispose(),this.scene.environment=c,this.scene.environmentIntensity=.45,this.camera=new ui(42,9/16,.1,60),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseLook);const u=new OM("#ffcf99","#1d0c05",.38);this.scene.add(u);const d=new HM("#ffe7c2",.95);d.position.set(1.5,5.2,2.5),this.scene.add(d);const h=new Og("#ffe7bc",26,14,Math.PI*.27,.52,1.35);h.position.set(0,3.4,-10.4),h.target.position.set(0,0,-zn-.3),this.scene.add(h),this.scene.add(h.target),this.deckSpot=h;const g=new Og("#ffd9a0",8,7,Math.PI*.32,.65,1.3);g.position.set(0,2.5,1.4),g.target.position.set(0,0,-.5),this.scene.add(g),this.scene.add(g.target);const _=new dh("#ff3fa0",6.5,12,1.6);_.position.set(-2.2,2,-5.8),this.scene.add(_);const m=new dh("#ffb627",7.2,12,1.6);m.position.set(2.2,2,-6.8),this.scene.add(m);const v=JA(),w=new Ki({map:v,transparent:!0,depthWrite:!1}),E=new Ii(1,1),S=Kr- -3.5,{map:y,roughnessMap:b}=qA(o),D=new Ii(Xn*2,S),P=new Wt({map:y,roughnessMap:b,roughness:.72,metalness:.08}),N=new lt(D,P);N.rotation.x=-Math.PI/2,N.position.set(0,0,-4.375),N.receiveShadow=!0,this.scene.add(N);const T=S+.3,M=new ys(_0,_0,T,14,1,!0,-Math.PI/2,Math.PI),A=new Wt({color:"#1b1412",roughness:.42,metalness:.58,side:Ui}),U=new Wt({color:"#221007",roughness:.5,metalness:.2});for(const Xe of[-1,1]){const ct=new lt(M,A);ct.rotation.x=Math.PI/2,ct.position.set(Xe*bd,0,-4.375),this.scene.add(ct);const j=new lt(new Pn(.016,.04,S),U);j.position.set(Xe*Xn,-.02,-4.375),this.scene.add(j);const Et=new Pn(.14,.08,T),Mt=new Wt({color:"#2a160c",roughness:.3,metalness:.3}),He=new lt(Et,Mt);He.position.set(Xe*(ei+.08),.016,-4.375),this.scene.add(He);const de=new Wt({color:"#3aa0ff",emissive:"#3aa0ff",emissiveIntensity:1.5,roughness:.2});this.railLedMats.push(de);const _e=new lt(new Pn(.024,.018,T),de);_e.position.set(Xe*(ei+.025),.062,-4.375),this.scene.add(_e)}const I=new Wt({map:y,roughnessMap:b,color:"#573722",roughness:.52,metalness:.14}),H=jA(o),W=new Wt({map:H,roughness:.88,metalness:.05});for(const Xe of[-1,1]){const ct=new lt(new Ii(1.5,S+1),I);ct.rotation.x=-Math.PI/2,ct.position.set(Xe*(ei+.94),-.02,-4.375),this.scene.add(ct);const j=new lt(new Pn(.14,.09,S+1),new Wt({color:"#1c0e08",roughness:.35,metalness:.45}));j.position.set(Xe*(ei+1.7),.02,-4.375),this.scene.add(j);const Et=new lt(new Pn(.3,6.2,S+6),W);Et.position.set(Xe*3.05,2.8,-5.5),this.scene.add(Et);const Mt=ZA(Xe<0?"heart":"beer"),He=new lt(new Ii(1.05,1.05),new Ki({map:Mt,transparent:!0}));He.rotation.y=Xe<0?Math.PI/2:-Math.PI/2,He.position.set(Xe*2.86,1.65,-6.5),this.scene.add(He);const de=new lt(new Pn(.08,.32,.18),new Ki({color:Xe<0?"#ff6fb8":"#ffc54d"}));de.position.set(Xe*2.86,1.9,-2.5),this.scene.add(de)}const k=new Wt({color:"#120c09",roughness:.8}),K=new Wt({color:"#2b1c12",metalness:.72,roughness:.32}),re=new Ki({color:"#ffdf99"});for(const Xe of[-2.4,-5.4,-8.4])for(const ct of[-1,1]){const j=new ti;j.position.set(ct*1.85,2.55,Xe);const Et=new lt(new ys(.012,.012,.9,6),k);Et.position.y=.55,j.add(Et);const Mt=new lt(new Dh(.18,.18,16,1,!0),K);Mt.position.y=.06,j.add(Mt);const He=new lt(new ci(.06,10,10),re);He.position.y=-.01,j.add(He),this.scene.add(j)}const ne=new lt(new Ii(8,S+6),new Wt({color:"#120804",roughness:1}));ne.rotation.x=Math.PI/2,ne.position.set(0,3.2,-5.5),this.scene.add(ne);const O=new lt(new Pn(4.8,.2,2.4),new Wt({color:"#0b0604",roughness:.9}));O.position.set(0,-.35,-13.25),this.scene.add(O);const z=new lt(new Pn(6.8,5.2,.4),W);z.position.set(0,2,-14.1),this.scene.add(z);const Y=new ti;Y.position.set(0,0,-12.15);const X=new lt(new Pn(2.36,1.48,.65),new Wt({color:"#1c1310",roughness:.36,metalness:.62}));X.position.set(0,1.76,0),Y.add(X);for(const Xe of[-1,1]){const ct=new lt(new Pn(.18,2.5,.55),new Wt({color:"#22120b",roughness:.4,metalness:.5}));ct.position.set(Xe*1.16,1.25,.05),Y.add(ct)}const B=KA("SKIDESPRÆLLER","#ffb627","#ff4a1a"),te=new lt(new Ii(2.16,.36),new Ki({map:B}));te.position.set(0,2.26,.335),Y.add(te),this.screenCanvas=document.createElement("canvas"),this.screenCanvas.width=512,this.screenCanvas.height=256,this.screenCtx=this.screenCanvas.getContext("2d"),this.screenTex=new nr(this.screenCanvas),this.screenTex.colorSpace=mn;const Le=new lt(new Ii(1.98,.92),new Ki({map:this.screenTex}));Le.position.set(0,1.56,.335),Y.add(Le),this.scene.add(Y),this.sweeperGroup=new ti;const ie=new lt(new ys(.055,.055,Xn*2+.08,16),new Wt({color:"#b6bec7",metalness:.85,roughness:.22}));ie.rotation.z=Math.PI/2,this.sweeperGroup.add(ie);const xe=new lt(new Pn(Xn*2+.08,.26,.08),new Wt({color:"#2b3036",metalness:.65,roughness:.35}));xe.position.set(0,.14,0),this.sweeperGroup.add(xe),this.sweeperGroup.position.set(0,.55,-12.95),this.sweeperGroup.visible=!1,this.scene.add(this.sweeperGroup);const Ee=QA(),Re=YA(o),Se=new Wt({map:Re,roughness:.16,metalness:.08,envMapIntensity:.9}),V=[["#fff7fc","#ff8fcf"],["#fff2d6","#ff9bb5"],["#e6f6ff","#ff8fc6"],["#f3e8ff","#ff8fcf"]];for(let Xe=0;Xe<10;Xe++){const ct=new lt(Ee,Se),j=Mo[Xe];ct.position.set(j.x,0,-j.z);const[Et,Mt]=V[Xe%V.length],He=nb(Et,Mt);He.visible=!1,ct.add(He),this.pinEars.push(He),this.scene.add(ct),this.pinMeshes.push(ct);const de=new lt(E,w);de.rotation.x=-Math.PI/2,de.position.set(j.x,.004,-j.z),de.scale.set(.24,.24,1),this.scene.add(de),this.pinShadows.push(de)}this.kidsGroup=new ti,this.kidsGroup.visible=!1,this.scene.add(this.kidsGroup),[{x:-1.24,z:-2.2,coat:"#fff9fc",inner:"#ff85c8",rotY:.72},{x:ei+.28,z:-2.5,coat:"#ffe8f3",inner:"#ff66b2",rotY:-.78},{x:-1.24,z:-5.8,coat:"#e6f5ff",inner:"#ff8ec6",rotY:.65},{x:ei+.28,z:-6.1,coat:"#fff5d2",inner:"#ff90b8",rotY:-.68},{x:-1.22,z:-9.4,coat:"#f2e5ff",inner:"#ff85c8",rotY:.52},{x:ei+.26,z:-9.6,coat:"#fff7ee",inner:"#ff7bc0",rotY:-.52}].forEach((Xe,ct)=>{const j=tb(Xe.coat,Xe.inner);j.group.position.set(Xe.x,.04,Xe.z),j.group.rotation.y=Xe.rotY,this.kidsGroup.add(j.group),this.bunnies.push({...j,baseY:.04,phase:ct*1.15});const Et=new lt(E,w);Et.rotation.x=-Math.PI/2,Et.position.set(Xe.x,.042,Xe.z),Et.scale.set(.38,.34,1),this.kidsGroup.add(Et)});const Me=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],Ne=new ti;Ne.position.set(0,.06,-11.45),Me.forEach((Xe,ct)=>{const j=1.32-ct*.062,Et=new lt(new Oh(j,.032,8,36,Math.PI),new Wt({color:Xe,emissive:Xe,emissiveIntensity:.65,roughness:.25}));Ne.add(Et)}),this.kidsGroup.add(Ne);const ft=["#ff4f8a","#ffd43b","#4fc3ff","#7cff6b","#c27bff","#ff963f","#ff68b4","#5ef2d6"],mt=new t_({color:"#fff5dd",transparent:!0,opacity:.65});for(let Xe=0;Xe<8;Xe++){const ct=Xe%2===0?-1:1,j=-1.7-Math.floor(Xe/2)*2.55,Et=ct*(ei+.56),Mt=1.38+Xe%3*.16,He=new ti;He.position.set(Et,Mt,j);const de=new lt(new ci(.16,12,10),new Wt({color:ft[Xe],roughness:.16,metalness:.14,envMapIntensity:.9}));de.scale.set(.92,1.12,.92),He.add(de);const _e=new Yn().setFromPoints([new se(0,-.17,0),new se(0,-Mt+.05,0)]);He.add(new RM(_e,mt)),this.kidsGroup.add(He),this.balloons.push({group:He,baseY:Mt,phase:Xe*.85})}const zt=eb(),It=zn+.35;for(const Xe of[-1,1]){const ct=new Wt({map:zt,emissive:"#ffffff",emissiveIntensity:.08,roughness:.25,metalness:.12}),j=new lt(new ys(.068,.068,It,10),ct);j.rotation.x=Math.PI/2,j.position.set(Xe*(Xn+.03),-.16,-5.5249999999999995),this.scene.add(j),this.bumperMeshes.push({mesh:j,mat:ct,flash:0})}const sn=new ci(Di,24,18),Pt=$A(o),Qt=new Wt({map:Pt,roughness:.11,metalness:.24,envMapIntensity:1});this.ballMesh=new lt(sn,Qt),this.ballMesh.position.set(0,Di,0),this.scene.add(this.ballMesh),this.ballShadow=new lt(E,w),this.ballShadow.rotation.x=-Math.PI/2,this.ballShadow.position.set(0,.005,0),this.ballShadow.scale.set(.36,.36,1),this.scene.add(this.ballShadow),this.ballGlowMat=new Ki({color:"#3aa0ff",transparent:!0,opacity:.65,side:Ui}),this.ballGlowRing=new lt(new Fh(Di*.95,Di*1.45,32),this.ballGlowMat),this.ballGlowRing.rotation.x=-Math.PI/2,this.ballGlowRing.position.set(0,.006,0),this.scene.add(this.ballGlowRing);const Ht=new ci(.028,10,10);for(let Xe=0;Xe<20;Xe++){const ct=new lt(Ht,new Ki({color:"#ffe9b8",transparent:!0,opacity:.65}));ct.visible=!1,this.scene.add(ct),this.aimMarkers.push(ct)}this.sparkGroup=new ti,this.sparkGeo=new ci(.022,6,5);const Yt=["#ffd85c","#ff8c3a","#ff4b6e","#4ce88a","#44b8ff","#b66bff"];this.sparkMats=Yt.map(Xe=>new Ki({color:Xe}));for(let Xe=0;Xe<64;Xe++){const ct=new lt(this.sparkGeo,this.sparkMats[Xe%this.sparkMats.length]);ct.visible=!1,this.sparkGroup.add(ct),this.sparks.push({active:!1,mesh:ct,vx:0,vy:0,vz:0,life:.4,t:0})}this.scene.add(this.sparkGroup),this.resize(window.innerWidth,window.innerHeight)}get width(){return this.W}get height(){return this.H}resize(e,t){const i=Math.max(2,Math.round(e)),o=Math.max(2,Math.round(t));this.DPR=Math.min(window.devicePixelRatio||1,1.5),this.W=i,this.H=o,this.renderer.setPixelRatio(this.DPR),this.renderer.setSize(i,o,!1),this.webglCanvas.style.width=`${i}px`,this.webglCanvas.style.height=`${o}px`,this.hudCanvas.width=Math.round(i*this.DPR),this.hudCanvas.height=Math.round(o*this.DPR),this.hudCanvas.style.width=`${i}px`,this.hudCanvas.style.height=`${o}px`;const a=i/o;this.camera.aspect=a,a<.72?(this.camera.fov=50,this.baseCamPos.set(0,2.12,3.38),this.baseLook.set(0,-1.35,-9.5)):a<1.05?(this.camera.fov=46,this.baseCamPos.set(0,2.06,3.25),this.baseLook.set(0,-1.28,-9.5)):(this.camera.fov=43,this.baseCamPos.set(0,2,3.25),this.baseLook.set(0,-1.15,-9.5)),this.camera.updateProjectionMatrix()}laneXFromScreen(e){const t=e/this.W*2-1,i=-.72;this.raycaster.setFromCamera(new xt(t,i),this.camera);const o=new se;return this.raycaster.ray.intersectPlane(this.floorPlane,o)?o.x:t*.58}isInPositionZone(e){return e>this.H*.74}triggerThrowLean(){this.shake=Math.max(this.shake,.1)}addShake(e){this.shake=Math.min(1,Math.max(this.shake,e))}spawnSpark(e,t,i,o,a,c,u,d){const h=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.sparks.length,h.active=!0,h.vx=o,h.vy=a,h.vz=c,h.life=u,h.t=0,h.mesh.material=this.sparkMats[d%this.sparkMats.length],h.mesh.position.set(e,t,i),h.mesh.scale.setScalar(1),h.mesh.visible=!0}spawnImpact(e,t,i=.7){const o=Math.min(12,Math.round(4+i*6));for(let a=0;a<o;a++){const c=Math.random()*Math.PI*2,u=.6+Math.random()*2*i;this.spawnSpark(e,.18+Math.random()*.28,-t,Math.cos(c)*u,1.2+Math.random()*2.4*i,Math.sin(c)*u,.35+Math.random()*.3,a%2)}}spawnStrikeBurst(e=0,t=zn+.3){this.spawnImpact(e,t,1.35),this.spawnConfetti(110,!1)}spawnSpareBurst(e=0,t=zn+.3){this.spawnImpact(e,t,1.1),this.spawnConfetti(65,!1)}spawnStrikeCelebration(e=1){for(let i=0;i<28;i++){const o=Math.random()*Math.PI*2,a=.9+Math.random()*2.5;this.spawnSpark((Math.random()-.5)*.4,.35+Math.random()*.35,-11.3,Math.cos(o)*a,2+Math.random()*3,Math.sin(o)*a,.75+Math.random()*.55,i%this.sparkMats.length)}for(let i=0;i<190;i++){const o=i<75,a=i>=75&&i<150,c=o?18+Math.random()*40:a?this.W-18-Math.random()*40:this.W/2+(Math.random()-.5)*110,u=o||a?this.H*.86:this.H*.36,d=o?140+Math.random()*440:a?-140-Math.random()*440:(Math.random()-.5)*660,h=o||a?-480-Math.random()*520:-240-Math.random()*480,g=i%5===0;this.confetti.push({x:c,y:u,vx:d,vy:h,r:Math.random()*6,vr:(Math.random()-.5)*13,w:g?9+Math.random()*6:6+Math.random()*7,h:4+Math.random()*5,c:g?"#ffd83d":_c[Math.random()*_c.length|0],life:3.1+Math.random()*2.1,shape:g?"star":"rect"})}const t=e>=2?26:18;for(let i=0;i<t;i++)this.risingBalloons.push({x:24+Math.random()*Math.max(100,this.W-48),y:this.H+40+Math.random()*260,vx:(Math.random()-.5)*28,vy:-(165+Math.random()*145),r:20+Math.random()*16,color:lv[i%lv.length],swayPhase:Math.random()*Math.PI*2,swayAmp:16+Math.random()*20,life:4.5+Math.random()*2});this.strikePartyTimer=2.6,this.triggerBunnyJump(2.4),this.addShake(.6)}spawnRainbowBoing(e,t){for(let i=0;i<12;i++){const o=Math.random()*Math.PI*2,a=.7+Math.random()*1.8;this.spawnSpark(e,.14,-t,Math.cos(o)*a,1.4+Math.random()*2.1,Math.sin(o)*a,.42+Math.random()*.25,i%this.sparkMats.length)}}triggerBumperFlash(e){const t=e<0?this.bumperMeshes[0]:this.bumperMeshes[1];t&&(t.flash=1),this.addShake(.16)}triggerBunnyJump(e=1.6){this.bunnyCelebrateTimer=Math.max(this.bunnyCelebrateTimer,e)}spawnConfetti(e,t){for(let i=0;i<e;i++){const o=i%6===0;this.confetti.push({x:t?Math.random()*this.W:this.W/2+(Math.random()-.5)*90,y:t?-20-Math.random()*this.H*.5:this.H*.36,vx:t?(Math.random()-.5)*60:(Math.random()-.5)*680,vy:t?80+Math.random()*85:-220-Math.random()*480,r:Math.random()*6,vr:(Math.random()-.5)*12,w:o?9+Math.random()*5:6+Math.random()*6,h:4+Math.random()*5,c:o?"#ffd83d":_c[Math.random()*_c.length|0],life:2.8+Math.random()*2,shape:o?"star":"rect"})}}resetCamera(){this.curCamPos.copy(this.baseCamPos),this.curLook.copy(this.baseLook)}updateJumboScreen(e){var c;const t=[e.mode,e.activePlayerName,e.activePlayerAvatar,e.activePlayerColor,e.activeFrame,e.activeRoll,e.kidsMode?"k":"n",((c=e.banner)==null?void 0:c.title)||""].join("|");if(t===this.lastScreenKey)return;this.lastScreenKey=t;const i=this.screenCtx,o=512,a=256;if(i.fillStyle=e.kidsMode?"#261233":"#160a05",i.fillRect(0,0,o,a),e.kidsMode){const u=i.createLinearGradient(0,0,o,a);u.addColorStop(0,"#ff4b6e"),u.addColorStop(.33,"#ffe033"),u.addColorStop(.66,"#4ce88a"),u.addColorStop(1,"#44b8ff"),i.strokeStyle=u}else i.strokeStyle=e.activePlayerColor;if(i.lineWidth=10,Pa(i,8,8,o-16,a-16,22),i.stroke(),e.banner&&e.banner.title&&e.mode!=="menu")i.textAlign="center",i.textBaseline="middle",i.font="900 72px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.banner.title.replace(/[\u{1F300}-\u{1FAFF}]/gu,"").trim()||e.banner.title,o/2,a*.44),e.banner.subtitle&&(i.font="800 28px ui-rounded, system-ui, sans-serif",i.fillStyle="#fff4dc",i.fillText(e.banner.subtitle,o/2,a*.72));else{const u=La[e.activePlayerAvatar]??La.bo,d=e.activePlayerAvatar==="bo"?this.boImg:e.activePlayerAvatar==="vanessa"?this.vanessaImg:null,h=112,g=a/2,_=72;i.save(),i.beginPath(),i.arc(h,g,_,0,Math.PI*2),i.fillStyle="#2b1608",i.fill(),i.clip(),d&&d.complete&&d.naturalWidth>0?i.drawImage(d,h-_,g-_,_*2,_*2):(i.font="82px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(u.emoji||"🎳",h,g+4)),i.restore(),i.strokeStyle=e.activePlayerColor,i.lineWidth=7,i.beginPath(),i.arc(h,g,_,0,Math.PI*2),i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font="900 54px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffffff",i.fillText(e.activePlayerName.slice(0,12),208,a*.38),i.font="800 32px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.kidsMode?"🐰 BØRNE-SJOV!":e.mode==="menu"?"KLAR TIL KAMP":`RUNDE ${e.activeFrame+1} · KAST ${e.activeRoll}`,208,a*.65)}this.screenTex.needsUpdate=!0}updateSparks(e){for(let t=0;t<this.sparks.length;t++){const i=this.sparks[t];if(!i.active)continue;if(i.t+=e,i.t>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.vy-=7.5*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.02,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e;const o=1-i.t/i.life;i.mesh.scale.setScalar(.35+o*.95)}}drawHudOverlay(e,t){const i=e.mode==="aim"&&e.canInteract?cv(e.drag):null,o=!!(i||this.confetti.length>0||this.risingBalloons.length>0||e.banner||e.slowMoActive||this.strikePartyTimer>0);if(!o&&!this.hudWasActive)return;const a=this.hudCtx;if(a.setTransform(this.DPR,0,0,this.DPR,0,0),a.clearRect(0,0,this.W,this.H),this.hudWasActive=o,!o)return;if(i){const u=this.W-26,d=this.H*.72,h=Math.min(210,this.H*.25);a.fillStyle="rgba(24,10,4,0.82)",a.strokeStyle="rgba(255,182,39,0.75)",a.lineWidth=2.5,Pa(a,u-11,d-h,22,h,11),a.fill(),a.stroke();const g=Math.max(8,(h-8)*i.pow),_=a.createLinearGradient(0,d,0,d-h);_.addColorStop(0,"#66ff7a"),_.addColorStop(.55,"#ffd23f"),_.addColorStop(1,"#ff4040"),a.fillStyle=_,Pa(a,u-7,d-4-g,14,g,7),a.fill()}this.risingBalloons=this.risingBalloons.filter(u=>(u.life-=t)>0&&u.y+u.r*2.2>-80);for(const u of this.risingBalloons){u.swayPhase+=t*2.6,u.x+=(u.vx+Math.sin(u.swayPhase)*u.swayAmp)*t,u.y+=u.vy*t;const d=u.r*.86,h=u.r*1.08;a.strokeStyle="rgba(255,248,225,0.75)",a.lineWidth=1.6,a.beginPath(),a.moveTo(u.x,u.y+h+3),a.quadraticCurveTo(u.x+Math.sin(u.swayPhase*1.4)*12,u.y+h+26,u.x-Math.sin(u.swayPhase)*8,u.y+h+48),a.stroke(),a.fillStyle=u.color,a.beginPath(),a.moveTo(u.x-4,u.y+h+4),a.lineTo(u.x+4,u.y+h+4),a.lineTo(u.x,u.y+h-2),a.closePath(),a.fill(),a.beginPath(),a.ellipse(u.x,u.y,d,h,0,0,Math.PI*2),a.fillStyle=u.color,a.fill(),a.strokeStyle="rgba(255,255,255,0.35)",a.lineWidth=1.5,a.stroke(),a.fillStyle="rgba(255,255,255,0.52)",a.beginPath(),a.ellipse(u.x-d*.32,u.y-h*.32,d*.22,h*.34,-.45,0,Math.PI*2),a.fill()}this.confetti=this.confetti.filter(u=>(u.life-=t)>0&&u.y<this.H+40);for(const u of this.confetti)u.vy+=510*t,u.vx*=.985,u.vy>165&&(u.vy=165+(u.vy-165)*.9),u.x+=u.vx*t+Math.sin(u.life*5)*.6,u.y+=u.vy*t,u.r+=u.vr*t,a.save(),a.translate(u.x,u.y),a.rotate(u.r),a.fillStyle=u.c,u.shape==="star"?VA(a,u.w*.72):(a.scale(1,Math.cos(u.r*1.3)),a.fillRect(-u.w/2,-u.h/2,u.w,u.h)),a.restore();if(this.strikePartyTimer>0&&e.banner){const u=Math.min(.45,this.strikePartyTimer*.35);a.save(),a.globalAlpha=u,a.translate(this.W/2,this.H*.36),a.rotate(this.t*1.15);const d=12,h=Math.max(this.W,this.H)*.5;for(let g=0;g<d;g++)a.rotate(Math.PI*2/d),a.fillStyle=g%2===0?"#ffd83d":"#ff8e30",a.beginPath(),a.moveTo(0,0),a.lineTo(-22,-h),a.lineTo(22,-h),a.closePath(),a.fill();a.restore()}const c=e.banner;if(c){const u=Math.min(1,c.t/.34),d=1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2),h=c.duration-.3,g=c.t>h?Math.max(0,(c.duration-c.t)/.3):1;a.save(),a.globalAlpha=g,a.translate(this.W/2,this.H*.36),a.scale(Math.max(.05,d),Math.max(.05,d)),a.rotate(-.03*(1-u)),a.textAlign="center",a.textBaseline="middle";const _=Math.min(this.W*.88,520);let m=Math.min(64,this.W*.145);a.font=`900 ${m}px system-ui, sans-serif`;const v=a.measureText(c.title).width;v>_&&(m*=_/v),a.font=`900 ${m}px system-ui, sans-serif`,a.lineWidth=6,a.strokeStyle="#3a0a00",a.shadowColor="rgba(0,0,0,0.6)",a.shadowBlur=18,a.strokeText(c.title,0,3),a.shadowBlur=0,a.fillStyle="#c8102e",a.fillText(c.title,0,4),a.fillStyle="#ffffff",a.fillText(c.title,0,0),c.subtitle&&(a.font=`800 ${Math.round(m*.38)}px system-ui, sans-serif`,a.lineWidth=4,a.strokeStyle="#3a0a00",a.strokeText(c.subtitle,0,m*.85),a.fillStyle="#fff3dc",a.fillText(c.subtitle,0,m*.85)),a.restore()}if(e.slowMoActive){const u=a.createRadialGradient(this.W/2,this.H/2,Math.min(this.W,this.H)*.25,this.W/2,this.H/2,Math.max(this.W,this.H)*.72);u.addColorStop(0,"rgba(255,200,80,0)"),u.addColorStop(1,"rgba(255,165,30,0.24)"),a.fillStyle=u,a.fillRect(0,0,this.W,this.H)}}render(e,t){if(this.t+=t,this.shake=Math.max(0,this.shake-t*1.8),this.strikePartyTimer>0){this.strikePartyTimer=Math.max(0,this.strikePartyTimer-t);const m=this.t*2.2%1;this.railLedMats.forEach((v,w)=>{const E=(m+w*.5)%1;v.color.setHSL(E,1,.64),v.emissive.setHSL(E,1,.58),v.emissiveIntensity=2.6}),this.deckSpot.intensity=26+Math.sin(this.t*18)*14+10}else if(e.kidsMode)this.railLedMats.forEach((m,v)=>{const w=(this.t*.3+v*.35)%1;m.color.setHSL(w,.95,.62),m.emissive.setHSL(w,.95,.56),m.emissiveIntensity=1.5}),this.deckSpot.intensity=26;else{for(const m of this.railLedMats)m.color.set(e.activePlayerColor),m.emissive.set(e.activePlayerColor),m.emissiveIntensity=1.5;this.deckSpot.intensity=26}this.ballGlowMat.color.set(e.activePlayerColor),this.kidsGroup.visible=e.kidsMode,this.bunnyCelebrateTimer=Math.max(0,this.bunnyCelebrateTimer-t);const i=e.mode==="replay"||this.bunnyCelebrateTimer>0;if(e.kidsMode){for(const m of this.bunnies){const v=i?9.5:2.6,w=this.bunnyCelebrateTimer>0?.34:e.mode==="replay"?.16:.04,E=Math.abs(Math.sin(this.t*v+m.phase))*w;m.group.position.y=m.baseY+E;const S=Math.sin(this.t*(i?12:4.2)+m.phase)*.14;m.earL.rotation.z=.16+S,m.earR.rotation.z=-.16-S}for(const m of this.balloons)m.group.position.y=m.baseY+Math.sin(this.t*1.9+m.phase)*.1,m.group.rotation.z=Math.sin(this.t*1.3+m.phase)*.08}const o=e.kidsMode?.085:-.16;for(const m of this.bumperMeshes)m.mesh.position.y+=(o-m.mesh.position.y)*Math.min(1,t*8),m.mesh.visible=e.kidsMode||m.mesh.position.y>-.14,m.flash>0?(m.flash=Math.max(0,m.flash-t*3.5),m.mat.emissiveIntensity=.08+m.flash*1.8):m.mat.emissiveIntensity=.08;for(const m of this.pinEars)m.visible=e.kidsMode;const a=e.ball,c=e.mode==="menu"||a.z>Kr+.12;this.ballMesh.visible=!c;const u=qt((Math.abs(a.x)-(Xn-.02))/(bd-(Xn-.02)),0,1);if(this.ballShadow.visible=!c&&!a.gut&&u<.35,!c){const m=a.gut||u>0?Vl.lerp(Di,-.01,u*u):Di;this.ballMesh.position.set(a.x,m,-a.z),this.ballMesh.rotation.set(-a.rot,.25+a.x*.8,0),this.ballShadow.position.set(a.x,.005,-a.z)}if(this.ballGlowRing.visible=e.mode==="aim"&&e.canInteract,this.ballGlowRing.visible){this.ballGlowRing.position.set(a.x,.008,0);const m=1+Math.sin(this.t*4.5)*.08;this.ballGlowRing.scale.set(m,m,1)}e.mode==="replay"&&!a.gut&&!a.gone&&(this.emberTimer+=t,this.emberTimer>.04&&(this.emberTimer=0,this.spawnSpark(a.x+(Math.random()-.5)*.1,.05+Math.random()*.09,-(a.z-.08),(Math.random()-.5)*.35,.35+Math.random()*.7,.6+Math.random()*.4,.32,Math.random()<.5?0:1)));for(let m=0;m<10;m++)this.pinLookup[m]=void 0;for(let m=0;m<e.pins.length;m++){const v=e.pins[m];this.pinLookup[v.i]=v}for(let m=0;m<10;m++){const v=this.pinMeshes[m],w=this.pinShadows[m],E=this.pinLookup[m];if(!E||E.out&&E.z>Kr+.5){v.visible=!1,w.visible=!1;continue}v.visible=!0,w.visible=!0;const S=E.y??0;if(v.position.set(E.x,S,-E.z),E.st===0){const y=Math.sin(this.t*14+E.i*2.1)*.12*E.wob+Math.sin(this.t*2+E.i)*.008;v.rotation.set(y*.4,E.yaw??0,y),w.position.set(E.x,.004,-E.z),w.scale.set(.24,.24,1)}else{this.tmpAxis.set(-E.fz,0,-E.fx),this.tmpAxis.lengthSq()<1e-4&&this.tmpAxis.set(1,0,0),this.tmpAxis.normalize(),this.tmpQuatTilt.setFromAxisAngle(this.tmpAxis,E.tilt),this.tmpQuatYaw.setFromAxisAngle(this.tmpUp,E.yaw??0),v.quaternion.copy(this.tmpQuatTilt).multiply(this.tmpQuatYaw),v.position.y=S+Math.sin(E.tilt)*.075;const y=Math.sin(E.tilt);w.position.set(E.x+E.fx*y*.22,.004,-(E.z+E.fz*y*.22)),w.scale.set(.24+y*.22,.24+y*.22,1)}}const d=e.mode==="aim"&&e.canInteract,h=d?cv(e.drag):null;for(let m=0;m<this.aimMarkers.length;m++){const v=this.aimMarkers[m];if(v.visible=d,!d)continue;const w=(m+1)*.5;if(w>zn-.3){v.visible=!1;continue}const E=h?h.ang:0,S=h?h.spin:0,y=Math.max(0,w-Cc*.65),b=S*.011*y*y,D=e.ball.x+Math.tan(E)*w+b;v.position.set(D,.028,-w);const P=v.material;h?(P.color.setHSL((118-h.pow*118)/360,.96,.56),P.opacity=.95-m*.015,v.scale.setScalar(1.3)):(P.color.set("#ffea99"),P.opacity=.62+.3*Math.sin(this.t*4.5-m*.55),v.scale.setScalar(1))}if(e.mode==="sweep"){this.sweeperGroup.visible=!0;const m=qt(e.sweepProgress,0,1),v=Kr+.65-Math.sin(m*Math.PI)*1.95,w=m>0&&m<1?.08:.65;this.sweeperGroup.position.set(0,w,-v)}else this.sweeperGroup.visible=!1;if(this.updateJumboScreen(e),this.updateSparks(t),this.targetPos.copy(this.baseCamPos),this.targetLook.copy(this.baseLook),e.mode==="replay"){const m=qt(a.z/zn,0,1),v=e.slowMoActive?-5.05:-3.95;this.targetPos.set(a.x*.48,Vl.lerp(this.baseCamPos.y,e.slowMoActive?1.1:1.32,m),Vl.lerp(this.baseCamPos.z,v,m)),this.targetLook.set(a.x*.25,Vl.lerp(-1.55,.28,m),-zn)}else e.mode==="sweep"&&e.sweepProgress<.55&&(this.targetPos.set(0,1.35,-3.5),this.targetLook.set(0,.25,-zn));const g=Math.min(1,t*(e.mode==="replay"?3.8:2.6));this.curCamPos.lerp(this.targetPos,g),this.curLook.lerp(this.targetLook,g);const _=this.shake*.065;this.camera.position.set(this.curCamPos.x+(Math.random()-.5)*_,this.curCamPos.y+(Math.random()-.5)*_,this.curCamPos.z),this.camera.lookAt(this.curLook),this.renderer.render(this.scene,this.camera),this.drawHudOverlay(e,t)}dispose(){this.pmrem.dispose(),this.renderer.dispose()}}const y_="skidespraeller_kids_v1";function uv(){try{return localStorage.getItem(y_)==="1"}catch{return!1}}const rb=[{emoji:"🔔",text:"Koklokke!"},{emoji:"💨",text:"Prut!"},{emoji:"🤢",text:"Bøvs!"},{emoji:"🦆",text:"Rap-rap!"},{emoji:"🐮",text:"Muh!"},{emoji:"🎺",text:"Wah-wah!"},{emoji:"🧸",text:"Piv!"},{emoji:"📯",text:"Trut!"},{emoji:"🤡",text:"Dyt!"},{emoji:"🐰",text:"Boing!"},{emoji:"😂",text:"Grin!"},{emoji:"🤪",text:"Skidespræller!"}],fv=[{id:"bo",name:"Bo",avatar:"bo",color:"#3aa0ff",isAi:!1},{id:"vanessa",name:"Vanessa",avatar:"vanessa",color:"#ff5fa8",isAi:!1}];function dv(s){return s==="vanessa"||s==="bunny"||s==="unicorn"?"vanessa":s==="bo"?Math.random()<.4?"vanessa":"bo":"auto"}function ji(s){return{x:s,z:0,rot:0,gut:!1,gone:!1}}function sb(){try{const s=new URLSearchParams(window.location.search).get("room");if(s&&s.trim().length>0)return s.trim().toUpperCase().slice(0,4)}catch{}}function ob(){var Re,Se;const s=Ft.useRef(null),e=Ft.useRef(null),t=Ft.useRef(null),i=Ft.useRef(null),o=Ft.useRef(null),[a,c]=Ft.useState("menu"),[u,d]=Ft.useState("disconnected"),[h,g]=Ft.useState(null),[_,m]=Ft.useState(null),[v,w]=Ft.useState(null),[E]=Ft.useState(sb),[S,y]=Ft.useState(Ye.sfxEnabled),[b,D]=Ft.useState(uv),[,P]=Ft.useState(0),N=()=>P(V=>V+1),T=Ft.useRef({screen:"menu",mode:"local",phase:"aim",players:fv.map(v0),cur:0,standingMask:xi,currentIsSplit:!1,aimX:0,ball:ji(0),pins:ps(xi),drag:null,replay:null,replayTime:0,replayEventIdx:0,saidSkide:!1,bonusSoundPlayed:!1,sweepTimer:0,sweepDelay:1,banner:null,reaction:null,aiTimer:0,pendingOutcome:null,pendingOnlineState:null,showHint:!0,kidsMode:uv(),myPlayerId:null,hostId:null,lastAimSent:0,overRecorded:!1,newRecord:!1,streakBannerShown:!1}),M=(V,$,Me=1.9)=>{T.current.banner={title:V,subtitle:$,t:0,duration:Me}},A=(V,$,Me,Ne)=>{T.current.reaction={id:`${Date.now()}-${Math.random()}`,avatar:V,color:$,name:Ne,text:Me,remaining:2.9},N()},U=V=>{var Me,Ne;const $=T.current;if($.hostId=V.hostId,g(V),V.phase==="lobby"){$.screen!=="online_lobby"&&($.screen="online_lobby",c("online_lobby")),$.players=V.players,$.cur=V.cur,$.standingMask=V.standingMask,$.currentIsSplit=V.currentIsSplit,$.pins=ps(V.standingMask),$.ball=ji(0),$.replay=null,$.phase="aim",$.overRecorded=!1,N();return}if(V.phase==="playing"){if($.mode="online",$.screen!=="playing"&&($.screen="playing",c("playing"),$.overRecorded=!1,$.newRecord=!1,$.showHint=!0),$.phase==="replay"||$.phase==="sweep"){$.pendingOnlineState=V;return}$.players=V.players,$.cur=V.cur,$.standingMask=V.standingMask,$.currentIsSplit=V.currentIsSplit,$.aimX=((Me=V.players[V.cur])==null?void 0:Me.aimX)??0,$.ball=ji($.aimX),$.pins=ps(V.standingMask),$.phase="aim",N();return}if(V.phase==="finished"){if($.mode="online",$.phase==="replay"||$.phase==="sweep"){$.pendingOnlineState=V;return}$.players=V.players,$.cur=V.cur,$.screen="over",c("over"),$.overRecorded||($.overRecorded=!0,$.newRecord=T0($.players),Ye.over(),(Ne=i.current)==null||Ne.spawnConfetti(100,!0)),N()}},I=(V,$,Me)=>{var zt;const Ne=T.current;Ne.replay=V,Ne.replayTime=0,Ne.replayEventIdx=0,Ne.saidSkide=!1,Ne.bonusSoundPlayed=!1,Ne.phase="replay",Ne.drag=null,Ne.showHint=!1,Ne.streakBannerShown=!1,(zt=i.current)==null||zt.triggerThrowLean(),Ye.whoosh(V.input.power/11),Ye.playThrowFlair(V.input.power,V.input.spin),Ye.rumbleStart();const ft=Ne.players[V.playerIndex],mt={streakCount:$,serverReaction:Me,playerName:(ft==null?void 0:ft.name)??"Spiller"};Ne._finishInfo=mt,N()},H=()=>{var sn,Pt,Qt,Ht,Yt,Xe,ct,j;const V=T.current,$=V.replay;if(!$)return;Ye.rumbleStop();const Me=V._finishInfo;$.knocked>0&&!V.saidSkide&&(V.saidSkide=!0,Ye.playSkide(dv((sn=V.players[$.playerIndex])==null?void 0:sn.avatar)));const Ne=(Me==null?void 0:Me.playerName)??((Pt=V.players[$.playerIndex])==null?void 0:Pt.name)??"Spiller",ft=(Me==null?void 0:Me.streakCount)??((Qt=V.pendingOutcome)==null?void 0:Qt.streakCount)??0,mt=sS($.resultKind,Ne,$.knocked,ft,$.leftSplit),zt=$.resultKind==="strike"||$.resultKind==="spare"||$.resultKind==="split_spare";M(mt.title,mt.subtitle,zt?2.1:1.55),$.resultKind==="strike"?(Ye.strike(ft),V.kidsMode&&window.setTimeout(()=>Ye.giggle(),480),(Ht=i.current)==null||Ht.spawnStrikeCelebration(ft),(Yt=i.current)==null||Yt.addShake(.6)):$.resultKind==="split_spare"||$.resultKind==="spare"?(Ye.spare(),V.kidsMode&&window.setTimeout(()=>Ye.giggle(),360),(Xe=i.current)==null||Xe.spawnSpareBurst(),(ct=i.current)==null||ct.triggerBunnyJump(1.6),(j=i.current)==null||j.addShake(.3)):$.resultKind==="gutter"||$.resultKind==="miss"?Ye.sad():Ye.playRollOutcomeFlair($.resultKind,$.knocked,$.leftSplit,V.kidsMode),($.resultKind==="spare"||$.resultKind==="split_spare")&&Ye.playRollOutcomeFlair($.resultKind,$.knocked,!1,V.kidsMode);const It=(Me==null?void 0:Me.serverReaction)??rS(V.players,$.playerIndex,$.resultKind,$.knocked,ft);if(It&&V.players[It.who]){const Et=V.players[It.who];A(Et.avatar,Et.color,It.text)}V.phase="sweep",V.sweepTimer=0,V.sweepDelay=zt?1.55:.9,N()},W=()=>{var Me,Ne;const V=T.current;if(V.mode==="online"){if(V.pendingOnlineState){const ft=V.pendingOnlineState;V.pendingOnlineState=null,V.phase="aim",U(ft)}else V.phase="aim",V.pins=ps(V.standingMask),V.ball=ji(V.aimX);V.replay=null,N();return}const $=V.pendingOutcome;if(V.pendingOutcome=null,V.replay=null,!$){V.phase="aim",N();return}if($.gameOver){V.screen="over",c("over"),V.overRecorded=!0,V.newRecord=T0(V.players),Ye.over(),(Me=i.current)==null||Me.spawnConfetti(105,!0),N();return}V.cur=$.nextCur,V.standingMask=$.nextStandingMask,V.currentIsSplit=$.nextIsSplit,V.aimX=((Ne=V.players[V.cur])==null?void 0:Ne.aimX)??0,V.ball=ji(V.aimX),V.pins=ps(V.standingMask),V.phase="aim",V.aiTimer=0,N()},k=V=>{const $=T.current;if($.screen!=="playing"||$.phase!=="aim")return;const Me=Math.floor(Math.random()*2e9)+1,Ne=xy(V,$.standingMask,$.cur,Me,$.currentIsSplit),ft=my($.players,$.cur,$.standingMask,Ne.knocked,Ne.standingAfterMask,$.currentIsSplit,Ne.resultKind==="gutter");$.pendingOutcome=ft,$.players[$.cur].aimX=V.x,I(Ne,ft.streakCount)},K=V=>{var Me;Ye.unlock(),Ye.click();const $=T.current;$.mode="local",$.players=V.map(v0),$.cur=0,$.standingMask=xi,$.currentIsSplit=!1,$.aimX=0,$.ball=ji(0),$.pins=ps(xi),$.drag=null,$.replay=null,$.pendingOutcome=null,$.pendingOnlineState=null,$.phase="aim",$.banner=null,$.reaction=null,$.aiTimer=0,$.showHint=!0,$.overRecorded=!1,$.newRecord=!1,$.screen="playing",c("playing"),(Me=i.current)==null||Me.resetCamera(),N()},re=()=>{const V=T.current;if(V.screen!=="playing"||V.phase!=="aim")return!1;const $=V.players[V.cur];return!$||$.isAi?!1:V.mode==="online"?$.id===V.myPlayerId:!0},ne=()=>{var $;const V=T.current;Ye.rumbleStop(),V.mode==="online"&&o.current&&(o.current.leaveRoom(),g(null),m(null),V.myPlayerId=null),V.screen="menu",V.mode="local",V.phase="aim",V.drag=null,V.replay=null,V.pendingOutcome=null,V.pendingOnlineState=null,V.banner=null,V.reaction=null,V.pins=ps(xi),V.ball=ji(0),($=i.current)==null||$.resetCamera(),c("menu"),N()};Ft.useEffect(()=>{const V=new eS;return o.current=V,V.setListeners({onConnChange:$=>d($),onRoomJoined:($,Me,Ne)=>{T.current.myPlayerId=Me,m(Me),w(null),U(Ne)},onRoomState:$=>{U($)},onAimUpdate:($,Me)=>{var ft;const Ne=T.current;Ne.mode!=="online"||Ne.phase!=="aim"||$===Ne.cur&&((ft=Ne.players[Ne.cur])==null?void 0:ft.id)!==Ne.myPlayerId&&(Ne.aimX=Me,Ne.ball=ji(Me))},onThrowBroadcast:($,Me,Ne)=>{T.current.mode==="online"&&I($,Me,Ne)},onReaction:$=>{var Me;$.emoji==="🔔"?Ye.playBell(.32):$.emoji==="💨"?Ye.fartPffft():$.emoji==="🤢"?Ye.burp():$.emoji==="🦆"?Ye.duckQuack():$.emoji==="🐮"?Ye.mooCow():$.emoji==="🎺"?Ye.sadTrombone():$.emoji==="🧸"?Ye.squeakyToy():$.emoji==="📯"?Ye.partyHorn():$.emoji==="🤡"?Ye.honk():$.emoji==="😂"?Ye.giggle():$.emoji==="🐰"?(Ye.boing(),(Me=i.current)==null||Me.triggerBunnyJump(1.4)):$.emoji==="🤪"&&Ye.playSkide("auto"),A($.avatar,$.color,`${$.emoji} ${$.text}`.trim(),$.playerName)},onError:$=>{w($)}}),E&&(V.connect(),T.current.screen="online_lobby",c("online_lobby")),()=>{V.disconnect()}},[E]),Ft.useEffect(()=>{const V=s.current,$=e.current,Me=t.current;if(!V||!$||!Me)return;const Ne=new ib($,Me);i.current=Ne;const ft=()=>{const He=V.getBoundingClientRect();Ne.resize(He.width||window.innerWidth,He.height||window.innerHeight)};ft();let mt=0,zt=performance.now(),It=!1;const sn=He=>{var ae;if(It)return;const de=Math.min(.033,(He-zt)/1e3);zt=He;const _e=T.current;if(_e.banner&&(_e.banner.t+=de,_e.banner.t>=_e.banner.duration&&(_e.banner=null)),_e.reaction&&(_e.reaction.remaining-=de,_e.reaction.remaining<=0&&(_e.reaction=null,N())),_e.mode==="local"&&_e.screen==="playing"&&_e.phase==="aim"){const ye=_e.players[_e.cur];if(ye!=null&&ye.isAi){if(_e.aiTimer+=de,_e.aiTimer>.5){const ge=qt(Math.sin(_e.aiTimer*3.1)*.16,-.35,.35);_e.aimX+=(ge-_e.aimX)*Math.min(1,4*de),_e.ball=ji(_e.aimX)}if(_e.aiTimer>1.75){_e.aiTimer=0;const ge=gv(Math.floor(Math.random()*2e9)+1),Pe=yy(_e.standingMask,ye.aiLevel??"normal",ge);Pe.bumpers=_e.kidsMode,_e.aimX=Pe.x,k(Pe)}}}let Ze=!1;if(_e.phase==="replay"&&_e.replay){const ye=_e.replay,ge=ye.strikeImpactTime;let Pe=1;for(ye.resultKind==="strike"&&ge!==null&&_e.replayTime>=ge-.05&&_e.replayTime<=ge+.42&&(Pe=.38,Ze=!0),_e.replayTime+=de*Pe;_e.replayEventIdx<ye.events.length&&ye.events[_e.replayEventIdx].t<=_e.replayTime;){const he=ye.events[_e.replayEventIdx++];he.kind==="clack"?(Ye.clack(he.power),Ne.spawnImpact(he.x,he.z,he.power),Ne.addShake(Math.min(.28,he.power*.25))):he.kind==="topple"?(Ye.playBell(.3),_e.saidSkide?_e.bonusSoundPlayed||(_e.bonusSoundPlayed=!0,Ye.playPinBonus(_e.kidsMode)):(_e.saidSkide=!0,Ye.playSkide(dv((ae=_e.players[ye.playerIndex])==null?void 0:ae.avatar)))):he.kind==="thud"?(Ye.thud(),Ne.spawnImpact(he.x,he.z,.45)):he.kind==="gutter"?Ye.gutter():he.kind==="boing"?(Ye.playBumperBounce(),Ne.spawnRainbowBoing(he.x,he.z),Ne.triggerBumperFlash(he.x<0?-1:1),Ne.triggerBunnyJump(.9)):he.kind==="clink"&&Ye.clink(he.power)}const Fe=XA(ye,_e.replayTime);_e.ball=Fe.ball,_e.pins=Fe.pins,_e.ball.gone?Ye.rumbleSet(0):_e.ball.gut?Ye.rumbleSet(.55):Ye.rumbleSet(qt(ye.input.power/10,.35,1)),_e.replayTime>=ye.duration&&H()}else if(_e.phase==="sweep"){const ye=_e.sweepTimer;_e.sweepTimer+=de,ye<_e.sweepDelay&&_e.sweepTimer>=_e.sweepDelay&&Ye.sweep(),_e.sweepTimer>=_e.sweepDelay+.92&&W()}const $e=_e.players[_e.cur]??_e.players[0],F=$e?Math.max(1,Math.min(3,($e.frames[$e.frame]||[]).length+1)):1,C=_e.phase==="sweep"&&_e.sweepTimer>=_e.sweepDelay?qt((_e.sweepTimer-_e.sweepDelay)/.9,0,1):0;Ne.render({mode:_e.screen==="menu"||_e.screen==="local_setup"||_e.screen==="online_lobby"?"menu":_e.screen==="over"?"over":_e.phase==="sweep"?"sweep":_e.phase==="replay"?"replay":"aim",activePlayerName:($e==null?void 0:$e.name)??"Bo",activePlayerAvatar:($e==null?void 0:$e.avatar)??"bo",activePlayerColor:($e==null?void 0:$e.color)??"#3aa0ff",activeIsAi:!!($e!=null&&$e.isAi),activeFrame:($e==null?void 0:$e.frame)??0,activeRoll:F,aimX:_e.aimX,canInteract:re(),ball:_e.ball,pins:_e.pins,drag:_e.drag,sweepProgress:C,banner:_e.banner,slowMoActive:Ze,kidsMode:_e.kidsMode},de),mt=requestAnimationFrame(sn)};mt=requestAnimationFrame(sn);const Pt=He=>{const de=$.getBoundingClientRect();return{x:He.clientX-de.left,y:He.clientY-de.top}},Qt=He=>{const de=T.current;if(de.aimX=He,de.ball=ji(He),de.players[de.cur]&&(de.players[de.cur].aimX=He),de.mode==="online"&&o.current){const _e=performance.now();_e-de.lastAimSent>60&&(de.lastAimSent=_e,o.current.send({type:"aim_update",aimX:He}))}},Ht=He=>{if(Ye.unlock(),!re())return;He.cancelable&&He.preventDefault();const de=Pt(He),_e=qt(Ne.laneXFromScreen(de.x),-.54,.54),Ze=Ne.isInPositionZone(de.y)?"position":"aim";T.current.drag={mode:Ze,sx:de.x,sy:de.y,pts:[{x:de.x,y:de.y,t:performance.now()}]},Qt(_e);try{$.setPointerCapture(He.pointerId)}catch{}},Yt=He=>{const de=T.current.drag;if(!de)return;const _e=Pt(He),Ze=performance.now();de.pts.push({x:_e.x,y:_e.y,t:Ze}),de.pts.length>40&&de.pts.shift(),de.mode==="position"&&(_e.y-de.sy<-34?(de.mode="aim",de.sx=_e.x,de.sy=_e.y,de.pts=[{x:_e.x,y:_e.y,t:Ze}]):Qt(qt(Ne.laneXFromScreen(_e.x),-.54,.54)))},Xe=He=>{var C;const de=T.current,_e=de.drag;if(!_e||(de.drag=null,Ye.unlock(),!re()))return;const Ze=Pt(He);if(_e.pts.push({x:Ze.x,y:Ze.y,t:performance.now()}),_e.mode==="position")return;const $e=WA(_e,de.aimX);if(!$e){M("👆","Swipe opad for at kaste!",1.1);return}const F={...$e,bumpers:de.kidsMode};de.mode==="online"?((C=o.current)==null||C.send({type:"throw_ball",input:F}),de.showHint=!1):k(F)},ct=()=>{T.current.drag=null},j=He=>{var _e;if(!re())return;const de=T.current;if(He.code==="ArrowLeft")Qt(qt(de.aimX-.05,-.54,.54));else if(He.code==="ArrowRight")Qt(qt(de.aimX+.05,-.54,.54));else if(He.code==="Space"||He.code==="ArrowUp"){He.preventDefault();const Ze={x:de.aimX,ang:-de.aimX*.055,power:8.8,spin:0,bumpers:de.kidsMode};de.mode==="online"?(_e=o.current)==null||_e.send({type:"throw_ball",input:Ze}):k(Ze)}},Et=()=>Ye.unlock(),Mt=["touchstart","pointerdown","click"];return Mt.forEach(He=>window.addEventListener(He,Et,{passive:!0,capture:!0})),$.addEventListener("pointerdown",Ht,{passive:!1}),$.addEventListener("pointermove",Yt,{passive:!1}),$.addEventListener("pointerup",Xe),$.addEventListener("pointercancel",ct),window.addEventListener("keydown",j),window.addEventListener("resize",ft),()=>{It=!0,cancelAnimationFrame(mt),Mt.forEach(He=>window.removeEventListener(He,Et,{capture:!0})),$.removeEventListener("pointerdown",Ht),$.removeEventListener("pointermove",Yt),$.removeEventListener("pointerup",Xe),$.removeEventListener("pointercancel",ct),window.removeEventListener("keydown",j),window.removeEventListener("resize",ft),Ne.dispose(),Ye.rumbleStop()}},[]);const O=T.current,z=O.mode==="online",Y=!!(z&&_&&O.hostId===_),X=a==="playing"&&O.phase==="aim"&&!((Re=O.players[O.cur])!=null&&Re.isAi)&&(!z||((Se=O.players[O.cur])==null?void 0:Se.id)===_),B=()=>{var V;Ye.unlock(),Ye.click(),w(null),(V=o.current)==null||V.connect(),T.current.screen="online_lobby",c("online_lobby")},te=()=>{const V=!S;y(V),Ye.setSfxEnabled(V)},Le=()=>{var $;Ye.unlock();const V=!b;D(V),T.current.kidsMode=V;try{localStorage.setItem(y_,V?"1":"0")}catch{}V?(Ye.bunnyHop(),($=i.current)==null||$.triggerBunnyJump(1.6),M("🐰 BØRNE-SJOV!","Kaniner, regnbue & bander er TIL!",1.5)):Ye.click()},ie=V=>{var $,Me;Ye.unlock(),V==="vanessa"?Ye.playSkide("vanessa"):V==="bo"?Ye.playSkide("bo"):V==="fart"?Ye.fartPffft():V==="burp"?Ye.burp():V==="duck"?Ye.duckQuack():V==="moo"?Ye.mooCow():V==="trombone"?Ye.sadTrombone():V==="squeak"?Ye.squeakyToy():V==="horn"?Ye.partyHorn():V==="honk"?Ye.honk():V==="giggle"?(Ye.giggle(),($=i.current)==null||$.triggerBunnyJump(1.1)):V==="boing"&&(Ye.boing(),(Me=i.current)==null||Me.triggerBunnyJump(1.2))},xe=()=>{Ye.testSound(),y(!0)},Ee=()=>{var V;Ye.unlock(),Ye.click(),z?(V=o.current)==null||V.send({type:"rematch"}):K(O.players.map($=>({id:$.id,name:$.name,avatar:$.avatar,color:$.color,isAi:$.isAi,aiLevel:$.aiLevel})))};return Q.jsxs("div",{ref:s,className:"app-root",children:[Q.jsx("canvas",{ref:e,className:"game-canvas"}),Q.jsx("canvas",{ref:t,className:"game-canvas",style:{pointerEvents:"none"}}),z&&a==="playing"&&u!=="connected"&&Q.jsx("div",{className:"conn-pill",children:u==="connecting"?"Forbinder igen...":"Offline – prøver igen"}),(a==="playing"||a==="over")&&Q.jsx(iS,{players:O.players,cur:O.cur,roomCode:z?h==null?void 0:h.code:null,isMyTurn:z&&X,isOver:a==="over"}),a==="playing"&&O.showHint&&X&&Q.jsx("div",{className:"hint-pill",children:"👆 Swipe opad · træk nederst for at flytte"}),a==="playing"&&z&&!X&&Q.jsx("div",{className:"spectator-bar","aria-label":"Hurtige reaktioner",children:rb.map(V=>Q.jsxs("button",{type:"button",className:"react-btn",onClick:()=>{var $;Ye.unlock(),($=o.current)==null||$.send({type:"send_reaction",emoji:V.emoji,text:V.text})},children:[V.emoji," ",V.text]},V.text))}),O.reaction&&a!=="menu"&&Q.jsxs("div",{className:"reaction-toast",children:[Q.jsxs("div",{className:"reaction-bubble",children:[O.reaction.name?Q.jsx("div",{style:{fontSize:11,color:"#c8102e",fontWeight:900},children:O.reaction.name}):null,O.reaction.text]}),Q.jsx(Ss,{avatar:O.reaction.avatar,size:58,active:!0,color:O.reaction.color})]}),Q.jsx(Ey,{showMenuBtn:a!=="menu",sfxOn:S,kidsMode:b,onToggleSfx:te,onToggleKidsMode:Le,onPlayFunny:ie,onTestSound:xe,onMenu:ne}),a==="menu"&&Q.jsx(Cy,{kidsMode:b,onToggleKidsMode:Le,onQuickPlay:()=>K(fv),onOpenOnline:B,onOpenLocalSetup:()=>{Ye.unlock(),Ye.click(),T.current.screen="local_setup",c("local_setup")},onTestSound:xe}),a==="local_setup"&&Q.jsx(by,{onStart:V=>K(V),onCancel:()=>{T.current.screen="menu",c("menu")}}),a==="online_lobby"&&Q.jsx(tS,{initialCode:E,connState:u,room:h,playerId:_,error:v,onCreateRoom:(V,$)=>{var Me;Ye.unlock(),w(null),(Me=o.current)==null||Me.send({type:"create_room",name:V,avatar:$})},onJoinRoom:(V,$,Me)=>{var Ne;Ye.unlock(),w(null),(Ne=o.current)==null||Ne.send({type:"join_room",code:V,name:$,avatar:Me})},onUpdateProfile:(V,$)=>{var Me;(Me=o.current)==null||Me.send({type:"update_profile",name:V,avatar:$})},onAddAi:V=>{var $;($=o.current)==null||$.send({type:"add_ai",level:V})},onRemovePlayer:V=>{var $;($=o.current)==null||$.send({type:"remove_player",playerId:V})},onStartGame:()=>{var V;Ye.unlock(),(V=o.current)==null||V.send({type:"start_game"})},onLeave:()=>{var V;(V=o.current)==null||V.leaveRoom(),g(null),m(null),w(null),T.current.myPlayerId=null},onBack:ne}),a==="over"&&Q.jsx(Ty,{players:O.players,isOnline:z,isHost:Y,newRecord:O.newRecord,onRematch:Ee,onMenu:ne})]})}uy.createRoot(document.getElementById("root")).render(Q.jsx(Ft.StrictMode,{children:Q.jsx(ob,{})}));
