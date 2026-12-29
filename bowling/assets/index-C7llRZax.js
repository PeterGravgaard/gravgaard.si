var Qx=Object.defineProperty;var ey=(s,e,t)=>e in s?Qx(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Ue=(s,e,t)=>ey(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=t(a);fetch(a.href,o)}})();function ty(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Mf={exports:{}},mo={},wf={exports:{}},Lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function ny(){if(f0)return Lt;f0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),o=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function m(k){return k===null||typeof k!="object"?null:(k=_&&k[_]||k["@@iterator"],typeof k=="function"?k:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function S(k,ie,ye){this.props=k,this.context=ie,this.refs=E,this.updater=ye||g}S.prototype.isReactComponent={},S.prototype.setState=function(k,ie){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ie,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function y(){}y.prototype=S.prototype;function b(k,ie,ye){this.props=k,this.context=ie,this.refs=E,this.updater=ye||g}var U=b.prototype=new y;U.constructor=b,w(U,S.prototype),U.isPureReactComponent=!0;var C=Array.isArray,D=Object.prototype.hasOwnProperty,T={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function A(k,ie,ye){var re,_e={},Me=null,Pe=null;if(ie!=null)for(re in ie.ref!==void 0&&(Pe=ie.ref),ie.key!==void 0&&(Me=""+ie.key),ie)D.call(ie,re)&&!M.hasOwnProperty(re)&&(_e[re]=ie[re]);var xe=arguments.length-2;if(xe===1)_e.children=ye;else if(1<xe){for(var Be=Array(xe),Et=0;Et<xe;Et++)Be[Et]=arguments[Et+2];_e.children=Be}if(k&&k.defaultProps)for(re in xe=k.defaultProps,xe)_e[re]===void 0&&(_e[re]=xe[re]);return{$$typeof:s,type:k,key:Me,ref:Pe,props:_e,_owner:T.current}}function I(k,ie){return{$$typeof:s,type:k.type,key:ie,ref:k.ref,props:k.props,_owner:k._owner}}function N(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function H(k){var ie={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(ye){return ie[ye]})}var V=/\/+/g;function O(k,ie){return typeof k=="object"&&k!==null&&k.key!=null?H(""+k.key):ie.toString(36)}function K(k,ie,ye,re,_e){var Me=typeof k;(Me==="undefined"||Me==="boolean")&&(k=null);var Pe=!1;if(k===null)Pe=!0;else switch(Me){case"string":case"number":Pe=!0;break;case"object":switch(k.$$typeof){case s:case e:Pe=!0}}if(Pe)return Pe=k,_e=_e(Pe),k=re===""?"."+O(Pe,0):re,C(_e)?(ye="",k!=null&&(ye=k.replace(V,"$&/")+"/"),K(_e,ie,ye,"",function(Et){return Et})):_e!=null&&(N(_e)&&(_e=I(_e,ye+(!_e.key||Pe&&Pe.key===_e.key?"":(""+_e.key).replace(V,"$&/")+"/")+k)),ie.push(_e)),1;if(Pe=0,re=re===""?".":re+":",C(k))for(var xe=0;xe<k.length;xe++){Me=k[xe];var Be=re+O(Me,xe);Pe+=K(Me,ie,ye,Be,_e)}else if(Be=m(k),typeof Be=="function")for(k=Be.call(k),xe=0;!(Me=k.next()).done;)Me=Me.value,Be=re+O(Me,xe++),Pe+=K(Me,ie,ye,Be,_e);else if(Me==="object")throw ie=String(k),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Pe}function oe(k,ie,ye){if(k==null)return k;var re=[],_e=0;return K(k,re,"","",function(Me){return ie.call(ye,Me,_e++)}),re}function se(k){if(k._status===-1){var ie=k._result;ie=ie(),ie.then(function(ye){(k._status===0||k._status===-1)&&(k._status=1,k._result=ye)},function(ye){(k._status===0||k._status===-1)&&(k._status=2,k._result=ye)}),k._status===-1&&(k._status=0,k._result=ie)}if(k._status===1)return k._result.default;throw k._result}var B={current:null},z={transition:null},q={ReactCurrentDispatcher:B,ReactCurrentBatchConfig:z,ReactCurrentOwner:T};function X(){throw Error("act(...) is not supported in production builds of React.")}return Lt.Children={map:oe,forEach:function(k,ie,ye){oe(k,function(){ie.apply(this,arguments)},ye)},count:function(k){var ie=0;return oe(k,function(){ie++}),ie},toArray:function(k){return oe(k,function(ie){return ie})||[]},only:function(k){if(!N(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Lt.Component=S,Lt.Fragment=t,Lt.Profiler=a,Lt.PureComponent=b,Lt.StrictMode=i,Lt.Suspense=d,Lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,Lt.act=X,Lt.cloneElement=function(k,ie,ye){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var re=w({},k.props),_e=k.key,Me=k.ref,Pe=k._owner;if(ie!=null){if(ie.ref!==void 0&&(Me=ie.ref,Pe=T.current),ie.key!==void 0&&(_e=""+ie.key),k.type&&k.type.defaultProps)var xe=k.type.defaultProps;for(Be in ie)D.call(ie,Be)&&!M.hasOwnProperty(Be)&&(re[Be]=ie[Be]===void 0&&xe!==void 0?xe[Be]:ie[Be])}var Be=arguments.length-2;if(Be===1)re.children=ye;else if(1<Be){xe=Array(Be);for(var Et=0;Et<Be;Et++)xe[Et]=arguments[Et+2];re.children=xe}return{$$typeof:s,type:k.type,key:_e,ref:Me,props:re,_owner:Pe}},Lt.createContext=function(k){return k={$$typeof:c,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:o,_context:k},k.Consumer=k},Lt.createElement=A,Lt.createFactory=function(k){var ie=A.bind(null,k);return ie.type=k,ie},Lt.createRef=function(){return{current:null}},Lt.forwardRef=function(k){return{$$typeof:u,render:k}},Lt.isValidElement=N,Lt.lazy=function(k){return{$$typeof:v,_payload:{_status:-1,_result:k},_init:se}},Lt.memo=function(k,ie){return{$$typeof:h,type:k,compare:ie===void 0?null:ie}},Lt.startTransition=function(k){var ie=z.transition;z.transition={};try{k()}finally{z.transition=ie}},Lt.unstable_act=X,Lt.useCallback=function(k,ie){return B.current.useCallback(k,ie)},Lt.useContext=function(k){return B.current.useContext(k)},Lt.useDebugValue=function(){},Lt.useDeferredValue=function(k){return B.current.useDeferredValue(k)},Lt.useEffect=function(k,ie){return B.current.useEffect(k,ie)},Lt.useId=function(){return B.current.useId()},Lt.useImperativeHandle=function(k,ie,ye){return B.current.useImperativeHandle(k,ie,ye)},Lt.useInsertionEffect=function(k,ie){return B.current.useInsertionEffect(k,ie)},Lt.useLayoutEffect=function(k,ie){return B.current.useLayoutEffect(k,ie)},Lt.useMemo=function(k,ie){return B.current.useMemo(k,ie)},Lt.useReducer=function(k,ie,ye){return B.current.useReducer(k,ie,ye)},Lt.useRef=function(k){return B.current.useRef(k)},Lt.useState=function(k){return B.current.useState(k)},Lt.useSyncExternalStore=function(k,ie,ye){return B.current.useSyncExternalStore(k,ie,ye)},Lt.useTransition=function(){return B.current.useTransition()},Lt.version="18.3.1",Lt}var d0;function _h(){return d0||(d0=1,wf.exports=ny()),wf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function iy(){if(h0)return mo;h0=1;var s=_h(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var v,_={},m=null,g=null;h!==void 0&&(m=""+h),d.key!==void 0&&(m=""+d.key),d.ref!==void 0&&(g=d.ref);for(v in d)i.call(d,v)&&!o.hasOwnProperty(v)&&(_[v]=d[v]);if(u&&u.defaultProps)for(v in d=u.defaultProps,d)_[v]===void 0&&(_[v]=d[v]);return{$$typeof:e,type:u,key:m,ref:g,props:_,_owner:a.current}}return mo.Fragment=t,mo.jsx=c,mo.jsxs=c,mo}var p0;function ry(){return p0||(p0=1,Mf.exports=iy()),Mf.exports}var ee=ry(),Ut=_h(),Gl={},Ef={exports:{}},Qn={},Tf={exports:{}},Af={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function sy(){return m0||(m0=1,(function(s){function e(z,q){var X=z.length;z.push(q);e:for(;0<X;){var k=X-1>>>1,ie=z[k];if(0<a(ie,q))z[k]=q,z[X]=ie,X=k;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var q=z[0],X=z.pop();if(X!==q){z[0]=X;e:for(var k=0,ie=z.length,ye=ie>>>1;k<ye;){var re=2*(k+1)-1,_e=z[re],Me=re+1,Pe=z[Me];if(0>a(_e,X))Me<ie&&0>a(Pe,_e)?(z[k]=Pe,z[Me]=X,k=Me):(z[k]=_e,z[re]=X,k=re);else if(Me<ie&&0>a(Pe,X))z[k]=Pe,z[Me]=X,k=Me;else break e}}return q}function a(z,q){var X=z.sortIndex-q.sortIndex;return X!==0?X:z.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;s.unstable_now=function(){return o.now()}}else{var c=Date,u=c.now();s.unstable_now=function(){return c.now()-u}}var d=[],h=[],v=1,_=null,m=3,g=!1,w=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(z){for(var q=t(h);q!==null;){if(q.callback===null)i(h);else if(q.startTime<=z)i(h),q.sortIndex=q.expirationTime,e(d,q);else break;q=t(h)}}function C(z){if(E=!1,U(z),!w)if(t(d)!==null)w=!0,se(D);else{var q=t(h);q!==null&&B(C,q.startTime-z)}}function D(z,q){w=!1,E&&(E=!1,y(A),A=-1),g=!0;var X=m;try{for(U(q),_=t(d);_!==null&&(!(_.expirationTime>q)||z&&!H());){var k=_.callback;if(typeof k=="function"){_.callback=null,m=_.priorityLevel;var ie=k(_.expirationTime<=q);q=s.unstable_now(),typeof ie=="function"?_.callback=ie:_===t(d)&&i(d),U(q)}else i(d);_=t(d)}if(_!==null)var ye=!0;else{var re=t(h);re!==null&&B(C,re.startTime-q),ye=!1}return ye}finally{_=null,m=X,g=!1}}var T=!1,M=null,A=-1,I=5,N=-1;function H(){return!(s.unstable_now()-N<I)}function V(){if(M!==null){var z=s.unstable_now();N=z;var q=!0;try{q=M(!0,z)}finally{q?O():(T=!1,M=null)}}else T=!1}var O;if(typeof b=="function")O=function(){b(V)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,oe=K.port2;K.port1.onmessage=V,O=function(){oe.postMessage(null)}}else O=function(){S(V,0)};function se(z){M=z,T||(T=!0,O())}function B(z,q){A=S(function(){z(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_continueExecution=function(){w||g||(w=!0,se(D))},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(z){switch(m){case 1:case 2:case 3:var q=3;break;default:q=m}var X=m;m=q;try{return z()}finally{m=X}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(z,q){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var X=m;m=z;try{return q()}finally{m=X}},s.unstable_scheduleCallback=function(z,q,X){var k=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?k+X:k):X=k,z){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=X+ie,z={id:v++,callback:q,priorityLevel:z,startTime:X,expirationTime:ie,sortIndex:-1},X>k?(z.sortIndex=X,e(h,z),t(d)===null&&z===t(h)&&(E?(y(A),A=-1):E=!0,B(C,X-k))):(z.sortIndex=ie,e(d,z),w||g||(w=!0,se(D))),z},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(z){var q=m;return function(){var X=m;m=q;try{return z.apply(this,arguments)}finally{m=X}}}})(Af)),Af}var g0;function ay(){return g0||(g0=1,Tf.exports=sy()),Tf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function oy(){if(v0)return Qn;v0=1;var s=_h(),e=ay();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,a={};function o(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(a[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},_={};function m(n){return d.call(_,n)?!0:d.call(v,n)?!1:h.test(n)?_[n]=!0:(v[n]=!0,!1)}function g(n,r,l,f){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,r,l,f){if(r===null||typeof r>"u"||g(n,r,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,f,p,x,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=x,this.removeEmptyString=R}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,b);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,r,l,f){var p=S.hasOwnProperty(r)?S[r]:null;(p!==null?p.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(w(r,l,p,f)&&(l=null),f||p===null?m(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(r=p.attributeName,f=p.attributeNamespace,l===null?n.removeAttribute(r):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,f?n.setAttributeNS(f,r,l):n.setAttribute(r,l))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),T=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),H=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),B=Symbol.for("react.offscreen"),z=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var X=Object.assign,k;function ie(n){if(k===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);k=r&&r[1]||""}return`
`+k+n}var ye=!1;function re(n,r){if(!n||ye)return"";ye=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(pe){var f=pe}Reflect.construct(n,[],r)}else{try{r.call()}catch(pe){f=pe}n.call(r.prototype)}else{try{throw Error()}catch(pe){f=pe}n()}}catch(pe){if(pe&&f&&typeof pe.stack=="string"){for(var p=pe.stack.split(`
`),x=f.stack.split(`
`),R=p.length-1,G=x.length-1;1<=R&&0<=G&&p[R]!==x[G];)G--;for(;1<=R&&0<=G;R--,G--)if(p[R]!==x[G]){if(R!==1||G!==1)do if(R--,G--,0>G||p[R]!==x[G]){var Q=`
`+p[R].replace(" at new "," at ");return n.displayName&&Q.includes("<anonymous>")&&(Q=Q.replace("<anonymous>",n.displayName)),Q}while(1<=R&&0<=G);break}}}finally{ye=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ie(n):""}function _e(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=re(n.type,!1),n;case 11:return n=re(n.type.render,!1),n;case 1:return n=re(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case T:return"Portal";case I:return"Profiler";case A:return"StrictMode";case O:return"Suspense";case K:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case N:return(n._context.displayName||"Context")+".Provider";case V:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return r=n.displayName||null,r!==null?r:Me(n.type)||"Memo";case se:r=n._payload,n=n._init;try{return Me(n(r))}catch{}}return null}function Pe(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(r);case 8:return r===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Be(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Et(n){var r=Be(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),f=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,x=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(R){f=""+R,x.call(this,R)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(R){f=""+R},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function ot(n){n._valueTracker||(n._valueTracker=Et(n))}function Ct(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),f="";return n&&(f=Be(n)?n.checked?"true":"false":n.value),n=f,n!==l?(r.setValue(n),!0):!1}function kt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function St(n,r){var l=r.checked;return X({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function en(n,r){var l=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;l=xe(r.value!=null?r.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function $(n,r){r=r.checked,r!=null&&U(n,"checked",r,!1)}function Z(n,r){$(n,r);var l=xe(r.value),f=r.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Ye(n,r.type,l):r.hasOwnProperty("defaultValue")&&Ye(n,r.type,xe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Ge(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Ye(n,r,l){(r!=="number"||kt(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var mt=Array.isArray;function Vt(n,r,l,f){if(n=n.options,r){r={};for(var p=0;p<l.length;p++)r["$"+l[p]]=!0;for(l=0;l<n.length;l++)p=r.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&f&&(n[l].defaultSelected=!0)}else{for(l=""+xe(l),r=null,p=0;p<n.length;p++){if(n[p].value===l){n[p].selected=!0,f&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function Ve(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return X({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function lt(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(mt(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:xe(l)}}function Y(n,r){var l=xe(r.value),f=xe(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function Tt(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function gt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ut(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?gt(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Te,Bt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,f,p){MSApp.execUnsafeLocalFunction(function(){return n(r,l,f,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Te=Te||document.createElement("div"),Te.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function nt(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var ct={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(ct).forEach(function(n){F.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),ct[r]=ct[n]})});function P(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||ct.hasOwnProperty(n)&&ct[n]?(""+r).trim():r+"px"}function te(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var f=l.indexOf("--")===0,p=P(l,r[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,p):n[l]=p}}var fe=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function j(n,r){if(r){if(fe[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Re(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ae=null;function ge(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ve=null,Ne=null,De=null;function W(n){if(n=Qa(n)){if(typeof ve!="function")throw Error(t(280));var r=n.stateNode;r&&(r=il(r),ve(n.stateNode,n.type,r))}}function me(n){Ne?De?De.push(n):De=[n]:Ne=n}function we(){if(Ne){var n=Ne,r=De;if(De=Ne=null,W(n),r)for(n=0;n<r.length;n++)W(r[n])}}function Se(n,r){return n(r)}function ke(){}var ze=!1;function dt(n,r,l){if(ze)return n(r,l);ze=!0;try{return Se(n,r,l)}finally{ze=!1,(Ne!==null||De!==null)&&(ke(),we())}}function Ee(n,r){var l=n.stateNode;if(l===null)return null;var f=il(l);if(f===null)return null;l=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Mt=!1;if(u)try{var Ke={};Object.defineProperty(Ke,"passive",{get:function(){Mt=!0}}),window.addEventListener("test",Ke,Ke),window.removeEventListener("test",Ke,Ke)}catch{Mt=!1}function We(n,r,l,f,p,x,R,G,Q){var pe=Array.prototype.slice.call(arguments,3);try{r.apply(l,pe)}catch(Ce){this.onError(Ce)}}var xt=!1,tn=null,Nn=!1,Ns=null,Ia={onError:function(n){xt=!0,tn=n}};function Xc(n,r,l,f,p,x,R,G,Q){xt=!1,tn=null,We.apply(Ia,arguments)}function ko(n,r,l,f,p,x,R,G,Q){if(Xc.apply(this,arguments),xt){if(xt){var pe=tn;xt=!1,tn=null}else throw Error(t(198));Nn||(Nn=!0,Ns=pe)}}function ki(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Bi(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Is(n){if(ki(n)!==n)throw Error(t(188))}function Bo(n){var r=n.alternate;if(!r){if(r=ki(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,f=r;;){var p=l.return;if(p===null)break;var x=p.alternate;if(x===null){if(f=p.return,f!==null){l=f;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===l)return Is(p),n;if(x===f)return Is(p),r;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=p,f=x;else{for(var R=!1,G=p.child;G;){if(G===l){R=!0,l=p,f=x;break}if(G===f){R=!0,f=p,l=x;break}G=G.sibling}if(!R){for(G=x.child;G;){if(G===l){R=!0,l=x,f=p;break}if(G===f){R=!0,f=x,l=p;break}G=G.sibling}if(!R)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function Da(n){return n=Bo(n),n!==null?ts(n):null}function ts(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=ts(n);if(r!==null)return r;n=n.sibling}return null}var Ua=e.unstable_scheduleCallback,Fa=e.unstable_cancelCallback,ns=e.unstable_shouldYield,qc=e.unstable_requestPaint,an=e.unstable_now,zo=e.unstable_getCurrentPriorityLevel,Oa=e.unstable_ImmediatePriority,Ho=e.unstable_UserBlockingPriority,Ds=e.unstable_NormalPriority,Go=e.unstable_LowPriority,L=e.unstable_IdlePriority,J=null,de=null;function ce(n){if(de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(J,n,void 0,(n.current.flags&128)===128)}catch{}}var le=Math.clz32?Math.clz32:Oe,Fe=Math.log,Ze=Math.LN2;function Oe(n){return n>>>=0,n===0?32:31-(Fe(n)/Ze|0)|0}var Xe=64,st=4194304;function ft(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function At(n,r){var l=n.pendingLanes;if(l===0)return 0;var f=0,p=n.suspendedLanes,x=n.pingedLanes,R=l&268435455;if(R!==0){var G=R&~p;G!==0?f=ft(G):(x&=R,x!==0&&(f=ft(x)))}else R=l&~p,R!==0?f=ft(R):x!==0&&(f=ft(x));if(f===0)return 0;if(r!==0&&r!==f&&(r&p)===0&&(p=f&-f,x=r&-r,p>=x||p===16&&(x&4194240)!==0))return r;if((f&4)!==0&&(f|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=f;0<r;)l=31-le(r),p=1<<l,f|=n[l],r&=~p;return f}function et(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,r){for(var l=n.suspendedLanes,f=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var R=31-le(x),G=1<<R,Q=p[R];Q===-1?((G&l)===0||(G&f)!==0)&&(p[R]=et(G,r)):Q<=r&&(n.expiredLanes|=G),x&=~G}}function Jt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Xt(){var n=Xe;return Xe<<=1,(Xe&4194240)===0&&(Xe=64),n}function Wt(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function un(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-le(r),n[r]=l}function Je(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var p=31-le(l),x=1<<p;r[p]=0,f[p]=-1,n[p]=-1,l&=~x}}function _n(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var f=31-le(l),p=1<<f;p&r|n[f]&r&&(n[f]|=r),l&=~p}}var it=0;function zi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,Er,Si,Hi,It,fn=!1,In=[],Ot=null,jt=null,yn=null,Tr=new Map,ka=new Map,Ar=[],S_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $h(n,r){switch(n){case"focusin":case"focusout":Ot=null;break;case"dragenter":case"dragleave":jt=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":Tr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":ka.delete(r.pointerId)}}function Ba(n,r,l,f,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:r,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[p]},r!==null&&(r=Qa(r),r!==null&&Er(r)),n):(n.eventSystemFlags|=f,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function M_(n,r,l,f,p){switch(r){case"focusin":return Ot=Ba(Ot,n,r,l,f,p),!0;case"dragenter":return jt=Ba(jt,n,r,l,f,p),!0;case"mouseover":return yn=Ba(yn,n,r,l,f,p),!0;case"pointerover":var x=p.pointerId;return Tr.set(x,Ba(Tr.get(x)||null,n,r,l,f,p)),!0;case"gotpointercapture":return x=p.pointerId,ka.set(x,Ba(ka.get(x)||null,n,r,l,f,p)),!0}return!1}function jh(n){var r=is(n.target);if(r!==null){var l=ki(r);if(l!==null){if(r=l.tag,r===13){if(r=Bi(l),r!==null){n.blockedOn=r,It(n.priority,function(){Si(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Vo(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=$c(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);Ae=f,l.target.dispatchEvent(f),Ae=null}else return r=Qa(l),r!==null&&Er(r),n.blockedOn=l,!1;r.shift()}return!0}function Kh(n,r,l){Vo(n)&&l.delete(r)}function w_(){fn=!1,Ot!==null&&Vo(Ot)&&(Ot=null),jt!==null&&Vo(jt)&&(jt=null),yn!==null&&Vo(yn)&&(yn=null),Tr.forEach(Kh),ka.forEach(Kh)}function za(n,r){n.blockedOn===r&&(n.blockedOn=null,fn||(fn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,w_)))}function Ha(n){function r(p){return za(p,n)}if(0<In.length){za(In[0],n);for(var l=1;l<In.length;l++){var f=In[l];f.blockedOn===n&&(f.blockedOn=null)}}for(Ot!==null&&za(Ot,n),jt!==null&&za(jt,n),yn!==null&&za(yn,n),Tr.forEach(r),ka.forEach(r),l=0;l<Ar.length;l++)f=Ar[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<Ar.length&&(l=Ar[0],l.blockedOn===null);)jh(l),l.blockedOn===null&&Ar.shift()}var Us=C.ReactCurrentBatchConfig,Wo=!0;function E_(n,r,l,f){var p=it,x=Us.transition;Us.transition=null;try{it=1,Yc(n,r,l,f)}finally{it=p,Us.transition=x}}function T_(n,r,l,f){var p=it,x=Us.transition;Us.transition=null;try{it=4,Yc(n,r,l,f)}finally{it=p,Us.transition=x}}function Yc(n,r,l,f){if(Wo){var p=$c(n,r,l,f);if(p===null)fu(n,r,f,Xo,l),$h(n,f);else if(M_(p,n,r,l,f))f.stopPropagation();else if($h(n,f),r&4&&-1<S_.indexOf(n)){for(;p!==null;){var x=Qa(p);if(x!==null&&xn(x),x=$c(n,r,l,f),x===null&&fu(n,r,f,Xo,l),x===p)break;p=x}p!==null&&f.stopPropagation()}else fu(n,r,f,null,l)}}var Xo=null;function $c(n,r,l,f){if(Xo=null,n=ge(f),n=is(n),n!==null)if(r=ki(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Bi(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Xo=n,null}function Zh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zo()){case Oa:return 1;case Ho:return 4;case Ds:case Go:return 16;case L:return 536870912;default:return 16}default:return 16}}var br=null,jc=null,qo=null;function Jh(){if(qo)return qo;var n,r=jc,l=r.length,f,p="value"in br?br.value:br.textContent,x=p.length;for(n=0;n<l&&r[n]===p[n];n++);var R=l-n;for(f=1;f<=R&&r[l-f]===p[x-f];f++);return qo=p.slice(n,1<f?1-f:void 0)}function Yo(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function $o(){return!0}function Qh(){return!1}function ii(n){function r(l,f,p,x,R){this._reactName=l,this._targetInst=p,this.type=f,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(l=n[G],this[G]=l?l(x):x[G]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?$o:Qh,this.isPropagationStopped=Qh,this}return X(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),r}var Fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kc=ii(Fs),Ga=X({},Fs,{view:0,detail:0}),A_=ii(Ga),Zc,Jc,Va,jo=X({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Va&&(Va&&n.type==="mousemove"?(Zc=n.screenX-Va.screenX,Jc=n.screenY-Va.screenY):Jc=Zc=0,Va=n),Zc)},movementY:function(n){return"movementY"in n?n.movementY:Jc}}),ep=ii(jo),b_=X({},jo,{dataTransfer:0}),R_=ii(b_),C_=X({},Ga,{relatedTarget:0}),Qc=ii(C_),P_=X({},Fs,{animationName:0,elapsedTime:0,pseudoElement:0}),L_=ii(P_),N_=X({},Fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),I_=ii(N_),D_=X({},Fs,{data:0}),tp=ii(D_),U_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},F_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},O_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function k_(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=O_[n])?!!r[n]:!1}function eu(){return k_}var B_=X({},Ga,{key:function(n){if(n.key){var r=U_[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Yo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?F_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eu,charCode:function(n){return n.type==="keypress"?Yo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Yo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),z_=ii(B_),H_=X({},jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),np=ii(H_),G_=X({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eu}),V_=ii(G_),W_=X({},Fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),X_=ii(W_),q_=X({},jo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Y_=ii(q_),$_=[9,13,27,32],tu=u&&"CompositionEvent"in window,Wa=null;u&&"documentMode"in document&&(Wa=document.documentMode);var j_=u&&"TextEvent"in window&&!Wa,ip=u&&(!tu||Wa&&8<Wa&&11>=Wa),rp=" ",sp=!1;function ap(n,r){switch(n){case"keyup":return $_.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function op(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Os=!1;function K_(n,r){switch(n){case"compositionend":return op(r);case"keypress":return r.which!==32?null:(sp=!0,rp);case"textInput":return n=r.data,n===rp&&sp?null:n;default:return null}}function Z_(n,r){if(Os)return n==="compositionend"||!tu&&ap(n,r)?(n=Jh(),qo=jc=br=null,Os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return ip&&r.locale!=="ko"?null:r.data;default:return null}}var J_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!J_[n.type]:r==="textarea"}function cp(n,r,l,f){me(f),r=el(r,"onChange"),0<r.length&&(l=new Kc("onChange","change",null,l,f),n.push({event:l,listeners:r}))}var Xa=null,qa=null;function Q_(n){bp(n,0)}function Ko(n){var r=Gs(n);if(Ct(r))return n}function ex(n,r){if(n==="change")return r}var up=!1;if(u){var nu;if(u){var iu="oninput"in document;if(!iu){var fp=document.createElement("div");fp.setAttribute("oninput","return;"),iu=typeof fp.oninput=="function"}nu=iu}else nu=!1;up=nu&&(!document.documentMode||9<document.documentMode)}function dp(){Xa&&(Xa.detachEvent("onpropertychange",hp),qa=Xa=null)}function hp(n){if(n.propertyName==="value"&&Ko(qa)){var r=[];cp(r,qa,n,ge(n)),dt(Q_,r)}}function tx(n,r,l){n==="focusin"?(dp(),Xa=r,qa=l,Xa.attachEvent("onpropertychange",hp)):n==="focusout"&&dp()}function nx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ko(qa)}function ix(n,r){if(n==="click")return Ko(r)}function rx(n,r){if(n==="input"||n==="change")return Ko(r)}function sx(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Mi=typeof Object.is=="function"?Object.is:sx;function Ya(n,r){if(Mi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),f=Object.keys(r);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var p=l[f];if(!d.call(r,p)||!Mi(n[p],r[p]))return!1}return!0}function pp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function mp(n,r){var l=pp(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=r&&f>=r)return{node:l,offset:r-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=pp(l)}}function gp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?gp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function vp(){for(var n=window,r=kt();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=kt(n.document)}return r}function ru(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function ax(n){var r=vp(),l=n.focusedElem,f=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&gp(l.ownerDocument.documentElement,l)){if(f!==null&&ru(l)){if(r=f.start,n=f.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=l.textContent.length,x=Math.min(f.start,p);f=f.end===void 0?x:Math.min(f.end,p),!n.extend&&x>f&&(p=f,f=x,x=p),p=mp(l,x);var R=mp(l,f);p&&R&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),x>f?(n.addRange(r),n.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ox=u&&"documentMode"in document&&11>=document.documentMode,ks=null,su=null,$a=null,au=!1;function _p(n,r,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;au||ks==null||ks!==kt(f)||(f=ks,"selectionStart"in f&&ru(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),$a&&Ya($a,f)||($a=f,f=el(su,"onSelect"),0<f.length&&(r=new Kc("onSelect","select",null,r,l),n.push({event:r,listeners:f}),r.target=ks)))}function Zo(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Bs={animationend:Zo("Animation","AnimationEnd"),animationiteration:Zo("Animation","AnimationIteration"),animationstart:Zo("Animation","AnimationStart"),transitionend:Zo("Transition","TransitionEnd")},ou={},xp={};u&&(xp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function Jo(n){if(ou[n])return ou[n];if(!Bs[n])return n;var r=Bs[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in xp)return ou[n]=r[l];return n}var yp=Jo("animationend"),Sp=Jo("animationiteration"),Mp=Jo("animationstart"),wp=Jo("transitionend"),Ep=new Map,Tp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rr(n,r){Ep.set(n,r),o(r,[n])}for(var lu=0;lu<Tp.length;lu++){var cu=Tp[lu],lx=cu.toLowerCase(),cx=cu[0].toUpperCase()+cu.slice(1);Rr(lx,"on"+cx)}Rr(yp,"onAnimationEnd"),Rr(Sp,"onAnimationIteration"),Rr(Mp,"onAnimationStart"),Rr("dblclick","onDoubleClick"),Rr("focusin","onFocus"),Rr("focusout","onBlur"),Rr(wp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),o("onBeforeInput",["compositionend","keypress","textInput","paste"]),o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ja="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ux=new Set("cancel close invalid load scroll toggle".split(" ").concat(ja));function Ap(n,r,l){var f=n.type||"unknown-event";n.currentTarget=l,ko(f,r,void 0,n),n.currentTarget=null}function bp(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],p=f.event;f=f.listeners;e:{var x=void 0;if(r)for(var R=f.length-1;0<=R;R--){var G=f[R],Q=G.instance,pe=G.currentTarget;if(G=G.listener,Q!==x&&p.isPropagationStopped())break e;Ap(p,G,pe),x=Q}else for(R=0;R<f.length;R++){if(G=f[R],Q=G.instance,pe=G.currentTarget,G=G.listener,Q!==x&&p.isPropagationStopped())break e;Ap(p,G,pe),x=Q}}}if(Nn)throw n=Ns,Nn=!1,Ns=null,n}function nn(n,r){var l=r[vu];l===void 0&&(l=r[vu]=new Set);var f=n+"__bubble";l.has(f)||(Rp(r,n,2,!1),l.add(f))}function uu(n,r,l){var f=0;r&&(f|=4),Rp(l,n,f,r)}var Qo="_reactListening"+Math.random().toString(36).slice(2);function Ka(n){if(!n[Qo]){n[Qo]=!0,i.forEach(function(l){l!=="selectionchange"&&(ux.has(l)||uu(l,!1,n),uu(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Qo]||(r[Qo]=!0,uu("selectionchange",!1,r))}}function Rp(n,r,l,f){switch(Zh(r)){case 1:var p=E_;break;case 4:p=T_;break;default:p=Yc}l=p.bind(null,r,l,n),p=void 0,!Mt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),f?p!==void 0?n.addEventListener(r,l,{capture:!0,passive:p}):n.addEventListener(r,l,!0):p!==void 0?n.addEventListener(r,l,{passive:p}):n.addEventListener(r,l,!1)}function fu(n,r,l,f,p){var x=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var R=f.tag;if(R===3||R===4){var G=f.stateNode.containerInfo;if(G===p||G.nodeType===8&&G.parentNode===p)break;if(R===4)for(R=f.return;R!==null;){var Q=R.tag;if((Q===3||Q===4)&&(Q=R.stateNode.containerInfo,Q===p||Q.nodeType===8&&Q.parentNode===p))return;R=R.return}for(;G!==null;){if(R=is(G),R===null)return;if(Q=R.tag,Q===5||Q===6){f=x=R;continue e}G=G.parentNode}}f=f.return}dt(function(){var pe=x,Ce=ge(l),Le=[];e:{var be=Ep.get(n);if(be!==void 0){var $e=Kc,Qe=n;switch(n){case"keypress":if(Yo(l)===0)break e;case"keydown":case"keyup":$e=z_;break;case"focusin":Qe="focus",$e=Qc;break;case"focusout":Qe="blur",$e=Qc;break;case"beforeblur":case"afterblur":$e=Qc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$e=ep;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$e=R_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$e=V_;break;case yp:case Sp:case Mp:$e=L_;break;case wp:$e=X_;break;case"scroll":$e=A_;break;case"wheel":$e=Y_;break;case"copy":case"cut":case"paste":$e=I_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$e=np}var tt=(r&4)!==0,pn=!tt&&n==="scroll",ue=tt?be!==null?be+"Capture":null:be;tt=[];for(var ne=pe,he;ne!==null;){he=ne;var Ie=he.stateNode;if(he.tag===5&&Ie!==null&&(he=Ie,ue!==null&&(Ie=Ee(ne,ue),Ie!=null&&tt.push(Za(ne,Ie,he)))),pn)break;ne=ne.return}0<tt.length&&(be=new $e(be,Qe,null,l,Ce),Le.push({event:be,listeners:tt}))}}if((r&7)===0){e:{if(be=n==="mouseover"||n==="pointerover",$e=n==="mouseout"||n==="pointerout",be&&l!==Ae&&(Qe=l.relatedTarget||l.fromElement)&&(is(Qe)||Qe[ir]))break e;if(($e||be)&&(be=Ce.window===Ce?Ce:(be=Ce.ownerDocument)?be.defaultView||be.parentWindow:window,$e?(Qe=l.relatedTarget||l.toElement,$e=pe,Qe=Qe?is(Qe):null,Qe!==null&&(pn=ki(Qe),Qe!==pn||Qe.tag!==5&&Qe.tag!==6)&&(Qe=null)):($e=null,Qe=pe),$e!==Qe)){if(tt=ep,Ie="onMouseLeave",ue="onMouseEnter",ne="mouse",(n==="pointerout"||n==="pointerover")&&(tt=np,Ie="onPointerLeave",ue="onPointerEnter",ne="pointer"),pn=$e==null?be:Gs($e),he=Qe==null?be:Gs(Qe),be=new tt(Ie,ne+"leave",$e,l,Ce),be.target=pn,be.relatedTarget=he,Ie=null,is(Ce)===pe&&(tt=new tt(ue,ne+"enter",Qe,l,Ce),tt.target=he,tt.relatedTarget=pn,Ie=tt),pn=Ie,$e&&Qe)t:{for(tt=$e,ue=Qe,ne=0,he=tt;he;he=zs(he))ne++;for(he=0,Ie=ue;Ie;Ie=zs(Ie))he++;for(;0<ne-he;)tt=zs(tt),ne--;for(;0<he-ne;)ue=zs(ue),he--;for(;ne--;){if(tt===ue||ue!==null&&tt===ue.alternate)break t;tt=zs(tt),ue=zs(ue)}tt=null}else tt=null;$e!==null&&Cp(Le,be,$e,tt,!1),Qe!==null&&pn!==null&&Cp(Le,pn,Qe,tt,!0)}}e:{if(be=pe?Gs(pe):window,$e=be.nodeName&&be.nodeName.toLowerCase(),$e==="select"||$e==="input"&&be.type==="file")var rt=ex;else if(lp(be))if(up)rt=rx;else{rt=nx;var ht=tx}else($e=be.nodeName)&&$e.toLowerCase()==="input"&&(be.type==="checkbox"||be.type==="radio")&&(rt=ix);if(rt&&(rt=rt(n,pe))){cp(Le,rt,l,Ce);break e}ht&&ht(n,be,pe),n==="focusout"&&(ht=be._wrapperState)&&ht.controlled&&be.type==="number"&&Ye(be,"number",be.value)}switch(ht=pe?Gs(pe):window,n){case"focusin":(lp(ht)||ht.contentEditable==="true")&&(ks=ht,su=pe,$a=null);break;case"focusout":$a=su=ks=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,_p(Le,l,Ce);break;case"selectionchange":if(ox)break;case"keydown":case"keyup":_p(Le,l,Ce)}var pt;if(tu)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else Os?ap(n,l)&&(vt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(vt="onCompositionStart");vt&&(ip&&l.locale!=="ko"&&(Os||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&Os&&(pt=Jh()):(br=Ce,jc="value"in br?br.value:br.textContent,Os=!0)),ht=el(pe,vt),0<ht.length&&(vt=new tp(vt,n,null,l,Ce),Le.push({event:vt,listeners:ht}),pt?vt.data=pt:(pt=op(l),pt!==null&&(vt.data=pt)))),(pt=j_?K_(n,l):Z_(n,l))&&(pe=el(pe,"onBeforeInput"),0<pe.length&&(Ce=new tp("onBeforeInput","beforeinput",null,l,Ce),Le.push({event:Ce,listeners:pe}),Ce.data=pt))}bp(Le,r)})}function Za(n,r,l){return{instance:n,listener:r,currentTarget:l}}function el(n,r){for(var l=r+"Capture",f=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=Ee(n,l),x!=null&&f.unshift(Za(n,x,p)),x=Ee(n,r),x!=null&&f.push(Za(n,x,p))),n=n.return}return f}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Cp(n,r,l,f,p){for(var x=r._reactName,R=[];l!==null&&l!==f;){var G=l,Q=G.alternate,pe=G.stateNode;if(Q!==null&&Q===f)break;G.tag===5&&pe!==null&&(G=pe,p?(Q=Ee(l,x),Q!=null&&R.unshift(Za(l,Q,G))):p||(Q=Ee(l,x),Q!=null&&R.push(Za(l,Q,G)))),l=l.return}R.length!==0&&n.push({event:r,listeners:R})}var fx=/\r\n?/g,dx=/\u0000|\uFFFD/g;function Pp(n){return(typeof n=="string"?n:""+n).replace(fx,`
`).replace(dx,"")}function tl(n,r,l){if(r=Pp(r),Pp(n)!==r&&l)throw Error(t(425))}function nl(){}var du=null,hu=null;function pu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var mu=typeof setTimeout=="function"?setTimeout:void 0,hx=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,px=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(n){return Lp.resolve(null).then(n).catch(mx)}:mu;function mx(n){setTimeout(function(){throw n})}function gu(n,r){var l=r,f=0;do{var p=l.nextSibling;if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(f===0){n.removeChild(p),Ha(r);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=p}while(l);Ha(r)}function Cr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Np(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Hs=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Hs,Ja="__reactProps$"+Hs,ir="__reactContainer$"+Hs,vu="__reactEvents$"+Hs,gx="__reactListeners$"+Hs,vx="__reactHandles$"+Hs;function is(n){var r=n[Gi];if(r)return r;for(var l=n.parentNode;l;){if(r=l[ir]||l[Gi]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Np(n);n!==null;){if(l=n[Gi])return l;n=Np(n)}return r}n=l,l=n.parentNode}return null}function Qa(n){return n=n[Gi]||n[ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function il(n){return n[Ja]||null}var _u=[],Vs=-1;function Pr(n){return{current:n}}function rn(n){0>Vs||(n.current=_u[Vs],_u[Vs]=null,Vs--)}function Qt(n,r){Vs++,_u[Vs]=n.current,n.current=r}var Lr={},Dn=Pr(Lr),$n=Pr(!1),rs=Lr;function Ws(n,r){var l=n.type.contextTypes;if(!l)return Lr;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in l)p[x]=r[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function jn(n){return n=n.childContextTypes,n!=null}function rl(){rn($n),rn(Dn)}function Ip(n,r,l){if(Dn.current!==Lr)throw Error(t(168));Qt(Dn,r),Qt($n,l)}function Dp(n,r,l){var f=n.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var p in f)if(!(p in r))throw Error(t(108,Pe(n)||"Unknown",p));return X({},l,f)}function sl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Lr,rs=Dn.current,Qt(Dn,n),Qt($n,$n.current),!0}function Up(n,r,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=Dp(n,r,rs),f.__reactInternalMemoizedMergedChildContext=n,rn($n),rn(Dn),Qt(Dn,n)):rn($n),Qt($n,l)}var rr=null,al=!1,xu=!1;function Fp(n){rr===null?rr=[n]:rr.push(n)}function _x(n){al=!0,Fp(n)}function Nr(){if(!xu&&rr!==null){xu=!0;var n=0,r=it;try{var l=rr;for(it=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}rr=null,al=!1}catch(p){throw rr!==null&&(rr=rr.slice(n+1)),Ua(Oa,Nr),p}finally{it=r,xu=!1}}return null}var Xs=[],qs=0,ol=null,ll=0,di=[],hi=0,ss=null,sr=1,ar="";function as(n,r){Xs[qs++]=ll,Xs[qs++]=ol,ol=n,ll=r}function Op(n,r,l){di[hi++]=sr,di[hi++]=ar,di[hi++]=ss,ss=n;var f=sr;n=ar;var p=32-le(f)-1;f&=~(1<<p),l+=1;var x=32-le(r)+p;if(30<x){var R=p-p%5;x=(f&(1<<R)-1).toString(32),f>>=R,p-=R,sr=1<<32-le(r)+p|l<<p|f,ar=x+n}else sr=1<<x|l<<p|f,ar=n}function yu(n){n.return!==null&&(as(n,1),Op(n,1,0))}function Su(n){for(;n===ol;)ol=Xs[--qs],Xs[qs]=null,ll=Xs[--qs],Xs[qs]=null;for(;n===ss;)ss=di[--hi],di[hi]=null,ar=di[--hi],di[hi]=null,sr=di[--hi],di[hi]=null}var ri=null,si=null,on=!1,wi=null;function kp(n,r){var l=vi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function Bp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ri=n,si=Cr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ri=n,si=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=ss!==null?{id:sr,overflow:ar}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=vi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ri=n,si=null,!0):!1;default:return!1}}function Mu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function wu(n){if(on){var r=si;if(r){var l=r;if(!Bp(n,r)){if(Mu(n))throw Error(t(418));r=Cr(l.nextSibling);var f=ri;r&&Bp(n,r)?kp(f,l):(n.flags=n.flags&-4097|2,on=!1,ri=n)}}else{if(Mu(n))throw Error(t(418));n.flags=n.flags&-4097|2,on=!1,ri=n}}}function zp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function cl(n){if(n!==ri)return!1;if(!on)return zp(n),on=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!pu(n.type,n.memoizedProps)),r&&(r=si)){if(Mu(n))throw Hp(),Error(t(418));for(;r;)kp(n,r),r=Cr(r.nextSibling)}if(zp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){si=Cr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}si=null}}else si=ri?Cr(n.stateNode.nextSibling):null;return!0}function Hp(){for(var n=si;n;)n=Cr(n.nextSibling)}function Ys(){si=ri=null,on=!1}function Eu(n){wi===null?wi=[n]:wi.push(n)}var xx=C.ReactCurrentBatchConfig;function eo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var p=f,x=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(R){var G=p.refs;R===null?delete G[x]:G[x]=R},r._stringRef=x,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function ul(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Gp(n){var r=n._init;return r(n._payload)}function Vp(n){function r(ue,ne){if(n){var he=ue.deletions;he===null?(ue.deletions=[ne],ue.flags|=16):he.push(ne)}}function l(ue,ne){if(!n)return null;for(;ne!==null;)r(ue,ne),ne=ne.sibling;return null}function f(ue,ne){for(ue=new Map;ne!==null;)ne.key!==null?ue.set(ne.key,ne):ue.set(ne.index,ne),ne=ne.sibling;return ue}function p(ue,ne){return ue=zr(ue,ne),ue.index=0,ue.sibling=null,ue}function x(ue,ne,he){return ue.index=he,n?(he=ue.alternate,he!==null?(he=he.index,he<ne?(ue.flags|=2,ne):he):(ue.flags|=2,ne)):(ue.flags|=1048576,ne)}function R(ue){return n&&ue.alternate===null&&(ue.flags|=2),ue}function G(ue,ne,he,Ie){return ne===null||ne.tag!==6?(ne=gf(he,ue.mode,Ie),ne.return=ue,ne):(ne=p(ne,he),ne.return=ue,ne)}function Q(ue,ne,he,Ie){var rt=he.type;return rt===M?Ce(ue,ne,he.props.children,Ie,he.key):ne!==null&&(ne.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===se&&Gp(rt)===ne.type)?(Ie=p(ne,he.props),Ie.ref=eo(ue,ne,he),Ie.return=ue,Ie):(Ie=Dl(he.type,he.key,he.props,null,ue.mode,Ie),Ie.ref=eo(ue,ne,he),Ie.return=ue,Ie)}function pe(ue,ne,he,Ie){return ne===null||ne.tag!==4||ne.stateNode.containerInfo!==he.containerInfo||ne.stateNode.implementation!==he.implementation?(ne=vf(he,ue.mode,Ie),ne.return=ue,ne):(ne=p(ne,he.children||[]),ne.return=ue,ne)}function Ce(ue,ne,he,Ie,rt){return ne===null||ne.tag!==7?(ne=ps(he,ue.mode,Ie,rt),ne.return=ue,ne):(ne=p(ne,he),ne.return=ue,ne)}function Le(ue,ne,he){if(typeof ne=="string"&&ne!==""||typeof ne=="number")return ne=gf(""+ne,ue.mode,he),ne.return=ue,ne;if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case D:return he=Dl(ne.type,ne.key,ne.props,null,ue.mode,he),he.ref=eo(ue,null,ne),he.return=ue,he;case T:return ne=vf(ne,ue.mode,he),ne.return=ue,ne;case se:var Ie=ne._init;return Le(ue,Ie(ne._payload),he)}if(mt(ne)||q(ne))return ne=ps(ne,ue.mode,he,null),ne.return=ue,ne;ul(ue,ne)}return null}function be(ue,ne,he,Ie){var rt=ne!==null?ne.key:null;if(typeof he=="string"&&he!==""||typeof he=="number")return rt!==null?null:G(ue,ne,""+he,Ie);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case D:return he.key===rt?Q(ue,ne,he,Ie):null;case T:return he.key===rt?pe(ue,ne,he,Ie):null;case se:return rt=he._init,be(ue,ne,rt(he._payload),Ie)}if(mt(he)||q(he))return rt!==null?null:Ce(ue,ne,he,Ie,null);ul(ue,he)}return null}function $e(ue,ne,he,Ie,rt){if(typeof Ie=="string"&&Ie!==""||typeof Ie=="number")return ue=ue.get(he)||null,G(ne,ue,""+Ie,rt);if(typeof Ie=="object"&&Ie!==null){switch(Ie.$$typeof){case D:return ue=ue.get(Ie.key===null?he:Ie.key)||null,Q(ne,ue,Ie,rt);case T:return ue=ue.get(Ie.key===null?he:Ie.key)||null,pe(ne,ue,Ie,rt);case se:var ht=Ie._init;return $e(ue,ne,he,ht(Ie._payload),rt)}if(mt(Ie)||q(Ie))return ue=ue.get(he)||null,Ce(ne,ue,Ie,rt,null);ul(ne,Ie)}return null}function Qe(ue,ne,he,Ie){for(var rt=null,ht=null,pt=ne,vt=ne=0,bn=null;pt!==null&&vt<he.length;vt++){pt.index>vt?(bn=pt,pt=null):bn=pt.sibling;var Ht=be(ue,pt,he[vt],Ie);if(Ht===null){pt===null&&(pt=bn);break}n&&pt&&Ht.alternate===null&&r(ue,pt),ne=x(Ht,ne,vt),ht===null?rt=Ht:ht.sibling=Ht,ht=Ht,pt=bn}if(vt===he.length)return l(ue,pt),on&&as(ue,vt),rt;if(pt===null){for(;vt<he.length;vt++)pt=Le(ue,he[vt],Ie),pt!==null&&(ne=x(pt,ne,vt),ht===null?rt=pt:ht.sibling=pt,ht=pt);return on&&as(ue,vt),rt}for(pt=f(ue,pt);vt<he.length;vt++)bn=$e(pt,ue,vt,he[vt],Ie),bn!==null&&(n&&bn.alternate!==null&&pt.delete(bn.key===null?vt:bn.key),ne=x(bn,ne,vt),ht===null?rt=bn:ht.sibling=bn,ht=bn);return n&&pt.forEach(function(Hr){return r(ue,Hr)}),on&&as(ue,vt),rt}function tt(ue,ne,he,Ie){var rt=q(he);if(typeof rt!="function")throw Error(t(150));if(he=rt.call(he),he==null)throw Error(t(151));for(var ht=rt=null,pt=ne,vt=ne=0,bn=null,Ht=he.next();pt!==null&&!Ht.done;vt++,Ht=he.next()){pt.index>vt?(bn=pt,pt=null):bn=pt.sibling;var Hr=be(ue,pt,Ht.value,Ie);if(Hr===null){pt===null&&(pt=bn);break}n&&pt&&Hr.alternate===null&&r(ue,pt),ne=x(Hr,ne,vt),ht===null?rt=Hr:ht.sibling=Hr,ht=Hr,pt=bn}if(Ht.done)return l(ue,pt),on&&as(ue,vt),rt;if(pt===null){for(;!Ht.done;vt++,Ht=he.next())Ht=Le(ue,Ht.value,Ie),Ht!==null&&(ne=x(Ht,ne,vt),ht===null?rt=Ht:ht.sibling=Ht,ht=Ht);return on&&as(ue,vt),rt}for(pt=f(ue,pt);!Ht.done;vt++,Ht=he.next())Ht=$e(pt,ue,vt,Ht.value,Ie),Ht!==null&&(n&&Ht.alternate!==null&&pt.delete(Ht.key===null?vt:Ht.key),ne=x(Ht,ne,vt),ht===null?rt=Ht:ht.sibling=Ht,ht=Ht);return n&&pt.forEach(function(Jx){return r(ue,Jx)}),on&&as(ue,vt),rt}function pn(ue,ne,he,Ie){if(typeof he=="object"&&he!==null&&he.type===M&&he.key===null&&(he=he.props.children),typeof he=="object"&&he!==null){switch(he.$$typeof){case D:e:{for(var rt=he.key,ht=ne;ht!==null;){if(ht.key===rt){if(rt=he.type,rt===M){if(ht.tag===7){l(ue,ht.sibling),ne=p(ht,he.props.children),ne.return=ue,ue=ne;break e}}else if(ht.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===se&&Gp(rt)===ht.type){l(ue,ht.sibling),ne=p(ht,he.props),ne.ref=eo(ue,ht,he),ne.return=ue,ue=ne;break e}l(ue,ht);break}else r(ue,ht);ht=ht.sibling}he.type===M?(ne=ps(he.props.children,ue.mode,Ie,he.key),ne.return=ue,ue=ne):(Ie=Dl(he.type,he.key,he.props,null,ue.mode,Ie),Ie.ref=eo(ue,ne,he),Ie.return=ue,ue=Ie)}return R(ue);case T:e:{for(ht=he.key;ne!==null;){if(ne.key===ht)if(ne.tag===4&&ne.stateNode.containerInfo===he.containerInfo&&ne.stateNode.implementation===he.implementation){l(ue,ne.sibling),ne=p(ne,he.children||[]),ne.return=ue,ue=ne;break e}else{l(ue,ne);break}else r(ue,ne);ne=ne.sibling}ne=vf(he,ue.mode,Ie),ne.return=ue,ue=ne}return R(ue);case se:return ht=he._init,pn(ue,ne,ht(he._payload),Ie)}if(mt(he))return Qe(ue,ne,he,Ie);if(q(he))return tt(ue,ne,he,Ie);ul(ue,he)}return typeof he=="string"&&he!==""||typeof he=="number"?(he=""+he,ne!==null&&ne.tag===6?(l(ue,ne.sibling),ne=p(ne,he),ne.return=ue,ue=ne):(l(ue,ne),ne=gf(he,ue.mode,Ie),ne.return=ue,ue=ne),R(ue)):l(ue,ne)}return pn}var $s=Vp(!0),Wp=Vp(!1),fl=Pr(null),dl=null,js=null,Tu=null;function Au(){Tu=js=dl=null}function bu(n){var r=fl.current;rn(fl),n._currentValue=r}function Ru(n,r,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),n===l)break;n=n.return}}function Ks(n,r){dl=n,Tu=js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Kn=!0),n.firstContext=null)}function pi(n){var r=n._currentValue;if(Tu!==n)if(n={context:n,memoizedValue:r,next:null},js===null){if(dl===null)throw Error(t(308));js=n,dl.dependencies={lanes:0,firstContext:n}}else js=js.next=n;return r}var os=null;function Cu(n){os===null?os=[n]:os.push(n)}function Xp(n,r,l,f){var p=r.interleaved;return p===null?(l.next=l,Cu(r)):(l.next=p.next,p.next=l),r.interleaved=l,or(n,f)}function or(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Ir=!1;function Pu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Dr(n,r,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(zt&2)!==0){var p=f.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),f.pending=r,or(n,l)}return p=f.interleaved,p===null?(r.next=r,Cu(f)):(r.next=p.next,p.next=r),f.interleaved=r,or(n,l)}function hl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,_n(n,l)}}function Yp(n,r){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var p=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var R={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?p=x=R:x=x.next=R,l=l.next}while(l!==null);x===null?p=x=r:x=x.next=r}else p=x=r;l={baseState:f.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function pl(n,r,l,f){var p=n.updateQueue;Ir=!1;var x=p.firstBaseUpdate,R=p.lastBaseUpdate,G=p.shared.pending;if(G!==null){p.shared.pending=null;var Q=G,pe=Q.next;Q.next=null,R===null?x=pe:R.next=pe,R=Q;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,G=Ce.lastBaseUpdate,G!==R&&(G===null?Ce.firstBaseUpdate=pe:G.next=pe,Ce.lastBaseUpdate=Q))}if(x!==null){var Le=p.baseState;R=0,Ce=pe=Q=null,G=x;do{var be=G.lane,$e=G.eventTime;if((f&be)===be){Ce!==null&&(Ce=Ce.next={eventTime:$e,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var Qe=n,tt=G;switch(be=r,$e=l,tt.tag){case 1:if(Qe=tt.payload,typeof Qe=="function"){Le=Qe.call($e,Le,be);break e}Le=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=tt.payload,be=typeof Qe=="function"?Qe.call($e,Le,be):Qe,be==null)break e;Le=X({},Le,be);break e;case 2:Ir=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,be=p.effects,be===null?p.effects=[G]:be.push(G))}else $e={eventTime:$e,lane:be,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Ce===null?(pe=Ce=$e,Q=Le):Ce=Ce.next=$e,R|=be;if(G=G.next,G===null){if(G=p.shared.pending,G===null)break;be=G,G=be.next,be.next=null,p.lastBaseUpdate=be,p.shared.pending=null}}while(!0);if(Ce===null&&(Q=Le),p.baseState=Q,p.firstBaseUpdate=pe,p.lastBaseUpdate=Ce,r=p.shared.interleaved,r!==null){p=r;do R|=p.lane,p=p.next;while(p!==r)}else x===null&&(p.shared.lanes=0);us|=R,n.lanes=R,n.memoizedState=Le}}function $p(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var f=n[r],p=f.callback;if(p!==null){if(f.callback=null,f=l,typeof p!="function")throw Error(t(191,p));p.call(f)}}}var to={},Vi=Pr(to),no=Pr(to),io=Pr(to);function ls(n){if(n===to)throw Error(t(174));return n}function Lu(n,r){switch(Qt(io,r),Qt(no,n),Qt(Vi,to),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:ut(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=ut(r,n)}rn(Vi),Qt(Vi,r)}function Zs(){rn(Vi),rn(no),rn(io)}function jp(n){ls(io.current);var r=ls(Vi.current),l=ut(r,n.type);r!==l&&(Qt(no,n),Qt(Vi,l))}function Nu(n){no.current===n&&(rn(Vi),rn(no))}var ln=Pr(0);function ml(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Iu=[];function Du(){for(var n=0;n<Iu.length;n++)Iu[n]._workInProgressVersionPrimary=null;Iu.length=0}var gl=C.ReactCurrentDispatcher,Uu=C.ReactCurrentBatchConfig,cs=0,cn=null,Sn=null,Tn=null,vl=!1,ro=!1,so=0,yx=0;function Un(){throw Error(t(321))}function Fu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Mi(n[l],r[l]))return!1;return!0}function Ou(n,r,l,f,p,x){if(cs=x,cn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,gl.current=n===null||n.memoizedState===null?Ex:Tx,n=l(f,p),ro){x=0;do{if(ro=!1,so=0,25<=x)throw Error(t(301));x+=1,Tn=Sn=null,r.updateQueue=null,gl.current=Ax,n=l(f,p)}while(ro)}if(gl.current=yl,r=Sn!==null&&Sn.next!==null,cs=0,Tn=Sn=cn=null,vl=!1,r)throw Error(t(300));return n}function ku(){var n=so!==0;return so=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?cn.memoizedState=Tn=n:Tn=Tn.next=n,Tn}function mi(){if(Sn===null){var n=cn.alternate;n=n!==null?n.memoizedState:null}else n=Sn.next;var r=Tn===null?cn.memoizedState:Tn.next;if(r!==null)Tn=r,Sn=n;else{if(n===null)throw Error(t(310));Sn=n,n={memoizedState:Sn.memoizedState,baseState:Sn.baseState,baseQueue:Sn.baseQueue,queue:Sn.queue,next:null},Tn===null?cn.memoizedState=Tn=n:Tn=Tn.next=n}return Tn}function ao(n,r){return typeof r=="function"?r(n):r}function Bu(n){var r=mi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=Sn,p=f.baseQueue,x=l.pending;if(x!==null){if(p!==null){var R=p.next;p.next=x.next,x.next=R}f.baseQueue=p=x,l.pending=null}if(p!==null){x=p.next,f=f.baseState;var G=R=null,Q=null,pe=x;do{var Ce=pe.lane;if((cs&Ce)===Ce)Q!==null&&(Q=Q.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),f=pe.hasEagerState?pe.eagerState:n(f,pe.action);else{var Le={lane:Ce,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};Q===null?(G=Q=Le,R=f):Q=Q.next=Le,cn.lanes|=Ce,us|=Ce}pe=pe.next}while(pe!==null&&pe!==x);Q===null?R=f:Q.next=G,Mi(f,r.memoizedState)||(Kn=!0),r.memoizedState=f,r.baseState=R,r.baseQueue=Q,l.lastRenderedState=f}if(n=l.interleaved,n!==null){p=n;do x=p.lane,cn.lanes|=x,us|=x,p=p.next;while(p!==n)}else p===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function zu(n){var r=mi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,p=l.pending,x=r.memoizedState;if(p!==null){l.pending=null;var R=p=p.next;do x=n(x,R.action),R=R.next;while(R!==p);Mi(x,r.memoizedState)||(Kn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),l.lastRenderedState=x}return[x,f]}function Kp(){}function Zp(n,r){var l=cn,f=mi(),p=r(),x=!Mi(f.memoizedState,p);if(x&&(f.memoizedState=p,Kn=!0),f=f.queue,Hu(em.bind(null,l,f,n),[n]),f.getSnapshot!==r||x||Tn!==null&&Tn.memoizedState.tag&1){if(l.flags|=2048,oo(9,Qp.bind(null,l,f,p,r),void 0,null),An===null)throw Error(t(349));(cs&30)!==0||Jp(l,r,p)}return p}function Jp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=cn.updateQueue,r===null?(r={lastEffect:null,stores:null},cn.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Qp(n,r,l,f){r.value=l,r.getSnapshot=f,tm(r)&&nm(n)}function em(n,r,l){return l(function(){tm(r)&&nm(n)})}function tm(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Mi(n,l)}catch{return!0}}function nm(n){var r=or(n,1);r!==null&&bi(r,n,1,-1)}function im(n){var r=Wi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ao,lastRenderedState:n},r.queue=n,n=n.dispatch=wx.bind(null,cn,n),[r.memoizedState,n]}function oo(n,r,l,f){return n={tag:n,create:r,destroy:l,deps:f,next:null},r=cn.updateQueue,r===null?(r={lastEffect:null,stores:null},cn.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,r.lastEffect=n)),n}function rm(){return mi().memoizedState}function _l(n,r,l,f){var p=Wi();cn.flags|=n,p.memoizedState=oo(1|r,l,void 0,f===void 0?null:f)}function xl(n,r,l,f){var p=mi();f=f===void 0?null:f;var x=void 0;if(Sn!==null){var R=Sn.memoizedState;if(x=R.destroy,f!==null&&Fu(f,R.deps)){p.memoizedState=oo(r,l,x,f);return}}cn.flags|=n,p.memoizedState=oo(1|r,l,x,f)}function sm(n,r){return _l(8390656,8,n,r)}function Hu(n,r){return xl(2048,8,n,r)}function am(n,r){return xl(4,2,n,r)}function om(n,r){return xl(4,4,n,r)}function lm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function cm(n,r,l){return l=l!=null?l.concat([n]):null,xl(4,4,lm.bind(null,r,n),l)}function Gu(){}function um(n,r){var l=mi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Fu(r,f[1])?f[0]:(l.memoizedState=[n,r],n)}function fm(n,r){var l=mi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Fu(r,f[1])?f[0]:(n=n(),l.memoizedState=[n,r],n)}function dm(n,r,l){return(cs&21)===0?(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=l):(Mi(l,r)||(l=Xt(),cn.lanes|=l,us|=l,n.baseState=!0),r)}function Sx(n,r){var l=it;it=l!==0&&4>l?l:4,n(!0);var f=Uu.transition;Uu.transition={};try{n(!1),r()}finally{it=l,Uu.transition=f}}function hm(){return mi().memoizedState}function Mx(n,r,l){var f=kr(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},pm(n))mm(r,l);else if(l=Xp(n,r,l,f),l!==null){var p=Vn();bi(l,n,f,p),gm(l,r,f)}}function wx(n,r,l){var f=kr(n),p={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(pm(n))mm(r,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var R=r.lastRenderedState,G=x(R,l);if(p.hasEagerState=!0,p.eagerState=G,Mi(G,R)){var Q=r.interleaved;Q===null?(p.next=p,Cu(r)):(p.next=Q.next,Q.next=p),r.interleaved=p;return}}catch{}finally{}l=Xp(n,r,p,f),l!==null&&(p=Vn(),bi(l,n,f,p),gm(l,r,f))}}function pm(n){var r=n.alternate;return n===cn||r!==null&&r===cn}function mm(n,r){ro=vl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function gm(n,r,l){if((l&4194240)!==0){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,_n(n,l)}}var yl={readContext:pi,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},Ex={readContext:pi,useCallback:function(n,r){return Wi().memoizedState=[n,r===void 0?null:r],n},useContext:pi,useEffect:sm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,_l(4194308,4,lm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return _l(4194308,4,n,r)},useInsertionEffect:function(n,r){return _l(4,2,n,r)},useMemo:function(n,r){var l=Wi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var f=Wi();return r=l!==void 0?l(r):r,f.memoizedState=f.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},f.queue=n,n=n.dispatch=Mx.bind(null,cn,n),[f.memoizedState,n]},useRef:function(n){var r=Wi();return n={current:n},r.memoizedState=n},useState:im,useDebugValue:Gu,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=im(!1),r=n[0];return n=Sx.bind(null,n[1]),Wi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var f=cn,p=Wi();if(on){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),An===null)throw Error(t(349));(cs&30)!==0||Jp(f,r,l)}p.memoizedState=l;var x={value:l,getSnapshot:r};return p.queue=x,sm(em.bind(null,f,x,n),[n]),f.flags|=2048,oo(9,Qp.bind(null,f,x,l,r),void 0,null),l},useId:function(){var n=Wi(),r=An.identifierPrefix;if(on){var l=ar,f=sr;l=(f&~(1<<32-le(f)-1)).toString(32)+l,r=":"+r+"R"+l,l=so++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=yx++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Tx={readContext:pi,useCallback:um,useContext:pi,useEffect:Hu,useImperativeHandle:cm,useInsertionEffect:am,useLayoutEffect:om,useMemo:fm,useReducer:Bu,useRef:rm,useState:function(){return Bu(ao)},useDebugValue:Gu,useDeferredValue:function(n){var r=mi();return dm(r,Sn.memoizedState,n)},useTransition:function(){var n=Bu(ao)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Kp,useSyncExternalStore:Zp,useId:hm,unstable_isNewReconciler:!1},Ax={readContext:pi,useCallback:um,useContext:pi,useEffect:Hu,useImperativeHandle:cm,useInsertionEffect:am,useLayoutEffect:om,useMemo:fm,useReducer:zu,useRef:rm,useState:function(){return zu(ao)},useDebugValue:Gu,useDeferredValue:function(n){var r=mi();return Sn===null?r.memoizedState=n:dm(r,Sn.memoizedState,n)},useTransition:function(){var n=zu(ao)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Kp,useSyncExternalStore:Zp,useId:hm,unstable_isNewReconciler:!1};function Ei(n,r){if(n&&n.defaultProps){r=X({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Vu(n,r,l,f){r=n.memoizedState,l=l(f,r),l=l==null?r:X({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Sl={isMounted:function(n){return(n=n._reactInternals)?ki(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var f=Vn(),p=kr(n),x=lr(f,p);x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,f),hl(r,n,p))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var f=Vn(),p=kr(n),x=lr(f,p);x.tag=1,x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,f),hl(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Vn(),f=kr(n),p=lr(l,f);p.tag=2,r!=null&&(p.callback=r),r=Dr(n,p,f),r!==null&&(bi(r,n,f,l),hl(r,n,f))}};function vm(n,r,l,f,p,x,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,R):r.prototype&&r.prototype.isPureReactComponent?!Ya(l,f)||!Ya(p,x):!0}function _m(n,r,l){var f=!1,p=Lr,x=r.contextType;return typeof x=="object"&&x!==null?x=pi(x):(p=jn(r)?rs:Dn.current,f=r.contextTypes,x=(f=f!=null)?Ws(n,p):Lr),r=new r(l,x),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Sl,n.stateNode=r,r._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),r}function xm(n,r,l,f){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,f),r.state!==n&&Sl.enqueueReplaceState(r,r.state,null)}function Wu(n,r,l,f){var p=n.stateNode;p.props=l,p.state=n.memoizedState,p.refs={},Pu(n);var x=r.contextType;typeof x=="object"&&x!==null?p.context=pi(x):(x=jn(r)?rs:Dn.current,p.context=Ws(n,x)),p.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Vu(n,r,x,l),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&Sl.enqueueReplaceState(p,p.state,null),pl(n,l,p,f),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Js(n,r){try{var l="",f=r;do l+=_e(f),f=f.return;while(f);var p=l}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:r,stack:p,digest:null}}function Xu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function qu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var bx=typeof WeakMap=="function"?WeakMap:Map;function ym(n,r,l){l=lr(-1,l),l.tag=3,l.payload={element:null};var f=r.value;return l.callback=function(){Rl||(Rl=!0,lf=f),qu(n,r)},l}function Sm(n,r,l){l=lr(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var p=r.value;l.payload=function(){return f(p)},l.callback=function(){qu(n,r)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){qu(n,r),typeof f!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),l}function Mm(n,r,l){var f=n.pingCache;if(f===null){f=n.pingCache=new bx;var p=new Set;f.set(r,p)}else p=f.get(r),p===void 0&&(p=new Set,f.set(r,p));p.has(l)||(p.add(l),n=Hx.bind(null,n,r,l),r.then(n,n))}function wm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Em(n,r,l,f,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=lr(-1,1),r.tag=2,Dr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Rx=C.ReactCurrentOwner,Kn=!1;function Gn(n,r,l,f){r.child=n===null?Wp(r,null,l,f):$s(r,n.child,l,f)}function Tm(n,r,l,f,p){l=l.render;var x=r.ref;return Ks(r,p),f=Ou(n,r,l,f,x,p),l=ku(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(on&&l&&yu(r),r.flags|=1,Gn(n,r,f,p),r.child)}function Am(n,r,l,f,p){if(n===null){var x=l.type;return typeof x=="function"&&!mf(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=x,bm(n,r,x,f,p)):(n=Dl(l.type,null,f,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(x=n.child,(n.lanes&p)===0){var R=x.memoizedProps;if(l=l.compare,l=l!==null?l:Ya,l(R,f)&&n.ref===r.ref)return cr(n,r,p)}return r.flags|=1,n=zr(x,f),n.ref=r.ref,n.return=r,r.child=n}function bm(n,r,l,f,p){if(n!==null){var x=n.memoizedProps;if(Ya(x,f)&&n.ref===r.ref)if(Kn=!1,r.pendingProps=f=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Kn=!0);else return r.lanes=n.lanes,cr(n,r,p)}return Yu(n,r,l,f,p)}function Rm(n,r,l){var f=r.pendingProps,p=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Qt(ea,ai),ai|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Qt(ea,ai),ai|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,Qt(ea,ai),ai|=f}else x!==null?(f=x.baseLanes|l,r.memoizedState=null):f=l,Qt(ea,ai),ai|=f;return Gn(n,r,p,l),r.child}function Cm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Yu(n,r,l,f,p){var x=jn(l)?rs:Dn.current;return x=Ws(r,x),Ks(r,p),l=Ou(n,r,l,f,x,p),f=ku(),n!==null&&!Kn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(on&&f&&yu(r),r.flags|=1,Gn(n,r,l,p),r.child)}function Pm(n,r,l,f,p){if(jn(l)){var x=!0;sl(r)}else x=!1;if(Ks(r,p),r.stateNode===null)wl(n,r),_m(r,l,f),Wu(r,l,f,p),f=!0;else if(n===null){var R=r.stateNode,G=r.memoizedProps;R.props=G;var Q=R.context,pe=l.contextType;typeof pe=="object"&&pe!==null?pe=pi(pe):(pe=jn(l)?rs:Dn.current,pe=Ws(r,pe));var Ce=l.getDerivedStateFromProps,Le=typeof Ce=="function"||typeof R.getSnapshotBeforeUpdate=="function";Le||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==f||Q!==pe)&&xm(r,R,f,pe),Ir=!1;var be=r.memoizedState;R.state=be,pl(r,f,R,p),Q=r.memoizedState,G!==f||be!==Q||$n.current||Ir?(typeof Ce=="function"&&(Vu(r,l,Ce,f),Q=r.memoizedState),(G=Ir||vm(r,l,G,f,be,Q,pe))?(Le||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=Q),R.props=f,R.state=Q,R.context=pe,f=G):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{R=r.stateNode,qp(n,r),G=r.memoizedProps,pe=r.type===r.elementType?G:Ei(r.type,G),R.props=pe,Le=r.pendingProps,be=R.context,Q=l.contextType,typeof Q=="object"&&Q!==null?Q=pi(Q):(Q=jn(l)?rs:Dn.current,Q=Ws(r,Q));var $e=l.getDerivedStateFromProps;(Ce=typeof $e=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==Le||be!==Q)&&xm(r,R,f,Q),Ir=!1,be=r.memoizedState,R.state=be,pl(r,f,R,p);var Qe=r.memoizedState;G!==Le||be!==Qe||$n.current||Ir?(typeof $e=="function"&&(Vu(r,l,$e,f),Qe=r.memoizedState),(pe=Ir||vm(r,l,pe,f,be,Qe,Q)||!1)?(Ce||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(f,Qe,Q),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(f,Qe,Q)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=Qe),R.props=f,R.state=Qe,R.context=Q,f=pe):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=1024),f=!1)}return $u(n,r,l,f,x,p)}function $u(n,r,l,f,p,x){Cm(n,r);var R=(r.flags&128)!==0;if(!f&&!R)return p&&Up(r,l,!1),cr(n,r,x);f=r.stateNode,Rx.current=r;var G=R&&typeof l.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,n!==null&&R?(r.child=$s(r,n.child,null,x),r.child=$s(r,null,G,x)):Gn(n,r,G,x),r.memoizedState=f.state,p&&Up(r,l,!0),r.child}function Lm(n){var r=n.stateNode;r.pendingContext?Ip(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Ip(n,r.context,!1),Lu(n,r.containerInfo)}function Nm(n,r,l,f,p){return Ys(),Eu(p),r.flags|=256,Gn(n,r,l,f),r.child}var ju={dehydrated:null,treeContext:null,retryLane:0};function Ku(n){return{baseLanes:n,cachePool:null,transitions:null}}function Im(n,r,l){var f=r.pendingProps,p=ln.current,x=!1,R=(r.flags&128)!==0,G;if((G=R)||(G=n!==null&&n.memoizedState===null?!1:(p&2)!==0),G?(x=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Qt(ln,p&1),n===null)return wu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=f.children,n=f.fallback,x?(f=r.mode,x=r.child,R={mode:"hidden",children:R},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=Ul(R,f,0,null),n=ps(n,f,l,null),x.return=r,n.return=r,x.sibling=n,r.child=x,r.child.memoizedState=Ku(l),r.memoizedState=ju,n):Zu(r,R));if(p=n.memoizedState,p!==null&&(G=p.dehydrated,G!==null))return Cx(n,r,R,f,G,p,l);if(x){x=f.fallback,R=r.mode,p=n.child,G=p.sibling;var Q={mode:"hidden",children:f.children};return(R&1)===0&&r.child!==p?(f=r.child,f.childLanes=0,f.pendingProps=Q,r.deletions=null):(f=zr(p,Q),f.subtreeFlags=p.subtreeFlags&14680064),G!==null?x=zr(G,x):(x=ps(x,R,l,null),x.flags|=2),x.return=r,f.return=r,f.sibling=x,r.child=f,f=x,x=r.child,R=n.child.memoizedState,R=R===null?Ku(l):{baseLanes:R.baseLanes|l,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=n.childLanes&~l,r.memoizedState=ju,f}return x=n.child,n=x.sibling,f=zr(x,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=l),f.return=r,f.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=f,r.memoizedState=null,f}function Zu(n,r){return r=Ul({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Ml(n,r,l,f){return f!==null&&Eu(f),$s(r,n.child,null,l),n=Zu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Cx(n,r,l,f,p,x,R){if(l)return r.flags&256?(r.flags&=-257,f=Xu(Error(t(422))),Ml(n,r,R,f)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(x=f.fallback,p=r.mode,f=Ul({mode:"visible",children:f.children},p,0,null),x=ps(x,p,R,null),x.flags|=2,f.return=r,x.return=r,f.sibling=x,r.child=f,(r.mode&1)!==0&&$s(r,n.child,null,R),r.child.memoizedState=Ku(R),r.memoizedState=ju,x);if((r.mode&1)===0)return Ml(n,r,R,null);if(p.data==="$!"){if(f=p.nextSibling&&p.nextSibling.dataset,f)var G=f.dgst;return f=G,x=Error(t(419)),f=Xu(x,f,void 0),Ml(n,r,R,f)}if(G=(R&n.childLanes)!==0,Kn||G){if(f=An,f!==null){switch(R&-R){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(f.suspendedLanes|R))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,or(n,p),bi(f,n,p,-1))}return pf(),f=Xu(Error(t(421))),Ml(n,r,R,f)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=Gx.bind(null,n),p._reactRetry=r,null):(n=x.treeContext,si=Cr(p.nextSibling),ri=r,on=!0,wi=null,n!==null&&(di[hi++]=sr,di[hi++]=ar,di[hi++]=ss,sr=n.id,ar=n.overflow,ss=r),r=Zu(r,f.children),r.flags|=4096,r)}function Dm(n,r,l){n.lanes|=r;var f=n.alternate;f!==null&&(f.lanes|=r),Ru(n.return,r,l)}function Ju(n,r,l,f,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:p}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=p)}function Um(n,r,l){var f=r.pendingProps,p=f.revealOrder,x=f.tail;if(Gn(n,r,f.children,l),f=ln.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Dm(n,l,r);else if(n.tag===19)Dm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Qt(ln,f),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(l=r.child,p=null;l!==null;)n=l.alternate,n!==null&&ml(n)===null&&(p=l),l=l.sibling;l=p,l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),Ju(r,!1,p,l,x);break;case"backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&ml(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}Ju(r,!0,l,null,x);break;case"together":Ju(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function wl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function cr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),us|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=zr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=zr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function Px(n,r,l){switch(r.tag){case 3:Lm(r),Ys();break;case 5:jp(r);break;case 1:jn(r.type)&&sl(r);break;case 4:Lu(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,p=r.memoizedProps.value;Qt(fl,f._currentValue),f._currentValue=p;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(Qt(ln,ln.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Im(n,r,l):(Qt(ln,ln.current&1),n=cr(n,r,l),n!==null?n.sibling:null);Qt(ln,ln.current&1);break;case 19:if(f=(l&r.childLanes)!==0,(n.flags&128)!==0){if(f)return Um(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Qt(ln,ln.current),f)break;return null;case 22:case 23:return r.lanes=0,Rm(n,r,l)}return cr(n,r,l)}var Fm,Qu,Om,km;Fm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Qu=function(){},Om=function(n,r,l,f){var p=n.memoizedProps;if(p!==f){n=r.stateNode,ls(Vi.current);var x=null;switch(l){case"input":p=St(n,p),f=St(n,f),x=[];break;case"select":p=X({},p,{value:void 0}),f=X({},f,{value:void 0}),x=[];break;case"textarea":p=Ve(n,p),f=Ve(n,f),x=[];break;default:typeof p.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=nl)}j(l,f);var R;l=null;for(pe in p)if(!f.hasOwnProperty(pe)&&p.hasOwnProperty(pe)&&p[pe]!=null)if(pe==="style"){var G=p[pe];for(R in G)G.hasOwnProperty(R)&&(l||(l={}),l[R]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(a.hasOwnProperty(pe)?x||(x=[]):(x=x||[]).push(pe,null));for(pe in f){var Q=f[pe];if(G=p!=null?p[pe]:void 0,f.hasOwnProperty(pe)&&Q!==G&&(Q!=null||G!=null))if(pe==="style")if(G){for(R in G)!G.hasOwnProperty(R)||Q&&Q.hasOwnProperty(R)||(l||(l={}),l[R]="");for(R in Q)Q.hasOwnProperty(R)&&G[R]!==Q[R]&&(l||(l={}),l[R]=Q[R])}else l||(x||(x=[]),x.push(pe,l)),l=Q;else pe==="dangerouslySetInnerHTML"?(Q=Q?Q.__html:void 0,G=G?G.__html:void 0,Q!=null&&G!==Q&&(x=x||[]).push(pe,Q)):pe==="children"?typeof Q!="string"&&typeof Q!="number"||(x=x||[]).push(pe,""+Q):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(a.hasOwnProperty(pe)?(Q!=null&&pe==="onScroll"&&nn("scroll",n),x||G===Q||(x=[])):(x=x||[]).push(pe,Q))}l&&(x=x||[]).push("style",l);var pe=x;(r.updateQueue=pe)&&(r.flags|=4)}},km=function(n,r,l,f){l!==f&&(r.flags|=4)};function lo(n,r){if(!on)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function Fn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,f|=p.subtreeFlags&14680064,f|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,f|=p.subtreeFlags,f|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=f,n.childLanes=l,r}function Lx(n,r,l){var f=r.pendingProps;switch(Su(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(r),null;case 1:return jn(r.type)&&rl(),Fn(r),null;case 3:return f=r.stateNode,Zs(),rn($n),rn(Dn),Du(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(cl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,wi!==null&&(ff(wi),wi=null))),Qu(n,r),Fn(r),null;case 5:Nu(r);var p=ls(io.current);if(l=r.type,n!==null&&r.stateNode!=null)Om(n,r,l,f,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return Fn(r),null}if(n=ls(Vi.current),cl(r)){f=r.stateNode,l=r.type;var x=r.memoizedProps;switch(f[Gi]=r,f[Ja]=x,n=(r.mode&1)!==0,l){case"dialog":nn("cancel",f),nn("close",f);break;case"iframe":case"object":case"embed":nn("load",f);break;case"video":case"audio":for(p=0;p<ja.length;p++)nn(ja[p],f);break;case"source":nn("error",f);break;case"img":case"image":case"link":nn("error",f),nn("load",f);break;case"details":nn("toggle",f);break;case"input":en(f,x),nn("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},nn("invalid",f);break;case"textarea":lt(f,x),nn("invalid",f)}j(l,x),p=null;for(var R in x)if(x.hasOwnProperty(R)){var G=x[R];R==="children"?typeof G=="string"?f.textContent!==G&&(x.suppressHydrationWarning!==!0&&tl(f.textContent,G,n),p=["children",G]):typeof G=="number"&&f.textContent!==""+G&&(x.suppressHydrationWarning!==!0&&tl(f.textContent,G,n),p=["children",""+G]):a.hasOwnProperty(R)&&G!=null&&R==="onScroll"&&nn("scroll",f)}switch(l){case"input":ot(f),Ge(f,x,!0);break;case"textarea":ot(f),Tt(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=nl)}f=p,r.updateQueue=f,f!==null&&(r.flags|=4)}else{R=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=gt(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=R.createElement(l,{is:f.is}):(n=R.createElement(l),l==="select"&&(R=n,f.multiple?R.multiple=!0:f.size&&(R.size=f.size))):n=R.createElementNS(n,l),n[Gi]=r,n[Ja]=f,Fm(n,r,!1,!1),r.stateNode=n;e:{switch(R=Re(l,f),l){case"dialog":nn("cancel",n),nn("close",n),p=f;break;case"iframe":case"object":case"embed":nn("load",n),p=f;break;case"video":case"audio":for(p=0;p<ja.length;p++)nn(ja[p],n);p=f;break;case"source":nn("error",n),p=f;break;case"img":case"image":case"link":nn("error",n),nn("load",n),p=f;break;case"details":nn("toggle",n),p=f;break;case"input":en(n,f),p=St(n,f),nn("invalid",n);break;case"option":p=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},p=X({},f,{value:void 0}),nn("invalid",n);break;case"textarea":lt(n,f),p=Ve(n,f),nn("invalid",n);break;default:p=f}j(l,p),G=p;for(x in G)if(G.hasOwnProperty(x)){var Q=G[x];x==="style"?te(n,Q):x==="dangerouslySetInnerHTML"?(Q=Q?Q.__html:void 0,Q!=null&&Bt(n,Q)):x==="children"?typeof Q=="string"?(l!=="textarea"||Q!=="")&&nt(n,Q):typeof Q=="number"&&nt(n,""+Q):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(a.hasOwnProperty(x)?Q!=null&&x==="onScroll"&&nn("scroll",n):Q!=null&&U(n,x,Q,R))}switch(l){case"input":ot(n),Ge(n,f,!1);break;case"textarea":ot(n),Tt(n);break;case"option":f.value!=null&&n.setAttribute("value",""+xe(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?Vt(n,!!f.multiple,x,!1):f.defaultValue!=null&&Vt(n,!!f.multiple,f.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=nl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Fn(r),null;case 6:if(n&&r.stateNode!=null)km(n,r,n.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(l=ls(io.current),ls(Vi.current),cl(r)){if(f=r.stateNode,l=r.memoizedProps,f[Gi]=r,(x=f.nodeValue!==l)&&(n=ri,n!==null))switch(n.tag){case 3:tl(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tl(f.nodeValue,l,(n.mode&1)!==0)}x&&(r.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Gi]=r,r.stateNode=f}return Fn(r),null;case 13:if(rn(ln),f=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(on&&si!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Hp(),Ys(),r.flags|=98560,x=!1;else if(x=cl(r),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Gi]=r}else Ys(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Fn(r),x=!1}else wi!==null&&(ff(wi),wi=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(ln.current&1)!==0?Mn===0&&(Mn=3):pf())),r.updateQueue!==null&&(r.flags|=4),Fn(r),null);case 4:return Zs(),Qu(n,r),n===null&&Ka(r.stateNode.containerInfo),Fn(r),null;case 10:return bu(r.type._context),Fn(r),null;case 17:return jn(r.type)&&rl(),Fn(r),null;case 19:if(rn(ln),x=r.memoizedState,x===null)return Fn(r),null;if(f=(r.flags&128)!==0,R=x.rendering,R===null)if(f)lo(x,!1);else{if(Mn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(R=ml(n),R!==null){for(r.flags|=128,lo(x,!1),f=R.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=l,l=r.child;l!==null;)x=l,n=f,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,n=R.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Qt(ln,ln.current&1|2),r.child}n=n.sibling}x.tail!==null&&an()>ta&&(r.flags|=128,f=!0,lo(x,!1),r.lanes=4194304)}else{if(!f)if(n=ml(R),n!==null){if(r.flags|=128,f=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),lo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!on)return Fn(r),null}else 2*an()-x.renderingStartTime>ta&&l!==1073741824&&(r.flags|=128,f=!0,lo(x,!1),r.lanes=4194304);x.isBackwards?(R.sibling=r.child,r.child=R):(l=x.last,l!==null?l.sibling=R:r.child=R,x.last=R)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=an(),r.sibling=null,l=ln.current,Qt(ln,f?l&1|2:l&1),r):(Fn(r),null);case 22:case 23:return hf(),f=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(ai&1073741824)!==0&&(Fn(r),r.subtreeFlags&6&&(r.flags|=8192)):Fn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Nx(n,r){switch(Su(r),r.tag){case 1:return jn(r.type)&&rl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Zs(),rn($n),rn(Dn),Du(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Nu(r),null;case 13:if(rn(ln),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ys()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return rn(ln),null;case 4:return Zs(),null;case 10:return bu(r.type._context),null;case 22:case 23:return hf(),null;case 24:return null;default:return null}}var El=!1,On=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,je=null;function Qs(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){dn(n,r,f)}else l.current=null}function ef(n,r,l){try{l()}catch(f){dn(n,r,f)}}var Bm=!1;function Dx(n,r){if(du=Wo,n=vp(),ru(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var p=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var R=0,G=-1,Q=-1,pe=0,Ce=0,Le=n,be=null;t:for(;;){for(var $e;Le!==l||p!==0&&Le.nodeType!==3||(G=R+p),Le!==x||f!==0&&Le.nodeType!==3||(Q=R+f),Le.nodeType===3&&(R+=Le.nodeValue.length),($e=Le.firstChild)!==null;)be=Le,Le=$e;for(;;){if(Le===n)break t;if(be===l&&++pe===p&&(G=R),be===x&&++Ce===f&&(Q=R),($e=Le.nextSibling)!==null)break;Le=be,be=Le.parentNode}Le=$e}l=G===-1||Q===-1?null:{start:G,end:Q}}else l=null}l=l||{start:0,end:0}}else l=null;for(hu={focusedElem:n,selectionRange:l},Wo=!1,je=r;je!==null;)if(r=je,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,je=n;else for(;je!==null;){r=je;try{var Qe=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(Qe!==null){var tt=Qe.memoizedProps,pn=Qe.memoizedState,ue=r.stateNode,ne=ue.getSnapshotBeforeUpdate(r.elementType===r.type?tt:Ei(r.type,tt),pn);ue.__reactInternalSnapshotBeforeUpdate=ne}break;case 3:var he=r.stateNode.containerInfo;he.nodeType===1?he.textContent="":he.nodeType===9&&he.documentElement&&he.removeChild(he.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ie){dn(r,r.return,Ie)}if(n=r.sibling,n!==null){n.return=r.return,je=n;break}je=r.return}return Qe=Bm,Bm=!1,Qe}function co(n,r,l){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var p=f=f.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&ef(r,l,x)}p=p.next}while(p!==f)}}function Tl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==r)}}function tf(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function zm(n){var r=n.alternate;r!==null&&(n.alternate=null,zm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Gi],delete r[Ja],delete r[vu],delete r[gx],delete r[vx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Hm(n){return n.tag===5||n.tag===3||n.tag===4}function Gm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Hm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function nf(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=nl));else if(f!==4&&(n=n.child,n!==null))for(nf(n,r,l),n=n.sibling;n!==null;)nf(n,r,l),n=n.sibling}function rf(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(rf(n,r,l),n=n.sibling;n!==null;)rf(n,r,l),n=n.sibling}var Rn=null,Ti=!1;function Ur(n,r,l){for(l=l.child;l!==null;)Vm(n,r,l),l=l.sibling}function Vm(n,r,l){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(J,l)}catch{}switch(l.tag){case 5:On||Qs(l,r);case 6:var f=Rn,p=Ti;Rn=null,Ur(n,r,l),Rn=f,Ti=p,Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Rn.removeChild(l.stateNode));break;case 18:Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?gu(n.parentNode,l):n.nodeType===1&&gu(n,l),Ha(n)):gu(Rn,l.stateNode));break;case 4:f=Rn,p=Ti,Rn=l.stateNode.containerInfo,Ti=!0,Ur(n,r,l),Rn=f,Ti=p;break;case 0:case 11:case 14:case 15:if(!On&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){p=f=f.next;do{var x=p,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&ef(l,r,R),p=p.next}while(p!==f)}Ur(n,r,l);break;case 1:if(!On&&(Qs(l,r),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(G){dn(l,r,G)}Ur(n,r,l);break;case 21:Ur(n,r,l);break;case 22:l.mode&1?(On=(f=On)||l.memoizedState!==null,Ur(n,r,l),On=f):Ur(n,r,l);break;default:Ur(n,r,l)}}function Wm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Ix),r.forEach(function(f){var p=Vx.bind(null,n,f);l.has(f)||(l.add(f),f.then(p,p))})}}function Ai(n,r){var l=r.deletions;if(l!==null)for(var f=0;f<l.length;f++){var p=l[f];try{var x=n,R=r,G=R;e:for(;G!==null;){switch(G.tag){case 5:Rn=G.stateNode,Ti=!1;break e;case 3:Rn=G.stateNode.containerInfo,Ti=!0;break e;case 4:Rn=G.stateNode.containerInfo,Ti=!0;break e}G=G.return}if(Rn===null)throw Error(t(160));Vm(x,R,p),Rn=null,Ti=!1;var Q=p.alternate;Q!==null&&(Q.return=null),p.return=null}catch(pe){dn(p,r,pe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Xm(r,n),r=r.sibling}function Xm(n,r){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ai(r,n),Xi(n),f&4){try{co(3,n,n.return),Tl(3,n)}catch(tt){dn(n,n.return,tt)}try{co(5,n,n.return)}catch(tt){dn(n,n.return,tt)}}break;case 1:Ai(r,n),Xi(n),f&512&&l!==null&&Qs(l,l.return);break;case 5:if(Ai(r,n),Xi(n),f&512&&l!==null&&Qs(l,l.return),n.flags&32){var p=n.stateNode;try{nt(p,"")}catch(tt){dn(n,n.return,tt)}}if(f&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,R=l!==null?l.memoizedProps:x,G=n.type,Q=n.updateQueue;if(n.updateQueue=null,Q!==null)try{G==="input"&&x.type==="radio"&&x.name!=null&&$(p,x),Re(G,R);var pe=Re(G,x);for(R=0;R<Q.length;R+=2){var Ce=Q[R],Le=Q[R+1];Ce==="style"?te(p,Le):Ce==="dangerouslySetInnerHTML"?Bt(p,Le):Ce==="children"?nt(p,Le):U(p,Ce,Le,pe)}switch(G){case"input":Z(p,x);break;case"textarea":Y(p,x);break;case"select":var be=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var $e=x.value;$e!=null?Vt(p,!!x.multiple,$e,!1):be!==!!x.multiple&&(x.defaultValue!=null?Vt(p,!!x.multiple,x.defaultValue,!0):Vt(p,!!x.multiple,x.multiple?[]:"",!1))}p[Ja]=x}catch(tt){dn(n,n.return,tt)}}break;case 6:if(Ai(r,n),Xi(n),f&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(tt){dn(n,n.return,tt)}}break;case 3:if(Ai(r,n),Xi(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Ha(r.containerInfo)}catch(tt){dn(n,n.return,tt)}break;case 4:Ai(r,n),Xi(n);break;case 13:Ai(r,n),Xi(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(of=an())),f&4&&Wm(n);break;case 22:if(Ce=l!==null&&l.memoizedState!==null,n.mode&1?(On=(pe=On)||Ce,Ai(r,n),On=pe):Ai(r,n),Xi(n),f&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!Ce&&(n.mode&1)!==0)for(je=n,Ce=n.child;Ce!==null;){for(Le=je=Ce;je!==null;){switch(be=je,$e=be.child,be.tag){case 0:case 11:case 14:case 15:co(4,be,be.return);break;case 1:Qs(be,be.return);var Qe=be.stateNode;if(typeof Qe.componentWillUnmount=="function"){f=be,l=be.return;try{r=f,Qe.props=r.memoizedProps,Qe.state=r.memoizedState,Qe.componentWillUnmount()}catch(tt){dn(f,l,tt)}}break;case 5:Qs(be,be.return);break;case 22:if(be.memoizedState!==null){$m(Le);continue}}$e!==null?($e.return=be,je=$e):$m(Le)}Ce=Ce.sibling}e:for(Ce=null,Le=n;;){if(Le.tag===5){if(Ce===null){Ce=Le;try{p=Le.stateNode,pe?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(G=Le.stateNode,Q=Le.memoizedProps.style,R=Q!=null&&Q.hasOwnProperty("display")?Q.display:null,G.style.display=P("display",R))}catch(tt){dn(n,n.return,tt)}}}else if(Le.tag===6){if(Ce===null)try{Le.stateNode.nodeValue=pe?"":Le.memoizedProps}catch(tt){dn(n,n.return,tt)}}else if((Le.tag!==22&&Le.tag!==23||Le.memoizedState===null||Le===n)&&Le.child!==null){Le.child.return=Le,Le=Le.child;continue}if(Le===n)break e;for(;Le.sibling===null;){if(Le.return===null||Le.return===n)break e;Ce===Le&&(Ce=null),Le=Le.return}Ce===Le&&(Ce=null),Le.sibling.return=Le.return,Le=Le.sibling}}break;case 19:Ai(r,n),Xi(n),f&4&&Wm(n);break;case 21:break;default:Ai(r,n),Xi(n)}}function Xi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Hm(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var p=f.stateNode;f.flags&32&&(nt(p,""),f.flags&=-33);var x=Gm(n);rf(n,x,p);break;case 3:case 4:var R=f.stateNode.containerInfo,G=Gm(n);nf(n,G,R);break;default:throw Error(t(161))}}catch(Q){dn(n,n.return,Q)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Ux(n,r,l){je=n,qm(n)}function qm(n,r,l){for(var f=(n.mode&1)!==0;je!==null;){var p=je,x=p.child;if(p.tag===22&&f){var R=p.memoizedState!==null||El;if(!R){var G=p.alternate,Q=G!==null&&G.memoizedState!==null||On;G=El;var pe=On;if(El=R,(On=Q)&&!pe)for(je=p;je!==null;)R=je,Q=R.child,R.tag===22&&R.memoizedState!==null?jm(p):Q!==null?(Q.return=R,je=Q):jm(p);for(;x!==null;)je=x,qm(x),x=x.sibling;je=p,El=G,On=pe}Ym(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,je=x):Ym(n)}}function Ym(n){for(;je!==null;){var r=je;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:On||Tl(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!On)if(l===null)f.componentDidMount();else{var p=r.elementType===r.type?l.memoizedProps:Ei(r.type,l.memoizedProps);f.componentDidUpdate(p,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&$p(r,x,f);break;case 3:var R=r.updateQueue;if(R!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}$p(r,R,l)}break;case 5:var G=r.stateNode;if(l===null&&r.flags&4){l=G;var Q=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":Q.autoFocus&&l.focus();break;case"img":Q.src&&(l.src=Q.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var pe=r.alternate;if(pe!==null){var Ce=pe.memoizedState;if(Ce!==null){var Le=Ce.dehydrated;Le!==null&&Ha(Le)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}On||r.flags&512&&tf(r)}catch(be){dn(r,r.return,be)}}if(r===n){je=null;break}if(l=r.sibling,l!==null){l.return=r.return,je=l;break}je=r.return}}function $m(n){for(;je!==null;){var r=je;if(r===n){je=null;break}var l=r.sibling;if(l!==null){l.return=r.return,je=l;break}je=r.return}}function jm(n){for(;je!==null;){var r=je;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Tl(4,r)}catch(Q){dn(r,l,Q)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var p=r.return;try{f.componentDidMount()}catch(Q){dn(r,p,Q)}}var x=r.return;try{tf(r)}catch(Q){dn(r,x,Q)}break;case 5:var R=r.return;try{tf(r)}catch(Q){dn(r,R,Q)}}}catch(Q){dn(r,r.return,Q)}if(r===n){je=null;break}var G=r.sibling;if(G!==null){G.return=r.return,je=G;break}je=r.return}}var Fx=Math.ceil,Al=C.ReactCurrentDispatcher,sf=C.ReactCurrentOwner,gi=C.ReactCurrentBatchConfig,zt=0,An=null,gn=null,Cn=0,ai=0,ea=Pr(0),Mn=0,uo=null,us=0,bl=0,af=0,fo=null,Zn=null,of=0,ta=1/0,ur=null,Rl=!1,lf=null,Fr=null,Cl=!1,Or=null,Pl=0,ho=0,cf=null,Ll=-1,Nl=0;function Vn(){return(zt&6)!==0?an():Ll!==-1?Ll:Ll=an()}function kr(n){return(n.mode&1)===0?1:(zt&2)!==0&&Cn!==0?Cn&-Cn:xx.transition!==null?(Nl===0&&(Nl=Xt()),Nl):(n=it,n!==0||(n=window.event,n=n===void 0?16:Zh(n.type)),n)}function bi(n,r,l,f){if(50<ho)throw ho=0,cf=null,Error(t(185));un(n,l,f),((zt&2)===0||n!==An)&&(n===An&&((zt&2)===0&&(bl|=l),Mn===4&&Br(n,Cn)),Jn(n,f),l===1&&zt===0&&(r.mode&1)===0&&(ta=an()+500,al&&Nr()))}function Jn(n,r){var l=n.callbackNode;bt(n,r);var f=At(n,n===An?Cn:0);if(f===0)l!==null&&Fa(l),n.callbackNode=null,n.callbackPriority=0;else if(r=f&-f,n.callbackPriority!==r){if(l!=null&&Fa(l),r===1)n.tag===0?_x(Zm.bind(null,n)):Fp(Zm.bind(null,n)),px(function(){(zt&6)===0&&Nr()}),l=null;else{switch(zi(f)){case 1:l=Oa;break;case 4:l=Ho;break;case 16:l=Ds;break;case 536870912:l=L;break;default:l=Ds}l=s0(l,Km.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Km(n,r){if(Ll=-1,Nl=0,(zt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(na()&&n.callbackNode!==l)return null;var f=At(n,n===An?Cn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||r)r=Il(n,f);else{r=f;var p=zt;zt|=2;var x=Qm();(An!==n||Cn!==r)&&(ur=null,ta=an()+500,ds(n,r));do try{Bx();break}catch(G){Jm(n,G)}while(!0);Au(),Al.current=x,zt=p,gn!==null?r=0:(An=null,Cn=0,r=Mn)}if(r!==0){if(r===2&&(p=Jt(n),p!==0&&(f=p,r=uf(n,p))),r===1)throw l=uo,ds(n,0),Br(n,f),Jn(n,an()),l;if(r===6)Br(n,f);else{if(p=n.current.alternate,(f&30)===0&&!Ox(p)&&(r=Il(n,f),r===2&&(x=Jt(n),x!==0&&(f=x,r=uf(n,x))),r===1))throw l=uo,ds(n,0),Br(n,f),Jn(n,an()),l;switch(n.finishedWork=p,n.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:hs(n,Zn,ur);break;case 3:if(Br(n,f),(f&130023424)===f&&(r=of+500-an(),10<r)){if(At(n,0)!==0)break;if(p=n.suspendedLanes,(p&f)!==f){Vn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=mu(hs.bind(null,n,Zn,ur),r);break}hs(n,Zn,ur);break;case 4:if(Br(n,f),(f&4194240)===f)break;for(r=n.eventTimes,p=-1;0<f;){var R=31-le(f);x=1<<R,R=r[R],R>p&&(p=R),f&=~x}if(f=p,f=an()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*Fx(f/1960))-f,10<f){n.timeoutHandle=mu(hs.bind(null,n,Zn,ur),f);break}hs(n,Zn,ur);break;case 5:hs(n,Zn,ur);break;default:throw Error(t(329))}}}return Jn(n,an()),n.callbackNode===l?Km.bind(null,n):null}function uf(n,r){var l=fo;return n.current.memoizedState.isDehydrated&&(ds(n,r).flags|=256),n=Il(n,r),n!==2&&(r=Zn,Zn=l,r!==null&&ff(r)),n}function ff(n){Zn===null?Zn=n:Zn.push.apply(Zn,n)}function Ox(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var p=l[f],x=p.getSnapshot;p=p.value;try{if(!Mi(x(),p))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Br(n,r){for(r&=~af,r&=~bl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-le(r),f=1<<l;n[l]=-1,r&=~f}}function Zm(n){if((zt&6)!==0)throw Error(t(327));na();var r=At(n,0);if((r&1)===0)return Jn(n,an()),null;var l=Il(n,r);if(n.tag!==0&&l===2){var f=Jt(n);f!==0&&(r=f,l=uf(n,f))}if(l===1)throw l=uo,ds(n,0),Br(n,r),Jn(n,an()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,hs(n,Zn,ur),Jn(n,an()),null}function df(n,r){var l=zt;zt|=1;try{return n(r)}finally{zt=l,zt===0&&(ta=an()+500,al&&Nr())}}function fs(n){Or!==null&&Or.tag===0&&(zt&6)===0&&na();var r=zt;zt|=1;var l=gi.transition,f=it;try{if(gi.transition=null,it=1,n)return n()}finally{it=f,gi.transition=l,zt=r,(zt&6)===0&&Nr()}}function hf(){ai=ea.current,rn(ea)}function ds(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,hx(l)),gn!==null)for(l=gn.return;l!==null;){var f=l;switch(Su(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&rl();break;case 3:Zs(),rn($n),rn(Dn),Du();break;case 5:Nu(f);break;case 4:Zs();break;case 13:rn(ln);break;case 19:rn(ln);break;case 10:bu(f.type._context);break;case 22:case 23:hf()}l=l.return}if(An=n,gn=n=zr(n.current,null),Cn=ai=r,Mn=0,uo=null,af=bl=us=0,Zn=fo=null,os!==null){for(r=0;r<os.length;r++)if(l=os[r],f=l.interleaved,f!==null){l.interleaved=null;var p=f.next,x=l.pending;if(x!==null){var R=x.next;x.next=p,f.next=R}l.pending=f}os=null}return n}function Jm(n,r){do{var l=gn;try{if(Au(),gl.current=yl,vl){for(var f=cn.memoizedState;f!==null;){var p=f.queue;p!==null&&(p.pending=null),f=f.next}vl=!1}if(cs=0,Tn=Sn=cn=null,ro=!1,so=0,sf.current=null,l===null||l.return===null){Mn=1,uo=r,gn=null;break}e:{var x=n,R=l.return,G=l,Q=r;if(r=Cn,G.flags|=32768,Q!==null&&typeof Q=="object"&&typeof Q.then=="function"){var pe=Q,Ce=G,Le=Ce.tag;if((Ce.mode&1)===0&&(Le===0||Le===11||Le===15)){var be=Ce.alternate;be?(Ce.updateQueue=be.updateQueue,Ce.memoizedState=be.memoizedState,Ce.lanes=be.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var $e=wm(R);if($e!==null){$e.flags&=-257,Em($e,R,G,x,r),$e.mode&1&&Mm(x,pe,r),r=$e,Q=pe;var Qe=r.updateQueue;if(Qe===null){var tt=new Set;tt.add(Q),r.updateQueue=tt}else Qe.add(Q);break e}else{if((r&1)===0){Mm(x,pe,r),pf();break e}Q=Error(t(426))}}else if(on&&G.mode&1){var pn=wm(R);if(pn!==null){(pn.flags&65536)===0&&(pn.flags|=256),Em(pn,R,G,x,r),Eu(Js(Q,G));break e}}x=Q=Js(Q,G),Mn!==4&&(Mn=2),fo===null?fo=[x]:fo.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var ue=ym(x,Q,r);Yp(x,ue);break e;case 1:G=Q;var ne=x.type,he=x.stateNode;if((x.flags&128)===0&&(typeof ne.getDerivedStateFromError=="function"||he!==null&&typeof he.componentDidCatch=="function"&&(Fr===null||!Fr.has(he)))){x.flags|=65536,r&=-r,x.lanes|=r;var Ie=Sm(x,G,r);Yp(x,Ie);break e}}x=x.return}while(x!==null)}t0(l)}catch(rt){r=rt,gn===l&&l!==null&&(gn=l=l.return);continue}break}while(!0)}function Qm(){var n=Al.current;return Al.current=yl,n===null?yl:n}function pf(){(Mn===0||Mn===3||Mn===2)&&(Mn=4),An===null||(us&268435455)===0&&(bl&268435455)===0||Br(An,Cn)}function Il(n,r){var l=zt;zt|=2;var f=Qm();(An!==n||Cn!==r)&&(ur=null,ds(n,r));do try{kx();break}catch(p){Jm(n,p)}while(!0);if(Au(),zt=l,Al.current=f,gn!==null)throw Error(t(261));return An=null,Cn=0,Mn}function kx(){for(;gn!==null;)e0(gn)}function Bx(){for(;gn!==null&&!ns();)e0(gn)}function e0(n){var r=r0(n.alternate,n,ai);n.memoizedProps=n.pendingProps,r===null?t0(n):gn=r,sf.current=null}function t0(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=Lx(l,r,ai),l!==null){gn=l;return}}else{if(l=Nx(l,r),l!==null){l.flags&=32767,gn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Mn=6,gn=null;return}}if(r=r.sibling,r!==null){gn=r;return}gn=r=n}while(r!==null);Mn===0&&(Mn=5)}function hs(n,r,l){var f=it,p=gi.transition;try{gi.transition=null,it=1,zx(n,r,l,f)}finally{gi.transition=p,it=f}return null}function zx(n,r,l,f){do na();while(Or!==null);if((zt&6)!==0)throw Error(t(327));l=n.finishedWork;var p=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(Je(n,x),n===An&&(gn=An=null,Cn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Cl||(Cl=!0,s0(Ds,function(){return na(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=gi.transition,gi.transition=null;var R=it;it=1;var G=zt;zt|=4,sf.current=null,Dx(n,l),Xm(l,n),ax(hu),Wo=!!du,hu=du=null,n.current=l,Ux(l),qc(),zt=G,it=R,gi.transition=x}else n.current=l;if(Cl&&(Cl=!1,Or=n,Pl=p),x=n.pendingLanes,x===0&&(Fr=null),ce(l.stateNode),Jn(n,an()),r!==null)for(f=n.onRecoverableError,l=0;l<r.length;l++)p=r[l],f(p.value,{componentStack:p.stack,digest:p.digest});if(Rl)throw Rl=!1,n=lf,lf=null,n;return(Pl&1)!==0&&n.tag!==0&&na(),x=n.pendingLanes,(x&1)!==0?n===cf?ho++:(ho=0,cf=n):ho=0,Nr(),null}function na(){if(Or!==null){var n=zi(Pl),r=gi.transition,l=it;try{if(gi.transition=null,it=16>n?16:n,Or===null)var f=!1;else{if(n=Or,Or=null,Pl=0,(zt&6)!==0)throw Error(t(331));var p=zt;for(zt|=4,je=n.current;je!==null;){var x=je,R=x.child;if((je.flags&16)!==0){var G=x.deletions;if(G!==null){for(var Q=0;Q<G.length;Q++){var pe=G[Q];for(je=pe;je!==null;){var Ce=je;switch(Ce.tag){case 0:case 11:case 15:co(8,Ce,x)}var Le=Ce.child;if(Le!==null)Le.return=Ce,je=Le;else for(;je!==null;){Ce=je;var be=Ce.sibling,$e=Ce.return;if(zm(Ce),Ce===pe){je=null;break}if(be!==null){be.return=$e,je=be;break}je=$e}}}var Qe=x.alternate;if(Qe!==null){var tt=Qe.child;if(tt!==null){Qe.child=null;do{var pn=tt.sibling;tt.sibling=null,tt=pn}while(tt!==null)}}je=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,je=R;else e:for(;je!==null;){if(x=je,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:co(9,x,x.return)}var ue=x.sibling;if(ue!==null){ue.return=x.return,je=ue;break e}je=x.return}}var ne=n.current;for(je=ne;je!==null;){R=je;var he=R.child;if((R.subtreeFlags&2064)!==0&&he!==null)he.return=R,je=he;else e:for(R=ne;je!==null;){if(G=je,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:Tl(9,G)}}catch(rt){dn(G,G.return,rt)}if(G===R){je=null;break e}var Ie=G.sibling;if(Ie!==null){Ie.return=G.return,je=Ie;break e}je=G.return}}if(zt=p,Nr(),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(J,n)}catch{}f=!0}return f}finally{it=l,gi.transition=r}}return!1}function n0(n,r,l){r=Js(l,r),r=ym(n,r,1),n=Dr(n,r,1),r=Vn(),n!==null&&(un(n,1,r),Jn(n,r))}function dn(n,r,l){if(n.tag===3)n0(n,n,l);else for(;r!==null;){if(r.tag===3){n0(r,n,l);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Fr===null||!Fr.has(f))){n=Js(l,n),n=Sm(r,n,1),r=Dr(r,n,1),n=Vn(),r!==null&&(un(r,1,n),Jn(r,n));break}}r=r.return}}function Hx(n,r,l){var f=n.pingCache;f!==null&&f.delete(r),r=Vn(),n.pingedLanes|=n.suspendedLanes&l,An===n&&(Cn&l)===l&&(Mn===4||Mn===3&&(Cn&130023424)===Cn&&500>an()-of?ds(n,0):af|=l),Jn(n,r)}function i0(n,r){r===0&&((n.mode&1)===0?r=1:(r=st,st<<=1,(st&130023424)===0&&(st=4194304)));var l=Vn();n=or(n,r),n!==null&&(un(n,r,l),Jn(n,l))}function Gx(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),i0(n,l)}function Vx(n,r){var l=0;switch(n.tag){case 13:var f=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),i0(n,l)}var r0;r0=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||$n.current)Kn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Kn=!1,Px(n,r,l);Kn=(n.flags&131072)!==0}else Kn=!1,on&&(r.flags&1048576)!==0&&Op(r,ll,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;wl(n,r),n=r.pendingProps;var p=Ws(r,Dn.current);Ks(r,l),p=Ou(null,r,f,n,p,l);var x=ku();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,jn(f)?(x=!0,sl(r)):x=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Pu(r),p.updater=Sl,r.stateNode=p,p._reactInternals=r,Wu(r,f,n,l),r=$u(null,r,f,!0,x,l)):(r.tag=0,on&&x&&yu(r),Gn(null,r,p,l),r=r.child),r;case 16:f=r.elementType;e:{switch(wl(n,r),n=r.pendingProps,p=f._init,f=p(f._payload),r.type=f,p=r.tag=Xx(f),n=Ei(f,n),p){case 0:r=Yu(null,r,f,n,l);break e;case 1:r=Pm(null,r,f,n,l);break e;case 11:r=Tm(null,r,f,n,l);break e;case 14:r=Am(null,r,f,Ei(f.type,n),l);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),Yu(n,r,f,p,l);case 1:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),Pm(n,r,f,p,l);case 3:e:{if(Lm(r),n===null)throw Error(t(387));f=r.pendingProps,x=r.memoizedState,p=x.element,qp(n,r),pl(r,f,null,l);var R=r.memoizedState;if(f=R.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){p=Js(Error(t(423)),r),r=Nm(n,r,f,l,p);break e}else if(f!==p){p=Js(Error(t(424)),r),r=Nm(n,r,f,l,p);break e}else for(si=Cr(r.stateNode.containerInfo.firstChild),ri=r,on=!0,wi=null,l=Wp(r,null,f,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ys(),f===p){r=cr(n,r,l);break e}Gn(n,r,f,l)}r=r.child}return r;case 5:return jp(r),n===null&&wu(r),f=r.type,p=r.pendingProps,x=n!==null?n.memoizedProps:null,R=p.children,pu(f,p)?R=null:x!==null&&pu(f,x)&&(r.flags|=32),Cm(n,r),Gn(n,r,R,l),r.child;case 6:return n===null&&wu(r),null;case 13:return Im(n,r,l);case 4:return Lu(r,r.stateNode.containerInfo),f=r.pendingProps,n===null?r.child=$s(r,null,f,l):Gn(n,r,f,l),r.child;case 11:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),Tm(n,r,f,p,l);case 7:return Gn(n,r,r.pendingProps,l),r.child;case 8:return Gn(n,r,r.pendingProps.children,l),r.child;case 12:return Gn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(f=r.type._context,p=r.pendingProps,x=r.memoizedProps,R=p.value,Qt(fl,f._currentValue),f._currentValue=R,x!==null)if(Mi(x.value,R)){if(x.children===p.children&&!$n.current){r=cr(n,r,l);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var G=x.dependencies;if(G!==null){R=x.child;for(var Q=G.firstContext;Q!==null;){if(Q.context===f){if(x.tag===1){Q=lr(-1,l&-l),Q.tag=2;var pe=x.updateQueue;if(pe!==null){pe=pe.shared;var Ce=pe.pending;Ce===null?Q.next=Q:(Q.next=Ce.next,Ce.next=Q),pe.pending=Q}}x.lanes|=l,Q=x.alternate,Q!==null&&(Q.lanes|=l),Ru(x.return,l,r),G.lanes|=l;break}Q=Q.next}}else if(x.tag===10)R=x.type===r.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(t(341));R.lanes|=l,G=R.alternate,G!==null&&(G.lanes|=l),Ru(R,l,r),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===r){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}Gn(n,r,p.children,l),r=r.child}return r;case 9:return p=r.type,f=r.pendingProps.children,Ks(r,l),p=pi(p),f=f(p),r.flags|=1,Gn(n,r,f,l),r.child;case 14:return f=r.type,p=Ei(f,r.pendingProps),p=Ei(f.type,p),Am(n,r,f,p,l);case 15:return bm(n,r,r.type,r.pendingProps,l);case 17:return f=r.type,p=r.pendingProps,p=r.elementType===f?p:Ei(f,p),wl(n,r),r.tag=1,jn(f)?(n=!0,sl(r)):n=!1,Ks(r,l),_m(r,f,p),Wu(r,f,p,l),$u(null,r,f,!0,n,l);case 19:return Um(n,r,l);case 22:return Rm(n,r,l)}throw Error(t(156,r.tag))};function s0(n,r){return Ua(n,r)}function Wx(n,r,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,r,l,f){return new Wx(n,r,l,f)}function mf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Xx(n){if(typeof n=="function")return mf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===V)return 11;if(n===oe)return 14}return 2}function zr(n,r){var l=n.alternate;return l===null?(l=vi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Dl(n,r,l,f,p,x){var R=2;if(f=n,typeof n=="function")mf(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case M:return ps(l.children,p,x,r);case A:R=8,p|=8;break;case I:return n=vi(12,l,r,p|2),n.elementType=I,n.lanes=x,n;case O:return n=vi(13,l,r,p),n.elementType=O,n.lanes=x,n;case K:return n=vi(19,l,r,p),n.elementType=K,n.lanes=x,n;case B:return Ul(l,p,x,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case N:R=10;break e;case H:R=9;break e;case V:R=11;break e;case oe:R=14;break e;case se:R=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=vi(R,l,r,p),r.elementType=n,r.type=f,r.lanes=x,r}function ps(n,r,l,f){return n=vi(7,n,f,r),n.lanes=l,n}function Ul(n,r,l,f){return n=vi(22,n,f,r),n.elementType=B,n.lanes=l,n.stateNode={isHidden:!1},n}function gf(n,r,l){return n=vi(6,n,null,r),n.lanes=l,n}function vf(n,r,l){return r=vi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function qx(n,r,l,f,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wt(0),this.expirationTimes=Wt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.identifierPrefix=f,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function _f(n,r,l,f,p,x,R,G,Q){return n=new qx(n,r,l,G,Q),r===1?(r=1,x===!0&&(r|=8)):r=0,x=vi(3,null,null,r),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pu(x),n}function Yx(n,r,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:f==null?null:""+f,children:n,containerInfo:r,implementation:l}}function a0(n){if(!n)return Lr;n=n._reactInternals;e:{if(ki(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(jn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(jn(l))return Dp(n,l,r)}return r}function o0(n,r,l,f,p,x,R,G,Q){return n=_f(l,f,!0,n,p,x,R,G,Q),n.context=a0(null),l=n.current,f=Vn(),p=kr(l),x=lr(f,p),x.callback=r??null,Dr(l,x,p),n.current.lanes=p,un(n,p,f),Jn(n,f),n}function Fl(n,r,l,f){var p=r.current,x=Vn(),R=kr(p);return l=a0(l),r.context===null?r.context=l:r.pendingContext=l,r=lr(x,R),r.payload={element:n},f=f===void 0?null:f,f!==null&&(r.callback=f),n=Dr(p,r,R),n!==null&&(bi(n,p,R,x),hl(n,p,R)),R}function Ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function l0(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function xf(n,r){l0(n,r),(n=n.alternate)&&l0(n,r)}function $x(){return null}var c0=typeof reportError=="function"?reportError:function(n){console.error(n)};function yf(n){this._internalRoot=n}kl.prototype.render=yf.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Fl(n,r,null,null)},kl.prototype.unmount=yf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;fs(function(){Fl(null,n,null,null)}),r[ir]=null}};function kl(n){this._internalRoot=n}kl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Hi();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Ar.length&&r!==0&&r<Ar[l].priority;l++);Ar.splice(l,0,n),l===0&&jh(n)}};function Sf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function u0(){}function jx(n,r,l,f,p){if(p){if(typeof f=="function"){var x=f;f=function(){var pe=Ol(R);x.call(pe)}}var R=o0(r,f,n,0,null,!1,!1,"",u0);return n._reactRootContainer=R,n[ir]=R.current,Ka(n.nodeType===8?n.parentNode:n),fs(),R}for(;p=n.lastChild;)n.removeChild(p);if(typeof f=="function"){var G=f;f=function(){var pe=Ol(Q);G.call(pe)}}var Q=_f(n,0,!1,null,null,!1,!1,"",u0);return n._reactRootContainer=Q,n[ir]=Q.current,Ka(n.nodeType===8?n.parentNode:n),fs(function(){Fl(r,Q,l,f)}),Q}function zl(n,r,l,f,p){var x=l._reactRootContainer;if(x){var R=x;if(typeof p=="function"){var G=p;p=function(){var Q=Ol(R);G.call(Q)}}Fl(r,R,n,p)}else R=jx(l,r,n,p,f);return Ol(R)}xn=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=ft(r.pendingLanes);l!==0&&(_n(r,l|1),Jn(r,an()),(zt&6)===0&&(ta=an()+500,Nr()))}break;case 13:fs(function(){var f=or(n,1);if(f!==null){var p=Vn();bi(f,n,1,p)}}),xf(n,1)}},Er=function(n){if(n.tag===13){var r=or(n,134217728);if(r!==null){var l=Vn();bi(r,n,134217728,l)}xf(n,134217728)}},Si=function(n){if(n.tag===13){var r=kr(n),l=or(n,r);if(l!==null){var f=Vn();bi(l,n,r,f)}xf(n,r)}},Hi=function(){return it},It=function(n,r){var l=it;try{return it=n,r()}finally{it=l}},ve=function(n,r,l){switch(r){case"input":if(Z(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var f=l[r];if(f!==n&&f.form===n.form){var p=il(f);if(!p)throw Error(t(90));Ct(f),Z(f,p)}}}break;case"textarea":Y(n,l);break;case"select":r=l.value,r!=null&&Vt(n,!!l.multiple,r,!1)}},Se=df,ke=fs;var Kx={usingClientEntryPoint:!1,Events:[Qa,Gs,il,me,we,df]},po={findFiberByHostInstance:is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zx={bundleType:po.bundleType,version:po.version,rendererPackageName:po.rendererPackageName,rendererConfig:po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Da(n),n===null?null:n.stateNode},findFiberByHostInstance:po.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{J=Hl.inject(Zx),de=Hl}catch{}}return Qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Kx,Qn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sf(r))throw Error(t(200));return Yx(n,r,null,l)},Qn.createRoot=function(n,r){if(!Sf(n))throw Error(t(299));var l=!1,f="",p=c0;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=_f(n,1,!1,null,null,l,!1,f,p),n[ir]=r.current,Ka(n.nodeType===8?n.parentNode:n),new yf(r)},Qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Da(r),n=n===null?null:n.stateNode,n},Qn.flushSync=function(n){return fs(n)},Qn.hydrate=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!0,l)},Qn.hydrateRoot=function(n,r,l){if(!Sf(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,p=!1,x="",R=c0;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(R=l.onRecoverableError)),r=o0(r,null,n,1,l??null,p,!1,x,R),n[ir]=r.current,Ka(n),f)for(n=0;n<f.length;n++)l=f[n],p=l._getVersion,p=p(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,p]:r.mutableSourceEagerHydrationData.push(l,p);return new kl(r)},Qn.render=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!1,l)},Qn.unmountComponentAtNode=function(n){if(!Bl(n))throw Error(t(40));return n._reactRootContainer?(fs(function(){zl(null,null,n,!1,function(){n._reactRootContainer=null,n[ir]=null})}),!0):!1},Qn.unstable_batchedUpdates=df,Qn.unstable_renderSubtreeIntoContainer=function(n,r,l,f){if(!Bl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return zl(n,r,l,!1,f)},Qn.version="18.3.1-next-f1338f8080-20240426",Qn}var _0;function ly(){if(_0)return Ef.exports;_0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ef.exports=oy(),Ef.exports}var x0;function cy(){if(x0)return Gl;x0=1;var s=ly();return Gl.createRoot=s.createRoot,Gl.hydrateRoot=s.hydrateRoot,Gl}var uy=cy();const Rc=[{id:"bo",label:"Bo",color:"#3aa0ff",image:"./assets/bo.jpg"},{id:"vanessa",label:"Vanessa",color:"#ff5fa8",image:"./assets/vanessa.jpg"},{id:"lion",label:"Løve",color:"#ffb627",emoji:"🦁"},{id:"fox",label:"Ræv",color:"#ff7a33",emoji:"🦊"},{id:"crown",label:"Konge",color:"#ffd84d",emoji:"👑"},{id:"fire",label:"Ild",color:"#ff4838",emoji:"🔥"},{id:"guitar",label:"Rock",color:"#b56bff",emoji:"🎸"},{id:"beer",label:"Skål",color:"#52d17c",emoji:"🍺"},{id:"bunny",label:"Kanin",color:"#ff7fd4",emoji:"🐰"},{id:"unicorn",label:"Enhjørning",color:"#b084ff",emoji:"🦄"}],No=Object.fromEntries(Rc.map(s=>[s.id,s])),xi=1023;function fy(){return{strikes:0,spares:0,gutters:0,bestRoll:0,splitsConverted:0}}function y0(s){return{...s,frames:Array.from({length:10},()=>[]),frame:0,done:!1,aimX:0,stats:fy()}}const dy=[[1,2,4],[0,2,3,4],[0,1,4,5],[1,4,6,7],[0,1,2,3,5,7,8],[2,4,8,9],[3,7],[3,4,6,8],[4,5,7,9],[5,8]];function hv(s){let e=0,t=s&xi;for(;t>0;)e+=t&1,t>>=1;return e}function pv(s){const e=s&xi;if((e&1)!==0)return!1;const t=[];for(let o=0;o<10;o++)(e&1<<o)!==0&&t.push(o);if(t.length<2)return!1;const i=new Set([t[0]]),a=[t[0]];for(;a.length>0;){const o=a.shift();for(const c of dy[o])(e&1<<c)!==0&&!i.has(c)&&(i.add(c),a.push(c))}return i.size<t.length}function mv(s){const e=[];s.forEach(o=>o.forEach(c=>e.push(c)));const t=[];let i=0,a=0;for(let o=0;o<10;o++){const c=s[o]||[];if(!c.length){t.push(null);continue}if(o===9){const u=c[0]===10||c.length>=2&&c[0]+c[1]===10?3:2;if(c.length<u){t.push(null);continue}a+=c.reduce((d,h)=>d+h,0),t.push(a);continue}if(c[0]===10){e.length>i+2?(a+=10+e[i+1]+e[i+2],t.push(a)):t.push(null),i+=1;continue}if(c.length<2){t.push(null),i+=c.length;continue}c[0]+c[1]===10?e.length>i+2?(a+=10+e[i+2],t.push(a)):t.push(null):(a+=c[0]+c[1],t.push(a)),i+=2}for(let o=0;o<10;o++)if(t[o]==null){for(let c=o+1;c<10;c++)t[c]=null;break}return t}function Cc(s){const e=mv(s).filter(t=>t!=null);return e.length?e[e.length-1]:0}function hy(s,e){const t=[],i=u=>u===0?"–":String(u);if(!e)return s[0]===10?["","X"]:(s.length>0&&t.push(i(s[0])),s.length>1&&t.push(s[0]+s[1]===10?"/":i(s[1])),t);const a=s[0],o=s[1],c=s[2];return a!=null&&t.push(a===10?"X":i(a)),o!=null&&t.push(a===10?o===10?"X":i(o):a+o===10?"/":i(o)),c!=null&&t.push(a===10&&o<10?o+c===10?"/":c===10?"X":i(c):c===10?"X":a!==10&&a+o===10?i(c):o===10&&c===10?"X":i(c)),t}function py(s,e){let t=0;for(let i=e;i>=0;i--){const a=s[i];if(!a||a.length===0)break;if(i===9){let o=0;for(let c=a.length-1;c>=0&&a[c]===10;c--)o++;if(o===0)return 0;if(t+=o,o<a.length)return t}else if(a[0]===10)t++;else break}return t}function my(s,e,t,i,a,o,c=!1){const u=s[e],d=u.frame,h=u.frames[d],v=hv(t),_=Math.max(0,Math.min(v,i)),m=a&xi,g=_===v||m===0,w=v===10;h.push(_),_>u.stats.bestRoll&&(u.stats.bestRoll=_);let E="normal";g&&w?(E="strike",u.stats.strikes+=1):g?(E=o?"split_spare":"spare",u.stats.spares+=1,o&&(u.stats.splitsConverted+=1)):_===0&&(E=c?"gutter":"miss",c&&(u.stats.gutters+=1));let S="rack",y=!1;if(d<9)h.length===1&&h[0]===10||h.length===2?y=!0:S="keep";else{const A=h[0],I=h[1];h.length===1?S=A===10?"rack":"keep":h.length===2&&(A===10||A+I===10)?S=A===10&&I<10?"keep":"rack":y=!0}const b=S==="keep"&&pv(m),U=E==="strike"?py(u.frames,d):0;let C=e,D=S==="rack"?xi:m,T=S==="keep"?b:!1,M=!1;if(y){u.frame>=9?u.done=!0:u.frame+=1;const A=s.length;let I=-1;for(let N=1;N<=A;N++){const H=(e+N)%A;if(!s[H].done){I=H;break}}I===-1?M=!0:C=I,D=xi,T=!1}return{nextCur:C,nextStandingMask:D,nextIsSplit:T,gameOver:M,resultKind:E,leftSplit:b,streakCount:U}}const Xn=.68,ei=.96,Cd=(Xn+ei)/2,S0=(ei-Xn)/2,zn=11,Zr=zn+1.25,Ui=.13,gy=.075,vy=6,bf=1.4,Pc=7.2,Ma=[];for(let s=0;s<4;s++)for(let e=0;e<=s;e++)Ma.push({x:(e-s/2)*.325,z:zn+s*.268});function $t(s,e,t){return Math.max(e,Math.min(t,s))}function gv(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vv(s){const e=[];for(let t=0;t<Ma.length;t++){if((s&1<<t)===0)continue;const i=Ma[t];e.push({i:t,x:i.x,z:i.z,y:0,vx:0,vz:0,vy:0,yaw:0,vyaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0})}return e}function _y(s){let e=0;for(const t of s)t.st===0&&!t.out&&(e|=1<<t.i);return e&xi}function Gr(s){return vv(s).map(e=>({i:e.i,x:e.x,z:e.z,y:0,yaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0}))}function Rf(s){if(s.st===0)return{x:s.x,z:s.z,r:gy,vx:s.vx,vz:s.vz};const e=Math.sin(s.tilt)*.22;return{x:s.x+s.fx*e,z:s.z+s.fz*e,r:.088,vx:s.vx,vz:s.vz}}function M0(s,e,t,i,a){const o=t.x-s.x,c=t.z-s.z,u=Math.hypot(o,c),d=s.r+t.r;if(u>=d||u<1e-6)return 0;const h=o/u,v=c/u,_=d-u,m=1/e+1/i;s.x-=h*_*(1/e)/m,s.z-=v*_*(1/e)/m,t.x+=h*_*(1/i)/m,t.z+=v*_*(1/i)/m;const g=(t.vx-s.vx)*h+(t.vz-s.vz)*v;if(g>0)return 0;const E=-(1+(a?.58:.68))*g/m;return s.vx-=E*h/e,s.vz-=E*v/e,t.vx+=E*h/i,t.vz+=E*v/i,-g}function _v(s){const e=Number.isFinite(s.x)?$t(s.x,-.54,.54):0,t=Number.isFinite(s.ang)?$t(s.ang,-.2,.2):0,i=Number.isFinite(s.power)?$t(s.power,3.8,11.5):7.5,a=Number.isFinite(s.spin)?$t(s.spin,-1,1):0;return{x:e,ang:t,power:i,spin:a,bumpers:!!s.bumpers}}function Dt(s){return Math.round(s*1e3)/1e3}function xy(s,e,t,i,a=!1){const o=_v(s),c=gv(i),u=1/120,d=4,h=u*d,v=7,_=vv(e&xi),m=_.length,g={x:o.x,z:0,vx:Math.sin(o.ang)*o.power,vz:Math.cos(o.ang)*o.power,spin:o.spin*.52,rot:0,gut:!1,gone:!1,hit:!1},w=[],E=[],S=[];let y=null,b=-1,U=-1;const C=()=>{w.push({x:Dt(g.x),z:Dt(g.z),rot:Dt(g.rot),gut:g.gut,gone:g.gone}),E.push(_.map(se=>({i:se.i,x:Dt(se.x),z:Dt(se.z),y:Dt(se.y),yaw:Dt(se.yaw),st:se.st,tilt:Dt(se.tilt),fx:Dt(se.fx),fz:Dt(se.fz),out:se.out,wob:Dt(se.wob)})))},D=(se,B,z,q,X=.7)=>{if(se.st!==0)return;const k=Math.hypot(B,z)||1;se.st=1,se.fx=B/k+(c()-.5)*.42,se.fz=z/k+(c()-.3)*.32;const ie=Math.hypot(se.fx,se.fz)||1;se.fx/=ie,se.fz/=ie,se.tilt=.05,se.vy=Math.max(se.vy,$t(X*.28,.28,1.55)),se.vyaw=(c()-.5)*11,S.push({t:Dt(q),kind:"topple",power:.7,x:Dt(se.x),z:Dt(se.z),pinIndex:se.i}),c()<.5&&S.push({t:Dt(q),kind:"clink",power:.65,x:Dt(se.x),z:Dt(se.z)})};let T=0,M=0,A=0;for(C();T<v;){if(M++,T=M*u,!g.gone){const B=g.z<Pc?.45:1.85;g.gut||(g.vx+=g.spin*B*u);const z=Math.hypot(g.vx,g.vz);if(z>.01){const q=g.z<Pc?.14:.24,X=Math.max(0,z-q*u);g.vx*=X/z,g.vz*=X/z}if(g.x+=g.vx*u,g.z+=g.vz*u,g.rot+=z*u/Ui,o.bumpers&&g.z<zn-.35){const q=Xn-Ui*.55;if(Math.abs(g.x)>q){const X=Math.sign(g.x);g.x=X*q,(Math.sign(g.vx)===X||Math.abs(g.vx)<.05)&&(g.vx=-g.vx*.84,Math.abs(g.vx)<.35&&(g.vx=-X*.45)),g.spin*=-.4,T-U>.15&&(U=T,S.push({t:Dt(T),kind:"boing",power:.9,x:Dt(g.x),z:Dt(g.z)}))}}else!g.gut&&Math.abs(g.x)>Xn-.015&&g.z<zn-.4&&(g.gut=!0,S.push({t:Dt(T),kind:"gutter",power:1,x:Dt(g.x),z:Dt(g.z)}));if(g.gut){const q=Math.sign(g.x||1)*Cd;g.x+=(q-g.x)*Math.min(1,20*u),g.vx*=.85}else Math.abs(g.x)>ei-Ui&&(g.x=Math.sign(g.x)*(ei-Ui),g.vx*=-.25);if((g.z>Zr+.35||z<.35&&g.z>1)&&(g.gone=!0),!g.gut){const q={x:g.x,z:g.z,r:Ui,vx:g.vx,vz:g.vz};for(const X of _){if(X.out)continue;const k=Rf(X),ie=k.x,ye=k.z,re=M0(q,vy,k,bf,!0);re>0&&(X.x+=k.x-ie,X.z+=k.z-ye,X.vx=k.vx,X.vz=k.vz,g.x=q.x,g.z=q.z,g.vx=q.vx,g.vz=q.vz,g.hit||(g.hit=!0,y=Dt(T)),T-b>.028&&(b=T,S.push({t:Dt(T),kind:"clack",power:Dt($t(re/6,.2,1)),x:Dt(X.x),z:Dt(X.z),pinIndex:X.i})),X.st===0?D(X,X.vx,X.vz,T,re):(X.vy=Math.max(X.vy,$t(re*.22,.2,1.35)),X.vyaw+=(c()-.5)*8))}}}for(let B=0;B<_.length;B++)for(let z=B+1;z<_.length;z++){const q=_[B],X=_[z];if(q.out||X.out||q.st===0&&X.st===0&&Math.hypot(q.vx,q.vz)+Math.hypot(X.vx,X.vz)<.04)continue;const k=Rf(q),ie=Rf(X),ye=k.x,re=k.z,_e=ie.x,Me=ie.z,Pe=M0(k,bf,ie,bf,!1);Pe>0&&(q.x+=k.x-ye,q.z+=k.z-re,X.x+=ie.x-_e,X.z+=ie.z-Me,q.vx=k.vx,q.vz=k.vz,X.vx=ie.vx,X.vz=ie.vz,Pe>.32?(T-b>.032&&(b=T,S.push({t:Dt(T),kind:"clack",power:Dt($t(Pe/4,.18,1)),x:Dt((q.x+X.x)/2),z:Dt((q.z+X.z)/2)})),q.st===0&&D(q,q.vx,q.vz,T,Pe),X.st===0&&D(X,X.vx,X.vz,T,Pe)):(q.wob=Math.max(q.wob,.55),X.wob=Math.max(X.wob,.55)))}for(const B of _){if(B.out)continue;B.st===1&&(B.tilt+=(2.7+B.tilt*9.5)*u,B.vx+=B.fx*.95*u,B.vz+=B.fz*.95*u,B.tilt>=Math.PI/2&&(B.tilt=Math.PI/2,B.st=2,S.push({t:Dt(T),kind:"thud",power:.75,x:Dt(B.x+B.fx*.35),z:Dt(B.z+B.fz*.35),pinIndex:B.i})));const z=Math.hypot(B.vx,B.vz),q=B.st===0?2.9:2.1;if(z>0){const X=Math.max(0,z-q*u);B.vx*=X/z,B.vz*=X/z}B.x+=B.vx*u,B.z+=B.vz*u,(B.y>0||B.vy>0)&&(B.vy-=9.8*u,B.y+=B.vy*u,B.y<=0&&(B.y=0,Math.abs(B.vy)>.65?B.vy*=-.26:B.vy=0)),Math.abs(B.vyaw)>.05&&(B.yaw+=B.vyaw*u,B.vyaw*=B.st===2?.96:.99),B.wob>0&&(B.wob=Math.max(0,B.wob-u*1.2)),Math.abs(B.x)>Xn+.04&&(B.st===0&&D(B,Math.sign(B.x),.3,T),Math.abs(B.x)>ei&&(B.x=Math.sign(B.x)*ei,B.vx=0)),B.z>Zr+.15&&(B.st===0&&D(B,B.vx,1,T),B.z>Zr+.6&&(B.out=!0)),B.z<zn-2.5&&(B.z=zn-2.5,B.vz=0)}M%d===0&&C();const se=_.every(B=>B.out||B.st!==1&&Math.hypot(B.vx,B.vz)<.045);if(g.gone&&se&&T>.9){if(A+=u,A>=.35){M%d!==0&&C();break}}else A=0}const I=_y(_),N=hv(I),H=Math.max(0,m-N),V=N===0,O=m===10;let K="normal";V&&O?K="strike":V?K=a?"split_spare":"spare":H===0&&(K=g.gut?"gutter":"miss");const oe=!V&&pv(I);return{playerIndex:t,input:o,seed:i,dt:h,duration:Dt(T),ballFrames:w,pinFrames:E,events:S,knocked:H,standingAfterMask:I,resultKind:K,leftSplit:oe,strikeImpactTime:K==="strike"?y:null}}function yy(s,e,t){const i=[];for(let g=0;g<10;g++)(s&1<<g)!==0&&i.push(Ma[g]);const a=e==="easy"?.2:e==="normal"?.085:.025,o=e==="easy"?.055:e==="normal"?.022:.008;let c=t()<.5?.11:-.11;if(i.length>0&&i.length<10){let g=0;for(const w of i)g+=w.x;c=g/i.length}const u=$t((e==="pro"?.18*-Math.sign(c||1):c*.45)+(t()-.5)*a,-.48,.48),d=Math.atan2(c-u,zn),h=e!=="easy"&&i.length===10&&t()<.65,v=h?$t(-Math.sign(u||1)*(.28+t()*.25),-.6,.6):(t()-.5)*.18,_=$t(d+(h?-v*.085:0)+(t()-.5)*o,-.14,.14),m=e==="easy"?6.2+t()*2.8:e==="normal"?7.8+t()*2:8.8+t()*1.4;return _v({x:u,ang:_,power:m,spin:v})}const Pd={voice_bo:"./assets/skidespraeller.mp3",voice_vanessa:"./assets/skidespraeller_vanessa.mp3",hit:"./assets/kegle_hit.mp3",bell:"./assets/koklokke.mp3",wah_wah:"./assets/wah_wah.mp3",cheer:"./assets/cheer.mp3",haha:"./assets/haha.mp3",rimshot:"./assets/rimshot.mp3",fart:"./assets/fart.mp3",squeak:"./assets/squeak.mp3",moo:"./assets/moo.mp3",duck:"./assets/duck.mp3",du_er_god:"./assets/du_er_god.mp3",haha_rende:"./assets/haha_rende.mp3",kaempe_strike:"./assets/kaempe_strike.mp3",flot_spare:"./assets/flot_spare.mp3",taet_paa:"./assets/taet_paa.mp3"},w0=Object.keys(Pd),Sy="./assets/bgm.mp3",My=.24,xv="skidespraeller_audio_v4";function wy(){try{const s=localStorage.getItem(xv);if(s){const e=JSON.parse(s);return{sfxOn:e.sfxOn!==!1,musicOn:e.musicOn!==!1}}}catch{}return{sfxOn:!0,musicOn:!0}}function Cf(s){try{localStorage.setItem(xv,JSON.stringify(s))}catch{}}function go(s,e,t){return Math.max(e,Math.min(t,s))}function Pf(s){try{s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}const Vr=s=>440*Math.pow(2,(s-69)/12);class Ey{constructor(){Ue(this,"ac",null);Ue(this,"master",null);Ue(this,"sfxBus",null);Ue(this,"noiseBuf",null);Ue(this,"rumbleNode",null);Ue(this,"buffers",{});Ue(this,"bufferLoading",{});Ue(this,"pendingVoice",null);Ue(this,"pendingVoiceAt",0);Ue(this,"clipPool",{});Ue(this,"clipUnlocked",{});Ue(this,"clipUnlocking",{});Ue(this,"bgEl",null);Ue(this,"prefs",wy());Ue(this,"lastClack",0);Ue(this,"bellNext",0);Ue(this,"voiceToggle",0)}get sfxEnabled(){return this.prefs.sfxOn}get musicEnabled(){return this.prefs.musicOn}startBg(){if(this.prefs.musicOn){if(!this.bgEl)try{const e=document.createElement("audio");e.preload="auto",e.loop=!0,e.setAttribute("playsinline",""),e.playsInline=!0,e.src=Sy,this.bgEl=e}catch{return}try{this.bgEl.muted=!1,this.bgEl.loop=!0,this.bgEl.volume=My,this.bgEl.paused&&Pf(this.bgEl.play())}catch{}}}stopBg(){if(this.bgEl)try{this.bgEl.pause()}catch{}}setMusicEnabled(e){this.prefs.musicOn=e,Cf(this.prefs),e?(this.unlock(),this.startBg()):this.stopBg()}ensureContext(){if(!this.ac)try{const e=window,t=e.AudioContext||e.webkitAudioContext;if(!t)return null;this.ac=new t;const i=this.ac.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=10,i.ratio.value=4,this.master=this.ac.createGain(),this.master.gain.value=1,this.sfxBus=this.ac.createGain(),this.sfxBus.gain.value=this.prefs.sfxOn?1.1:0,this.sfxBus.connect(this.master),this.master.connect(i),i.connect(this.ac.destination)}catch{this.ac=null}return this.ac&&this.ac.state!=="running"&&Pf(this.ac.resume()),this.ac}loadBuffer(e){!this.ac||this.buffers[e]||this.bufferLoading[e]||(this.bufferLoading[e]=!0,fetch(Pd[e]).then(t=>t.arrayBuffer()).then(t=>this.ac?this.ac.decodeAudioData(t):(this.bufferLoading[e]=!1,null)).then(t=>{this.bufferLoading[e]=!1,t&&(this.buffers[e]=t,this.pendingVoice===e&&performance.now()-this.pendingVoiceAt<3e3&&(this.pendingVoice=null,this.playBuffer(e,1.3)))}).catch(()=>{this.bufferLoading[e]=!1}))}playBuffer(e,t=1){if(!this.prefs.sfxOn||!this.ac||!this.sfxBus)return!1;const i=this.buffers[e];if(!i)return!1;try{const a=this.ac.createBufferSource();a.buffer=i;const o=this.ac.createGain();return o.gain.value=t,a.connect(o),o.connect(this.sfxBus),a.start(0),!0}catch{return!1}}makeClipEl(e){try{const t=document.createElement("audio");return t.preload="auto",t.setAttribute("playsinline",""),t.playsInline=!0,t.src=Pd[e],t.load(),t}catch{return null}}poolFor(e){let t=this.clipPool[e];if(t||(t=[],this.clipPool[e]=t),!t.length){const i=this.makeClipEl(e);i&&t.push(i)}return t}unlock(){try{const t=navigator;t.audioSession&&(t.audioSession.type="playback")}catch{}const e=this.ensureContext();if(e){try{const t=e.createBuffer(1,1,22050),i=e.createBufferSource();i.buffer=t,i.connect(e.destination),i.start(0)}catch{}for(const t of w0)this.loadBuffer(t)}this.prefs.musicOn&&this.startBg(),["voice_bo","voice_vanessa"].forEach(t=>{if(this.clipUnlocked[t]||this.clipUnlocking[t])return;const i=this.poolFor(t);if(!i.length)return;this.clipUnlocking[t]=!0;const a=i[0],o=c=>{if(c&&a.volume===0)try{a.pause(),a.currentTime=0}catch{}a.volume===0&&(a.volume=1),this.clipUnlocking[t]=!1,c&&(this.clipUnlocked[t]=!0)};try{a.muted=!1,a.volume=0;const c=a.play();c&&typeof c.then=="function"?c.then(()=>o(!0),()=>o(!1)):o(!0)}catch{o(!1)}})}setSfxEnabled(e){var t;if(this.prefs.sfxOn=e,Cf(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=e?1.1:0),!e){this.rumbleStop(),this.pendingVoice=null;for(const i of w0)(t=this.clipPool[i])==null||t.forEach(a=>{try{a.pause()}catch{}})}}playClip(e,t=1){if(!this.prefs.sfxOn)return!1;if(this.playBuffer(e,t))return!0;const i=this.poolFor(e);if(!i.length)return!1;const a=i[0];try{return a.currentTime=0,a.muted=!1,a.volume=go(t,0,1),Pf(a.play()),!0}catch{return!1}}playSkide(e="auto"){if(!this.prefs.sfxOn)return;let t;e==="bo"?t="voice_bo":e==="vanessa"?t="voice_vanessa":(t=this.voiceToggle%2===0?"voice_vanessa":"voice_bo",this.voiceToggle++),!this.playBuffer(t,1.35)&&(this.pendingVoice=t,this.pendingVoiceAt=performance.now(),this.ensureContext(),this.loadBuffer(t),this.playClip(t,1))}testSound(){this.prefs.sfxOn=!0,Cf(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=1.1),this.unlock(),this.playSkide("vanessa"),window.setTimeout(()=>this.playBell(.42),1050)}getNoise(){const e=this.ac;if(!this.noiseBuf){this.noiseBuf=e.createBuffer(1,e.sampleRate,e.sampleRate);const t=this.noiseBuf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}return this.noiseBuf}tone(e,t,i={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const a=this.ac.currentTime+(i.delay??0),o=this.ac.createOscillator(),c=this.ac.createGain();o.type=i.type??"sine",o.frequency.setValueAtTime(e,a),i.to&&o.frequency.exponentialRampToValueAtTime(i.to,a+t),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i.vol??.22,a+(i.attack??.012)),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(c),c.connect(this.sfxBus),o.start(a),o.stop(a+t+.05)}catch{}}noise(e,t={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const i=this.ac.currentTime+(t.delay??0),a=this.ac.createBufferSource(),o=this.ac.createBiquadFilter(),c=this.ac.createGain();a.buffer=this.getNoise(),a.loop=!0,o.type=t.type??"lowpass",o.Q.value=t.q??1,o.frequency.setValueAtTime(t.f??1200,i),t.to&&o.frequency.exponentialRampToValueAtTime(t.to,i+e),t.attack?(c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(t.vol??.28,i+t.attack)):c.gain.setValueAtTime(t.vol??.28,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o),o.connect(c),c.connect(this.sfxBus),a.start(i),a.stop(i+e+.05)}catch{}}cowbell(e=.28,t=.45,i=0,a=1){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const o=this.ac.currentTime+i,c=this.ac.createBiquadFilter(),u=this.ac.createGain();c.type="bandpass",c.frequency.value=2100*a,c.Q.value=.9,u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(e,o+.003),u.gain.exponentialRampToValueAtTime(e*.32,o+.06),u.gain.exponentialRampToValueAtTime(1e-4,o+t),[562,845].forEach(v=>{const _=this.ac.createOscillator();_.type="square",_.frequency.value=v*a,_.connect(c),_.start(o),_.stop(o+t+.05)});const d=this.ac.createOscillator(),h=this.ac.createGain();d.type="triangle",d.frequency.value=562*a,h.gain.value=.32,d.connect(h),h.connect(u),d.start(o),d.stop(o+t+.05),c.connect(u),u.connect(this.sfxBus),this.noise(.025,{type:"highpass",f:4e3,vol:e*.45,delay:i})}catch{}}playBell(e=.32){if(!this.prefs.sfxOn)return;if(!this.ac){this.playClip("bell",go(e*2.1,.3,1));return}const t=this.ac.currentTime;this.bellNext=Math.max(this.bellNext,t);const i=this.bellNext-t;i>1.2||(this.cowbell(e,.48,i,.96+Math.random()*.08),this.playBuffer("bell",go(e*1.9,.3,1)),this.bellNext+=.1)}wood(e,t,i=.12,a=0){[1,1.9,3.1].forEach((o,c)=>this.tone(e*.28*o,i/(1+c*.8),{type:"triangle",vol:t*1.3/(1+c),delay:a,attack:.001}))}click(){this.tone(900,.055,{type:"square",vol:.06})}whoosh(e){this.noise(.42,{type:"bandpass",f:380,to:2200,vol:.18+e*.1,q:1.4}),this.tone(210,.28,{type:"sine",to:90,vol:.12})}clack(e){if(!this.prefs.sfxOn||(this.playBuffer("hit",go(e,.35,1)),!this.ac))return;const t=this.ac.currentTime;if(t-this.lastClack<.032)return;this.lastClack=t;const i=go(e,.18,1);this.noise(.065,{type:"highpass",f:3e3,vol:.28*i}),this.wood(1700+Math.random()*1400,.2*i,.12),this.tone(300+Math.random()*100,.1,{type:"sine",to:140,vol:.16*i})}thud(){this.prefs.sfxOn&&(this.playBuffer("hit",.65),this.noise(.11,{type:"bandpass",f:2400,vol:.16,q:1.5}),this.wood(1100+Math.random()*600,.11,.11),this.tone(120,.11,{type:"sine",to:60,vol:.14}))}clink(e=.6){const t=1900+Math.random()*900;this.wood(t,.13*e),this.wood(t*1.13,.08*e,.1,.032),this.noise(.035,{type:"highpass",f:5e3,vol:.1*e})}boing(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createGain();i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(560,t+.08),i.frequency.exponentialRampToValueAtTime(240,t+.16),i.frequency.exponentialRampToValueAtTime(490,t+.24),i.frequency.exponentialRampToValueAtTime(300,t+.36);const o=e.createOscillator(),c=e.createGain();o.frequency.value=26,c.gain.value=34,o.connect(c),c.connect(i.frequency),a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.42,t+.015),a.gain.exponentialRampToValueAtTime(1e-4,t+.39),i.connect(a),a.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.42),o.stop(t+.42)}catch{}}slideWhistleDown(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createGain();i.type="sine",i.frequency.setValueAtTime(1350,t),i.frequency.exponentialRampToValueAtTime(230,t+.62),a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.24,t+.04),a.gain.exponentialRampToValueAtTime(1e-4,t+.66),i.connect(a),a.connect(this.sfxBus),i.start(t),i.stop(t+.68),this.noise(.5,{type:"bandpass",f:1800,to:500,vol:.05,q:4})}catch{}}slideWhistleUp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createGain();i.type="sine",i.frequency.setValueAtTime(320,t),i.frequency.exponentialRampToValueAtTime(1450,t+.26),a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.22,t+.03),a.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(a),a.connect(this.sfxBus),i.start(t),i.stop(t+.32)}catch{}}honk(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.17].forEach(t=>{try{const i=e.currentTime+t,a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1080,a.Q.value=2.4;const o=e.createGain();o.gain.setValueAtTime(.001,i),o.gain.exponentialRampToValueAtTime(.36,i+.012),o.gain.exponentialRampToValueAtTime(1e-4,i+.13),[330,415].forEach(c=>{const u=e.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(c,i),u.frequency.linearRampToValueAtTime(c*.94,i+.12),u.connect(a),u.start(i),u.stop(i+.15)}),a.connect(o),o.connect(this.sfxBus)}catch{}})}fartPffft(){if(!this.prefs.sfxOn||this.playBuffer("fart",1.15))return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createOscillator(),o=e.createGain(),c=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(76,t),i.frequency.exponentialRampToValueAtTime(42,t+.42),a.type="sine",a.frequency.setValueAtTime(28,t),a.frequency.linearRampToValueAtTime(17,t+.42),o.gain.value=.2,c.type="lowpass",c.frequency.setValueAtTime(340,t),c.frequency.linearRampToValueAtTime(160,t+.42),u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.42,t+.025),u.gain.exponentialRampToValueAtTime(1e-4,t+.44),a.connect(o),o.connect(u.gain),i.connect(c),c.connect(u),u.connect(this.sfxBus),i.start(t),a.start(t),i.stop(t+.46),a.stop(t+.46),this.noise(.36,{type:"bandpass",f:560,to:210,vol:.16,q:1.6})}catch{}}partyHorn(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(750,t),i.frequency.exponentialRampToValueAtTime(1600,t+.25),i.Q.value=1.8;const a=e.createGain();a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.3,t+.03),a.gain.setValueAtTime(.26,t+.34),a.gain.exponentialRampToValueAtTime(1e-4,t+.56),["sawtooth","square"].forEach((o,c)=>{const u=e.createOscillator();u.type=o,u.frequency.setValueAtTime(260+c*8,t),u.frequency.exponentialRampToValueAtTime(520+c*12,t+.2),u.connect(i),u.start(t),u.stop(t+.58)}),i.connect(a),a.connect(this.sfxBus),[76,79,84,88].forEach((o,c)=>this.tone(Vr(o),.2,{type:"triangle",vol:.11,delay:.18+c*.05}))}catch{}}bunnyHop(){this.prefs.sfxOn&&(this.tone(380,.11,{type:"sine",to:880,vol:.22,delay:0}),this.tone(520,.12,{type:"sine",to:1120,vol:.2,delay:.1}))}burp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createOscillator(),o=e.createGain(),c=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(98,t),i.frequency.exponentialRampToValueAtTime(52,t+.52),a.type="sine",a.frequency.value=18,o.gain.value=16,c.type="bandpass",c.frequency.setValueAtTime(420,t),c.frequency.exponentialRampToValueAtTime(760,t+.16),c.frequency.exponentialRampToValueAtTime(260,t+.52),c.Q.value=2.6,u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.45,t+.05),u.gain.exponentialRampToValueAtTime(.32,t+.34),u.gain.exponentialRampToValueAtTime(1e-4,t+.56),a.connect(o),o.connect(i.frequency),i.connect(c),c.connect(u),u.connect(this.sfxBus),i.start(t),a.start(t),i.stop(t+.58),a.stop(t+.58)}catch{}}duckQuack(){if(!this.prefs.sfxOn||this.playBuffer("duck",1.1))return;const e=this.ensureContext();!e||!this.sfxBus||[0,.19,.37].forEach((t,i)=>{try{const a=e.currentTime+t,o=e.createOscillator(),c=e.createBiquadFilter(),u=e.createGain();o.type="sawtooth",o.frequency.setValueAtTime(260+i*14,a),o.frequency.linearRampToValueAtTime(220,a+.13),c.type="bandpass",c.frequency.setValueAtTime(920,a),c.frequency.exponentialRampToValueAtTime(1650,a+.05),c.frequency.exponentialRampToValueAtTime(720,a+.13),c.Q.value=3.2,u.gain.setValueAtTime(.001,a),u.gain.exponentialRampToValueAtTime(.4,a+.015),u.gain.exponentialRampToValueAtTime(1e-4,a+.15),o.connect(c),c.connect(u),u.connect(this.sfxBus),o.start(a),o.stop(a+.16)}catch{}})}mooCow(){if(!this.prefs.sfxOn||this.playBuffer("moo",1.05))return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createBiquadFilter(),o=e.createBiquadFilter(),c=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(138,t),i.frequency.linearRampToValueAtTime(178,t+.25),i.frequency.linearRampToValueAtTime(155,t+.62),i.frequency.linearRampToValueAtTime(118,t+.92),a.type="bandpass",a.frequency.setValueAtTime(480,t),a.frequency.linearRampToValueAtTime(600,t+.35),a.frequency.linearRampToValueAtTime(380,t+.92),a.Q.value=3,o.type="bandpass",o.frequency.value=1080,o.Q.value=4,c.gain.setValueAtTime(.001,t),c.gain.exponentialRampToValueAtTime(.38,t+.12),c.gain.setValueAtTime(.34,t+.65),c.gain.exponentialRampToValueAtTime(1e-4,t+.96),i.connect(a),i.connect(o),a.connect(c),o.connect(c),c.connect(this.sfxBus),i.start(t),i.stop(t+1)}catch{}}squeakyToy(){if(!this.prefs.sfxOn||this.playBuffer("squeak",1.1))return;const e=this.ensureContext();!e||!this.sfxBus||[0,.18].forEach((t,i)=>{try{const a=e.currentTime+t,o=e.createOscillator(),c=e.createGain();o.type="sine",o.frequency.setValueAtTime(1450+i*140,a),o.frequency.exponentialRampToValueAtTime(2450,a+.05),o.frequency.exponentialRampToValueAtTime(1180,a+.13),c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(.26,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+.15),o.connect(c),c.connect(this.sfxBus),o.start(a),o.stop(a+.16)}catch{}})}sadTrombone(){if(!this.prefs.sfxOn||this.playBuffer("wah_wah",1.15))return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{m:58,t:0,d:.34,sag:-.6},{m:57,t:.36,d:.34,sag:-.6},{m:56,t:.72,d:.34,sag:-.6},{m:55,t:1.08,d:.85,sag:-1.8}];for(const i of t)try{const a=e.currentTime+i.t,o=e.createOscillator(),c=e.createBiquadFilter(),u=e.createGain(),d=Vr(i.m);o.type="sawtooth",o.frequency.setValueAtTime(d,a),o.frequency.exponentialRampToValueAtTime(d*Math.pow(2,i.sag/12),a+i.d),c.type="lowpass",c.frequency.setValueAtTime(950,a),c.frequency.exponentialRampToValueAtTime(420,a+i.d),u.gain.setValueAtTime(.001,a),u.gain.exponentialRampToValueAtTime(.22,a+.03),u.gain.setValueAtTime(.18,a+i.d*.7),u.gain.exponentialRampToValueAtTime(1e-4,a+i.d),o.connect(c),c.connect(u),u.connect(this.sfxBus),o.start(a),o.stop(a+i.d+.04)}catch{}}giggle(){this.prefs.sfxOn&&[520,620,560,720,860].forEach((e,t)=>{this.tone(e,.09,{type:"sine",to:e*1.32,vol:.19,delay:t*.095})})}woohoo(){this.prefs.sfxOn&&(this.tone(340,.2,{type:"triangle",to:620,vol:.22,delay:0}),this.tone(520,.34,{type:"sine",to:980,vol:.24,delay:.16}),this.tone(680,.28,{type:"triangle",to:1120,vol:.1,delay:.18}))}popPlop(){this.prefs.sfxOn&&(this.tone(240,.09,{type:"sine",to:760,vol:.32,attack:.004}),this.noise(.03,{type:"highpass",f:2600,vol:.15}))}laserZap(){this.prefs.sfxOn&&(this.tone(1380,.22,{type:"sawtooth",to:185,vol:.13,attack:.005}),this.tone(1520,.18,{type:"sine",to:260,vol:.18,attack:.004}))}cartoonSlip(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),a=e.createGain();i.type="sine",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1420,t+.12),i.frequency.exponentialRampToValueAtTime(260,t+.48),a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.28,t+.02),a.gain.exponentialRampToValueAtTime(1e-4,t+.5),i.connect(a),a.connect(this.sfxBus),i.start(t),i.stop(t+.52)}catch{}}frogRibbit(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.22].forEach(t=>{try{const i=e.currentTime+t,a=e.createOscillator(),o=e.createOscillator(),c=e.createGain(),u=e.createBiquadFilter(),d=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(210,i),a.frequency.exponentialRampToValueAtTime(440,i+.07),a.frequency.exponentialRampToValueAtTime(175,i+.16),o.frequency.value=32,c.gain.value=28,u.type="bandpass",u.frequency.value=680,u.Q.value=2.6,d.gain.setValueAtTime(.001,i),d.gain.exponentialRampToValueAtTime(.32,i+.018),d.gain.exponentialRampToValueAtTime(1e-4,i+.17),o.connect(c),c.connect(a.frequency),a.connect(u),u.connect(d),d.connect(this.sfxBus),a.start(i),o.start(i),a.stop(i+.19),o.stop(i+.19)}catch{}})}laugh(){this.prefs.sfxOn&&(this.playBuffer("haha",1.1)||this.giggle())}sayGood(){this.prefs.sfxOn&&(this.playBuffer("du_er_god",1.25)||this.playClip("du_er_god",1))}sayGutterHaha(){this.prefs.sfxOn&&(this.playBuffer("haha_rende",1.25)||this.laugh())}sayStrike(){this.prefs.sfxOn&&(this.playBuffer("kaempe_strike",1.25)||this.playClip("kaempe_strike",1))}saySpare(){this.prefs.sfxOn&&(this.playBuffer("flot_spare",1.25)||this.playClip("flot_spare",1))}sayClose(){this.prefs.sfxOn&&(this.playBuffer("taet_paa",1.25)||this.playClip("taet_paa",1))}baDumTss(){this.prefs.sfxOn&&(this.playBuffer("rimshot",1.1)||(this.tone(185,.14,{type:"triangle",to:90,vol:.34,delay:0,attack:.004}),this.tone(140,.18,{type:"triangle",to:65,vol:.36,delay:.17,attack:.004}),this.noise(.06,{type:"highpass",f:1800,vol:.16,delay:.17}),this.noise(.38,{type:"highpass",f:4200,vol:.22,delay:.34})))}playThrowFlair(e,t){this.prefs.sfxOn&&(e>=10.2?this.slideWhistleUp():Math.abs(t)>=.45?this.laserZap():e<=5.5&&(Math.random()<.5?this.squeakyToy():this.frogRibbit()))}playPinBonus(e){if(!this.prefs.sfxOn||Math.random()>.36)return;const t=e?[()=>this.giggle(),()=>this.squeakyToy(),()=>this.popPlop(),()=>this.duckQuack(),()=>this.mooCow()]:[()=>this.popPlop(),()=>this.squeakyToy(),()=>this.duckQuack(),()=>this.mooCow(),()=>this.frogRibbit()];t[Math.floor(Math.random()*t.length)]()}playBumperBounce(){if(!this.prefs.sfxOn)return;const e=Math.random();e<.65?this.boing():e<.85?this.squeakyToy():this.popPlop()}playRollOutcomeFlair(e,t,i,a){if(this.prefs.sfxOn){if(i){Math.random()<.55?this.baDumTss():this.sadTrombone();return}if(!(e==="spare"||e==="split_spare")){if(e==="normal"&&t>=8){Math.random()<.55?this.sayGood():this.sayClose();return}if(e==="normal"&&t===7){a&&Math.random()<.5?this.sayGood():this.woohoo();return}if(e==="normal"&&t>=1&&t<=3){const o=[()=>this.baDumTss(),()=>this.laugh(),()=>this.duckQuack(),()=>this.fartPffft(),()=>this.squeakyToy()];o[Math.floor(Math.random()*o.length)]()}}}}taDa(){this.prefs.sfxOn&&([60,64,67].forEach(e=>this.tone(Vr(e),.22,{type:"triangle",vol:.14,delay:0})),[67,71,74,79].forEach(e=>this.tone(Vr(e),.85,{type:"triangle",vol:.16,delay:.18})),this.partyHorn())}gutter(){this.noise(.32,{type:"lowpass",f:400,to:120,vol:.3}),this.tone(140,.25,{type:"square",to:70,vol:.05});const e=Math.random();e<.4?window.setTimeout(()=>this.sadTrombone(),160):e<.65?window.setTimeout(()=>this.laugh(),180):e<.85?window.setTimeout(()=>this.sayGutterHaha(),180):e<.93?window.setTimeout(()=>this.fartPffft(),180):window.setTimeout(()=>this.duckQuack(),180)}sad(){Math.random()<.72?this.sadTrombone():this.baDumTss()}crowdCheer(){if(!this.prefs.sfxOn||this.playBuffer("cheer",1.15))return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{f0:560,f1:1580,q:1.4,vol:.2},{f0:1050,f1:2350,q:1.8,vol:.14}];for(const i of t)try{const a=e.currentTime,o=e.createBufferSource();o.buffer=this.getNoise(),o.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.Q.value=i.q,c.frequency.setValueAtTime(i.f0,a),c.frequency.exponentialRampToValueAtTime(i.f1,a+.45),c.frequency.exponentialRampToValueAtTime(i.f0*1.25,a+1.5);const u=e.createGain();u.gain.setValueAtTime(.001,a),u.gain.exponentialRampToValueAtTime(i.vol,a+.22),u.gain.setValueAtTime(i.vol*.85,a+.82),u.gain.exponentialRampToValueAtTime(1e-4,a+1.58),o.connect(c),c.connect(u),u.connect(this.sfxBus),o.start(a),o.stop(a+1.62)}catch{}}balloonPops(){this.prefs.sfxOn&&[.14,.34,.56].forEach((e,t)=>{this.tone(580+t*65,.08,{type:"sine",to:120,vol:.28,delay:e,attack:.002}),this.noise(.045,{type:"highpass",f:2200,vol:.18,delay:e})})}spare(){this.cowbell(.32,.3,0),this.cowbell(.36,1.1,.16),this.partyHorn(),[67,72,76,79].forEach((e,t)=>this.tone(Vr(e),.28,{type:"triangle",vol:.13,delay:t*.08})),window.setTimeout(()=>{Math.random()<.55?this.saySpare():this.sayGood()},420)}strike(e=1){const t=Math.min(4,Math.max(0,(e-1)*2));this.crowdCheer(),this.balloonPops(),[0,.11,.22,.33].forEach(a=>this.cowbell(.32,.3,a)),this.cowbell(.42,1.9,.46),window.setTimeout(()=>this.partyHorn(),280),window.setTimeout(()=>{Math.random()<.55?this.sayStrike():this.sayGood()},520);const i=this.ac;if(i&&this.sfxBus&&this.prefs.sfxOn){const a=[{m:60+t,t:0,d:.16},{m:64+t,t:.11,d:.16},{m:67+t,t:.22,d:.18},{m:72+t,t:.36,d:.95},{m:76+t,t:.36,d:.95},{m:79+t,t:.36,d:.95}];for(const o of a)try{const c=i.currentTime+o.t,u=i.createOscillator(),d=i.createBiquadFilter(),h=i.createGain();u.type="sawtooth",u.frequency.setValueAtTime(Vr(o.m),c),d.type="lowpass",d.frequency.setValueAtTime(2200,c),d.frequency.exponentialRampToValueAtTime(900,c+o.d),h.gain.setValueAtTime(.001,c),h.gain.exponentialRampToValueAtTime(.11,c+.02),h.gain.exponentialRampToValueAtTime(1e-4,c+o.d),u.connect(d),d.connect(h),h.connect(this.sfxBus),u.start(c),u.stop(c+o.d+.05)}catch{}}[76,79,83,84,88].forEach((a,o)=>{this.tone(Vr(a+t),.42,{type:"sine",vol:.13,delay:.38+o*.075})})}sweep(){this.noise(.85,{type:"bandpass",f:300,to:900,vol:.18,q:1,attack:.18})}over(){this.taDa(),[60,64,67,72,67,72,76,79].forEach((e,t)=>this.tone(Vr(e),.3,{type:"triangle",vol:.12,delay:t*.12}))}rumbleStart(){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn||this.rumbleNode))try{const e=this.ac.createBufferSource(),t=this.ac.createBiquadFilter(),i=this.ac.createGain();e.buffer=this.getNoise(),e.loop=!0,t.type="lowpass",t.frequency.value=160,t.Q.value=2,i.gain.value=1e-4,e.connect(t),t.connect(i),i.connect(this.sfxBus),e.start(),this.rumbleNode={s:e,g:i,fl:t}}catch{}}rumbleSet(e){if(this.rumbleNode&&this.ac)try{this.rumbleNode.g.gain.setTargetAtTime(e*.5,this.ac.currentTime,.05),this.rumbleNode.fl.frequency.setTargetAtTime(120+e*140,this.ac.currentTime,.1)}catch{}}rumbleStop(){if(this.rumbleNode){try{this.ac&&this.rumbleNode.g.gain.setTargetAtTime(1e-4,this.ac.currentTime,.08);const e=this.rumbleNode.s;window.setTimeout(()=>{try{e.stop()}catch{}},360)}catch{}this.rumbleNode=null}}}const He=new Ey,Ty=[{id:"vanessa",label:"👧 Vanessa"},{id:"bo",label:"👨 Bo"},{id:"du_er_god",label:"🌟 Så god!"},{id:"haha",label:"🤣 Haha!"},{id:"trombone",label:"🎺 Wah-wah"},{id:"rimshot",label:"🥁 Ba-dum"},{id:"fart",label:"💨 Prut"},{id:"duck",label:"🦆 Rap-rap"},{id:"moo",label:"🐮 Muh"},{id:"squeak",label:"🧸 Piv"},{id:"cheer",label:"👏 Jubel"},{id:"boing",label:"🐰 Boing"}];function Ay({showMenuBtn:s,sfxOn:e,musicOn:t,kidsMode:i,onToggleSfx:a,onToggleMusic:o,onToggleKidsMode:c,onPlayFunny:u,onTestSound:d,onMenu:h}){const[v,_]=Ut.useState(!1);return ee.jsxs("div",{className:"corner-controls",children:[s&&ee.jsxs(ee.Fragment,{children:[ee.jsx("button",{type:"button",className:`round-btn ${i?"kids-active":""}`,style:{fontSize:20},onClick:c,"aria-label":i?"Slå børne-sjov fra":"Slå børne-sjov til",title:"Børne-sjov (kaniner, regnbue & bander)",children:"🐰"}),ee.jsx("button",{type:"button",className:"round-btn",onClick:()=>{_(!1),h()},"aria-label":"Til forsiden",children:"Menu"})]}),ee.jsx("button",{type:"button",className:`round-btn ${t?"music-active":""}`,style:{fontSize:18,opacity:t?1:.55},onClick:o,"aria-label":t?"Slå baggrundsmusik fra":"Slå baggrundsmusik til",title:t?"Musik: TIL":"Musik: FRA",children:t?"🎵":"🔇"}),ee.jsxs("div",{style:{position:"relative"},children:[ee.jsx("button",{type:"button",className:"round-btn",style:{opacity:e?1:.6,fontSize:18},onClick:()=>_(m=>!m),"aria-label":"Lydindstillinger",children:e?"🔊":"🔇"}),v&&ee.jsxs("div",{className:"audio-popover",children:[ee.jsxs("button",{type:"button",className:"audio-toggle",onClick:a,children:[ee.jsx("span",{children:"Lydeffekter"}),ee.jsx("span",{children:e?"TIL":"FRA"})]}),ee.jsxs("button",{type:"button",className:"audio-toggle",onClick:o,children:[ee.jsx("span",{children:"Musik"}),ee.jsx("span",{children:t?"TIL":"FRA"})]}),ee.jsxs("button",{type:"button",className:"audio-toggle",style:{background:"rgba(50,155,65,0.45)"},onClick:d,children:[ee.jsx("span",{children:"Test lyd"}),ee.jsx("span",{children:"🔔"})]}),ee.jsx("div",{className:"soundboard-label",children:"Stemmer & sjove lyde:"}),ee.jsx("div",{className:"soundboard-grid",children:Ty.map(m=>ee.jsx("button",{type:"button",className:"funny-btn",onClick:()=>u(m.id),children:m.label},m.id))})]})]})]})}function Ss({avatar:s,size:e,active:t,color:i}){const a=No[s]??No.bo,o=t?i||a.color:"#ffb627";return ee.jsx("div",{className:"avatar-circle",style:{width:e,height:e,border:`${e>=50?3:2.5}px solid ${o}`,boxShadow:t?`0 0 12px ${o}`:"0 2px 0 rgba(0,0,0,0.3)",fontSize:Math.round(e*.56)},children:a.image?ee.jsx("img",{src:a.image,alt:a.label}):ee.jsx("span",{"aria-hidden":"true",children:a.emoji||"🎳"})})}function by({players:s,isOnline:e,isHost:t,newRecord:i,onRematch:a,onMenu:o}){var v;const c=s.map(_=>({p:_,score:Cc(_.frames)})).sort((_,m)=>m.score-_.score),u=((v=c[0])==null?void 0:v.score)??0,d=c.filter(_=>_.score===u),h=d.length>1?"Uafgjort! 🤝":`${d[0].p.name} vinder! 🏆`;return ee.jsx("div",{className:"overlay-backdrop",children:ee.jsxs("div",{className:"pub-card",children:[i&&ee.jsx("div",{style:{display:"inline-block",background:"#c8102e",color:"#fff",fontWeight:900,fontSize:12.5,padding:"3px 11px",borderRadius:999,marginBottom:6},children:"🔥 NY HIGHSCORE!"}),ee.jsx("h2",{style:{fontSize:30},children:h}),ee.jsx("div",{className:"stack",style:{marginTop:10,marginBottom:14},children:c.map(({p:_,score:m},g)=>{const w=m===u;return ee.jsxs("div",{className:"roster-item",style:{borderColor:w?"#c8102e":"#e0a542",borderWidth:w?3:2,background:w?"rgba(255,248,220,0.96)":"rgba(255,255,255,0.72)"},children:[ee.jsx("div",{style:{fontWeight:900,fontSize:18,width:28,textAlign:"center"},children:g===0?"🥇":g===1?"🥈":g===2?"🥉":`#${g+1}`}),ee.jsx(Ss,{avatar:_.avatar,size:w?48:38,active:w,color:_.color}),ee.jsxs("div",{style:{flex:1,minWidth:0},children:[ee.jsxs("div",{style:{fontWeight:900,fontSize:16},children:[_.name,_.isAi?" (AI)":""]}),ee.jsxs("div",{style:{fontSize:12,opacity:.78},children:[_.stats.strikes," strikes · ",_.stats.spares," spares · ",_.stats.gutters," render"]})]}),ee.jsx("div",{style:{fontWeight:900,fontSize:24,color:"#c8102e"},children:m})]},_.id)})}),!e||t?ee.jsx("button",{type:"button",className:"btn-primary",onClick:a,children:"En omgang til! 🎳"}):ee.jsx("div",{style:{fontWeight:800,fontSize:14,color:"#7d3600",marginBottom:6},children:"Venter på at værten starter en omgang til..."}),ee.jsx("button",{type:"button",className:"btn-ghost",style:{marginTop:10,width:"100%"},onClick:o,children:"Til forsiden"})]})})}const Ry=[{id:"p1",name:"Bo",avatar:"bo",isAi:!1,aiLevel:"normal"},{id:"p2",name:"Vanessa",avatar:"vanessa",isAi:!1,aiLevel:"normal"}],E0=["lion","fox","crown","fire"];function Cy({onStart:s,onCancel:e}){const[t,i]=Ut.useState(Ry),[a,o]=Ut.useState(null),c=(v,_)=>{i(m=>m.map((g,w)=>w===v?{...g,..._}:g))},u=()=>{if(t.length>=4)return;const v=t.length;i(_=>[..._,{id:`p${Date.now()}-${v}`,name:`Spiller ${v+1}`,avatar:E0[(v-2)%E0.length]||"lion",isAi:!1,aiLevel:"normal"}])},d=v=>{t.length<=2||(i(_=>_.filter((m,g)=>g!==v)),o(null))},h=()=>{const v=t.map((_,m)=>({id:_.id,name:_.name.trim()||`Spiller ${m+1}`,avatar:_.avatar,color:No[_.avatar].color,isAi:_.isAi,aiLevel:_.aiLevel}));s(v)};return ee.jsx("div",{className:"overlay-backdrop",children:ee.jsxs("div",{className:"pub-card",children:[ee.jsx("h2",{children:"👥 Lokal kamp"}),ee.jsx("div",{style:{fontSize:13.5,marginBottom:10},children:"2–4 spillere skiftes på samme iPhone/iPad (eller spil mod AI)"}),ee.jsx("div",{className:"stack",children:t.map((v,_)=>ee.jsxs("div",{style:{background:"rgba(255,255,255,0.78)",border:"2px solid #d4902b",borderRadius:16,padding:9,display:"flex",flexDirection:"column",gap:7},children:[ee.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[ee.jsx("button",{type:"button",onClick:()=>o(a===_?null:_),style:{background:"none",border:"none",padding:0,cursor:"pointer"},"aria-label":"Vælg billede",children:ee.jsx(Ss,{avatar:v.avatar,size:40,active:!0})}),ee.jsx("input",{className:"text-input",value:v.name,maxLength:18,onChange:m=>c(_,{name:m.target.value}),placeholder:`Spiller ${_+1}`,style:{flex:1,padding:"7px 10px"}}),t.length>2&&ee.jsx("button",{type:"button",className:"btn-chip",onClick:()=>d(_),"aria-label":"Fjern spiller",children:"✕"})]}),a===_&&ee.jsx("div",{className:"avatar-picker",children:Rc.map(m=>ee.jsx("button",{type:"button",className:`avatar-opt ${v.avatar===m.id?"selected":""}`,style:{borderColor:m.color},onClick:()=>{c(_,{avatar:m.id}),o(null)},children:m.image?ee.jsx("img",{src:m.image,alt:m.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):m.emoji},m.id))}),ee.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,justifyContent:"space-between"},children:[ee.jsx("button",{type:"button",className:"btn-chip",style:{background:v.isAi?"#3aa0ff":"rgba(255,255,255,0.9)",color:v.isAi?"#fff":"#5a2a08",borderColor:v.isAi?"#1e6ec7":"#d4902b"},onClick:()=>c(_,{isAi:!v.isAi}),children:v.isAi?"🤖 AI-spiller":"🧑 Menneske"}),v.isAi&&ee.jsx("div",{style:{display:"flex",gap:4},children:["easy","normal","pro"].map(m=>ee.jsx("button",{type:"button",className:"btn-chip",style:{padding:"5px 9px",background:v.aiLevel===m?"#c8102e":"rgba(255,255,255,0.9)",color:v.aiLevel===m?"#fff":"#5a2a08",borderColor:v.aiLevel===m?"#6a0a18":"#d4902b"},onClick:()=>c(_,{aiLevel:m}),children:m==="easy"?"Let":m==="normal"?"Normal":"Pro"},m))})]})]},v.id))}),t.length<4&&ee.jsxs("button",{type:"button",className:"btn-chip",style:{marginTop:9,width:"100%"},onClick:u,children:["+ Tilføj spiller (",t.length,"/4)"]}),ee.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[ee.jsx("button",{type:"button",className:"btn-ghost",onClick:e,children:"Tilbage"}),ee.jsx("button",{type:"button",className:"btn-primary",onClick:h,children:"Start kamp! 🎳"})]})]})})}const yv="skidespraeller_highscores_v2",Sv="skidespraeller_profile_v2";function Mv(){try{const s=localStorage.getItem(yv);if(s){const e=JSON.parse(s);return{boWins:e.boWins??0,vanessaWins:e.vanessaWins??0,draws:e.draws??0,gamesPlayed:e.gamesPlayed??0,topScores:Array.isArray(e.topScores)?e.topScores.slice(0,8):[]}}}catch{}return{boWins:0,vanessaWins:0,draws:0,gamesPlayed:0,topScores:[]}}function T0(s){var d;const e=Mv(),t=((d=e.topScores[0])==null?void 0:d.score)??0;let i=!1;e.gamesPlayed+=1;const a=s.map(h=>({p:h,score:Cc(h.frames)})).sort((h,v)=>v.score-h.score),o=a.find(h=>h.p.avatar==="bo"||h.p.name.toLowerCase()==="bo"),c=a.find(h=>h.p.avatar==="vanessa"||h.p.name.toLowerCase()==="vanessa");o&&c&&(o.score>c.score?e.boWins+=1:c.score>o.score?e.vanessaWins+=1:e.draws+=1);const u=new Date().toLocaleDateString("da-DK",{day:"numeric",month:"short"});for(const h of a)h.p.isAi||(h.score>t&&h.score>0&&(i=!0),h.score>0&&e.topScores.push({name:h.p.name,avatar:h.p.avatar,score:h.score,strikes:h.p.stats.strikes,date:u}));e.topScores.sort((h,v)=>v.score-h.score),e.topScores=e.topScores.slice(0,8);try{localStorage.setItem(yv,JSON.stringify(e))}catch{}return i}function Py(){try{const s=localStorage.getItem(Sv);if(s){const e=JSON.parse(s);if(e.name&&e.avatar)return{name:e.name,avatar:e.avatar}}}catch{}return{name:"Bo",avatar:"bo"}}function Lf(s,e){try{localStorage.setItem(Sv,JSON.stringify({name:s,avatar:e}))}catch{}}function Ly({kidsMode:s,resumeLabel:e,onResume:t,onLeaveOnline:i,onToggleKidsMode:a,onQuickPlay:o,onOpenOnline:c,onOpenLocalSetup:u,onTestSound:d}){const[h,v]=Ut.useState(!1),[_,m]=Ut.useState(!1),g=Mv();return ee.jsx("div",{className:"overlay-backdrop",children:ee.jsxs("div",{className:"pub-card",children:[ee.jsx("div",{className:"duo-frame",children:ee.jsx("img",{src:"./assets/duo.jpg",alt:"Bo og Vanessa"})}),ee.jsxs("h1",{className:"game-title",children:["Skidespræller",ee.jsx("br",{}),"Bowling"]}),ee.jsx("div",{className:"game-sub",children:"Bo & Vanessa · v2 Multiplayer"}),ee.jsxs("div",{className:"stack",children:[e&&t&&ee.jsx("button",{className:"btn-green",onClick:t,style:{fontSize:18},children:e}),ee.jsx("button",{className:"btn-primary",onClick:o,children:"🎳 Hurtigt spil (Bo vs Vanessa)"}),ee.jsx("button",{className:"btn-amber",onClick:c,children:"🌐 Online Multiplayer (iPhone / iPad)"}),ee.jsx("button",{className:"btn-amber",onClick:u,children:"👥 Lokal kamp (2–4 spillere / AI)"}),ee.jsxs("button",{type:"button",className:`btn-kids-toggle ${s?"on":""}`,onClick:a,children:["🐰 Børne-sjov (kaniner & bander): ",s?"TIL":"FRA"]}),i&&ee.jsx("button",{type:"button",className:"btn-ghost",onClick:i,children:"🚪 Forlad online rum"})]}),ee.jsxs("div",{className:"row-btns",children:[ee.jsx("button",{className:"btn-green",onClick:d,children:"🔊 Test lyd"}),ee.jsx("button",{className:"btn-ghost",onClick:()=>v(w=>!w),children:"🏆 Highscore"})]}),h&&ee.jsxs("div",{style:{marginTop:10,padding:10,borderRadius:16,background:"rgba(255,255,255,0.75)",border:"2px solid #d4902b",textAlign:"left",fontSize:13.5},children:[ee.jsxs("div",{style:{fontWeight:900,marginBottom:4,textAlign:"center"},children:["Bo ",g.boWins," – ",g.vanessaWins," Vanessa (",g.draws," uafgjort)"]}),g.topScores.length===0?ee.jsx("div",{style:{textAlign:"center",opacity:.75},children:"Ingen kampe gemt endnu."}):ee.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:g.topScores.slice(0,5).map((w,E)=>ee.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[ee.jsxs("b",{style:{width:16},children:["#",E+1]}),ee.jsx(Ss,{avatar:w.avatar,size:22}),ee.jsx("span",{style:{flex:1,fontWeight:800},children:w.name}),ee.jsxs("span",{style:{opacity:.7,fontSize:12},children:[w.strikes," X"]}),ee.jsx("b",{style:{color:"#c8102e"},children:w.score})]},`${w.name}-${E}-${w.score}`))})]}),ee.jsx("button",{onClick:()=>m(w=>!w),style:{marginTop:10,background:"none",border:"none",color:"#7d3600",fontWeight:800,fontSize:13,cursor:"pointer",textDecoration:"underline"},children:"📱 Tip: Sådan gemmer I den som app på iPhone/iPad"}),_&&ee.jsxs("div",{style:{fontSize:12.5,lineHeight:1.4,marginTop:4,opacity:.9},children:["Åbn i ",ee.jsx("b",{children:"Safari"})," → tryk på ",ee.jsx("b",{children:"Del"}),"-knappen → vælg ",ee.jsx("b",{children:"Føj til hjemmeskærm"}),". Så kører den i fuldskærm som en rigtig app!"]})]})})}var ia={},Nf,A0;function Ny(){return A0||(A0=1,Nf=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Nf}var If={},Wr={},b0;function bs(){if(b0)return Wr;b0=1;let s;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Wr.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Wr.getSymbolTotalCodewords=function(i){return e[i]},Wr.getBCHDigit=function(t){let i=0;for(;t!==0;)i++,t>>>=1;return i},Wr.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');s=i},Wr.isKanjiModeEnabled=function(){return typeof s<"u"},Wr.toSJIS=function(i){return s(i)},Wr}var Df={},R0;function xh(){return R0||(R0=1,(function(s){s.L={bit:1},s.M={bit:0},s.Q={bit:3},s.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return s.L;case"m":case"medium":return s.M;case"q":case"quartile":return s.Q;case"h":case"high":return s.H;default:throw new Error("Unknown EC Level: "+t)}}s.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},s.from=function(i,a){if(s.isValid(i))return i;try{return e(i)}catch{return a}}})(Df)),Df}var Uf,C0;function Iy(){if(C0)return Uf;C0=1;function s(){this.buffer=[],this.length=0}return s.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let i=0;i<t;i++)this.putBit((e>>>t-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},Uf=s,Uf}var Ff,P0;function Dy(){if(P0)return Ff;P0=1;function s(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return s.prototype.set=function(e,t,i,a){const o=e*this.size+t;this.data[o]=i,a&&(this.reservedBit[o]=!0)},s.prototype.get=function(e,t){return this.data[e*this.size+t]},s.prototype.xor=function(e,t,i){this.data[e*this.size+t]^=i},s.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},Ff=s,Ff}var Of={},L0;function Uy(){return L0||(L0=1,(function(s){const e=bs().getSymbolSize;s.getRowColCoords=function(i){if(i===1)return[];const a=Math.floor(i/7)+2,o=e(i),c=o===145?26:Math.ceil((o-13)/(2*a-2))*2,u=[o-7];for(let d=1;d<a-1;d++)u[d]=u[d-1]-c;return u.push(6),u.reverse()},s.getPositions=function(i){const a=[],o=s.getRowColCoords(i),c=o.length;for(let u=0;u<c;u++)for(let d=0;d<c;d++)u===0&&d===0||u===0&&d===c-1||u===c-1&&d===0||a.push([o[u],o[d]]);return a}})(Of)),Of}var kf={},N0;function Fy(){if(N0)return kf;N0=1;const s=bs().getSymbolSize,e=7;return kf.getPositions=function(i){const a=s(i);return[[0,0],[a-e,0],[0,a-e]]},kf}var Bf={},I0;function Oy(){return I0||(I0=1,(function(s){s.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};s.isValid=function(a){return a!=null&&a!==""&&!isNaN(a)&&a>=0&&a<=7},s.from=function(a){return s.isValid(a)?parseInt(a,10):void 0},s.getPenaltyN1=function(a){const o=a.size;let c=0,u=0,d=0,h=null,v=null;for(let _=0;_<o;_++){u=d=0,h=v=null;for(let m=0;m<o;m++){let g=a.get(_,m);g===h?u++:(u>=5&&(c+=e.N1+(u-5)),h=g,u=1),g=a.get(m,_),g===v?d++:(d>=5&&(c+=e.N1+(d-5)),v=g,d=1)}u>=5&&(c+=e.N1+(u-5)),d>=5&&(c+=e.N1+(d-5))}return c},s.getPenaltyN2=function(a){const o=a.size;let c=0;for(let u=0;u<o-1;u++)for(let d=0;d<o-1;d++){const h=a.get(u,d)+a.get(u,d+1)+a.get(u+1,d)+a.get(u+1,d+1);(h===4||h===0)&&c++}return c*e.N2},s.getPenaltyN3=function(a){const o=a.size;let c=0,u=0,d=0;for(let h=0;h<o;h++){u=d=0;for(let v=0;v<o;v++)u=u<<1&2047|a.get(h,v),v>=10&&(u===1488||u===93)&&c++,d=d<<1&2047|a.get(v,h),v>=10&&(d===1488||d===93)&&c++}return c*e.N3},s.getPenaltyN4=function(a){let o=0;const c=a.data.length;for(let d=0;d<c;d++)o+=a.data[d];return Math.abs(Math.ceil(o*100/c/5)-10)*e.N4};function t(i,a,o){switch(i){case s.Patterns.PATTERN000:return(a+o)%2===0;case s.Patterns.PATTERN001:return a%2===0;case s.Patterns.PATTERN010:return o%3===0;case s.Patterns.PATTERN011:return(a+o)%3===0;case s.Patterns.PATTERN100:return(Math.floor(a/2)+Math.floor(o/3))%2===0;case s.Patterns.PATTERN101:return a*o%2+a*o%3===0;case s.Patterns.PATTERN110:return(a*o%2+a*o%3)%2===0;case s.Patterns.PATTERN111:return(a*o%3+(a+o)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}s.applyMask=function(a,o){const c=o.size;for(let u=0;u<c;u++)for(let d=0;d<c;d++)o.isReserved(d,u)||o.xor(d,u,t(a,d,u))},s.getBestMask=function(a,o){const c=Object.keys(s.Patterns).length;let u=0,d=1/0;for(let h=0;h<c;h++){o(h),s.applyMask(h,a);const v=s.getPenaltyN1(a)+s.getPenaltyN2(a)+s.getPenaltyN3(a)+s.getPenaltyN4(a);s.applyMask(h,a),v<d&&(d=v,u=h)}return u}})(Bf)),Bf}var Vl={},D0;function wv(){if(D0)return Vl;D0=1;const s=xh(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Vl.getBlocksCount=function(a,o){switch(o){case s.L:return e[(a-1)*4+0];case s.M:return e[(a-1)*4+1];case s.Q:return e[(a-1)*4+2];case s.H:return e[(a-1)*4+3];default:return}},Vl.getTotalCodewordsCount=function(a,o){switch(o){case s.L:return t[(a-1)*4+0];case s.M:return t[(a-1)*4+1];case s.Q:return t[(a-1)*4+2];case s.H:return t[(a-1)*4+3];default:return}},Vl}var zf={},vo={},U0;function ky(){if(U0)return vo;U0=1;const s=new Uint8Array(512),e=new Uint8Array(256);return(function(){let i=1;for(let a=0;a<255;a++)s[a]=i,e[i]=a,i<<=1,i&256&&(i^=285);for(let a=255;a<512;a++)s[a]=s[a-255]})(),vo.log=function(i){if(i<1)throw new Error("log("+i+")");return e[i]},vo.exp=function(i){return s[i]},vo.mul=function(i,a){return i===0||a===0?0:s[e[i]+e[a]]},vo}var F0;function By(){return F0||(F0=1,(function(s){const e=ky();s.mul=function(i,a){const o=new Uint8Array(i.length+a.length-1);for(let c=0;c<i.length;c++)for(let u=0;u<a.length;u++)o[c+u]^=e.mul(i[c],a[u]);return o},s.mod=function(i,a){let o=new Uint8Array(i);for(;o.length-a.length>=0;){const c=o[0];for(let d=0;d<a.length;d++)o[d]^=e.mul(a[d],c);let u=0;for(;u<o.length&&o[u]===0;)u++;o=o.slice(u)}return o},s.generateECPolynomial=function(i){let a=new Uint8Array([1]);for(let o=0;o<i;o++)a=s.mul(a,new Uint8Array([1,e.exp(o)]));return a}})(zf)),zf}var Hf,O0;function zy(){if(O0)return Hf;O0=1;const s=By();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(i){this.degree=i,this.genPoly=s.generateECPolynomial(this.degree)},e.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const a=new Uint8Array(i.length+this.degree);a.set(i);const o=s.mod(a,this.genPoly),c=this.degree-o.length;if(c>0){const u=new Uint8Array(this.degree);return u.set(o,c),u}return o},Hf=e,Hf}var Gf={},Vf={},Wf={},k0;function Ev(){return k0||(k0=1,Wf.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),Wf}var qi={},B0;function Tv(){if(B0)return qi;B0=1;const s="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;qi.KANJI=new RegExp(t,"g"),qi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),qi.BYTE=new RegExp(i,"g"),qi.NUMERIC=new RegExp(s,"g"),qi.ALPHANUMERIC=new RegExp(e,"g");const a=new RegExp("^"+t+"$"),o=new RegExp("^"+s+"$"),c=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return qi.testKanji=function(d){return a.test(d)},qi.testNumeric=function(d){return o.test(d)},qi.testAlphanumeric=function(d){return c.test(d)},qi}var z0;function Rs(){return z0||(z0=1,(function(s){const e=Ev(),t=Tv();s.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},s.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},s.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},s.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},s.MIXED={bit:-1},s.getCharCountIndicator=function(o,c){if(!o.ccBits)throw new Error("Invalid mode: "+o);if(!e.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?o.ccBits[0]:c<27?o.ccBits[1]:o.ccBits[2]},s.getBestModeForData=function(o){return t.testNumeric(o)?s.NUMERIC:t.testAlphanumeric(o)?s.ALPHANUMERIC:t.testKanji(o)?s.KANJI:s.BYTE},s.toString=function(o){if(o&&o.id)return o.id;throw new Error("Invalid mode")},s.isValid=function(o){return o&&o.bit&&o.ccBits};function i(a){if(typeof a!="string")throw new Error("Param is not a string");switch(a.toLowerCase()){case"numeric":return s.NUMERIC;case"alphanumeric":return s.ALPHANUMERIC;case"kanji":return s.KANJI;case"byte":return s.BYTE;default:throw new Error("Unknown mode: "+a)}}s.from=function(o,c){if(s.isValid(o))return o;try{return i(o)}catch{return c}}})(Vf)),Vf}var H0;function Hy(){return H0||(H0=1,(function(s){const e=bs(),t=wv(),i=xh(),a=Rs(),o=Ev(),c=7973,u=e.getBCHDigit(c);function d(m,g,w){for(let E=1;E<=40;E++)if(g<=s.getCapacity(E,w,m))return E}function h(m,g){return a.getCharCountIndicator(m,g)+4}function v(m,g){let w=0;return m.forEach(function(E){const S=h(E.mode,g);w+=S+E.getBitsLength()}),w}function _(m,g){for(let w=1;w<=40;w++)if(v(m,w)<=s.getCapacity(w,g,a.MIXED))return w}s.from=function(g,w){return o.isValid(g)?parseInt(g,10):w},s.getCapacity=function(g,w,E){if(!o.isValid(g))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=a.BYTE);const S=e.getSymbolTotalCodewords(g),y=t.getTotalCodewordsCount(g,w),b=(S-y)*8;if(E===a.MIXED)return b;const U=b-h(E,g);switch(E){case a.NUMERIC:return Math.floor(U/10*3);case a.ALPHANUMERIC:return Math.floor(U/11*2);case a.KANJI:return Math.floor(U/13);case a.BYTE:default:return Math.floor(U/8)}},s.getBestVersionForData=function(g,w){let E;const S=i.from(w,i.M);if(Array.isArray(g)){if(g.length>1)return _(g,S);if(g.length===0)return 1;E=g[0]}else E=g;return d(E.mode,E.getLength(),S)},s.getEncodedBits=function(g){if(!o.isValid(g)||g<7)throw new Error("Invalid QR Code version");let w=g<<12;for(;e.getBCHDigit(w)-u>=0;)w^=c<<e.getBCHDigit(w)-u;return g<<12|w}})(Gf)),Gf}var Xf={},G0;function Gy(){if(G0)return Xf;G0=1;const s=bs(),e=1335,t=21522,i=s.getBCHDigit(e);return Xf.getEncodedBits=function(o,c){const u=o.bit<<3|c;let d=u<<10;for(;s.getBCHDigit(d)-i>=0;)d^=e<<s.getBCHDigit(d)-i;return(u<<10|d)^t},Xf}var qf={},Yf,V0;function Vy(){if(V0)return Yf;V0=1;const s=Rs();function e(t){this.mode=s.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let a,o,c;for(a=0;a+3<=this.data.length;a+=3)o=this.data.substr(a,3),c=parseInt(o,10),i.put(c,10);const u=this.data.length-a;u>0&&(o=this.data.substr(a),c=parseInt(o,10),i.put(c,u*3+1))},Yf=e,Yf}var $f,W0;function Wy(){if(W0)return $f;W0=1;const s=Rs(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(i){this.mode=s.ALPHANUMERIC,this.data=i}return t.getBitsLength=function(a){return 11*Math.floor(a/2)+6*(a%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(a){let o;for(o=0;o+2<=this.data.length;o+=2){let c=e.indexOf(this.data[o])*45;c+=e.indexOf(this.data[o+1]),a.put(c,11)}this.data.length%2&&a.put(e.indexOf(this.data[o]),6)},$f=t,$f}var jf,X0;function Xy(){if(X0)return jf;X0=1;const s=Rs();function e(t){this.mode=s.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(i){return i*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let i=0,a=this.data.length;i<a;i++)t.put(this.data[i],8)},jf=e,jf}var Kf,q0;function qy(){if(q0)return Kf;q0=1;const s=Rs(),e=bs();function t(i){this.mode=s.KANJI,this.data=i}return t.getBitsLength=function(a){return a*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let a;for(a=0;a<this.data.length;a++){let o=e.toSJIS(this.data[a]);if(o>=33088&&o<=40956)o-=33088;else if(o>=57408&&o<=60351)o-=49472;else throw new Error("Invalid SJIS character: "+this.data[a]+`
Make sure your charset is UTF-8`);o=(o>>>8&255)*192+(o&255),i.put(o,13)}},Kf=t,Kf}var Zf={exports:{}},Y0;function Yy(){return Y0||(Y0=1,(function(s){var e={single_source_shortest_paths:function(t,i,a){var o={},c={};c[i]=0;var u=e.PriorityQueue.make();u.push(i,0);for(var d,h,v,_,m,g,w,E,S;!u.empty();){d=u.pop(),h=d.value,_=d.cost,m=t[h]||{};for(v in m)m.hasOwnProperty(v)&&(g=m[v],w=_+g,E=c[v],S=typeof c[v]>"u",(S||E>w)&&(c[v]=w,u.push(v,w),o[v]=h))}if(typeof a<"u"&&typeof c[a]>"u"){var y=["Could not find a path from ",i," to ",a,"."].join("");throw new Error(y)}return o},extract_shortest_path_from_predecessor_list:function(t,i){for(var a=[],o=i;o;)a.push(o),t[o],o=t[o];return a.reverse(),a},find_path:function(t,i,a){var o=e.single_source_shortest_paths(t,i,a);return e.extract_shortest_path_from_predecessor_list(o,a)},PriorityQueue:{make:function(t){var i=e.PriorityQueue,a={},o;t=t||{};for(o in i)i.hasOwnProperty(o)&&(a[o]=i[o]);return a.queue=[],a.sorter=t.sorter||i.default_sorter,a},default_sorter:function(t,i){return t.cost-i.cost},push:function(t,i){var a={value:t,cost:i};this.queue.push(a),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};s.exports=e})(Zf)),Zf.exports}var $0;function $y(){return $0||($0=1,(function(s){const e=Rs(),t=Vy(),i=Wy(),a=Xy(),o=qy(),c=Tv(),u=bs(),d=Yy();function h(y){return unescape(encodeURIComponent(y)).length}function v(y,b,U){const C=[];let D;for(;(D=y.exec(U))!==null;)C.push({data:D[0],index:D.index,mode:b,length:D[0].length});return C}function _(y){const b=v(c.NUMERIC,e.NUMERIC,y),U=v(c.ALPHANUMERIC,e.ALPHANUMERIC,y);let C,D;return u.isKanjiModeEnabled()?(C=v(c.BYTE,e.BYTE,y),D=v(c.KANJI,e.KANJI,y)):(C=v(c.BYTE_KANJI,e.BYTE,y),D=[]),b.concat(U,C,D).sort(function(M,A){return M.index-A.index}).map(function(M){return{data:M.data,mode:M.mode,length:M.length}})}function m(y,b){switch(b){case e.NUMERIC:return t.getBitsLength(y);case e.ALPHANUMERIC:return i.getBitsLength(y);case e.KANJI:return o.getBitsLength(y);case e.BYTE:return a.getBitsLength(y)}}function g(y){return y.reduce(function(b,U){const C=b.length-1>=0?b[b.length-1]:null;return C&&C.mode===U.mode?(b[b.length-1].data+=U.data,b):(b.push(U),b)},[])}function w(y){const b=[];for(let U=0;U<y.length;U++){const C=y[U];switch(C.mode){case e.NUMERIC:b.push([C,{data:C.data,mode:e.ALPHANUMERIC,length:C.length},{data:C.data,mode:e.BYTE,length:C.length}]);break;case e.ALPHANUMERIC:b.push([C,{data:C.data,mode:e.BYTE,length:C.length}]);break;case e.KANJI:b.push([C,{data:C.data,mode:e.BYTE,length:h(C.data)}]);break;case e.BYTE:b.push([{data:C.data,mode:e.BYTE,length:h(C.data)}])}}return b}function E(y,b){const U={},C={start:{}};let D=["start"];for(let T=0;T<y.length;T++){const M=y[T],A=[];for(let I=0;I<M.length;I++){const N=M[I],H=""+T+I;A.push(H),U[H]={node:N,lastCount:0},C[H]={};for(let V=0;V<D.length;V++){const O=D[V];U[O]&&U[O].node.mode===N.mode?(C[O][H]=m(U[O].lastCount+N.length,N.mode)-m(U[O].lastCount,N.mode),U[O].lastCount+=N.length):(U[O]&&(U[O].lastCount=N.length),C[O][H]=m(N.length,N.mode)+4+e.getCharCountIndicator(N.mode,b))}}D=A}for(let T=0;T<D.length;T++)C[D[T]].end=0;return{map:C,table:U}}function S(y,b){let U;const C=e.getBestModeForData(y);if(U=e.from(b,C),U!==e.BYTE&&U.bit<C.bit)throw new Error('"'+y+'" cannot be encoded with mode '+e.toString(U)+`.
 Suggested mode is: `+e.toString(C));switch(U===e.KANJI&&!u.isKanjiModeEnabled()&&(U=e.BYTE),U){case e.NUMERIC:return new t(y);case e.ALPHANUMERIC:return new i(y);case e.KANJI:return new o(y);case e.BYTE:return new a(y)}}s.fromArray=function(b){return b.reduce(function(U,C){return typeof C=="string"?U.push(S(C,null)):C.data&&U.push(S(C.data,C.mode)),U},[])},s.fromString=function(b,U){const C=_(b,u.isKanjiModeEnabled()),D=w(C),T=E(D,U),M=d.find_path(T.map,"start","end"),A=[];for(let I=1;I<M.length-1;I++)A.push(T.table[M[I]].node);return s.fromArray(g(A))},s.rawSplit=function(b){return s.fromArray(_(b,u.isKanjiModeEnabled()))}})(qf)),qf}var j0;function jy(){if(j0)return If;j0=1;const s=bs(),e=xh(),t=Iy(),i=Dy(),a=Uy(),o=Fy(),c=Oy(),u=wv(),d=zy(),h=Hy(),v=Gy(),_=Rs(),m=$y();function g(T,M){const A=T.size,I=o.getPositions(M);for(let N=0;N<I.length;N++){const H=I[N][0],V=I[N][1];for(let O=-1;O<=7;O++)if(!(H+O<=-1||A<=H+O))for(let K=-1;K<=7;K++)V+K<=-1||A<=V+K||(O>=0&&O<=6&&(K===0||K===6)||K>=0&&K<=6&&(O===0||O===6)||O>=2&&O<=4&&K>=2&&K<=4?T.set(H+O,V+K,!0,!0):T.set(H+O,V+K,!1,!0))}}function w(T){const M=T.size;for(let A=8;A<M-8;A++){const I=A%2===0;T.set(A,6,I,!0),T.set(6,A,I,!0)}}function E(T,M){const A=a.getPositions(M);for(let I=0;I<A.length;I++){const N=A[I][0],H=A[I][1];for(let V=-2;V<=2;V++)for(let O=-2;O<=2;O++)V===-2||V===2||O===-2||O===2||V===0&&O===0?T.set(N+V,H+O,!0,!0):T.set(N+V,H+O,!1,!0)}}function S(T,M){const A=T.size,I=h.getEncodedBits(M);let N,H,V;for(let O=0;O<18;O++)N=Math.floor(O/3),H=O%3+A-8-3,V=(I>>O&1)===1,T.set(N,H,V,!0),T.set(H,N,V,!0)}function y(T,M,A){const I=T.size,N=v.getEncodedBits(M,A);let H,V;for(H=0;H<15;H++)V=(N>>H&1)===1,H<6?T.set(H,8,V,!0):H<8?T.set(H+1,8,V,!0):T.set(I-15+H,8,V,!0),H<8?T.set(8,I-H-1,V,!0):H<9?T.set(8,15-H-1+1,V,!0):T.set(8,15-H-1,V,!0);T.set(I-8,8,1,!0)}function b(T,M){const A=T.size;let I=-1,N=A-1,H=7,V=0;for(let O=A-1;O>0;O-=2)for(O===6&&O--;;){for(let K=0;K<2;K++)if(!T.isReserved(N,O-K)){let oe=!1;V<M.length&&(oe=(M[V]>>>H&1)===1),T.set(N,O-K,oe),H--,H===-1&&(V++,H=7)}if(N+=I,N<0||A<=N){N-=I,I=-I;break}}}function U(T,M,A){const I=new t;A.forEach(function(K){I.put(K.mode.bit,4),I.put(K.getLength(),_.getCharCountIndicator(K.mode,T)),K.write(I)});const N=s.getSymbolTotalCodewords(T),H=u.getTotalCodewordsCount(T,M),V=(N-H)*8;for(I.getLengthInBits()+4<=V&&I.put(0,4);I.getLengthInBits()%8!==0;)I.putBit(0);const O=(V-I.getLengthInBits())/8;for(let K=0;K<O;K++)I.put(K%2?17:236,8);return C(I,T,M)}function C(T,M,A){const I=s.getSymbolTotalCodewords(M),N=u.getTotalCodewordsCount(M,A),H=I-N,V=u.getBlocksCount(M,A),O=I%V,K=V-O,oe=Math.floor(I/V),se=Math.floor(H/V),B=se+1,z=oe-se,q=new d(z);let X=0;const k=new Array(V),ie=new Array(V);let ye=0;const re=new Uint8Array(T.buffer);for(let Be=0;Be<V;Be++){const Et=Be<K?se:B;k[Be]=re.slice(X,X+Et),ie[Be]=q.encode(k[Be]),X+=Et,ye=Math.max(ye,Et)}const _e=new Uint8Array(I);let Me=0,Pe,xe;for(Pe=0;Pe<ye;Pe++)for(xe=0;xe<V;xe++)Pe<k[xe].length&&(_e[Me++]=k[xe][Pe]);for(Pe=0;Pe<z;Pe++)for(xe=0;xe<V;xe++)_e[Me++]=ie[xe][Pe];return _e}function D(T,M,A,I){let N;if(Array.isArray(T))N=m.fromArray(T);else if(typeof T=="string"){let oe=M;if(!oe){const se=m.rawSplit(T);oe=h.getBestVersionForData(se,A)}N=m.fromString(T,oe||40)}else throw new Error("Invalid data");const H=h.getBestVersionForData(N,A);if(!H)throw new Error("The amount of data is too big to be stored in a QR Code");if(!M)M=H;else if(M<H)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+H+`.
`);const V=U(M,A,N),O=s.getSymbolSize(M),K=new i(O);return g(K,M),w(K),E(K,M),y(K,A,0),M>=7&&S(K,M),b(K,V),isNaN(I)&&(I=c.getBestMask(K,y.bind(null,K,A))),c.applyMask(I,K),y(K,A,I),{modules:K,version:M,errorCorrectionLevel:A,maskPattern:I,segments:N}}return If.create=function(M,A){if(typeof M>"u"||M==="")throw new Error("No input text");let I=e.M,N,H;return typeof A<"u"&&(I=e.from(A.errorCorrectionLevel,e.M),N=h.from(A.version),H=c.from(A.maskPattern),A.toSJISFunc&&s.setToSJISFunction(A.toSJISFunc)),D(M,N,I,H)},If}var Jf={},Qf={},K0;function Av(){return K0||(K0=1,(function(s){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let i=t.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+t);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(o){return[o,o]}))),i.length===6&&i.push("F","F");const a=parseInt(i.join(""),16);return{r:a>>24&255,g:a>>16&255,b:a>>8&255,a:a&255,hex:"#"+i.slice(0,6).join("")}}s.getOptions=function(i){i||(i={}),i.color||(i.color={});const a=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,o=i.width&&i.width>=21?i.width:void 0,c=i.scale||4;return{width:o,scale:o?4:c,margin:a,color:{dark:e(i.color.dark||"#000000ff"),light:e(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},s.getScale=function(i,a){return a.width&&a.width>=i+a.margin*2?a.width/(i+a.margin*2):a.scale},s.getImageWidth=function(i,a){const o=s.getScale(i,a);return Math.floor((i+a.margin*2)*o)},s.qrToImageData=function(i,a,o){const c=a.modules.size,u=a.modules.data,d=s.getScale(c,o),h=Math.floor((c+o.margin*2)*d),v=o.margin*d,_=[o.color.light,o.color.dark];for(let m=0;m<h;m++)for(let g=0;g<h;g++){let w=(m*h+g)*4,E=o.color.light;if(m>=v&&g>=v&&m<h-v&&g<h-v){const S=Math.floor((m-v)/d),y=Math.floor((g-v)/d);E=_[u[S*c+y]?1:0]}i[w++]=E.r,i[w++]=E.g,i[w++]=E.b,i[w]=E.a}}})(Qf)),Qf}var Z0;function Ky(){return Z0||(Z0=1,(function(s){const e=Av();function t(a,o,c){a.clearRect(0,0,o.width,o.height),o.style||(o.style={}),o.height=c,o.width=c,o.style.height=c+"px",o.style.width=c+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}s.render=function(o,c,u){let d=u,h=c;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),c||(h=i()),d=e.getOptions(d);const v=e.getImageWidth(o.modules.size,d),_=h.getContext("2d"),m=_.createImageData(v,v);return e.qrToImageData(m.data,o,d),t(_,h,v),_.putImageData(m,0,0),h},s.renderToDataURL=function(o,c,u){let d=u;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),d||(d={});const h=s.render(o,c,d),v=d.type||"image/png",_=d.rendererOpts||{};return h.toDataURL(v,_.quality)}})(Jf)),Jf}var ed={},J0;function Zy(){if(J0)return ed;J0=1;const s=Av();function e(a,o){const c=a.a/255,u=o+'="'+a.hex+'"';return c<1?u+" "+o+'-opacity="'+c.toFixed(2).slice(1)+'"':u}function t(a,o,c){let u=a+o;return typeof c<"u"&&(u+=" "+c),u}function i(a,o,c){let u="",d=0,h=!1,v=0;for(let _=0;_<a.length;_++){const m=Math.floor(_%o),g=Math.floor(_/o);!m&&!h&&(h=!0),a[_]?(v++,_>0&&m>0&&a[_-1]||(u+=h?t("M",m+c,.5+g+c):t("m",d,0),d=0,h=!1),m+1<o&&a[_+1]||(u+=t("h",v),v=0)):d++}return u}return ed.render=function(o,c,u){const d=s.getOptions(c),h=o.modules.size,v=o.modules.data,_=h+d.margin*2,m=d.color.light.a?"<path "+e(d.color.light,"fill")+' d="M0 0h'+_+"v"+_+'H0z"/>':"",g="<path "+e(d.color.dark,"stroke")+' d="'+i(v,h,d.margin)+'"/>',w='viewBox="0 0 '+_+" "+_+'"',S='<svg xmlns="http://www.w3.org/2000/svg" '+(d.width?'width="'+d.width+'" height="'+d.width+'" ':"")+w+' shape-rendering="crispEdges">'+m+g+`</svg>
`;return typeof u=="function"&&u(null,S),S},ed}var Q0;function Jy(){if(Q0)return ia;Q0=1;const s=Ny(),e=jy(),t=Ky(),i=Zy();function a(o,c,u,d,h){const v=[].slice.call(arguments,1),_=v.length,m=typeof v[_-1]=="function";if(!m&&!s())throw new Error("Callback required as last argument");if(m){if(_<2)throw new Error("Too few arguments provided");_===2?(h=u,u=c,c=d=void 0):_===3&&(c.getContext&&typeof h>"u"?(h=d,d=void 0):(h=d,d=u,u=c,c=void 0))}else{if(_<1)throw new Error("Too few arguments provided");return _===1?(u=c,c=d=void 0):_===2&&!c.getContext&&(d=u,u=c,c=void 0),new Promise(function(g,w){try{const E=e.create(u,d);g(o(E,c,d))}catch(E){w(E)}})}try{const g=e.create(u,d);h(null,o(g,c,d))}catch(g){h(g)}}return ia.create=e.create,ia.toCanvas=a.bind(null,t.render),ia.toDataURL=a.bind(null,t.renderToDataURL),ia.toString=a.bind(null,function(o,c,u){return i.render(o,u)}),ia}var Qy=Jy();const eS=ty(Qy),ra="skidespraeller_session_v2",tS=14400*1e3;function bv(){const s="https://skidespraeller-bowling.onrender.com".trim();if(s){let t=s.replace(/\/+$/,"");return/^https:\/\//i.test(t)?t="wss://"+t.slice(8):/^http:\/\//i.test(t)?t="ws://"+t.slice(7):/^wss?:\/\//i.test(t)||(t=(location.protocol==="https:"?"wss://":"ws://")+t),t.endsWith("/ws")?t:`${t}/ws`}return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws`}function nS(){return bv().replace(/\/ws$/,"").replace(/^wss:/i,"https:").replace(/^ws:/i,"http:")}class iS{constructor(){Ue(this,"ws",null);Ue(this,"listeners",{});Ue(this,"connState","disconnected");Ue(this,"reconnectAttempts",0);Ue(this,"reconnectTimer",null);Ue(this,"pingTimer",null);Ue(this,"manualClose",!1);Ue(this,"code",null);Ue(this,"playerId",null);const e=this.loadSession();e&&(this.code=e.code,this.playerId=e.playerId)}loadSession(){const e=t=>{try{const i=t.getItem(ra);if(!i)return null;const a=JSON.parse(i);return!a.code||!a.playerId?null:a.savedAt&&Date.now()-a.savedAt>tS?(t.removeItem(ra),null):{code:a.code,playerId:a.playerId,savedAt:a.savedAt}}catch{return null}};return e(localStorage)||e(sessionStorage)}saveSession(e,t){this.code=e,this.playerId=t;const i=JSON.stringify({code:e,playerId:t,savedAt:Date.now()});try{localStorage.setItem(ra,i)}catch{}try{sessionStorage.setItem(ra,i)}catch{}}clearSession(){this.code=null,this.playerId=null;try{localStorage.removeItem(ra)}catch{}try{sessionStorage.removeItem(ra)}catch{}}setListeners(e){this.listeners=e}setConn(e){var t,i;this.connState=e,(i=(t=this.listeners).onConnChange)==null||i.call(t,e)}get connectionState(){return this.connState}connect(){if(this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;this.manualClose=!1,this.setConn("connecting");const e=bv();try{const t=new WebSocket(e);this.ws=t,t.onopen=()=>{this.reconnectAttempts=0,this.setConn("connected"),this.startPing(),this.code&&this.playerId&&this.send({type:"reconnect",code:this.code,playerId:this.playerId})},t.onmessage=i=>{this.handleMessage(typeof i.data=="string"?i.data:"")},t.onclose=()=>{this.stopPing(),this.ws=null,this.setConn("disconnected"),!this.manualClose&&this.code&&this.playerId&&this.scheduleReconnect()},t.onerror=()=>{}}catch{this.setConn("disconnected"),this.scheduleReconnect()}}scheduleReconnect(){if(this.reconnectTimer!==null)return;const e=Math.min(8e3,600*Math.pow(1.6,this.reconnectAttempts));this.reconnectAttempts++,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.manualClose||this.connect()},e)}startPing(){this.stopPing(),this.pingTimer=window.setInterval(()=>{var e;((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN&&this.send({type:"ping"})},2e4)}stopPing(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}handleMessage(e){var i,a,o,c,u,d,h,v,_,m,g,w;let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case"room_joined":this.saveSession(t.code,t.playerId),(a=(i=this.listeners).onRoomJoined)==null||a.call(i,t.code,t.playerId,t.state);break;case"room_state":(c=(o=this.listeners).onRoomState)==null||c.call(o,t.state);break;case"aim_update":(d=(u=this.listeners).onAimUpdate)==null||d.call(u,t.playerIndex,t.aimX);break;case"throw_broadcast":(v=(h=this.listeners).onThrowBroadcast)==null||v.call(h,t.replay,t.streakCount,t.reaction);break;case"reaction":(m=(_=this.listeners).onReaction)==null||m.call(_,t.reaction);break;case"error":(w=(g=this.listeners).onError)==null||w.call(g,t.message);break}}send(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return!1;try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}}leaveRoom(){this.send({type:"leave_room"}),this.clearSession()}disconnect(){if(this.manualClose=!0,this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.stopPing(),this.ws){try{this.ws.close()}catch{}this.ws=null}this.setConn("disconnected")}}function rS({initialCode:s,connState:e,room:t,playerId:i,error:a,onCreateRoom:o,onJoinRoom:c,onUpdateProfile:u,onAddAi:d,onRemovePlayer:h,onStartGame:v,onLeave:_,onBack:m}){const g=Py(),[w,E]=Ut.useState(s?"join":"create"),[S,y]=Ut.useState(g.name),[b,U]=Ut.useState(g.avatar),[C,D]=Ut.useState((s||"").toUpperCase()),[T,M]=Ut.useState(""),[A,I]=Ut.useState(""),[N,H]=Ut.useState(!1),V=!!(t&&i&&t.hostId===i),[O,K]=Ut.useState(!1);Ut.useEffect(()=>{if(e==="connected"){K(!1);return}const z=window.setTimeout(()=>K(!0),4e3);return()=>window.clearTimeout(z)},[e]),Ut.useEffect(()=>{if(!t){M(""),I("");return}let z=!1;return(async()=>{let X=window.location.origin;if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")try{const _e=await(await fetch(`${nS()}/api/info`)).json();if(_e.lanIps&&_e.lanIps.length>0){const Me=window.location.port?`:${window.location.port}`:"";X=`${window.location.protocol}//${_e.lanIps[0]}${Me}`}}catch{}const ie=window.location.pathname.replace(/index\.html$/,""),ye=`${X}${ie}?room=${t.code}`;if(!z){I(ye);try{const re=await eS.toDataURL(ye,{width:180,margin:1,color:{dark:"#2a1206",light:"#ffffff"}});z||M(re)}catch{}}})(),()=>{z=!0}},[t==null?void 0:t.code]);const oe=()=>{const z=S.trim()||"Bo";Lf(z,b),o(z,b)},se=()=>{const z=S.trim()||"Vanessa",q=C.trim().toUpperCase();q&&(Lf(z,b),c(q,z,b))},B=async()=>{if(!(!A||!t)){if(navigator.share)try{await navigator.share({title:"Skidespræller Bowling",text:`Kom med i mit bowlingrum! Kode: ${t.code}`,url:A});return}catch{}try{await navigator.clipboard.writeText(A),H(!0),window.setTimeout(()=>H(!1),2e3)}catch{}}};return t?ee.jsx("div",{className:"overlay-backdrop",children:ee.jsxs("div",{className:"pub-card",children:[ee.jsx("h2",{children:"🎳 Bowlingrum"}),ee.jsx("div",{style:{fontSize:13,fontWeight:800},children:"Del koden eller scan med iPhone/iPad:"}),ee.jsx("div",{className:"room-code-box",children:t.code}),T&&ee.jsxs("div",{className:"qr-box",children:[ee.jsx("img",{src:T,alt:`QR-kode til rum ${t.code}`}),ee.jsx("div",{style:{fontSize:11.5,color:"#5a2a08",fontWeight:700,wordBreak:"break-all"},children:A})]}),ee.jsx("button",{type:"button",className:"btn-amber",onClick:B,style:{marginBottom:10},children:N?"✅ Link kopieret!":"📤 Del link / invitér"}),a&&ee.jsx("div",{className:"error-banner",children:a}),ee.jsxs("div",{style:{textAlign:"left",fontWeight:900,fontSize:13.5,marginBottom:5},children:["Spillere (",t.players.length,"/4):"]}),ee.jsx("div",{className:"stack",children:t.players.map(z=>ee.jsxs("div",{className:"roster-item",children:[ee.jsx(Ss,{avatar:z.avatar,size:36,active:z.id===i,color:z.color}),ee.jsxs("div",{style:{flex:1,minWidth:0},children:[ee.jsxs("div",{style:{fontWeight:900,fontSize:15,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[z.name,z.id===i?" (dig)":"",z.isAi?" · AI":"",z.isHost?" 👑":""]}),ee.jsx("div",{style:{fontSize:11.5,opacity:.78},children:z.isAi?`Sværhed: ${z.aiLevel==="easy"?"Let":z.aiLevel==="pro"?"Pro":"Normal"}`:z.connected?"Online":"Forbinder..."})]}),ee.jsx("span",{className:"status-dot",style:{background:z.isAi||z.connected?"#28b849":"#d83c3c"}}),V&&z.id!==i&&ee.jsx("button",{type:"button",className:"btn-chip",onClick:()=>h(z.id),"aria-label":`Fjern ${z.name}`,children:"✕"})]},z.id))}),V&&t.players.length<4&&ee.jsxs("div",{style:{display:"flex",gap:6,marginTop:9},children:[ee.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("easy"),children:"+ AI Let"}),ee.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("normal"),children:"+ AI Normal"}),ee.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("pro"),children:"+ AI Pro"})]}),ee.jsxs("div",{style:{marginTop:10},children:[ee.jsx("div",{style:{fontSize:12,fontWeight:800,marginBottom:4},children:"Skift dit billede:"}),ee.jsx("div",{className:"avatar-picker",children:Rc.map(z=>{var q;return ee.jsx("button",{type:"button",className:`avatar-opt ${((q=t.players.find(X=>X.id===i))==null?void 0:q.avatar)===z.id?"selected":""}`,style:{borderColor:z.color,width:34,height:34,fontSize:17},onClick:()=>{const X=t.players.find(k=>k.id===i);Lf((X==null?void 0:X.name)||S,z.id),u((X==null?void 0:X.name)||S,z.id)},children:z.image?ee.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id)})})]}),ee.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[ee.jsx("button",{type:"button",className:"btn-ghost",onClick:_,children:"Forlad"}),V?ee.jsx("button",{type:"button",className:"btn-primary",disabled:t.players.length<2,onClick:v,children:"Start kamp! 🎳"}):ee.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13.5,color:"#7d3600"},children:"Venter på værten..."})]})]})}):ee.jsx("div",{className:"overlay-backdrop",children:ee.jsxs("div",{className:"pub-card",children:[ee.jsx("h2",{children:"🌐 Online Multiplayer"}),e!=="connected"&&ee.jsx("div",{style:{fontSize:12.5,fontWeight:800,color:"#9c4a00",marginBottom:6},children:O?"Vækker serveren… (op til ~50 sek.)":e==="connecting"?"Forbinder til spilserver...":"Ingen forbindelse til spilserver."}),ee.jsxs("div",{className:"tab-bar",children:[ee.jsx("button",{type:"button",className:`tab-btn ${w==="create"?"active":""}`,onClick:()=>E("create"),children:"Opret rum"}),ee.jsx("button",{type:"button",className:`tab-btn ${w==="join"?"active":""}`,onClick:()=>E("join"),children:"Deltag med kode"})]}),ee.jsxs("div",{className:"stack",style:{textAlign:"left"},children:[ee.jsxs("div",{children:[ee.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Dit navn"}),ee.jsx("input",{className:"text-input",value:S,maxLength:18,onChange:z=>y(z.target.value),placeholder:"Fx Bo eller Vanessa"})]}),ee.jsxs("div",{children:[ee.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:5},children:"Vælg avatar"}),ee.jsx("div",{className:"avatar-picker",children:Rc.map(z=>ee.jsx("button",{type:"button",className:`avatar-opt ${b===z.id?"selected":""}`,style:{borderColor:z.color},onClick:()=>{U(z.id),(S==="Bo"||S==="Vanessa"||!S.trim())&&(z.id==="bo"&&y("Bo"),z.id==="vanessa"&&y("Vanessa"))},children:z.image?ee.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id))})]}),w==="join"&&ee.jsxs("div",{children:[ee.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Rumkode (4 tegn)"}),ee.jsx("input",{className:"text-input code-input",value:C,maxLength:4,onChange:z=>D(z.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"")),placeholder:"AB12"})]})]}),a&&ee.jsx("div",{className:"error-banner",children:a}),ee.jsxs("div",{className:"row-btns",style:{marginTop:14},children:[ee.jsx("button",{type:"button",className:"btn-ghost",onClick:m,children:"Tilbage"}),w==="create"?ee.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected",onClick:oe,children:"Opret rum"}):ee.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected"||C.trim().length<4,onClick:se,children:"Deltag!"})]})]})})}function sS({player:s,active:e}){const t=mv(s.frames);return ee.jsx("div",{className:"frame-grid",style:{border:`2.5px solid ${e?s.color:"#ffb627"}`},children:s.frames.map((i,a)=>{const o=a===9,c=hy(i,o),u=o?3:2,d=e&&s.frame===a;return ee.jsxs("div",{className:`frame-cell ${d?"current":""}`,children:[ee.jsx("div",{className:"frame-cell-head",children:a+1}),ee.jsx("div",{className:"frame-cell-marks",children:Array.from({length:u},(h,v)=>ee.jsx("span",{style:{flex:`0 0 ${o?33.33:50}%`},children:c[v]||""},v))}),ee.jsx("div",{className:"frame-cell-total",children:t[a]!=null?t[a]:""})]},a)})})}function aS({players:s,cur:e,roomCode:t,isMyTurn:i,isOver:a}){const[o,c]=Ut.useState(!1),u=s[e]??s[0],d=u?Math.max(1,Math.min(3,(u.frames[u.frame]||[]).length+1)):1;return ee.jsxs(ee.Fragment,{children:[ee.jsxs("div",{className:"hud-top",children:[ee.jsx("div",{className:"hud-pills",onClick:()=>c(!0),role:"button","aria-label":"Åbn fuld pointtavle",children:s.map((h,v)=>{const _=v===e&&!a;return ee.jsxs("div",{className:`player-pill ${_?"active":""}`,style:{borderColor:_?h.color:"#ffb627",boxShadow:_?`0 0 14px ${h.color}`:void 0},children:[ee.jsx(Ss,{avatar:h.avatar,size:28,active:_,color:h.color}),ee.jsx("span",{className:"p-name",children:h.name}),ee.jsx("span",{className:"p-score",children:Cc(h.frames)})]},h.id)})}),!a&&u&&ee.jsxs("div",{className:"turn-badge",onClick:()=>c(!0),children:[i?ee.jsx("span",{style:{color:"#7cff6b"},children:"Din tur · "}):ee.jsxs("span",{children:[u.name,u.isAi?" (AI)":""," ·"," "]}),"Runde ",ee.jsx("b",{style:{color:"#ffb627"},children:u.frame+1})," · Kast"," ",ee.jsx("b",{style:{color:"#ffb627"},children:d}),t?` · #${t}`:"",ee.jsx("span",{style:{opacity:.72,marginLeft:5,fontSize:11.5},children:"▾ tavle"})]})]}),o&&ee.jsx("div",{className:"overlay-backdrop",onClick:()=>c(!1),children:ee.jsxs("div",{className:"pub-card",style:{maxWidth:640},onClick:h=>h.stopPropagation(),children:[ee.jsx("h2",{children:"📋 Pointtavle"}),ee.jsx("div",{className:"stack",children:s.map((h,v)=>ee.jsxs("div",{style:{textAlign:"left"},children:[ee.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,marginBottom:3,fontWeight:900},children:[ee.jsx(Ss,{avatar:h.avatar,size:28,active:v===e,color:h.color}),ee.jsxs("span",{style:{flex:1},children:[h.name,h.isAi?" (AI)":""]}),ee.jsxs("span",{style:{fontSize:12.5,opacity:.75},children:[h.stats.strikes," X · ",h.stats.spares," /"]}),ee.jsxs("span",{style:{color:"#c8102e",fontSize:17},children:[Cc(h.frames)," p"]})]}),ee.jsx(sS,{player:h,active:v===e&&!a})]},h.id))}),ee.jsx("button",{type:"button",className:"btn-primary",style:{marginTop:14},onClick:()=>c(!1),children:"Luk pointtavle"})]})})]})}function Ri(s){return s[Math.floor(Math.random()*s.length)]}function oS(s,e,t,i,a){var d;const o=s[e],c=s.length>1?(e+1)%s.length:e,u=((d=s[c])==null?void 0:d.avatar)==="vanessa";return t==="strike"?a>=3?{who:c,text:Ri(["TURKEY!! Er du blevet pro?!","STOP DIG SELV! 🦃"])}:a===2?{who:c,text:Ri(["DOUBLE?! Nu må det stoppe!","To i træk! Vildt! 🔥"])}:u?{who:c,text:Ri(["HVAD?! Så du det?!","Nej nej nej!",`Det er snyd, ${o.name}!`])}:{who:c,text:Ri([`Hold da op, ${o.name}!`,"Okay, den sad lige i skabet!","STEEERKE saker!"])}:t==="split_spare"?{who:c,text:Ri(["DU KLAREDE SPLITTET?! 🤯","Helt umuligt!!"])}:t==="spare"?u?{who:c,text:Ri(["Spare?! Seriøst?","Hmm, ikke dårligt..."])}:{who:c,text:Ri([`Flot spare, ${o.name}!`,"Stærkt samlet op!"])}:t==="gutter"?o.avatar==="vanessa"?{who:e,text:Ri(["Hvad skete der lige?! 😳","Kuglen ville ikke!","Ups..."])}:{who:c,text:Ri([`Haha, renden kalder, ${o.name}! 😳`,`Så du det?! ${o.name} i renden!`,`Åh nej, ${o.name}...`])}:t==="miss"?{who:e,text:Ri(["Øv, lige ved siden af!","Den gled forbi!"])}:i>=8?{who:e,text:Ri(["Tæt på!","Næsten strike!"])}:null}function lS(s,e,t,i,a){return s==="strike"?i>=3?{title:"TURKEY! 🦃",subtitle:`${i} strikes i træk af ${e}!`}:i===2?{title:"DOUBLE! 🔥",subtitle:`To strikes i træk af ${e}!`}:{title:"STRIKE! 🎳",subtitle:`${e} væltede alle keglerne!`}:s==="split_spare"?{title:"SPLIT KLARET! 🤯",subtitle:`Vanvittigt kast, ${e}!`}:s==="spare"?{title:"SPARE! ✨",subtitle:`Flot klaret, ${e}!`}:s==="gutter"?{title:"RENDE! 😬",subtitle:"Kuglen tog en svømmetur"}:s==="miss"?{title:"ØV! 🙈",subtitle:"Ingen kegler væltet"}:a?{title:`${t} kegler · SPLIT!`,subtitle:"Held og lykke med næste kast!"}:{title:`${t} ${t===1?"kegle":"kegler"}`,subtitle:`${e} er på vej`}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yh="188",cS=0,eg=1,uS=2,yc=1,fS=2,Ao=3,Ms=0,qn=1,Fi=2,ya=0,Ro=1,tg=2,ng=3,ig=4,dS=5,xa=100,hS=101,pS=102,mS=103,gS=104,vS=200,_S=201,xS=202,yS=203,Rv=204,Cv=205,SS=206,MS=207,wS=208,ES=209,TS=210,AS=211,bS=212,RS=213,CS=214,Ld=0,Nd=1,Id=2,Io=3,Dd=4,Ud=5,Fd=6,Od=7,Sh=0,PS=1,LS=2,yr=0,Pv=1,Lv=2,Nv=3,Mh=4,Iv=5,Dv=6,Uv=7,Fv=300,Qr=301,ws=302,Sc=303,Mc=304,Es=1e3,_r=1001,kd=1002,hn=1003,td=1004,rg=1005,ni=1006,NS=1007,wa=1008,fi=1009,Ov=1010,kv=1011,Do=1012,wh=1013,er=1014,yi=1015,tr=1016,Eh=1017,Th=1018,Ea=1020,Bv=35902,zv=35899,Hv=1021,Gv=1022,Ji=1023,Mr=1026,vr=1027,Ah=1028,bh=1029,Ts=1030,Rh=1031,Ch=1033,wc=33776,Ec=33777,Tc=33778,Ac=33779,Bd=35840,zd=35841,Hd=35842,Gd=35843,Vd=36196,Wd=37492,Xd=37496,qd=37488,Yd=37489,Lc=37490,$d=37491,jd=37808,Kd=37809,Zd=37810,Jd=37811,Qd=37812,eh=37813,th=37814,nh=37815,ih=37816,rh=37817,sh=37818,ah=37819,oh=37820,lh=37821,ch=36492,uh=36494,fh=36495,dh=36283,hh=36284,Nc=36285,ph=36286,IS=3200,Ic=0,DS=1,jr="",mn="srgb",Dc="srgb-linear",Uc="linear",Yt="srgb",nd=7680,US=519,FS=512,OS=513,kS=514,Vv=515,BS=516,zS=517,Wv=518,Xv=519,HS=35044,sg="300 es",Oi=2e3,Uo=2001;function GS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function VS(){const s=Fc("canvas");return s.style.display="block",s}const ag={};function og(...s){const e="THREE."+s.shift();console.log(e,...s)}function qv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function _t(...s){s=qv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Gt(...s){s=qv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function xr(...s){const e=s.join(" ");e in ag||(ag[e]=!0,_t(...s))}function WS(s,e,t){return new Promise(function(i,a){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const XS={[Ld]:Ld,[Id]:Fd,[Dd]:Dd,[Io]:Ud,[Nd]:Nd,[Fd]:Id,[Od]:Od,[Ud]:Io};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let o=0,c=a.length;o<c;o++)a[o].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lg=1234567;const Co=Math.PI/180,Ta=180/Math.PI;function Ca(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function Nt(s,e,t){return Math.max(e,Math.min(t,s))}function Ph(s,e){return(s%e+e)%e}function qS(s,e,t,i,a){return i+(s-e)*(a-i)/(t-e)}function YS(s,e,t){return s!==e?(t-s)/(e-s):0}function Po(s,e,t){return(1-t)*s+t*e}function $S(s,e,t,i){return Po(s,e,1-Math.exp(-t*i))}function jS(s,e=1){return e-Math.abs(Ph(s,e*2)-e)}function KS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ZS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function JS(s,e){return s+Math.floor(Math.random()*(e-s+1))}function QS(s,e){return s+Math.random()*(e-s)}function eM(s){return s*(.5-Math.random())}function tM(s){s!==void 0&&(lg=s);let e=lg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nM(s){return s*Co}function iM(s){return s*Ta}function rM(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function sM(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Oc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function aM(s,e,t,i,a){const o=Math.cos,c=Math.sin,u=o(t/2),d=c(t/2),h=o((e+i)/2),v=c((e+i)/2),_=o((e-i)/2),m=c((e-i)/2),g=o((i-e)/2),w=c((i-e)/2);switch(a){case"XYX":s.set(u*v,d*_,d*m,u*h);break;case"YZY":s.set(d*m,u*v,d*_,u*h);break;case"ZXZ":s.set(d*_,d*m,u*v,u*h);break;case"XZX":s.set(u*v,d*w,d*g,u*h);break;case"YXY":s.set(d*g,u*v,d*w,u*h);break;case"ZYZ":s.set(d*w,d*g,u*v,u*h);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Lh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function $v(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Wl={DEG2RAD:Co,RAD2DEG:Ta,generateUUID:Ca,clamp:Nt,euclideanModulo:Ph,mapLinear:qS,inverseLerp:YS,lerp:Po,damp:$S,pingpong:jS,smoothstep:KS,smootherstep:ZS,randInt:JS,randFloat:QS,randFloatSpread:eM,seededRandom:tM,degToRad:nM,radToDeg:iM,isPowerOfTwo:rM,ceilPowerOfTwo:sM,floorPowerOfTwo:Oc,setQuaternionFromProperEuler:aM,normalize:$v,denormalize:Yv},Wh=class Wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*i-c*a+e.x,this.y=o*a+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wh.prototype.isVector2=!0;let yt=Wh;class es{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,o,c,u){let d=i[a+0],h=i[a+1],v=i[a+2],_=i[a+3],m=o[c+0],g=o[c+1],w=o[c+2],E=o[c+3];if(_!==E||d!==m||h!==g||v!==w){let S=d*m+h*g+v*w+_*E;S<0&&(m=-m,g=-g,w=-w,E=-E,S=-S);let y=1-u;if(S<.9995){const b=Math.acos(S),U=Math.sin(b);y=Math.sin(y*b)/U,u=Math.sin(u*b)/U,d=d*y+m*u,h=h*y+g*u,v=v*y+w*u,_=_*y+E*u}else{d=d*y+m*u,h=h*y+g*u,v=v*y+w*u,_=_*y+E*u;const b=1/Math.sqrt(d*d+h*h+v*v+_*_);d*=b,h*=b,v*=b,_*=b}}e[t]=d,e[t+1]=h,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,a,o,c){const u=i[a],d=i[a+1],h=i[a+2],v=i[a+3],_=o[c],m=o[c+1],g=o[c+2],w=o[c+3];return e[t]=u*w+v*_+d*g-h*m,e[t+1]=d*w+v*m+h*_-u*g,e[t+2]=h*w+v*g+u*m-d*_,e[t+3]=v*w-u*_-d*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,o=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(i/2),v=u(a/2),_=u(o/2),m=d(i/2),g=d(a/2),w=d(o/2);switch(c){case"XYZ":this._x=m*v*_+h*g*w,this._y=h*g*_-m*v*w,this._z=h*v*w+m*g*_,this._w=h*v*_-m*g*w;break;case"YXZ":this._x=m*v*_+h*g*w,this._y=h*g*_-m*v*w,this._z=h*v*w-m*g*_,this._w=h*v*_+m*g*w;break;case"ZXY":this._x=m*v*_-h*g*w,this._y=h*g*_+m*v*w,this._z=h*v*w+m*g*_,this._w=h*v*_-m*g*w;break;case"ZYX":this._x=m*v*_-h*g*w,this._y=h*g*_+m*v*w,this._z=h*v*w-m*g*_,this._w=h*v*_+m*g*w;break;case"YZX":this._x=m*v*_+h*g*w,this._y=h*g*_+m*v*w,this._z=h*v*w-m*g*_,this._w=h*v*_-m*g*w;break;case"XZY":this._x=m*v*_-h*g*w,this._y=h*g*_-m*v*w,this._z=h*v*w+m*g*_,this._w=h*v*_+m*g*w;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],o=t[8],c=t[1],u=t[5],d=t[9],h=t[2],v=t[6],_=t[10],m=i+u+_;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(v-d)*g,this._y=(o-h)*g,this._z=(c-a)*g}else if(i>u&&i>_){const g=2*Math.sqrt(1+i-u-_);this._w=(v-d)/g,this._x=.25*g,this._y=(a+c)/g,this._z=(o+h)/g}else if(u>_){const g=2*Math.sqrt(1+u-i-_);this._w=(o-h)/g,this._x=(a+c)/g,this._y=.25*g,this._z=(d+v)/g}else{const g=2*Math.sqrt(1+_-i-u);this._w=(c-a)/g,this._x=(o+h)/g,this._y=(d+v)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,o=e._z,c=e._w,u=t._x,d=t._y,h=t._z,v=t._w;return this._x=i*v+c*u+a*h-o*d,this._y=a*v+c*d+o*u-i*h,this._z=o*v+c*h+i*d-a*u,this._w=c*v-i*u-a*d-o*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,o=e._z,c=e._w,u=this.dot(e);u<0&&(i=-i,a=-a,o=-o,c=-c,u=-u);let d=1-t;if(u<.9995){const h=Math.acos(u),v=Math.sin(h);d=Math.sin(d*h)/v,t=Math.sin(t*h)/v,this._x=this._x*d+i*t,this._y=this._y*d+a*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+a*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xh=class Xh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*a,this.y=o[1]*t+o[4]*i+o[7]*a,this.z=o[2]*t+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,o=e.elements,c=1/(o[3]*t+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*a+o[12])*c,this.y=(o[1]*t+o[5]*i+o[9]*a+o[13])*c,this.z=(o[2]*t+o[6]*i+o[10]*a+o[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,o=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*a-u*i),v=2*(u*t-o*a),_=2*(o*i-c*t);return this.x=t+d*h+c*_-u*v,this.y=i+d*v+u*h-o*_,this.z=a+d*_+o*v-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a,this.y=o[1]*t+o[5]*i+o[9]*a,this.z=o[2]*t+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,o=e.z,c=t.x,u=t.y,d=t.z;return this.x=a*d-o*u,this.y=o*c-i*d,this.z=i*u-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xh.prototype.isVector3=!0;let ae=Xh;const id=new ae,cg=new es,qh=class qh{constructor(e,t,i,a,o,c,u,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,c,u,d,h)}set(e,t,i,a,o,c,u,d,h){const v=this.elements;return v[0]=e,v[1]=a,v[2]=u,v[3]=t,v[4]=o,v[5]=d,v[6]=i,v[7]=c,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,o=this.elements,c=i[0],u=i[3],d=i[6],h=i[1],v=i[4],_=i[7],m=i[2],g=i[5],w=i[8],E=a[0],S=a[3],y=a[6],b=a[1],U=a[4],C=a[7],D=a[2],T=a[5],M=a[8];return o[0]=c*E+u*b+d*D,o[3]=c*S+u*U+d*T,o[6]=c*y+u*C+d*M,o[1]=h*E+v*b+_*D,o[4]=h*S+v*U+_*T,o[7]=h*y+v*C+_*M,o[2]=m*E+g*b+w*D,o[5]=m*S+g*U+w*T,o[8]=m*y+g*C+w*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8];return t*c*v-t*u*h-i*o*v+i*u*d+a*o*h-a*c*d}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8],_=v*c-u*h,m=u*d-v*o,g=h*o-c*d,w=t*_+i*m+a*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=_*E,e[1]=(a*h-v*i)*E,e[2]=(u*i-a*c)*E,e[3]=m*E,e[4]=(v*t-a*d)*E,e[5]=(a*o-u*t)*E,e[6]=g*E,e[7]=(i*d-h*t)*E,e[8]=(c*t-i*o)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,o,c,u){const d=Math.cos(o),h=Math.sin(o);return this.set(i*d,i*h,-i*(d*c+h*u)+c+e,-a*h,a*d,-a*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,t)),this}rotate(e){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;let wt=qh;const rd=new wt,ug=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fg=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oM(){const s={enabled:!0,workingColorSpace:Dc,spaces:{},convert:function(a,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Yt&&(a.r=Sr(a.r),a.g=Sr(a.g),a.b=Sr(a.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Yt&&(a.r=Sa(a.r),a.g=Sa(a.g),a.b=Sa(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===jr?Uc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,c){return a.copy(this.spaces[c].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Dc]:{primaries:e,whitePoint:i,transfer:Uc,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:ug,fromXYZ:fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}const Ft=oM();function Sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let sa;class lM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=Fc("canvas")),sa.width=e.width,sa.height=e.height;const a=sa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let c=0;c<o.length;c++)o[c]=Sr(o[c]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cM=0;class Nh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let c=0,u=a.length;c<u;c++)a[c].isDataTexture?o.push(sd(a[c].image)):o.push(sd(a[c]))}else o=sd(a);i.url=o}return t||(e.images[this.uuid]=i),i}}function sd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let uM=0;const ad=new ae;class Hn extends Cs{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,i=_r,a=_r,o=ni,c=wa,u=Ji,d=fi,h=Hn.DEFAULT_ANISOTROPY,v=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=Ca(),this.name="",this.source=new Nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ad).x}get height(){return this.source.getSize(ad).y}get depth(){return this.source.getSize(ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Fv;Hn.DEFAULT_ANISOTROPY=1;const Yh=class Yh{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*a+c[12]*o,this.y=c[1]*t+c[5]*i+c[9]*a+c[13]*o,this.z=c[2]*t+c[6]*i+c[10]*a+c[14]*o,this.w=c[3]*t+c[7]*i+c[11]*a+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Nt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,o;const d=e.elements,h=d[0],v=d[4],_=d[8],m=d[1],g=d[5],w=d[9],E=d[2],S=d[6],y=d[10];if(Math.abs(v-m)<.01&&Math.abs(_-E)<.01&&Math.abs(w-S)<.01){if(Math.abs(v+m)<.1&&Math.abs(_+E)<.1&&Math.abs(w+S)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(h+1)/2,C=(g+1)/2,D=(y+1)/2,T=(v+m)/4,M=(_+E)/4,A=(w+S)/4;return U>C&&U>D?U<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(U),a=T/i,o=M/i):C>D?C<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(C),i=T/a,o=A/a):D<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(D),i=M/o,a=A/o),this.set(i,a,o,t),this}let b=Math.sqrt((S-w)*(S-w)+(_-E)*(_-E)+(m-v)*(m-v));return Math.abs(b)<.001&&(b=1),this.x=(S-w)/b,this.y=(_-E)/b,this.z=(m-v)/b,this.w=Math.acos((h+g+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;let sn=Yh;class fM extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=new Hn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,c=this.textures.length;o<c;o++){const u=this.textures[o],d=u.images?u.images[0]:u.image;d.width=e,d.height=t,d.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=d.depth>1)}const a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Nh(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends fM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class jv extends Hn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dM extends Hn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Hc=class Hc{constructor(e,t,i,a,o,c,u,d,h,v,_,m,g,w,E,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,c,u,d,h,v,_,m,g,w,E,S)}set(e,t,i,a,o,c,u,d,h,v,_,m,g,w,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=a,y[1]=o,y[5]=c,y[9]=u,y[13]=d,y[2]=h,y[6]=v,y[10]=_,y[14]=m,y[3]=g,y[7]=w,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/aa.setFromMatrixColumn(e,0).length(),o=1/aa.setFromMatrixColumn(e,1).length(),c=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,o=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(a),h=Math.sin(a),v=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){const m=c*v,g=c*_,w=u*v,E=u*_;t[0]=d*v,t[4]=-d*_,t[8]=h,t[1]=g+w*h,t[5]=m-E*h,t[9]=-u*d,t[2]=E-m*h,t[6]=w+g*h,t[10]=c*d}else if(e.order==="YXZ"){const m=d*v,g=d*_,w=h*v,E=h*_;t[0]=m+E*u,t[4]=w*u-g,t[8]=c*h,t[1]=c*_,t[5]=c*v,t[9]=-u,t[2]=g*u-w,t[6]=E+m*u,t[10]=c*d}else if(e.order==="ZXY"){const m=d*v,g=d*_,w=h*v,E=h*_;t[0]=m-E*u,t[4]=-c*_,t[8]=w+g*u,t[1]=g+w*u,t[5]=c*v,t[9]=E-m*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const m=c*v,g=c*_,w=u*v,E=u*_;t[0]=d*v,t[4]=w*h-g,t[8]=m*h+E,t[1]=d*_,t[5]=E*h+m,t[9]=g*h-w,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const m=c*d,g=c*h,w=u*d,E=u*h;t[0]=d*v,t[4]=E-m*_,t[8]=w*_+g,t[1]=_,t[5]=c*v,t[9]=-u*v,t[2]=-h*v,t[6]=g*_+w,t[10]=m-E*_}else if(e.order==="XZY"){const m=c*d,g=c*h,w=u*d,E=u*h;t[0]=d*v,t[4]=-_,t[8]=h*v,t[1]=m*_+E,t[5]=c*v,t[9]=g*_-w,t[2]=w*_-g,t[6]=u*v,t[10]=E*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hM,e,pM)}lookAt(e,t,i){const a=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Xr.crossVectors(i,oi),Xr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Xr.crossVectors(i,oi)),Xr.normalize(),Xl.crossVectors(oi,Xr),a[0]=Xr.x,a[4]=Xl.x,a[8]=oi.x,a[1]=Xr.y,a[5]=Xl.y,a[9]=oi.y,a[2]=Xr.z,a[6]=Xl.z,a[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,o=this.elements,c=i[0],u=i[4],d=i[8],h=i[12],v=i[1],_=i[5],m=i[9],g=i[13],w=i[2],E=i[6],S=i[10],y=i[14],b=i[3],U=i[7],C=i[11],D=i[15],T=a[0],M=a[4],A=a[8],I=a[12],N=a[1],H=a[5],V=a[9],O=a[13],K=a[2],oe=a[6],se=a[10],B=a[14],z=a[3],q=a[7],X=a[11],k=a[15];return o[0]=c*T+u*N+d*K+h*z,o[4]=c*M+u*H+d*oe+h*q,o[8]=c*A+u*V+d*se+h*X,o[12]=c*I+u*O+d*B+h*k,o[1]=v*T+_*N+m*K+g*z,o[5]=v*M+_*H+m*oe+g*q,o[9]=v*A+_*V+m*se+g*X,o[13]=v*I+_*O+m*B+g*k,o[2]=w*T+E*N+S*K+y*z,o[6]=w*M+E*H+S*oe+y*q,o[10]=w*A+E*V+S*se+y*X,o[14]=w*I+E*O+S*B+y*k,o[3]=b*T+U*N+C*K+D*z,o[7]=b*M+U*H+C*oe+D*q,o[11]=b*A+U*V+C*se+D*X,o[15]=b*I+U*O+C*B+D*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],o=e[12],c=e[1],u=e[5],d=e[9],h=e[13],v=e[2],_=e[6],m=e[10],g=e[14],w=e[3],E=e[7],S=e[11],y=e[15],b=d*g-h*m,U=u*g-h*_,C=u*m-d*_,D=c*g-h*v,T=c*m-d*v,M=c*_-u*v;return t*(E*b-S*U+y*C)-i*(w*b-S*D+y*T)+a*(w*U-E*D+y*M)-o*(w*C-E*T+S*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],o=e[1],c=e[5],u=e[9],d=e[2],h=e[6],v=e[10];return t*(c*v-u*h)-i*(o*v-u*d)+a*(o*h-c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8],_=e[9],m=e[10],g=e[11],w=e[12],E=e[13],S=e[14],y=e[15],b=t*u-i*c,U=t*d-a*c,C=t*h-o*c,D=i*d-a*u,T=i*h-o*u,M=a*h-o*d,A=v*E-_*w,I=v*S-m*w,N=v*y-g*w,H=_*S-m*E,V=_*y-g*E,O=m*y-g*S,K=b*O-U*V+C*H+D*N-T*I+M*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/K;return e[0]=(u*O-d*V+h*H)*oe,e[1]=(a*V-i*O-o*H)*oe,e[2]=(E*M-S*T+y*D)*oe,e[3]=(m*T-_*M-g*D)*oe,e[4]=(d*N-c*O-h*I)*oe,e[5]=(t*O-a*N+o*I)*oe,e[6]=(S*C-w*M-y*U)*oe,e[7]=(v*M-m*C+g*U)*oe,e[8]=(c*V-u*N+h*A)*oe,e[9]=(i*N-t*V-o*A)*oe,e[10]=(w*T-E*C+y*b)*oe,e[11]=(_*C-v*T-g*b)*oe,e[12]=(u*I-c*H-d*A)*oe,e[13]=(t*H-i*I+a*A)*oe,e[14]=(E*U-w*D-S*b)*oe,e[15]=(v*D-_*U+m*b)*oe,this}scale(e){const t=this.elements,i=e.x,a=e.y,o=e.z;return t[0]*=i,t[4]*=a,t[8]*=o,t[1]*=i,t[5]*=a,t[9]*=o,t[2]*=i,t[6]*=a,t[10]*=o,t[3]*=i,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),o=1-i,c=e.x,u=e.y,d=e.z,h=o*c,v=o*u;return this.set(h*c+i,h*u-a*d,h*d+a*u,0,h*u+a*d,v*u+i,v*d-a*c,0,h*d-a*u,v*d+a*c,o*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,o,c){return this.set(1,i,o,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,o=t._x,c=t._y,u=t._z,d=t._w,h=o+o,v=c+c,_=u+u,m=o*h,g=o*v,w=o*_,E=c*v,S=c*_,y=u*_,b=d*h,U=d*v,C=d*_,D=i.x,T=i.y,M=i.z;return a[0]=(1-(E+y))*D,a[1]=(g+C)*D,a[2]=(w-U)*D,a[3]=0,a[4]=(g-C)*T,a[5]=(1-(m+y))*T,a[6]=(S+b)*T,a[7]=0,a[8]=(w+U)*M,a[9]=(S-b)*M,a[10]=(1-(m+E))*M,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let c=aa.set(a[0],a[1],a[2]).length();const u=aa.set(a[4],a[5],a[6]).length(),d=aa.set(a[8],a[9],a[10]).length();o<0&&(c=-c),Ci.copy(this);const h=1/c,v=1/u,_=1/d;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=v,Ci.elements[5]*=v,Ci.elements[6]*=v,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,t.setFromRotationMatrix(Ci),i.x=c,i.y=u,i.z=d,this}makePerspective(e,t,i,a,o,c,u=Oi,d=!1){const h=this.elements,v=2*o/(t-e),_=2*o/(i-a),m=(t+e)/(t-e),g=(i+a)/(i-a);let w,E;if(d)w=o/(c-o),E=c*o/(c-o);else if(u===Oi)w=-(c+o)/(c-o),E=-2*c*o/(c-o);else if(u===Uo)w=-c/(c-o),E=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=v,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=_,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,a,o,c,u=Oi,d=!1){const h=this.elements,v=2/(t-e),_=2/(i-a),m=-(t+e)/(t-e),g=-(i+a)/(i-a);let w,E;if(d)w=1/(c-o),E=c/(c-o);else if(u===Oi)w=-2/(c-o),E=-(c+o)/(c-o);else if(u===Uo)w=-1/(c-o),E=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=v,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=_,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Hc.prototype.isMatrix4=!0;let Kt=Hc;const aa=new ae,Ci=new Kt,hM=new ae(0,0,0),pM=new ae(1,1,1),Xr=new ae,Xl=new ae,oi=new ae,dg=new Kt,hg=new es;class wr{constructor(e=0,t=0,i=0,a=wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,o=a[0],c=a[4],u=a[8],d=a[1],h=a[5],v=a[9],_=a[2],m=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,g),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,g),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-Nt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(u,g));break;case"XZY":this._z=Math.asin(-Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-v,g),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hg.setFromEuler(this),this.setFromQuaternion(hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wr.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mM=0;const pg=new ae,oa=new es,fr=new Kt,ql=new ae,_o=new ae,gM=new ae,vM=new es,mg=new ae(1,0,0),gg=new ae(0,1,0),vg=new ae(0,0,1),_g={type:"added"},_M={type:"removed"},la={type:"childadded",child:null},od={type:"childremoved",child:null};let ld=!0,cd=!0;class Ln extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new ae,t=new wr,i=new es,a=new ae(1,1,1);function o(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Kt},normalMatrix:{value:new wt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ld,this.matrixWorldAutoUpdate=cd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(vg,e)}translateOnAxis(e,t){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ql.copy(e):ql.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(_o,ql,this.up):fr.lookAt(ql,_o,this.up),this.quaternion.setFromRotationMatrix(fr),a&&(fr.extractRotation(a.matrixWorld),oa.setFromRotationMatrix(fr),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_g),la.child=e,this.dispatchEvent(la),la.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_M),od.child=e,this.dispatchEvent(od),od.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_g),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,gM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,vM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*a,o[13]+=i-o[1]*t-o[5]*i-o[9]*a,o[14]+=a-o[2]*t-o[6]*i-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(u=>({...u})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,v=d.length;h<v;h++){const _=d[h];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(o(e.materials,this.material[d]));a.material=u}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];a.animations.push(o(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),v=c(e.images),_=c(e.shapes),m=c(e.skeletons),g=c(e.animations),w=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),v.length>0&&(i.images=v),_.length>0&&(i.shapes=_),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),w.length>0&&(i.nodes=w)}return i.object=a,i;function c(u){const d=[];for(const h in u){const v=u[h];delete v.metadata,d.push(v)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd=e}}Ln.DEFAULT_UP=new ae(0,1,0);class ti extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xM={type:"move"};class ud{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,o=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),y=this._getHandJoint(h,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],m=v.position.distanceTo(_.position),g=.02,w=.005;h.inputState.pinching&&m>g+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(xM)))}return u!==null&&(u.visible=a!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function fd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Pt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Ft.workingColorSpace){if(e=Ph(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,c=2*i-o;this.r=fd(c,o,e+1/3),this.g=fd(c,o,e),this.b=fd(c,o,e-1/3)}return Ft.colorSpaceToWorking(this,a),this}setStyle(e,t=mn){function i(o){o!==void 0&&parseFloat(o)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const c=a[1],u=a[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=a[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=Kv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Ft.workingToColorSpace(Bn.copy(this),e),Math.round(Nt(Bn.r*255,0,255))*65536+Math.round(Nt(Bn.g*255,0,255))*256+Math.round(Nt(Bn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Bn.copy(this),t);const i=Bn.r,a=Bn.g,o=Bn.b,c=Math.max(i,a,o),u=Math.min(i,a,o);let d,h;const v=(u+c)/2;if(u===c)d=0,h=0;else{const _=c-u;switch(h=v<=.5?_/(c+u):_/(2-c-u),c){case i:d=(a-o)/_+(a<o?6:0);break;case a:d=(o-i)/_+2;break;case o:d=(i-a)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=v,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=mn){Ft.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,i=Bn.g,a=Bn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(ms),Pi.s===0&&(Pi.h=ms.h),ms.s===0&&(ms.h=Pi.h);const i=Po(Pi.h,ms.h,t),a=Po(Pi.s,ms.s,t),o=Po(Pi.l,ms.l,t);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*a,this.g=o[1]*t+o[4]*i+o[7]*a,this.b=o[2]*t+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Pt;Pt.NAMES=Kv;class Dh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pt(e),this.near=t,this.far=i}clone(){return new Dh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zv extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new ae,dr=new ae,dd=new ae,hr=new ae,ca=new ae,ua=new ae,xg=new ae,hd=new ae,pd=new ae,md=new ae,gd=new sn,vd=new sn,_d=new sn;class Kr{constructor(e=new ae,t=new ae,i=new ae){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Li.subVectors(e,t),a.cross(Li);const o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,i,a,o){Li.subVectors(a,t),dr.subVectors(i,t),dd.subVectors(e,t);const c=Li.dot(Li),u=Li.dot(dr),d=Li.dot(dd),h=dr.dot(dr),v=dr.dot(dd),_=c*h-u*u;if(_===0)return o.set(0,0,0),null;const m=1/_,g=(h*d-u*v)*m,w=(c*v-u*d)*m;return o.set(1-g-w,w,g)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,a,o,c,u,d){return this.getBarycoord(e,t,i,a,hr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,hr.x),d.addScaledVector(c,hr.y),d.addScaledVector(u,hr.z),d)}static getInterpolatedAttribute(e,t,i,a,o,c){return gd.setScalar(0),vd.setScalar(0),_d.setScalar(0),gd.fromBufferAttribute(e,t),vd.fromBufferAttribute(e,i),_d.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(gd,o.x),c.addScaledVector(vd,o.y),c.addScaledVector(_d,o.z),c}static isFrontFacing(e,t,i,a){return Li.subVectors(i,t),dr.subVectors(e,t),Li.cross(dr).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Li.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,o){return Kr.getInterpolation(e,this.a,this.b,this.c,t,i,a,o)}containsPoint(e){return Kr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,o=this.c;let c,u;ca.subVectors(a,i),ua.subVectors(o,i),hd.subVectors(e,i);const d=ca.dot(hd),h=ua.dot(hd);if(d<=0&&h<=0)return t.copy(i);pd.subVectors(e,a);const v=ca.dot(pd),_=ua.dot(pd);if(v>=0&&_<=v)return t.copy(a);const m=d*_-v*h;if(m<=0&&d>=0&&v<=0&&d-v>0)return c=d/(d-v),t.copy(i).addScaledVector(ca,c);md.subVectors(e,o);const g=ca.dot(md),w=ua.dot(md);if(w>=0&&g<=w)return t.copy(o);const E=g*h-d*w;if(E<=0&&h>=0&&w<=0)return u=h/(h-w),t.copy(i).addScaledVector(ua,u);const S=v*w-g*_;if(S<=0&&_-v>=0&&g-w>=0)return xg.subVectors(o,a),u=(_-v)/(_-v+(g-w)),t.copy(a).addScaledVector(xg,u);const y=1/(S+E+m);return c=E*y,u=m*y,t.copy(i).addScaledVector(ca,c).addScaledVector(ua,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ni):Ni.fromBufferAttribute(o,c),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}const a=e.children;for(let o=0,c=a.length;o<c;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xo),$l.subVectors(this.max,xo),fa.subVectors(e.a,xo),da.subVectors(e.b,xo),ha.subVectors(e.c,xo),!xd(yM,fa,da,ha,$l)))return!1;qr.subVectors(da,fa),Yr.subVectors(ha,da),gs.subVectors(fa,ha);let t=[0,-qr.z,qr.y,0,-Yr.z,Yr.y,0,-gs.z,gs.y,qr.z,0,-qr.x,Yr.z,0,-Yr.x,gs.z,0,-gs.x,-qr.y,qr.x,0,-Yr.y,Yr.x,0,-gs.y,gs.x,0];return xd(t,fa,da,ha,$l)?(jl.crossVectors(qr,Yr),t=[jl.x,jl.y,jl.z],xd(t,fa,da,ha,$l)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Ni=new ae,Yl=new Ps,fa=new ae,da=new ae,ha=new ae,qr=new ae,Yr=new ae,gs=new ae,xo=new ae,$l=new ae,jl=new ae,vs=new ae,yM=[1,0,0,0,1,0,0,0,1];function xd(s,e,t,i,a){for(let o=0,c=s.length-3;o<=c;o+=3){vs.fromArray(s,o);const u=a.x*Math.abs(vs.x)+a.y*Math.abs(vs.y)+a.z*Math.abs(vs.z),d=e.dot(vs),h=t.dot(vs),v=i.dot(vs);if(Math.max(-Math.max(d,h,v),Math.min(d,h,v))>u)return!1}return!0}const vn=new ae,Kl=new yt;let SM=0;class Jr extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=HS,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$v(e,this.array)}}class Jv extends Jr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qv extends Jr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends Jr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const MM=new Ps,yo=new ae,yd=new ae;class Pa{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):MM.setFromPoints(e).getCenter(i);let a=0;for(let o=0,c=e.length;o<c;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);const t=yo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(yo,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(yd)),this.expandByPoint(yo.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wM=0;const _i=new Kt,Sd=new Ln,pa=new ae,li=new Ps,So=new Ps,Yi=new ae,Zl=new ae,Jl=new ae;class Yn extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GS(e)?Qv:Jv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new wt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return Sd.lookAt(e),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,o=e.length;a<o;a++){const c=e[a];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const o=t[i];li.setFromBufferAttribute(o),this.morphTargetsRelative?(Zl.addVectors(this.boundingBox.min,li.min),Jl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Zl),this.boundingBox.expandByPoint(Jl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){const u=t[o];So.setFromBufferAttribute(u),this.morphTargetsRelative?(Zl.addVectors(li.min,So.min),Jl.addVectors(li.max,So.max),li.expandByPoint(Zl),li.expandByPoint(Jl)):(li.expandByPoint(So.min),li.expandByPoint(So.max))}li.getCenter(i);let a=0;for(let o=0,c=e.count;o<c;o++)Yi.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(Yi));if(t)for(let o=0,c=t.length;o<c;o++){const u=t[o],d=this.morphTargetsRelative;for(let h=0,v=u.count;h<v;h++)Yi.fromBufferAttribute(u,h),d&&(pa.fromBufferAttribute(e,h),Yi.add(pa)),a=Math.max(a,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,o=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Jr(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));const u=[],d=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)u[I]=new ae,d[I]=new ae;const v=new ae,_=new ae,m=new ae,g=new yt,w=new yt,E=new yt,S=new ae,y=new ae;function b(I,N,H){h[I]=h[N]=h[H]=1,v.fromBufferAttribute(i,I),_.fromBufferAttribute(i,N),m.fromBufferAttribute(i,H),g.fromBufferAttribute(o,I),w.fromBufferAttribute(o,N),E.fromBufferAttribute(o,H),_.sub(v),m.sub(v),w.sub(g),E.sub(g);const V=1/(w.x*E.y-E.x*w.y);isFinite(V)&&(S.copy(_).multiplyScalar(E.y).addScaledVector(m,-w.y).multiplyScalar(V),y.copy(m).multiplyScalar(w.x).addScaledVector(_,-E.x).multiplyScalar(V),u[I].add(S),u[N].add(S),u[H].add(S),d[I].add(y),d[N].add(y),d[H].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let I=0,N=U.length;I<N;++I){const H=U[I],V=H.start,O=H.count;for(let K=V,oe=Math.min(e.count,V+O);K<oe;K+=3)b(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const C=new ae,D=new ae,T=new ae,M=new ae;function A(I){T.fromBufferAttribute(a,I),M.copy(T);const N=u[I];C.copy(N),C.sub(T.multiplyScalar(T.dot(N))).normalize(),C.lengthSq()===0&&(Math.abs(M.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(M,C).normalize()),D.crossVectors(M,N);const V=D.dot(d[I])<0?-1:1;c.setXYZW(I,C.x,C.y,C.z,V)}for(let I=0,N=i.count;I<N;++I)h[I]&&A(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);const a=new ae,o=new ae,c=new ae,u=new ae,d=new ae,h=new ae,v=new ae,_=new ae;if(e)for(let m=0,g=e.count;m<g;m+=3){const w=e.getX(m+0),E=e.getX(m+1),S=e.getX(m+2);a.fromBufferAttribute(t,w),o.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),v.subVectors(c,o),_.subVectors(a,o),v.cross(_),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),u.add(v),d.add(v),h.add(v),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(S,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)a.fromBufferAttribute(t,m+0),o.fromBufferAttribute(t,m+1),c.fromBufferAttribute(t,m+2),v.subVectors(c,o),_.subVectors(a,o),v.cross(_),i.setXYZ(m+0,v.x,v.y,v.z),i.setXYZ(m+1,v.x,v.y,v.z),i.setXYZ(m+2,v.x,v.y,v.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(u,d){const h=u.array,v=u.itemSize,_=u.normalized,m=new h.constructor(d.length*v);let g=0,w=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?g=d[E]*u.data.stride+u.offset:g=d[E]*v;for(let y=0;y<v;y++)m[w++]=h[g++]}return new Jr(m,v,_)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yn,i=this.index.array,a=this.attributes;for(const u in a){const d=a[u],h=e(d,i);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const d=[],h=o[u];for(let v=0,_=h.length;v<_;v++){const m=h[v],g=e(m,i);d.push(g)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const a={};let o=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],v=[];for(let _=0,m=h.length;_<m;_++){const g=h[_];v.push(g.toJSON(e.data))}v.length>0&&(a[d]=v,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const h in a){const v=a[h];this.setAttribute(h,v.clone(t))}const o=e.morphAttributes;for(const h in o){const v=[],_=o[h];for(let m=0,g=_.length;m<g;m++)v.push(_[m].clone(t));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,v=c.length;h<v;h++){const _=c[h];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Md=new ae,EM=new ae,TM=new wt;class gr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=Md.subVectors(i,t).cross(EM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(Md),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||TM.getNormalMatrix(e),a=this.coplanarPoint(Md).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let AM=0;class Ls extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Ro,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rv,this.blendDst=Cv,this.blendEquation=xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=US,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nd,this.stencilZFail=nd,this.stencilZPass=nd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}if(t){const o=a(e.textures),c=a(e.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mr=new ae,wd=new ae,Ql=new ae,ec=new ae;class Uh{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){wd.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(wd);const o=e.distanceTo(t)*.5,c=-this.direction.dot(Ql),u=ec.dot(this.direction),d=-ec.dot(Ql),h=ec.lengthSq(),v=Math.abs(1-c*c);let _,m,g,w;if(v>0)if(_=c*d-u,m=c*u-d,w=o*v,_>=0)if(m>=-w)if(m<=w){const E=1/v;_*=E,m*=E,g=_*(_+c*m+2*u)+m*(c*_+m+2*d)+h}else m=o,_=Math.max(0,-(c*m+u)),g=-_*_+m*(m+2*d)+h;else m=-o,_=Math.max(0,-(c*m+u)),g=-_*_+m*(m+2*d)+h;else m<=-w?(_=Math.max(0,-(-c*o+u)),m=_>0?-o:Math.min(Math.max(-o,-d),o),g=-_*_+m*(m+2*d)+h):m<=w?(_=0,m=Math.min(Math.max(-o,-d),o),g=m*(m+2*d)+h):(_=Math.max(0,-(c*o+u)),m=_>0?o:Math.min(Math.max(-o,-d),o),g=-_*_+m*(m+2*d)+h);else m=c>0?-o:o,_=Math.max(0,-(c*m+u)),g=-_*_+m*(m+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(wd).addScaledVector(Ql,m),g}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const i=mr.dot(this.direction),a=mr.dot(mr)-i*i,o=e.radius*e.radius;if(a>o)return null;const c=Math.sqrt(o-a),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,o,c,u,d;const h=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,a=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,a=(e.min.x-m.x)*h),v>=0?(o=(e.min.y-m.y)*v,c=(e.max.y-m.y)*v):(o=(e.max.y-m.y)*v,c=(e.min.y-m.y)*v),i>c||o>a||((o>i||isNaN(i))&&(i=o),(c<a||isNaN(a))&&(a=c),_>=0?(u=(e.min.z-m.z)*_,d=(e.max.z-m.z)*_):(u=(e.max.z-m.z)*_,d=(e.min.z-m.z)*_),i>d||u>a)||((u>i||i!==i)&&(i=u),(d<a||a!==a)&&(a=d),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,i,a,o){const c=this.origin,u=this.direction,d=u.x,h=u.y,v=u.z,_=e.x-c.x,m=e.y-c.y,g=e.z-c.z,w=t.x-c.x,E=t.y-c.y,S=t.z-c.z,y=i.x-c.x,b=i.y-c.y,U=i.z-c.z,C=Math.abs(d),D=Math.abs(h),T=Math.abs(v);let M,A,I,N,H,V,O,K,oe,se,B,z;if(C>=D&&C>=T?(I=d,V=_,oe=w,z=y,d>=0?(M=h,A=v,N=m,H=g,O=E,K=S,se=b,B=U):(M=v,A=h,N=g,H=m,O=S,K=E,se=U,B=b)):D>=T?(I=h,V=m,oe=E,z=b,h>=0?(M=v,A=d,N=g,H=_,O=S,K=w,se=U,B=y):(M=d,A=v,N=_,H=g,O=w,K=S,se=y,B=U)):(I=v,V=g,oe=S,z=U,v>=0?(M=d,A=h,N=_,H=m,O=w,K=E,se=y,B=b):(M=h,A=d,N=m,H=_,O=E,K=w,se=b,B=y)),I===0)return null;const q=M/I,X=A/I,k=1/I,ie=N-q*V,ye=H-X*V,re=O-q*oe,_e=K-X*oe,Me=se-q*z,Pe=B-X*z,xe=Me*_e-Pe*re,Be=ie*Pe-ye*Me,Et=re*ye-_e*ie;if(a){if(xe<0||Be<0||Et<0)return null}else if((xe<0||Be<0||Et<0)&&(xe>0||Be>0||Et>0))return null;const ot=xe+Be+Et;if(ot===0)return null;const Ct=k*(xe*V+Be*oe+Et*z);return(ot>0?Ct<0:Ct>0)?null:this.at(Ct/ot,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ki extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yg=new Kt,_s=new Uh,tc=new Pa,Sg=new ae,nc=new ae,ic=new ae,rc=new ae,Mg=new ae,wg=new ae,Eg=new ae,sc=new yt,ac=new yt,oc=new yt,Ed=new sn,lc=new sn,Tg=new ae,cc=new ae;class at extends Ln{constructor(e=new Yn,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=a.length;o<c;o++){const u=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const a=this.geometry,o=a.attributes[e],c=a.morphAttributes[e],u=a.morphTargetsRelative;i.fromBufferAttribute(o,t);const d=this.morphTargetInfluences;if(c&&d){lc.setScalar(0);for(let h=0,v=c.length;h<v;h++){const _=d[h];_!==0&&(Ed.fromBufferAttribute(c[h],t),u?lc.addScaledVector(Ed,_):lc.addScaledVector(Ed.sub(i),_))}i.add(lc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(o),_s.copy(e.ray).recast(e.near),!(tc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(tc,Sg)===null||_s.origin.distanceToSquared(Sg)>(e.far-e.near)**2))&&(yg.copy(o).invert(),_s.copy(e.ray).applyMatrix4(yg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let a;const o=this.geometry,c=this.material,u=o.index,d=o.attributes.position,h=o.attributes.uv,v=o.attributes.uv1,_=o.attributes.normal,m=o.groups,g=o.drawRange;if(u!==null)if(Array.isArray(c))for(let w=0,E=m.length;w<E;w++){const S=m[w],y=c[S.materialIndex],b=Math.max(S.start,g.start),U=Math.min(u.count,Math.min(S.start+S.count,g.start+g.count));for(let C=b,D=U;C<D;C+=3){const T=u.getX(C),M=u.getX(C+1),A=u.getX(C+2);a=uc(this,y,e,i,h,v,_,T,M,A),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const w=Math.max(0,g.start),E=Math.min(u.count,g.start+g.count);for(let S=w,y=E;S<y;S+=3){const b=u.getX(S),U=u.getX(S+1),C=u.getX(S+2);a=uc(this,c,e,i,h,v,_,b,U,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(c))for(let w=0,E=m.length;w<E;w++){const S=m[w],y=c[S.materialIndex],b=Math.max(S.start,g.start),U=Math.min(d.count,Math.min(S.start+S.count,g.start+g.count));for(let C=b,D=U;C<D;C+=3){const T=C,M=C+1,A=C+2;a=uc(this,y,e,i,h,v,_,T,M,A),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const w=Math.max(0,g.start),E=Math.min(d.count,g.start+g.count);for(let S=w,y=E;S<y;S+=3){const b=S,U=S+1,C=S+2;a=uc(this,c,e,i,h,v,_,b,U,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}}function bM(s,e,t,i,a,o,c,u){let d;if(e.side===qn?d=i.intersectTriangle(c,o,a,!0,u):d=i.intersectTriangle(a,o,c,e.side===Ms,u),d===null)return null;cc.copy(u),cc.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(cc);return h<t.near||h>t.far?null:{distance:h,point:cc.clone(),object:s}}function uc(s,e,t,i,a,o,c,u,d,h){s.getVertexAttribute("position",u,nc),s.getVertexAttribute("position",d,ic),s.getVertexAttribute("position",h,rc);const v=bM(s,e,t,i,nc,ic,rc,Tg);if(v){const _=new ae;Kr.getBarycoord(Tg,nc,ic,rc,_),a&&(s.getVertexAttribute("uv",u,sc),s.getVertexAttribute("uv",d,ac),s.getVertexAttribute("uv",h,oc),v.uv=new yt().addScaledVector(sc,_.x).addScaledVector(ac,_.y).addScaledVector(oc,_.z)),o&&(s.getVertexAttribute("uv1",u,sc),s.getVertexAttribute("uv1",d,ac),s.getVertexAttribute("uv1",h,oc),v.uv1=new yt().addScaledVector(sc,_.x).addScaledVector(ac,_.y).addScaledVector(oc,_.z)),c&&(s.getVertexAttribute("normal",u,Mg),s.getVertexAttribute("normal",d,wg),s.getVertexAttribute("normal",h,Eg),v.normal=new ae().addScaledVector(Mg,_.x).addScaledVector(wg,_.y).addScaledVector(Eg,_.z),v.normal.dot(i.direction)>0&&v.normal.multiplyScalar(-1));const m={a:u,b:d,c:h,normal:new ae,materialIndex:0};Kr.getNormal(nc,ic,rc,m.normal),v.face=m,v.barycoord=_}return v}class e_ extends Hn{constructor(e=null,t=1,i=1,a,o,c,u,d,h=hn,v=hn,_,m){super(null,c,u,d,h,v,a,o,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ag extends Jr{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ma=new Kt,bg=new Kt,fc=[],Rg=new Ps,RM=new Kt,Mo=new at,wo=new Pa;class CM extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ag(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,RM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Rg.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Rg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),wo.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=i.length+1,c=e*o+1;for(let u=0;u<i.length;u++)i[u]=a[c+u]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),e.ray.intersectsSphere(wo)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,ma),bg.multiplyMatrices(i,ma),Mo.matrixWorld=bg,Mo.raycast(e,fc);for(let c=0,u=fc.length;c<u;c++){const d=fc[c];d.instanceId=o,d.object=this,t.push(d)}fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ag(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new e_(new Float32Array(a*this.count),a,this.count,Ah,yi));const o=this.morphTexture.source.data.data;let c=0;for(let h=0;h<i.length;h++)c+=i[h];const u=this.geometry.morphTargetsRelative?1:1-c,d=a*e;return o[d]=u,o.set(i,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xs=new Pa,PM=new yt(.5,.5),dc=new ae;class Fo{constructor(e=new gr,t=new gr,i=new gr,a=new gr,o=new gr,c=new gr){this.planes=[e,t,i,a,o,c]}set(e,t,i,a,o,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(a),u[4].copy(o),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){const a=this.planes,o=e.elements,c=o[0],u=o[1],d=o[2],h=o[3],v=o[4],_=o[5],m=o[6],g=o[7],w=o[8],E=o[9],S=o[10],y=o[11],b=o[12],U=o[13],C=o[14],D=o[15];if(a[0].setComponents(h-c,g-v,y-w,D-b).normalize(),a[1].setComponents(h+c,g+v,y+w,D+b).normalize(),a[2].setComponents(h+u,g+_,y+E,D+U).normalize(),a[3].setComponents(h-u,g-_,y-E,D-U).normalize(),i)a[4].setComponents(d,m,S,C).normalize(),a[5].setComponents(h-d,g-m,y-S,D-C).normalize();else if(a[4].setComponents(h-d,g-m,y-S,D-C).normalize(),t===Oi)a[5].setComponents(h+d,g+m,y+S,D+C).normalize();else if(t===Uo)a[5].setComponents(d,m,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=PM.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(dc.x=a.normal.x>0?e.max.x:e.min.x,dc.y=a.normal.y>0?e.max.y:e.min.y,dc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cg=new Kt;class Fh{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){const o=t[a];Cg.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[a]===void 0&&(i[a]=new Fo),i[a].setFromProjectionMatrix(Cg,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Fo),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new Fh().copy(this)}}class t_ extends Ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kc=new ae,Bc=new ae,Pg=new Kt,Eo=new Uh,hc=new Pa,Td=new ae,Lg=new ae;class LM extends Ln{constructor(e=new Yn,t=new t_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,o=t.count;a<o;a++)kc.fromBufferAttribute(t,a-1),Bc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=kc.distanceTo(Bc);e.setAttribute("lineDistance",new Zt(i,1))}else _t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(a),hc.radius+=o,e.ray.intersectsSphere(hc)===!1)return;Pg.copy(a).invert(),Eo.copy(e.ray).applyMatrix4(Pg);const u=o/a.getMaxScaleOnAxis(),d=u*u,h=this.isLineSegments?2:1,v=i.index,m=i.attributes.position;if(v!==null){const g=Math.max(0,c.start),w=Math.min(v.count,c.start+c.count);for(let E=g,S=w-1;E<S;E+=h){const y=v.getX(E),b=v.getX(E+1),U=pc(this,e,Eo,d,y,b,E);U&&t.push(U)}if(this.isLineLoop){const E=v.getX(w-1),S=v.getX(g),y=pc(this,e,Eo,d,E,S,w-1);y&&t.push(y)}}else{const g=Math.max(0,c.start),w=Math.min(m.count,c.start+c.count);for(let E=g,S=w-1;E<S;E+=h){const y=pc(this,e,Eo,d,E,E+1,E);y&&t.push(y)}if(this.isLineLoop){const E=pc(this,e,Eo,d,w-1,g,w-1);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=a.length;o<c;o++){const u=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function pc(s,e,t,i,a,o,c){const u=s.geometry.attributes.position;if(kc.fromBufferAttribute(u,a),Bc.fromBufferAttribute(u,o),t.distanceSqToSegment(kc,Bc,Td,Lg)>i)return;Td.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Td);if(!(h<e.near||h>e.far))return{distance:h,point:Lg.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class n_ extends Hn{constructor(e=[],t=Qr,i,a,o,c,u,d,h,v){super(e,t,i,a,o,c,u,d,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nr extends Hn{constructor(e,t,i,a,o,c,u,d,h){super(e,t,i,a,o,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Aa extends Hn{constructor(e,t,i=er,a,o,c,u=hn,d=hn,h,v=Mr,_=1){if(v!==Mr&&v!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:_};super(m,a,o,c,u,d,v,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class i_ extends Aa{constructor(e,t=er,i=Qr,a,o,c=hn,u=hn,d,h=Mr){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,t,i,a,o,c,u,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class r_ extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pn extends Yn{constructor(e=1,t=1,i=1,a=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:o,depthSegments:c};const u=this;a=Math.floor(a),o=Math.floor(o),c=Math.floor(c);const d=[],h=[],v=[],_=[];let m=0,g=0;w("z","y","x",-1,-1,i,t,e,c,o,0),w("z","y","x",1,-1,i,t,-e,c,o,1),w("x","z","y",1,1,e,i,t,a,c,2),w("x","z","y",1,-1,e,i,-t,a,c,3),w("x","y","z",1,-1,e,t,i,a,o,4),w("x","y","z",-1,-1,e,t,-i,a,o,5),this.setIndex(d),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2));function w(E,S,y,b,U,C,D,T,M,A,I){const N=C/M,H=D/A,V=C/2,O=D/2,K=T/2,oe=M+1,se=A+1;let B=0,z=0;const q=new ae;for(let X=0;X<se;X++){const k=X*H-O;for(let ie=0;ie<oe;ie++){const ye=ie*N-V;q[E]=ye*b,q[S]=k*U,q[y]=K,h.push(q.x,q.y,q.z),q[E]=0,q[S]=0,q[y]=T>0?1:-1,v.push(q.x,q.y,q.z),_.push(ie/M),_.push(1-X/A),B+=1}}for(let X=0;X<A;X++)for(let k=0;k<M;k++){const ie=m+k+oe*X,ye=m+k+oe*(X+1),re=m+(k+1)+oe*(X+1),_e=m+(k+1)+oe*X;d.push(ie,ye,_e),d.push(ye,re,_e),z+=6}u.addGroup(g,z,I),g+=z,m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ba extends Yn{constructor(e=1,t=1,i=4,a=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:a,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),o=Math.max(1,Math.floor(o));const c=[],u=[],d=[],h=[],v=t/2,_=Math.PI/2*e,m=t,g=2*_+m,w=i*2+o,E=a+1,S=new ae,y=new ae;for(let b=0;b<=w;b++){let U=0,C=0,D=0,T=0;if(b<=i){const I=b/i,N=I*Math.PI/2;C=-v-e*Math.cos(N),D=e*Math.sin(N),T=-e*Math.cos(N),U=I*_}else if(b<=i+o){const I=(b-i)/o;C=-v+I*t,D=e,T=0,U=_+I*m}else{const I=(b-i-o)/i,N=I*Math.PI/2;C=v+e*Math.sin(N),D=e*Math.cos(N),T=e*Math.sin(N),U=_+m+I*_}const M=Math.max(0,Math.min(1,U/g));let A=0;b===0?A=-.5/a:b===w&&(A=.5/a);for(let I=0;I<=a;I++){const N=I/a,H=N*Math.PI*2,V=Math.sin(H),O=Math.cos(H);y.x=-D*O,y.y=C,y.z=D*V,u.push(y.x,y.y,y.z),S.set(-D*O,T,D*V),S.normalize(),d.push(S.x,S.y,S.z),h.push(N+A,M)}if(b>0){const I=(b-1)*E;for(let N=0;N<a;N++){const H=I+N,V=I+N+1,O=b*E+N,K=b*E+N+1;c.push(H,V,O),c.push(V,K,O)}}}this.setIndex(c),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ys extends Yn{constructor(e=1,t=1,i=1,a=32,o=1,c=!1,u=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:d};const h=this;a=Math.floor(a),o=Math.floor(o);const v=[],_=[],m=[],g=[];let w=0;const E=[],S=i/2;let y=0;b(),c===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(m,3)),this.setAttribute("uv",new Zt(g,2));function b(){const C=new ae,D=new ae;let T=0;const M=(t-e)/i;for(let A=0;A<=o;A++){const I=[],N=A/o,H=N*(t-e)+e;for(let V=0;V<=a;V++){const O=V/a,K=O*d+u,oe=Math.sin(K),se=Math.cos(K);D.x=H*oe,D.y=-N*i+S,D.z=H*se,_.push(D.x,D.y,D.z),C.set(oe,M,se).normalize(),m.push(C.x,C.y,C.z),g.push(O,1-N),I.push(w++)}E.push(I)}for(let A=0;A<a;A++)for(let I=0;I<o;I++){const N=E[I][A],H=E[I+1][A],V=E[I+1][A+1],O=E[I][A+1];(e>0||I!==0)&&(v.push(N,H,O),T+=3),(t>0||I!==o-1)&&(v.push(H,V,O),T+=3)}h.addGroup(y,T,0),y+=T}function U(C){const D=w,T=new yt,M=new ae;let A=0;const I=C===!0?e:t,N=C===!0?1:-1;for(let V=1;V<=a;V++)_.push(0,S*N,0),m.push(0,N,0),g.push(.5,.5),w++;const H=w;for(let V=0;V<=a;V++){const K=V/a*d+u,oe=Math.cos(K),se=Math.sin(K);M.x=I*se,M.y=S*N,M.z=I*oe,_.push(M.x,M.y,M.z),m.push(0,N,0),T.x=oe*.5+.5,T.y=se*.5*N+.5,g.push(T.x,T.y),w++}for(let V=0;V<a;V++){const O=D+V,K=H+V;C===!0?v.push(K,K+1,O):v.push(K+1,K,O),A+=3}h.addGroup(y,A,C===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oh extends ys{constructor(e=1,t=1,i=32,a=1,o=!1,c=0,u=Math.PI*2){super(0,e,t,i,a,o,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:u}}static fromJSON(e){return new Oh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kh extends Yn{constructor(e=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=Nt(a,0,Math.PI*2);const o=[],c=[],u=[],d=[],h=[],v=1/t,_=new ae,m=new yt,g=new ae,w=new ae,E=new ae;let S=0,y=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:S=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,g.x=y*1,g.y=-S,g.z=y*0,E.copy(g),g.normalize(),d.push(g.x,g.y,g.z);break;case e.length-1:E.normalize(),d.push(E.x,E.y,E.z);break;default:S=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,g.x=y*1,g.y=-S,g.z=y*0,w.copy(g),g.x+=E.x,g.y+=E.y,g.z+=E.z,g.normalize(),d.push(g.x,g.y,g.z),E.copy(w)}for(let b=0;b<=t;b++){const U=i+b*v*a,C=Math.sin(U),D=Math.cos(U);for(let T=0;T<=e.length-1;T++){_.x=e[T].x*C,_.y=e[T].y,_.z=e[T].x*D,c.push(_.x,_.y,_.z),m.x=b/t,m.y=T/(e.length-1),u.push(m.x,m.y);const M=d[3*T+0]*C,A=d[3*T+1],I=d[3*T+0]*D;h.push(M,A,I)}}for(let b=0;b<t;b++)for(let U=0;U<e.length-1;U++){const C=U+b*e.length,D=C,T=C+e.length,M=C+e.length+1,A=C+1;o.push(D,T,A),o.push(M,A,T)}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2)),this.setAttribute("normal",new Zt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.points,e.segments,e.phiStart,e.phiLength)}}class Di extends Yn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const o=e/2,c=t/2,u=Math.floor(i),d=Math.floor(a),h=u+1,v=d+1,_=e/u,m=t/d,g=[],w=[],E=[],S=[];for(let y=0;y<v;y++){const b=y*m-c;for(let U=0;U<h;U++){const C=U*_-o;w.push(C,-b,0),E.push(0,0,1),S.push(U/u),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let b=0;b<u;b++){const U=b+h*y,C=b+h*(y+1),D=b+1+h*(y+1),T=b+1+h*y;g.push(U,C,T),g.push(C,D,T)}this.setIndex(g),this.setAttribute("position",new Zt(w,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bh extends Yn{constructor(e=.5,t=1,i=32,a=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:o,thetaLength:c},i=Math.max(3,i),a=Math.max(1,a);const u=[],d=[],h=[],v=[];let _=e;const m=(t-e)/a,g=new ae,w=new yt;for(let E=0;E<=a;E++){for(let S=0;S<=i;S++){const y=o+S/i*c;g.x=_*Math.cos(y),g.y=_*Math.sin(y),d.push(g.x,g.y,g.z),h.push(0,0,1),w.x=(g.x/t+1)/2,w.y=(g.y/t+1)/2,v.push(w.x,w.y)}_+=m}for(let E=0;E<a;E++){const S=E*(i+1);for(let y=0;y<i;y++){const b=y+S,U=b,C=b+i+1,D=b+i+2,T=b+1;u.push(U,C,T),u.push(C,D,T)}}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends Yn{constructor(e=1,t=32,i=16,a=0,o=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:o,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+u,Math.PI);let h=0;const v=[],_=new ae,m=new ae,g=[],w=[],E=[],S=[];for(let y=0;y<=i;y++){const b=[],U=y/i,C=c+U*u,D=e*Math.cos(C),T=Math.sqrt(e*e-D*D);let M=0;y===0&&c===0?M=.5/t:y===i&&d===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const I=A/t,N=a+I*o;_.x=-T*Math.cos(N),_.y=D,_.z=T*Math.sin(N),w.push(_.x,_.y,_.z),m.copy(_).normalize(),E.push(m.x,m.y,m.z),S.push(I+M,1-U),b.push(h++)}v.push(b)}for(let y=0;y<i;y++)for(let b=0;b<t;b++){const U=v[y][b+1],C=v[y][b],D=v[y+1][b],T=v[y+1][b+1];(y!==0||c>0)&&g.push(U,C,T),(y!==i-1||d<Math.PI)&&g.push(C,D,T)}this.setIndex(g),this.setAttribute("position",new Zt(w,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zh extends Yn{constructor(e=1,t=.4,i=12,a=48,o=Math.PI*2,c=0,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:o,thetaStart:c,thetaLength:u},i=Math.floor(i),a=Math.floor(a);const d=[],h=[],v=[],_=[],m=new ae,g=new ae,w=new ae;for(let E=0;E<=i;E++){const S=c+E/i*u;for(let y=0;y<=a;y++){const b=y/a*o;g.x=(e+t*Math.cos(S))*Math.cos(b),g.y=(e+t*Math.cos(S))*Math.sin(b),g.z=t*Math.sin(S),h.push(g.x,g.y,g.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),w.subVectors(g,m).normalize(),v.push(w.x,w.y,w.z),_.push(y/a),_.push(E/i)}}for(let E=1;E<=i;E++)for(let S=1;S<=a;S++){const y=(a+1)*E+S-1,b=(a+1)*(E-1)+S-1,U=(a+1)*(E-1)+S,C=(a+1)*E+S;d.push(y,b,C),d.push(b,U,C)}this.setIndex(d),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ra(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const a=s[t][i];if(Ng(a))a.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Ng(a[0])){const o=[];for(let c=0,u=a.length;c<u;c++)o[c]=a[c].clone();e[t][i]=o}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Wn(s){const e={};for(let t=0;t<s.length;t++){const i=Ra(s[t]);for(const a in i)e[a]=i[a]}return e}function Ng(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function NM(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function s_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const IM={clone:Ra,merge:Wn};var DM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DM,this.fragmentShader=UM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=NM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(a.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new ae().fromArray(a.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(a.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class FM extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qt extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class OM extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kM extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class BM extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gc extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zM extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ad=new Kt,Ig=new ae,Dg=new ae;class Hh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Dg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ad,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,c=a?a.z/o.x:1,u=a?a.w/o.y:1,d=a?a.x/o.x:0,h=a?a.y/o.y:0;e.coordinateSystem===Uo||e.reversedDepth?t.set(.5*c,0,0,.5*c+d,0,.5*u,0,.5*u+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+d,0,.5*u,0,.5*u+h,0,0,.5,.5,0,0,0,1),t.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mc=new ae,gc=new es,$i=new ae;class a_ extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(mc,gc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,$i.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}}const $r=new ae,Ug=new yt,Fg=new yt;class ui extends a_{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($r.x,$r.y).multiplyScalar(-e/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($r.x,$r.y).multiplyScalar(-e/$r.z)}getViewSize(e,t){return this.getViewBounds(e,Ug,Fg),t.subVectors(Fg,Ug)}setViewOffset(e,t,i,a,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,o=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;o+=c.offsetX*a/d,t-=c.offsetY*i/h,a*=c.width/d,i*=c.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class HM extends Hh{constructor(){super(new ui(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ta*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||a!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=a,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Og extends Gc{constructor(e,t,i=0,a=Math.PI/3,o=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=i,this.angle=a,this.penumbra=o,this.decay=c,this.map=null,this.shadow=new HM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class GM extends Hh{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class mh extends Gc{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new GM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class o_ extends a_{constructor(e=-1,t=1,i=1,a=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let o=i-e,c=i+e,u=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,c=o+h*this.view.width,u-=v*this.view.offsetY,d=u-v*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class VM extends Hh{constructor(){super(new o_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class WM extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new VM}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ga=-90,va=1;class Gh extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ui(ga,va,e,t);a.layers=this.layers,this.add(a);const o=new ui(ga,va,e,t);o.layers=this.layers,this.add(o);const c=new ui(ga,va,e,t);c.layers=this.layers,this.add(c);const u=new ui(ga,va,e,t);u.layers=this.layers,this.add(u);const d=new ui(ga,va,e,t);d.layers=this.layers,this.add(d);const h=new ui(ga,va,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,o,c,u,d]=t;for(const h of t)this.remove(h);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,c,u,d,h,v]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,2,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,3,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(_,m,g),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}}class XM extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const kg=new Kt;class qM{constructor(e,t,i=0,a=1/0){this.ray=new Uh(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Ih,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kg),this}intersectObject(e,t=!0,i=[]){return gh(e,this,i,t),i.sort(Bg),i}intersectObjects(e,t=!0,i=[]){for(let a=0,o=e.length;a<o;a++)gh(e[a],this,i,t);return i.sort(Bg),i}}function Bg(s,e){return s.distance-e.distance}function gh(s,e,t,i){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){const o=s.children;for(let c=0,u=o.length;c<u;c++)gh(o[c],e,t,!0)}}function zg(s,e,t,i){const a=YM(i);switch(t){case Hv:return s*e;case Ah:return s*e/a.components*a.byteLength;case bh:return s*e/a.components*a.byteLength;case Ts:return s*e*2/a.components*a.byteLength;case Rh:return s*e*2/a.components*a.byteLength;case Gv:return s*e*3/a.components*a.byteLength;case Ji:return s*e*4/a.components*a.byteLength;case Ch:return s*e*4/a.components*a.byteLength;case wc:case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zd:case Gd:return Math.max(s,16)*Math.max(e,8)/4;case Bd:case Hd:return Math.max(s,8)*Math.max(e,8)/2;case Vd:case Wd:case qd:case Yd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xd:case Lc:case $d:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ch:case uh:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dh:case hh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Nc:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YM(s){switch(s){case fi:case Ov:return{byteLength:1,components:1};case Do:case kv:case tr:return{byteLength:2,components:1};case Eh:case Th:return{byteLength:2,components:4};case er:case wh:case yi:return{byteLength:4,components:1};case Bv:case zv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l_(){let s=null,e=!1,t=null,i=null;function a(o,c){i=s.requestAnimationFrame(a),t(o,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(a),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function $M(s){const e=new WeakMap;function t(d,h){const v=d.array,_=d.usage,m=v.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,v,_),d.onUploadCallback();let w;if(v instanceof Float32Array)w=s.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)w=s.HALF_FLOAT;else if(v instanceof Uint16Array)w=s.UNSIGNED_SHORT;else if(v instanceof Int16Array)w=s.SHORT;else if(v instanceof Uint32Array)w=s.UNSIGNED_INT;else if(v instanceof Int32Array)w=s.INT;else if(v instanceof Int8Array)w=s.BYTE;else if(v instanceof Uint8Array)w=s.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)w=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:g,type:w,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:m}}function i(d,h,v){const _=h.array,m=h.updateRanges;if(s.bindBuffer(v,d),m.length===0)s.bufferSubData(v,0,_);else{m.sort(a);let g=0;for(let w=1;w<m.length;w++){const E=m[g],S=m[w];S.start<=E.start+E.count+1?E.count=Math.max(E.count,S.start+S.count-E.start):(++g,m[g]=S)}m.length=g+1;for(let w=0,E=m.length;w<E;w++){const S=m[w];s.bufferSubData(v,S.start*_.BYTES_PER_ELEMENT,_,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d,h){return d.start-h.start}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=e.get(d);if(v===void 0)e.set(d,t(d,h));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(v.buffer,d,h),v.version=d.version}}return{get:o,remove:c,update:u}}var jM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KM=`#ifdef USE_ALPHAHASH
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
#endif`,ZM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z1=`#ifdef USE_ANISOTROPY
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,q1=`uniform sampler2D dfgLUT;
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
}`,Y1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ew=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rw=`#if defined( USE_POINTS_UV )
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
#endif`,sw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ow=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lw=`#if defined( USE_MORPHCOLORS )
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
#endif`,cw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uw=`#ifdef USE_MORPHTARGETS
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
#endif`,fw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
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
#endif`,_w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ww=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ew=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iw=`float getShadowMask() {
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
}`,Dw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uw=`#ifdef USE_SKINNING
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
#endif`,Fw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ow=`#ifdef USE_SKINNING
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
#endif`,kw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gw=`#ifdef USE_TRANSMISSION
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
#endif`,Vw=`#ifdef USE_TRANSMISSION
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $w=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jw=`uniform sampler2D t2D;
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
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`uniform float backgroundBlurriness;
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
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`#include <common>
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
}`,tE=`#if DEPTH_PACKING == 3200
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
}`,nE=`#define DISTANCE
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
}`,iE=`#define DISTANCE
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`uniform float scale;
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,cE=`uniform vec3 diffuse;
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
}`,uE=`#define LAMBERT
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
}`,fE=`#define LAMBERT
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
}`,dE=`#define MATCAP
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
}`,hE=`#define MATCAP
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
}`,pE=`#define NORMAL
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
}`,mE=`#define NORMAL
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
}`,gE=`#define PHONG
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
}`,vE=`#define PHONG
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
}`,_E=`#define STANDARD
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
}`,xE=`#define STANDARD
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
}`,yE=`#define TOON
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
}`,SE=`#define TOON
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
}`,ME=`uniform float size;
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
}`,wE=`uniform vec3 diffuse;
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
}`,EE=`#include <common>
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
}`,TE=`uniform vec3 color;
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
}`,AE=`uniform float rotation;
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
}`,bE=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:jM,alphahash_pars_fragment:KM,alphamap_fragment:ZM,alphamap_pars_fragment:JM,alphatest_fragment:QM,alphatest_pars_fragment:e1,aomap_fragment:t1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:r1,begin_vertex:s1,beginnormal_vertex:a1,bsdfs:o1,iridescence_fragment:l1,bumpmap_pars_fragment:c1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:h1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:v1,common:_1,defaultnormal_vertex:x1,displacementmap_pars_vertex:y1,displacementmap_vertex:S1,emissivemap_fragment:M1,emissivemap_pars_fragment:w1,colorspace_fragment:E1,colorspace_pars_fragment:T1,envmap_fragment:A1,envmap_common_pars_fragment:b1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:z1,envmap_vertex:P1,fog_vertex:L1,fog_pars_vertex:N1,fog_fragment:I1,fog_pars_fragment:D1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:k1,lights_pars_begin:B1,lights_toon_fragment:H1,lights_toon_pars_fragment:G1,lights_phong_fragment:V1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:Y1,lights_fragment_maps:$1,lights_fragment_end:j1,lightprobes_pars_fragment:K1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:ew,map_fragment:tw,map_pars_fragment:nw,map_particle_fragment:iw,map_particle_pars_fragment:rw,metalnessmap_fragment:sw,metalnessmap_pars_fragment:aw,morphinstance_vertex:ow,morphcolor_vertex:lw,morphnormal_vertex:cw,morphtarget_pars_vertex:uw,morphtarget_vertex:fw,normal_fragment_begin:dw,normal_fragment_maps:hw,normal_pars_fragment:pw,normal_pars_vertex:mw,normal_vertex:gw,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:_w,clearcoat_normal_fragment_maps:xw,clearcoat_pars_fragment:yw,iridescence_pars_fragment:Sw,opaque_fragment:Mw,packing:ww,premultiplied_alpha_fragment:Ew,project_vertex:Tw,dithering_fragment:Aw,dithering_pars_fragment:bw,roughnessmap_fragment:Rw,roughnessmap_pars_fragment:Cw,shadowmap_pars_fragment:Pw,shadowmap_pars_vertex:Lw,shadowmap_vertex:Nw,shadowmask_pars_fragment:Iw,skinbase_vertex:Dw,skinning_pars_vertex:Uw,skinning_vertex:Fw,skinnormal_vertex:Ow,specularmap_fragment:kw,specularmap_pars_fragment:Bw,tonemapping_fragment:zw,tonemapping_pars_fragment:Hw,transmission_fragment:Gw,transmission_pars_fragment:Vw,uv_pars_fragment:Ww,uv_pars_vertex:Xw,uv_vertex:qw,worldpos_vertex:Yw,background_vert:$w,background_frag:jw,backgroundCube_vert:Kw,backgroundCube_frag:Zw,cube_vert:Jw,cube_frag:Qw,depth_vert:eE,depth_frag:tE,distance_vert:nE,distance_frag:iE,equirect_vert:rE,equirect_frag:sE,linedashed_vert:aE,linedashed_frag:oE,meshbasic_vert:lE,meshbasic_frag:cE,meshlambert_vert:uE,meshlambert_frag:fE,meshmatcap_vert:dE,meshmatcap_frag:hE,meshnormal_vert:pE,meshnormal_frag:mE,meshphong_vert:gE,meshphong_frag:vE,meshphysical_vert:_E,meshphysical_frag:xE,meshtoon_vert:yE,meshtoon_frag:SE,points_vert:ME,points_frag:wE,shadow_vert:EE,shadow_frag:TE,sprite_vert:AE,sprite_frag:bE};class Vh extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new n_(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Pn(5,5,5),o=new As({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:ya});o.uniforms.tEquirect.value=t;const c=new at(a,o),u=t.minFilter;return t.minFilter===wa&&(t.minFilter=ni),new Gh(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,a);e.setRenderTarget(o)}}class c_{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gh(1,10,null),this._boxMesh=new at(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Qr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const a=this._boxMesh,o=this._cubeCamera;a.material=i,o.renderTarget=e,o.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),o.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function zc(s,e,t){return new Vh(s,{minFilter:wa,generateMipmaps:e,type:tr,colorSpace:Dc,depthBuffer:t})}function La(s,e,t){return new As({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:qn,blending:ya,depthTest:!1,depthWrite:!1})}function Hg(s){return La(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(s){return La(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const RE=256,Vg=256,CE=512;class PE{constructor(e){this._cubeMapGenerator=new c_(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const a=t*9-1,o=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,c=Math.min(Math.max(Oc(6/o),16),RE),u=Math.min(2*c,Vg),d=2/u,h=2/c,v=Math.max(Math.sqrt(Math.max(o*o-h*h/3-d*d/6,0)),.25*h);i!==null&&i.width!==c&&(i.dispose(),i=null),i===null&&(i=zc(c,!1,!1),i.texture.minFilter=ni);const _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=LE());const m=this._blurMaterial.uniforms;return m.envMap.value=_.texture,m.falloff.value=-.5/(v*v),m.level.value=Math.log2(_.width/u),m.sourceSize.value=u,m.radius.value=c>16?Math.ceil(4*v/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,a=e.mapping===Qr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(Oc(a),Vg),CE);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zc(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function LE(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const qe={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Wn([qe.points,qe.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Wn([qe.common,qe.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Wn([qe.sprite,qe.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Wn([qe.common,qe.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Wn([qe.lights,qe.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};const vc={r:0,b:0,g:0},NE=new Kt,u_=new wt;u_.set(-1,0,0,0,1,0,0,0,1);function IE(s,e,t,i,a,o){const c=new Pt(0);let u=a===!0?0:1,d,h,v=null,_=0,m=null,g=new WeakMap,w=null;function E(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){const M=T.mapping;(M===Qr||M===ws||M===Sc||M===Mc)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=S(D):T=e.get(T)}return T}function S(D){const T=D.background;let M=g.get(D);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},g.set(D,M));const A=D.backgroundBlurriness;if(M.texture!==T||M.version!==T.pmremVersion||M.blurriness!==A){const I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;w===null&&(w=new PE(s)),M.renderTarget=w.fromTexture(T,A,M.renderTarget),M.texture!==T&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),T.addEventListener("dispose",M.onTextureDispose),M.texture=T),M.version=T.pmremVersion,M.blurriness=A}return M.renderTarget.texture}function y(D){let T=!1;const M=E(D);M===null?U(c,u):M&&M.isColor&&(U(M,1),T=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(D,T){const M=E(T);M&&M.isCubeTexture?(h===void 0&&(h=new at(new Pn(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:Ra(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(NE.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(u_),h.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Yt,(v!==M||_!==M.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,v=M,_=M.version,m=s.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new at(new Di(2,2),new As({name:"BackgroundMaterial",uniforms:Ra(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(v!==M||_!==M.version||m!==s.toneMapping)&&(d.material.needsUpdate=!0,v=M,_=M.version,m=s.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null))}function U(D,T){D.getRGB(vc,s_(s)),t.buffers.color.setClear(vc.r,vc.g,vc.b,T,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),g=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return c},setClearColor:function(D,T=1){c.set(D),u=T,U(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(D){u=D,U(c,u)},render:y,addToRenderList:b,dispose:C}}function DE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},a=m(null);let o=a,c=!1;function u(H,V,O,K,oe){let se=!1;const B=_(H,K,O,V);o!==B&&(o=B,h(o.object)),se=g(H,K,O,oe),se&&w(H,K,O,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(se||c)&&(c=!1,C(H,V,O,K),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function d(){return s.createVertexArray()}function h(H){return s.bindVertexArray(H)}function v(H){return s.deleteVertexArray(H)}function _(H,V,O,K){const oe=K.wireframe===!0;let se=i[V.id];se===void 0&&(se={},i[V.id]=se);const B=H.isInstancedMesh===!0?H.id:0;let z=se[B];z===void 0&&(z={},se[B]=z);let q=z[O.id];q===void 0&&(q={},z[O.id]=q);let X=q[oe];return X===void 0&&(X=m(d()),q[oe]=X),X}function m(H){const V=[],O=[],K=[];for(let oe=0;oe<t;oe++)V[oe]=0,O[oe]=0,K[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:K,object:H,attributes:{},index:null}}function g(H,V,O,K){const oe=o.attributes,se=V.attributes;let B=0;const z=O.getAttributes();for(const q in z)if(z[q].location>=0){const k=oe[q];let ie=se[q];if(ie===void 0&&(q==="instanceMatrix"&&H.instanceMatrix&&(ie=H.instanceMatrix),q==="instanceColor"&&H.instanceColor&&(ie=H.instanceColor)),k===void 0||k.attribute!==ie||ie&&k.data!==ie.data)return!0;B++}return o.attributesNum!==B||o.index!==K}function w(H,V,O,K){const oe={},se=V.attributes;let B=0;const z=O.getAttributes();for(const q in z)if(z[q].location>=0){let k=se[q];k===void 0&&(q==="instanceMatrix"&&H.instanceMatrix&&(k=H.instanceMatrix),q==="instanceColor"&&H.instanceColor&&(k=H.instanceColor));const ie={};ie.attribute=k,k&&k.data&&(ie.data=k.data),oe[q]=ie,B++}o.attributes=oe,o.attributesNum=B,o.index=K}function E(){const H=o.newAttributes;for(let V=0,O=H.length;V<O;V++)H[V]=0}function S(H){y(H,0)}function y(H,V){const O=o.newAttributes,K=o.enabledAttributes,oe=o.attributeDivisors;O[H]=1,K[H]===0&&(s.enableVertexAttribArray(H),K[H]=1),oe[H]!==V&&(s.vertexAttribDivisor(H,V),oe[H]=V)}function b(){const H=o.newAttributes,V=o.enabledAttributes;for(let O=0,K=V.length;O<K;O++)V[O]!==H[O]&&(s.disableVertexAttribArray(O),V[O]=0)}function U(H,V,O,K,oe,se,B){B===!0?s.vertexAttribIPointer(H,V,O,oe,se):s.vertexAttribPointer(H,V,O,K,oe,se)}function C(H,V,O,K){E();const oe=K.attributes,se=O.getAttributes(),B=V.defaultAttributeValues;for(const z in se){const q=se[z];if(q.location>=0){let X=oe[z];if(X===void 0&&(z==="instanceMatrix"&&H.instanceMatrix&&(X=H.instanceMatrix),z==="instanceColor"&&H.instanceColor&&(X=H.instanceColor)),X!==void 0){const k=X.normalized,ie=X.itemSize,ye=e.get(X);if(ye===void 0)continue;const re=ye.buffer,_e=ye.type,Me=ye.bytesPerElement,Pe=_e===s.INT||_e===s.UNSIGNED_INT||X.gpuType===wh;if(X.isInterleavedBufferAttribute){const xe=X.data,Be=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Et=X.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)y(q.location+ot,xe.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ot=0;ot<q.locationSize;ot++)S(q.location+ot);s.bindBuffer(s.ARRAY_BUFFER,re);for(let ot=0;ot<q.locationSize;ot++)U(q.location+ot,ie/q.locationSize,_e,k,Be*Me,(Et+ie/q.locationSize*ot)*Me,Pe)}else{if(X.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)y(q.location+xe,X.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe);s.bindBuffer(s.ARRAY_BUFFER,re);for(let xe=0;xe<q.locationSize;xe++)U(q.location+xe,ie/q.locationSize,_e,k,ie*Me,ie/q.locationSize*xe*Me,Pe)}}else if(B!==void 0){const k=B[z];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(q.location,k);break;case 3:s.vertexAttrib3fv(q.location,k);break;case 4:s.vertexAttrib4fv(q.location,k);break;default:s.vertexAttrib1fv(q.location,k)}}}}b()}function D(){I();for(const H in i){const V=i[H];for(const O in V){const K=V[O];for(const oe in K){const se=K[oe];for(const B in se)v(se[B].object),delete se[B];delete K[oe]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;const V=i[H.id];for(const O in V){const K=V[O];for(const oe in K){const se=K[oe];for(const B in se)v(se[B].object),delete se[B];delete K[oe]}}delete i[H.id]}function M(H){for(const V in i){const O=i[V];for(const K in O){const oe=O[K];if(oe[H.id]===void 0)continue;const se=oe[H.id];for(const B in se)v(se[B].object),delete se[B];delete oe[H.id]}}}function A(H){for(const V in i){const O=i[V],K=H.isInstancedMesh===!0?H.id:0,oe=O[K];if(oe!==void 0){for(const se in oe){const B=oe[se];for(const z in B)v(B[z].object),delete B[z];delete oe[se]}delete O[K],Object.keys(O).length===0&&delete i[V]}}}function I(){N(),c=!0,o!==a&&(o=a,h(o.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:I,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:E,enableAttribute:S,disableUnusedAttributes:b}}function UE(s,e,t){let i;function a(d){i=d}function o(d,h){s.drawArrays(i,d,h),t.update(h,i,1)}function c(d,h,v){v!==0&&(s.drawArraysInstanced(i,d,h,v),t.update(h,i,v))}function u(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,v);let m=0;for(let g=0;g<v;g++)m+=h[g];t.update(m,i,1)}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function FE(s,e,t,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(M){return!(M!==Ji&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(M){const A=M===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==fi&&M!==yi&&!A&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const v=d(h);v!==h&&(_t("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:b,maxVaryings:U,maxFragmentUniforms:C,maxSamples:D,samples:T}}function OE(s){const e=this;let t=null,i=0,a=!1,o=!1;const c=new gr,u=new wt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){const g=_.length!==0||m||i!==0||a;return a=m,i=_.length,g},this.beginShadows=function(){o=!0,v(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,m){t=v(_,m,0)},this.setState=function(_,m,g){const w=_.clippingPlanes,E=_.clipIntersection,S=_.clipShadows,y=s.get(_);if(!a||w===null||w.length===0||o&&!S)o?v(null):h();else{const b=o?0:i,U=b*4;let C=y.clippingState||null;d.value=C,C=v(w,m,U,g);for(let D=0;D!==U;++D)C[D]=t[D];y.clippingState=C,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function v(_,m,g,w){const E=_!==null?_.length:0;let S=null;if(E!==0){if(S=d.value,w!==!0||S===null){const y=g+E*4,b=m.matrixWorldInverse;u.getNormalMatrix(b),(S===null||S.length<y)&&(S=new Float32Array(y));for(let U=0,C=g;U!==E;++U,C+=4)c.copy(_[U]).applyMatrix4(b,u),c.normal.toArray(S,C),S[C+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}const Wg=256,kE=3,BE=20,f_=256,d_=16,zE=3,HE=new ae,GE=new Pt;class Oo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new c_(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,o={}){const{size:c=256,position:u=HE}=o,d=this._renderer;this._setSize(c);const h=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const _=d.autoClear,m=d.autoClearColor,g=d.autoClearDepth,w=d.autoClearStencil,E=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,E===null&&(e.background=d.getClearColor(GE));const S=new Gh(i,a,v);return S.position.copy(u),S.update(d,e),d.autoClear=_,d.autoClearColor=m,d.autoClearDepth=g,d.autoClearStencil=w,e.background=E,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wg,Oc(e))}_fromTexture(e,t){e.mapping===Qr||e.mapping===ws?this._setSize(e.image.length===0?Wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=zc(e,!1,!1),i=Math.log2(e)-kE;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VE(),this._integrationMaterial=WE());const t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/d_);for(let c=0;c<=i;c++){const u=Oo.lodToRoughness(c,i);if(c>i-zE)o.roughness.value=u,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const d=u>0?Math.log2(t)+.5*Math.log2(6/(f_*Math.pow(u,4)))+.5:0;a.roughness.value=u,a.lodBias.value=d,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XE());const i=this._blurMaterial,a=i.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,i)}}function VE(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function WE(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`)}function XE(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BE}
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
	`)}function qE(s){let e=new WeakMap,t=new WeakMap,i=null;function a(m,g=!1){return m==null?null:g?c(m):o(m)}function o(m){if(m&&m.isTexture){const g=m.mapping;if(g===Sc||g===Mc)if(e.has(m)){const w=e.get(m).texture;return u(w,m.mapping)}else{const w=m.image;if(w&&w.height>0){const E=new Vh(w.height);return E.fromEquirectangularTexture(s,m),e.set(m,E),m.addEventListener("dispose",h),u(E.texture,m.mapping)}else return null}}return m}function c(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const g=m.mapping,w=g===Sc||g===Mc,E=g===Qr||g===ws;if(w||E){let S=t.get(m);const y=S!==void 0?S.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new Oo(s)),S=w?i.fromEquirectangular(m,S):i.fromCubemap(m,S),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),S.texture;if(S!==void 0)return S.texture;{const b=m.image;return w&&b&&b.height>0||E&&b&&d(b)?(i===null&&(i=new Oo(s)),S=w?i.fromEquirectangular(m):i.fromCubemap(m),S.texture.pmremVersion=m.pmremVersion,t.set(m,S),m.addEventListener("dispose",v),S.texture):null}}}return m}function u(m,g){return g===Sc?m.mapping=Qr:g===Mc&&(m.mapping=ws),m}function d(m){let g=0;const w=6;for(let E=0;E<w;E++)m[E]!==void 0&&g++;return g===w}function h(m){const g=m.target;g.removeEventListener("dispose",h);const w=e.get(g);w!==void 0&&(e.delete(g),w.dispose())}function v(m){const g=m.target;g.removeEventListener("dispose",v);const w=t.get(g);w!==void 0&&(t.delete(g),w.dispose())}function _(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:_}}function YE(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=s.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&xr("WebGLRenderer: "+i+" extension not supported."),a}}}function $E(s,e,t,i){const a={},o=new WeakMap,c=new FinalizationRegistry(w=>delete a[w]);function u(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(const S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",u),delete a[w.id],c.unregister(w);const E=o.get(w);E&&(e.remove(E),o.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function h(w,E){return a[E.id]!==void 0||(E.addEventListener("dispose",u),a[E.id]=new WeakRef(E),c.register(E,E.id,E),t.memory.geometries++),E}function v(w){const E=w.attributes;for(const S in E)e.update(E[S],s.ARRAY_BUFFER)}function _(w){const E=w.index,S=w.attributes.position;let y=0;if(S===void 0)return;const b=E!==null?E.count:S.count-1,U=S.count>=65535?Qv:Jv,C=new U(Math.ceil(b/3)*6,1),D=C.array;if(E!==null){const M=E.array;y=E.version;for(let A=0,I=0;A<b;A+=3){const N=M[A+0],H=M[A+1],V=M[A+2];D[I++]=N,D[I++]=H,D[I++]=H,D[I++]=V,D[I++]=V,D[I++]=N}}else{y=S.version;for(let M=0,A=0;M<b;M+=3){const I=M+0,N=M+1,H=M+2;D[A++]=I,D[A++]=N,D[A++]=N,D[A++]=H,D[A++]=H,D[A++]=I}}C.version=y;const T=o.get(w);T&&e.remove(T),o.set(w,C)}function m(w){const E=o.get(w);if(E){const S=w.index;S!==null&&E.version<S.version&&_(w)}else _(w);return o.get(w)}function g(){for(const w in a){const E=a[w].deref();E!==void 0&&d(E)}}return{get:h,update:v,getWireframeAttribute:m,dispose:g}}function jE(s,e,t){let i;function a(_){i=_}let o,c;function u(_){o=_.type,c=_.bytesPerElement}function d(_,m){s.drawElements(i,m,o,_*c),t.update(m,i,1)}function h(_,m,g){g!==0&&(s.drawElementsInstanced(i,m,o,_*c,g),t.update(m,i,g))}function v(_,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,_,0,g);let E=0;for(let S=0;S<g;S++)E+=m[S];t.update(E,i,1)}this.setMode=a,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=v}function KE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,u){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=u*(o/3);break;case s.LINES:t.lines+=u*(o/2);break;case s.LINE_STRIP:t.lines+=u*(o-1);break;case s.LINE_LOOP:t.lines+=u*o;break;case s.POINTS:t.points+=u*o;break;default:Gt("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function ZE(s,e,t){const i=new WeakMap,a=new sn;function o(c,u,d){const h=c.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=v!==void 0?v.length:0;let m=i.get(u);if(m===void 0||m.count!==_){let N=function(){A.dispose(),i.delete(u),u.removeEventListener("dispose",N)};var g=N;m!==void 0&&m.texture.dispose();const w=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],U=u.morphAttributes.color||[];let C=0;w===!0&&(C=1),E===!0&&(C=2),S===!0&&(C=3);let D=u.attributes.position.count*C,T=1;D>e.maxTextureSize&&(T=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const M=new Float32Array(D*T*4*_),A=new jv(M,D,T,_);A.type=yi,A.needsUpdate=!0;const I=C*4;for(let H=0;H<_;H++){const V=y[H],O=b[H],K=U[H],oe=D*T*4*H;for(let se=0;se<V.count;se++){const B=se*I;w===!0&&(a.fromBufferAttribute(V,se),M[oe+B+0]=a.x,M[oe+B+1]=a.y,M[oe+B+2]=a.z,M[oe+B+3]=0),E===!0&&(a.fromBufferAttribute(O,se),M[oe+B+4]=a.x,M[oe+B+5]=a.y,M[oe+B+6]=a.z,M[oe+B+7]=0),S===!0&&(a.fromBufferAttribute(K,se),M[oe+B+8]=a.x,M[oe+B+9]=a.y,M[oe+B+10]=a.z,M[oe+B+11]=K.itemSize===4?a.w:1)}}m={count:_,texture:A,size:new yt(D,T)},i.set(u,m),u.addEventListener("dispose",N)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let w=0;for(let S=0;S<h.length;S++)w+=h[S];const E=u.morphTargetsRelative?1:1-w;d.getUniforms().setValue(s,"morphTargetBaseInfluence",E),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:o}}function JE(s,e,t,i,a){let o=new WeakMap;function c(h){const v=a.render.frame,_=h.geometry,m=e.get(h,_);if(o.get(m)!==v&&(e.update(m),o.set(m,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==v&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,v))),h.isSkinnedMesh){const g=h.skeleton;o.get(g)!==v&&(g.update(),o.set(g,v))}return m}function u(){o=new WeakMap}function d(h){const v=h.target;v.removeEventListener("dispose",d),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:u}}const QE={[Pv]:"LINEAR_TONE_MAPPING",[Lv]:"REINHARD_TONE_MAPPING",[Nv]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Dv]:"AGX_TONE_MAPPING",[Uv]:"NEUTRAL_TONE_MAPPING",[Iv]:"CUSTOM_TONE_MAPPING"};function eT(s,e,t,i,a,o){const c=new Qi(e,t,{type:s,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,d=null,h=null;const v=new Yn;v.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const _=new FM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new at(v,_),g=new o_(-1,1,1,-1,0,1);let w=null,E=null,S=!1,y,b=null,U=[],C=!1,D=performance.now();this.setSize=function(T,M){c.setSize(T,M),u!==null&&u.setSize(T,M),d!==null&&d.setSize(T,M);for(let A=0;A<U.length;A++){const I=U[A];I.setSize&&I.setSize(T,M)}},this.setEffects=function(T){U=T,C=U.length>0&&U[0].isRenderPass===!0;const M=c.width,A=c.height;U.length>0&&u===null&&(u=new Qi(M,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}),d=new Qi(M,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}));const I=a===!0&&U.some(N=>N.needsDepthTexture===!0);I!==(c.depthTexture!==null)&&(I===!0&&h===null&&(h=new Aa(M,A),o===!0&&(h.format=vr,h.type=Ea)),c.dispose(),c.depthTexture=I?h:null,c.resolveDepthBuffer=I,c.storeMultisampledDepthBuffer=I);for(let N=0;N<U.length;N++){const H=U[N];H.setSize&&H.setSize(M,A),I&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(T,M){if(S||T.toneMapping===yr&&U.length===0)return!1;if(b=M,M!==null){const A=M.width,I=M.height;(c.width!==A||c.height!==I)&&this.setSize(A,I)}return C===!1&&T.setRenderTarget(c),y=T.toneMapping,T.toneMapping=yr,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=y,S=!0;const M=performance.now(),A=(M-D)/1e3;D=M;let I=c,N=u;for(let H=0;H<U.length;H++){const V=U[H];V.enabled!==!1&&(V.render(T,N,I,A),V.needsSwap!==!1&&(I=N,N=N===u?d:u))}if(w!==T.outputColorSpace||E!==T.toneMapping){w=T.outputColorSpace,E=T.toneMapping,_.defines={},Ft.getTransfer(w)===Yt&&(_.defines.SRGB_TRANSFER="");const H=QE[E];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(b),T.render(m,g),b=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),v.dispose(),_.dispose()}}const h_=new Hn,p_=new Aa(1,1),m_=new i_(1),g_=new jv,v_=new dM,__=new n_,Xg=[],qg=[],Yg=new Float32Array(16),$g=new Float32Array(9),jg=new Float32Array(4);function Na(s,e,t){const i=s[0];if(i<=0||i>0)return s;const a=e*t;let o=Xg[a];if(o===void 0&&(o=new Float32Array(a),Xg[a]=o),e!==0){i.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,s[c].toArray(o,u)}return o}function wn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function En(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Vc(s,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function tT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function nT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2fv(this.addr,e),En(t,e)}}function iT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;s.uniform3fv(this.addr,e),En(t,e)}}function rT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4fv(this.addr,e),En(t,e)}}function sT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;jg.set(i),s.uniformMatrix2fv(this.addr,!1,jg),En(t,i)}}function aT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;$g.set(i),s.uniformMatrix3fv(this.addr,!1,$g),En(t,i)}}function oT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(wn(t,i))return;Yg.set(i),s.uniformMatrix4fv(this.addr,!1,Yg),En(t,i)}}function lT(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2iv(this.addr,e),En(t,e)}}function uT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3iv(this.addr,e),En(t,e)}}function fT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4iv(this.addr,e),En(t,e)}}function dT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2uiv(this.addr,e),En(t,e)}}function pT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3uiv(this.addr,e),En(t,e)}}function mT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4uiv(this.addr,e),En(t,e)}}function Wc(s){return s.version===0&&(s.compareFunction=Xv,s.needsUpdate=!0),s}function gT(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a);let o;this.type===s.SAMPLER_2D_SHADOW?o=Wc(p_):o=h_,t.setTexture2D(e||o,a)}function vT(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||v_,a)}function _T(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Wc(m_):o=__,t.setTextureCube(e||o,a)}function xT(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||g_,a)}function yT(s){switch(s){case 5126:return tT;case 35664:return nT;case 35665:return iT;case 35666:return rT;case 35674:return sT;case 35675:return aT;case 35676:return oT;case 5124:case 35670:return lT;case 35667:case 35671:return cT;case 35668:case 35672:return uT;case 35669:case 35673:return fT;case 5125:return dT;case 36294:return hT;case 36295:return pT;case 36296:return mT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return vT;case 35680:case 36300:case 36308:case 36293:return _T;case 36289:case 36303:case 36311:case 36292:return xT}}function ST(s,e){s.uniform1fv(this.addr,e)}function MT(s,e){const t=Na(e,this.size,2);s.uniform2fv(this.addr,t)}function wT(s,e){const t=Na(e,this.size,3);s.uniform3fv(this.addr,t)}function ET(s,e){const t=Na(e,this.size,4);s.uniform4fv(this.addr,t)}function TT(s,e){const t=Na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function AT(s,e){const t=Na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bT(s,e){const t=Na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function RT(s,e){s.uniform1iv(this.addr,e)}function CT(s,e){s.uniform2iv(this.addr,e)}function PT(s,e){s.uniform3iv(this.addr,e)}function LT(s,e){s.uniform4iv(this.addr,e)}function NT(s,e){s.uniform1uiv(this.addr,e)}function IT(s,e){s.uniform2uiv(this.addr,e)}function DT(s,e){s.uniform3uiv(this.addr,e)}function UT(s,e){s.uniform4uiv(this.addr,e)}function FT(s,e,t){const i=this.cache,a=e.length,o=Vc(t,a);wn(i,o)||(s.uniform1iv(this.addr,o),En(i,o));let c;this.type===s.SAMPLER_2D_SHADOW?c=Wc(p_):c=h_;for(let u=0;u!==a;++u)t.setTexture2D(e[u]||c,o[u])}function OT(s,e,t){const i=this.cache,a=e.length,o=Vc(t,a);wn(i,o)||(s.uniform1iv(this.addr,o),En(i,o));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||v_,o[c])}function kT(s,e,t){const i=this.cache,a=e.length,o=Vc(t,a);wn(i,o)||(s.uniform1iv(this.addr,o),En(i,o));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Wc(m_):c=__;for(let u=0;u!==a;++u)t.setTextureCube(e[u]||c,o[u])}function BT(s,e,t){const i=this.cache,a=e.length,o=Vc(t,a);wn(i,o)||(s.uniform1iv(this.addr,o),En(i,o));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||g_,o[c])}function zT(s){switch(s){case 5126:return ST;case 35664:return MT;case 35665:return wT;case 35666:return ET;case 35674:return TT;case 35675:return AT;case 35676:return bT;case 5124:case 35670:return RT;case 35667:case 35671:return CT;case 35668:case 35672:return PT;case 35669:case 35673:return LT;case 5125:return NT;case 36294:return IT;case 36295:return DT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return OT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return BT}}class HT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yT(t.type)}}class GT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zT(t.type)}}class VT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let o=0,c=a.length;o!==c;++o){const u=a[o];u.setValue(e,t[u.id],i)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function Kg(s,e){s.seq.push(e),s.map[e.id]=e}function WT(s,e,t){const i=s.name,a=i.length;for(bd.lastIndex=0;;){const o=bd.exec(i),c=bd.lastIndex;let u=o[1];const d=o[2]==="]",h=o[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===a){Kg(t,h===void 0?new HT(u,s,e):new GT(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new VT(u),Kg(t,_)),t=_}}}class bc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const u=e.getActiveUniform(t,c),d=e.getUniformLocation(t,u.name);WT(u,d,this)}const a=[],o=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):o.push(c);a.length>0&&(this.seq=a.concat(o))}setValue(e,t,i,a){const o=this.map[t];o!==void 0&&o.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let o=0,c=t.length;o!==c;++o){const u=t[o],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,o=e.length;a!==o;++a){const c=e[a];c.id in t&&i.push(c)}return i}}function Zg(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const XT=37297;let qT=0;function YT(s,e){const t=s.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=a;c<o;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const Jg=new wt;function $T(s){Ft._getMatrix(Jg,Ft.workingColorSpace,s);const e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(s)){case Uc:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qg(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+YT(s.getShaderSource(e),u)}else return o}function jT(s,e){const t=$T(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const KT={[Pv]:"Linear",[Lv]:"Reinhard",[Nv]:"Cineon",[Mh]:"ACESFilmic",[Dv]:"AgX",[Uv]:"Neutral",[Iv]:"Custom"};function ZT(s,e){const t=KT[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _c=new ae;function JT(){Ft.getLuminanceCoefficients(_c);const s=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function eA(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tA(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=s.getActiveAttrib(e,a),c=o.name;let u=1;o.type===s.FLOAT_MAT2&&(u=2),o.type===s.FLOAT_MAT3&&(u=3),o.type===s.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:s.getAttribLocation(e,c),locationSize:u}}return t}function bo(s){return s!==""}function ev(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(s){return s.replace(nA,iA)}function iA(s,e){const t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}const rA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nv(s){return s.replace(rA,sA)}function sA(s,e,t,i){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function iv(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const aA={[yc]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function oA(s){return aA[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lA={[ws]:"ENVMAP_MODE_REFRACTION"};function cA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":lA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uA={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[PS]:"ENVMAP_BLENDING_MIX",[LS]:"ENVMAP_BLENDING_ADD"};function fA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uA[s.combine]||"ENVMAP_BLENDING_NONE"}function dA(s,e,t,i){const a=s.getContext(),o=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=oA(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=cA(t),_=fA(t),m=QT(t),g=eA(o),w=a.createProgram();let E,S,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bo).join(`
`),E.length>0&&(E+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bo).join(`
`),S.length>0&&(S+=`
`)):(E=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),S=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?Rt.tonemapping_pars_fragment:"",t.toneMapping!==yr?ZT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,jT("linearToOutputTexel",t.outputColorSpace),JT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),c=vh(c),c=ev(c,t),c=tv(c,t),u=vh(u),u=ev(u,t),u=tv(u,t),c=nv(c),u=nv(u),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,S=["#define varying in",t.glslVersion===sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const b=y+E+c,U=y+S+u,C=Zg(a,a.VERTEX_SHADER,b),D=Zg(a,a.FRAGMENT_SHADER,U);a.attachShader(w,C),a.attachShader(w,D),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function T(N){if(s.debug.checkShaderErrors){const H=a.getProgramInfoLog(w)||"",V=a.getShaderInfoLog(C)||"",O=a.getShaderInfoLog(D)||"",K=H.trim(),oe=V.trim(),se=O.trim();let B=!0,z=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,C,D);else{const q=Qg(a,C,"vertex"),X=Qg(a,D,"fragment");Gt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+q+`
`+X)}else K!==""?_t("WebGLProgram: Program Info Log:",K):(oe===""||se==="")&&(z=!1);z&&(N.diagnostics={runnable:B,programLog:K,vertexShader:{log:oe,prefix:E},fragmentShader:{log:se,prefix:S}})}a.deleteShader(C),a.deleteShader(D),M=new bc(a,w),A=tA(a,w)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(w,XT)),I},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qT++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=D,this}let hA=0;class pA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mA(e),t.set(e,i)),i}}class mA{constructor(e){this.id=hA++,this.code=e,this.usedTimes=0}}function gA(s){return s===Ts||s===Lc||s===Nc}function vA(s,e,t,i,a,o){const c=new Ih,u=new pA,d=new Set,h=[],v=new Map,_=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return d.add(M),M===0?"uv":`uv${M}`}function w(M,A,I,N,H,V){const O=N.fog,K=H.geometry,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=e.get(M.envMap||oe,se),z=m[M.type];let q=i.precision;M.precision!==null&&(q=i.getMaxPrecision(M.precision),q!==M.precision&&_t("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));const X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,k=X!==void 0?X.length:0;let ie=0;K.morphAttributes.position!==void 0&&(ie=1),K.morphAttributes.normal!==void 0&&(ie=2),K.morphAttributes.color!==void 0&&(ie=3);let ye,re,_e,Me;if(z){const We=Zi[z];ye=We.vertexShader,re=We.fragmentShader}else{ye=M.vertexShader,re=M.fragmentShader;const We=u.getVertexShaderStage(M),xt=u.getFragmentShaderStage(M);u.update(M,We,xt),_e=We.id,Me=xt.id}const Pe=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),Be=H.isInstancedMesh===!0,Et=H.isBatchedMesh===!0,ot=!!M.map,Ct=!!M.matcap,kt=!!B,St=kt&&B.isPMREMTexture===!0,en=!!M.aoMap,$=!!M.lightMap,Z=!!M.bumpMap&&M.wireframe===!1,Ge=!!M.normalMap,Ye=!!M.displacementMap,mt=!!M.emissiveMap,Vt=!!M.metalnessMap,Ve=!!M.roughnessMap,lt=M.anisotropy>0,Y=M.clearcoat>0,Tt=M.diffuseRoughness>0,gt=M.dispersion>0,ut=M.retroreflectivity>0,Te=M.iridescence>0,Bt=M.sheen>0,nt=M.transmission>0,ct=lt&&!!M.anisotropyMap,F=Y&&!!M.clearcoatMap,P=Y&&!!M.clearcoatNormalMap,te=Y&&!!M.clearcoatRoughnessMap,fe=Tt&&!!M.diffuseRoughnessMap,j=Te&&!!M.iridescenceMap,Re=Te&&!!M.iridescenceThicknessMap,Ae=Bt&&!!M.sheenColorMap,ge=Bt&&!!M.sheenRoughnessMap,ve=!!M.specularMap,Ne=!!M.specularColorMap,De=!!M.specularIntensityMap,W=nt&&!!M.transmissionMap,me=nt&&!!M.thicknessMap,we=!!M.gradientMap,Se=!!M.alphaMap,ke=M.alphaTest>0,ze=!!M.alphaHash,dt=!!M.extensions;let Ee=yr;M.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const Mt=St?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:ye,fragmentShader:re,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:Et,batchingColor:Et&&H._colorsTexture!==null,instancing:Be,instancingColor:Be&&H.instanceColor!==null,instancingMorph:Be&&H.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:Ct,envMap:kt,envMapMode:kt&&B.mapping,envMapPMREM:St,envMapMaxLod:St?Mt.length-1:null,envMapSize:St?Mt[0].width:null,aoMap:en,lightMap:$,bumpMap:Z,normalMap:Ge,displacementMap:Ye,emissiveMap:mt,normalMapObjectSpace:Ge&&M.normalMapType===DS,normalMapTangentSpace:Ge&&M.normalMapType===Ic,packedNormalMap:Ge&&M.normalMapType===Ic&&gA(M.normalMap.format),metalnessMap:Vt,roughnessMap:Ve,anisotropy:lt,anisotropyMap:ct,clearcoat:Y,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:te,diffuseRoughness:Tt,diffuseRoughnessMap:fe,dispersion:gt,retroreflection:ut,iridescence:Te,iridescenceMap:j,iridescenceThicknessMap:Re,sheen:Bt,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:ve,specularColorMap:Ne,specularIntensityMap:De,transmission:nt,transmissionMap:W,thicknessMap:me,gradientMap:we,opaque:M.transparent===!1&&M.blending===Ro&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:ke,alphaHash:ze,combine:M.combine,mapUv:ot&&g(M.map.channel),aoMapUv:en&&g(M.aoMap.channel),lightMapUv:$&&g(M.lightMap.channel),bumpMapUv:Z&&g(M.bumpMap.channel),normalMapUv:Ge&&g(M.normalMap.channel),displacementMapUv:Ye&&g(M.displacementMap.channel),emissiveMapUv:mt&&g(M.emissiveMap.channel),metalnessMapUv:Vt&&g(M.metalnessMap.channel),roughnessMapUv:Ve&&g(M.roughnessMap.channel),anisotropyMapUv:ct&&g(M.anisotropyMap.channel),clearcoatMapUv:F&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:P&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(M.sheenRoughnessMap.channel),specularMapUv:ve&&g(M.specularMap.channel),specularColorMapUv:Ne&&g(M.specularColorMap.channel),specularIntensityMapUv:De&&g(M.specularIntensityMap.channel),transmissionMapUv:W&&g(M.transmissionMap.channel),thicknessMapUv:me&&g(M.thicknessMap.channel),alphaMapUv:Se&&g(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ge||lt),vertexNormals:!!K.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(ot||Se),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||K.attributes.normal===void 0&&Ge===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:xe,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(We=>We.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&Ft.getTransfer(M.map.colorSpace)===Yt,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(M.emissiveMap.colorSpace)===Yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fi,flipSided:M.side===qn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=d.has(1),Ke.vertexUv2s=d.has(2),Ke.vertexUv3s=d.has(3),d.clear(),Ke}function E(M){const A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)A.push(I),A.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(A,M),y(A,M)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function y(M,A){c.disableAll(),A.instancing&&c.enable(0),A.instancingColor&&c.enable(1),A.instancingMorph&&c.enable(2),A.matcap&&c.enable(3),A.envMap&&c.enable(4),A.normalMapObjectSpace&&c.enable(5),A.normalMapTangentSpace&&c.enable(6),A.clearcoat&&c.enable(7),A.iridescence&&c.enable(8),A.alphaTest&&c.enable(9),A.vertexColors&&c.enable(10),A.vertexAlphas&&c.enable(11),A.vertexUv1s&&c.enable(12),A.vertexUv2s&&c.enable(13),A.vertexUv3s&&c.enable(14),A.vertexTangents&&c.enable(15),A.anisotropy&&c.enable(16),A.alphaHash&&c.enable(17),A.batching&&c.enable(18),A.dispersion&&c.enable(19),A.retroreflection&&c.enable(24),A.diffuseRoughness&&c.enable(25),A.batchingColor&&c.enable(20),A.gradientMap&&c.enable(21),A.packedNormalMap&&c.enable(22),A.vertexNormals&&c.enable(23),M.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reversedDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),A.numLightProbeGrids>0&&c.enable(22),A.hasPositionAttribute&&c.enable(23),M.push(c.mask)}function b(M){const A=m[M.type];let I;if(A){const N=Zi[A];I=IM.clone(N.uniforms)}else I=M.uniforms;return I}function U(M,A){let I=v.get(A);return I!==void 0?++I.usedTimes:(I=new dA(s,A,M,a),h.push(I),v.set(A,I)),I}function C(M){if(--M.usedTimes===0){const A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),v.delete(M.cacheKey),M.destroy()}}function D(M){u.remove(M)}function T(){u.dispose()}return{getParameters:w,getProgramCacheKey:E,getUniforms:b,acquireProgram:U,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:T}}function _A(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function a(c,u,d){s.get(c)[u]=d}function o(){s=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:o}}function xA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function rv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sv(){const s=[];let e=0;const t=[],i=[],a=[];function o(){e=0,t.length=0,i.length=0,a.length=0}function c(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function u(m,g,w,E,S,y){let b=s[e];return b===void 0?(b={id:m.id,object:m,geometry:g,material:w,materialVariant:c(m),groupOrder:E,renderOrder:m.renderOrder,z:S,group:y},s[e]=b):(b.id=m.id,b.object=m,b.geometry=g,b.material=w,b.materialVariant=c(m),b.groupOrder=E,b.renderOrder=m.renderOrder,b.z=S,b.group=y),e++,b}function d(m,g,w,E,S,y,b){b.reversedDepth===!0&&(S=-S);const U=u(m,g,w,E,S,y);w.transmission>0?i.push(U):w.transparent===!0?a.push(U):t.push(U)}function h(m,g,w,E,S,y){const b=u(m,g,w,E,S,y);w.transmission>0?i.unshift(b):w.transparent===!0?a.unshift(b):t.unshift(b)}function v(m,g){t.length>1&&t.sort(m||xA),i.length>1&&i.sort(g||rv),a.length>1&&a.sort(g||rv)}function _(){for(let m=e,g=s.length;m<g;m++){const w=s[m];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:d,unshift:h,finish:_,sort:v}}function yA(){let s=new WeakMap;function e(i,a){const o=s.get(i);let c;return o===void 0?(c=new sv,s.set(i,[c])):a>=o.length?(c=new sv,o.push(c)):c=o[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function SA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new Pt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function MA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let wA=0;function EA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function TA(s){const e=new SA,t=MA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new ae,o=new Kt,c=new Kt;function u(h){let v=0,_=0,m=0,g=0,w=0,E=0,S=0,y=0,b=0,U=0,C=0,D=0,T=0,M=0,A=0,I=0;h.sort(EA);for(let H=0,V=h.length;H<V;H++){const O=h[H],K=O.color,oe=O.intensity,se=O.distance;let B=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ts?B=O.shadow.map.texture:B=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)v+=K.r*oe,_+=K.g*oe,m+=K.b*oe;else if(O.isSunLight){const z=e.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,X=t.get(O);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[w]=X,i.sunShadowMap[w]=B;const k=q.getViewportCount();for(let ie=0;ie<k;ie++)i.sunShadowMatrix[E+ie]=q.getMatrix(ie),i.sunShadowCascade[E+ie]=q._cascadeData[ie];E+=k,w++}i.sun[g]=z,g++}else if(O.isDirectionalLight){const z=e.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,X=t.get(O);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.directionalShadow[S]=X,i.directionalShadowMap[S]=B,i.directionalShadowMatrix[S]=O.shadow.matrix,D++}i.directional[S]=z,S++}else if(O.isSpotLight){const z=e.get(O);z.position.setFromMatrixPosition(O.matrixWorld),z.color.copy(K).multiplyScalar(oe),z.distance=se,z.coneCos=Math.cos(O.angle),z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),z.decay=O.decay,i.spot[b]=z;const q=O.shadow;if(O.map&&(i.spotLightMap[A]=O.map,A++,q.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[b]=q.matrix,O.castShadow){const X=t.get(O);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=B,M++}b++}else if(O.isRectAreaLight){const z=e.get(O);z.color.copy(K).multiplyScalar(oe),z.halfWidth.set(O.width*.5,0,0),z.halfHeight.set(0,O.height*.5,0),i.rectArea[U]=z,U++}else if(O.isPointLight){const z=e.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),z.distance=O.distance,z.decay=O.decay,O.castShadow){const q=O.shadow,X=t.get(O);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,i.pointShadow[y]=X,i.pointShadowMap[y]=B,i.pointShadowMatrix[y]=O.shadow.matrix,T++}i.point[y]=z,y++}else if(O.isHemisphereLight){const z=e.get(O);z.skyColor.copy(O.color).multiplyScalar(oe),z.groundColor.copy(O.groundColor).multiplyScalar(oe),i.hemi[C]=z,C++}}U>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=_,i.ambient[2]=m;const N=i.hash;(N.sunLength!==g||N.directionalLength!==S||N.pointLength!==y||N.spotLength!==b||N.rectAreaLength!==U||N.hemiLength!==C||N.numSunShadows!==w||N.numDirectionalShadows!==D||N.numPointShadows!==T||N.numSpotShadows!==M||N.numSpotMaps!==A)&&(i.sun.length=g,i.directional.length=S,i.spot.length=b,i.rectArea.length=U,i.point.length=y,i.hemi.length=C,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+A-I,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=I,N.sunLength=g,N.directionalLength=S,N.pointLength=y,N.spotLength=b,N.rectAreaLength=U,N.hemiLength=C,N.numSunShadows=w,N.numDirectionalShadows=D,N.numPointShadows=T,N.numSpotShadows=M,N.numSpotMaps=A,i.version=wA++)}function d(h,v){let _=0,m=0,g=0,w=0,E=0,S=0;const y=v.matrixWorldInverse;for(let b=0,U=h.length;b<U;b++){const C=h[b];if(C.isSunLight){const D=i.sun[_];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(y),_++}else if(C.isDirectionalLight){const D=i.directional[m];D.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),m++}else if(C.isSpotLight){const D=i.spot[w];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),w++}else if(C.isRectAreaLight){const D=i.rectArea[E];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(y),c.identity(),o.copy(C.matrixWorld),o.premultiply(y),c.extractRotation(o),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(c),D.halfHeight.applyMatrix4(c),E++}else if(C.isPointLight){const D=i.point[g];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(y),g++}else if(C.isHemisphereLight){const D=i.hemi[S];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(y),S++}}}return{setup:u,setupView:d,state:i}}function av(s){const e=new TA(s),t=[],i=[],a=[];function o(_){v.camera=_,t.length=0,i.length=0,a.length=0}function c(_){_.isLightProbeGrid?a.push(_):t.push(_)}function u(_){i.push(_)}function d(){e.setup(t),a.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function h(_){e.setupView(t,_)}const v={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:v,setupLights:d,setupLightsView:h,pushLight:c,pushShadow:u}}function AA(s){let e=new WeakMap;function t(a,o=0){const c=e.get(a);let u;return c===void 0?(u=new av(s),e.set(a,[u])):o>=c.length?(u=new av(s),c.push(u)):u=c[o],u}function i(){e=new WeakMap}return{get:t,dispose:i}}const bA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RA=`uniform sampler2D shadow_pass;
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
}`,CA=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],PA=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],ov=new Kt,To=new ae,Rd=new ae;function LA(s,e,t){let i=new Fo;const a=new yt,o=new yt,c=new sn,u=new kM,d=new BM,h={},v=t.maxTextureSize,_={[Ms]:qn,[qn]:Ms,[Fi]:Fi},m=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:bA,fragmentShader:RA}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const w=new Yn;w.setAttribute("position",new Jr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new at(w,m),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let y=this.type;this.render=function(T,M,A){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||T.length===0)return;this.type===fS&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yc);const I=s.getRenderTarget(),N=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ya),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const O=y!==this.type;O&&M.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(oe=>oe.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,oe=T.length;K<oe;K++){const se=T[K],B=se.shadow;if(B===void 0){_t("WebGLShadowMap:",se,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const z=B.getFrameExtents();a.multiply(z),o.copy(B.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(o.x=Math.floor(v/z.x),a.x=o.x*z.x,B.mapSize.x=o.x),a.y>v&&(o.y=Math.floor(v/z.y),a.y=o.y*z.y,B.mapSize.y=o.y));const q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ao){if(se.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Qi(a.x,a.y,{format:Ts,type:tr,minFilter:ni,magFilter:ni,generateMipmaps:!1}),B.map.texture.name=se.name+".shadowMap",B.map.depthTexture=new Aa(a.x,a.y,yi),B.map.depthTexture.name=se.name+".shadowMapDepth",B.map.depthTexture.format=Mr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn}else se.isPointLight?(B.map=new Vh(a.x),B.map.depthTexture=new i_(a.x,er)):(B.map=new Qi(a.x,a.y),B.map.depthTexture=new Aa(a.x,a.y,er)),B.map.depthTexture.name=se.name+".shadowMap",B.map.depthTexture.format=Mr,this.type===yc?(B.map.depthTexture.compareFunction=q?Wv:Vv,B.map.depthTexture.minFilter=ni,B.map.depthTexture.magFilter=ni):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==a.x||B.map.height!==a.y)&&B.map.setSize(a.x,a.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();se.isPointLight!==!0&&B.updateMatrices(se,A);const k=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:A.layers;for(let ie=0;ie<X;ie++){const ye=B.getCamera(ie);if(se.isPointLight){const re=B.camera,_e=B.matrix,Me=se.distance||re.far;Me!==re.far&&(re.far=Me,re.updateProjectionMatrix()),To.setFromMatrixPosition(se.matrixWorld),re.position.copy(To),Rd.copy(re.position),Rd.add(CA[ie]),re.up.copy(PA[ie]),re.lookAt(Rd),re.updateMatrixWorld(),_e.makeTranslation(-To.x,-To.y,-To.z),ov.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ov,re.coordinateSystem,re.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(B.map),s.clear());const re=B.getViewport(ie);c.set(o.x*re.x,o.y*re.y,o.x*re.z,o.y*re.w),V.viewport(c)}i=B.getFrustum(ie),C(M,A,ye,se,k,this.type)}B.isPointLightShadow!==!0&&this.type===Ao&&b(B,A),B.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(I,N,H)};function b(T,M){const A=e.update(E);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qi(a.x,a.y,{format:Ts,type:tr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,A,m,E,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,A,g,E,null)}function U(T,M,A,I){let N=null;const H=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)N=H;else if(N=A.isPointLight===!0?d:u,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const V=N.uuid,O=M.uuid;let K=h[V];K===void 0&&(K={},h[V]=K);let oe=K[O];oe===void 0&&(oe=N.clone(),K[O]=oe,M.addEventListener("dispose",D)),N=oe}if(N.visible=M.visible,N.wireframe=M.wireframe,I===Ao?N.side=M.shadowSide!==null?M.shadowSide:M.side:N.side=M.shadowSide!==null?M.shadowSide:_[M.side],N.alphaMap=M.alphaMap,N.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,N.map=M.map,N.clipShadows=M.clipShadows,N.clippingPlanes=M.clippingPlanes,N.clipIntersection=M.clipIntersection,N.displacementMap=M.displacementMap,N.displacementScale=M.displacementScale,N.displacementBias=M.displacementBias,N.wireframeLinewidth=M.wireframeLinewidth,N.linewidth=M.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const V=s.properties.get(N);V.light=A}return N}function C(T,M,A,I,N,H){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Ao)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const K=e.update(T),oe=T.material;if(Array.isArray(oe)){const se=K.groups;for(let B=0,z=se.length;B<z;B++){const q=se[B],X=oe[q.materialIndex];if(X&&X.visible){const k=U(T,X,I,H);T.onBeforeShadow(s,T,M,A,K,k,q),s.renderBufferDirect(A,null,K,k,T,q),T.onAfterShadow(s,T,M,A,K,k,q)}}}else if(oe.visible){const se=U(T,oe,I,H);T.onBeforeShadow(s,T,M,A,K,se,null),s.renderBufferDirect(A,null,K,se,T,null),T.onAfterShadow(s,T,M,A,K,se,null)}}const O=T.children;for(let K=0,oe=O.length;K<oe;K++)C(O[K],M,A,I,N,H)}function D(T){T.target.removeEventListener("dispose",D);for(const A in h){const I=h[A],N=T.target.uuid;N in I&&(I[N].dispose(),delete I[N])}}}function NA(s,e){function t(){let W=!1;const me=new sn;let we=null;const Se=new sn(0,0,0,0);return{setMask:function(ke){we!==ke&&!W&&(s.colorMask(ke,ke,ke,ke),we=ke)},setLocked:function(ke){W=ke},setClear:function(ke,ze,dt,Ee,Mt){Mt===!0&&(ke*=Ee,ze*=Ee,dt*=Ee),me.set(ke,ze,dt,Ee),Se.equals(me)===!1&&(s.clearColor(ke,ze,dt,Ee),Se.copy(me))},reset:function(){W=!1,we=null,Se.set(-1,0,0,0)}}}function i(){let W=!1,me=!1,we=null,Se=null,ke=null;return{setReversed:function(ze){if(me!==ze){const dt=e.get("EXT_clip_control");ze?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),me=ze;const Ee=ke;ke=null,this.setClear(Ee)}},getReversed:function(){return me},setTest:function(ze){ze?xe(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(ze){we!==ze&&!W&&(s.depthMask(ze),we=ze)},setFunc:function(ze){if(me&&(ze=XS[ze]),Se!==ze){switch(ze){case Ld:s.depthFunc(s.NEVER);break;case Nd:s.depthFunc(s.ALWAYS);break;case Id:s.depthFunc(s.LESS);break;case Io:s.depthFunc(s.LEQUAL);break;case Dd:s.depthFunc(s.EQUAL);break;case Ud:s.depthFunc(s.GEQUAL);break;case Fd:s.depthFunc(s.GREATER);break;case Od:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=ze}},setLocked:function(ze){W=ze},setClear:function(ze){ke!==ze&&(ke=ze,me&&(ze=1-ze),s.clearDepth(ze))},reset:function(){W=!1,we=null,Se=null,ke=null,me=!1}}}function a(){let W=!1,me=null,we=null,Se=null,ke=null,ze=null,dt=null,Ee=null,Mt=null;return{setTest:function(Ke){W||(Ke?xe(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(Ke){me!==Ke&&!W&&(s.stencilMask(Ke),me=Ke)},setFunc:function(Ke,We,xt){(we!==Ke||Se!==We||ke!==xt)&&(s.stencilFunc(Ke,We,xt),we=Ke,Se=We,ke=xt)},setOp:function(Ke,We,xt){(ze!==Ke||dt!==We||Ee!==xt)&&(s.stencilOp(Ke,We,xt),ze=Ke,dt=We,Ee=xt)},setLocked:function(Ke){W=Ke},setClear:function(Ke){Mt!==Ke&&(s.clearStencil(Ke),Mt=Ke)},reset:function(){W=!1,me=null,we=null,Se=null,ke=null,ze=null,dt=null,Ee=null,Mt=null}}}const o=new t,c=new i,u=new a;let d={};const h=new WeakMap;let v={},_={},m={},g=new WeakMap,w=[],E=null,S=!1,y=null,b=null,U=null,C=null,D=null,T=null,M=null,A=new Pt(0,0,0),I=0,N=!1,H=null,V=null,O=null,K=null,oe=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=z>=1):q.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=z>=2);let X=null,k={};const ie=s.getParameter(s.SCISSOR_BOX),ye=s.getParameter(s.VIEWPORT),re=new sn().fromArray(ie),_e=new sn().fromArray(ye);function Me(W,me,we,Se){const ke=new Uint8Array(4),ze=s.createTexture();s.bindTexture(W,ze),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<we;dt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,ke):s.texImage2D(me+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ke);return ze}const Pe={};Pe[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),xe(s.DEPTH_TEST),c.setFunc(Io),Ge(!1),Ye(eg),xe(s.CULL_FACE),$(ya);function xe(W){v[W]!==!0&&(s.enable(W),v[W]=!0)}function Be(W){v[W]!==!1&&(s.disable(W),v[W]=!1)}function Et(W,me){return W===s.FRAMEBUFFER?m[s.DRAW_FRAMEBUFFER]===me&&m[s.READ_FRAMEBUFFER]===me?!1:(s.bindFramebuffer(s.FRAMEBUFFER,me),m[s.DRAW_FRAMEBUFFER]=me,m[s.READ_FRAMEBUFFER]=me,!0):m[W]===me?!1:(s.bindFramebuffer(W,me),m[W]=me,!0)}function ot(W){return W===s.FRAMEBUFFER&&(W=s.DRAW_FRAMEBUFFER),m[W]||null}function Ct(W,me){let we=w,Se=!1;if(W){we=g.get(me),we===void 0&&(we=[],g.set(me,we));const ke=W.textures;if(we.length!==ke.length||we[0]!==s.COLOR_ATTACHMENT0){for(let ze=0,dt=ke.length;ze<dt;ze++)we[ze]=s.COLOR_ATTACHMENT0+ze;we.length=ke.length,Se=!0}}else we[0]!==s.BACK&&(we[0]=s.BACK,Se=!0);Se&&s.drawBuffers(we)}function kt(W){return E!==W?(s.useProgram(W),E=W,!0):!1}const St={[xa]:s.FUNC_ADD,[hS]:s.FUNC_SUBTRACT,[pS]:s.FUNC_REVERSE_SUBTRACT};St[mS]=s.MIN,St[gS]=s.MAX;const en={[vS]:s.ZERO,[_S]:s.ONE,[xS]:s.SRC_COLOR,[Rv]:s.SRC_ALPHA,[TS]:s.SRC_ALPHA_SATURATE,[wS]:s.DST_COLOR,[SS]:s.DST_ALPHA,[yS]:s.ONE_MINUS_SRC_COLOR,[Cv]:s.ONE_MINUS_SRC_ALPHA,[ES]:s.ONE_MINUS_DST_COLOR,[MS]:s.ONE_MINUS_DST_ALPHA,[AS]:s.CONSTANT_COLOR,[bS]:s.ONE_MINUS_CONSTANT_COLOR,[RS]:s.CONSTANT_ALPHA,[CS]:s.ONE_MINUS_CONSTANT_ALPHA};function $(W,me,we,Se,ke,ze,dt,Ee,Mt,Ke){if(W===ya){S===!0&&(Be(s.BLEND),S=!1);return}if(S===!1&&(xe(s.BLEND),S=!0),W!==dS){if(W!==y||Ke!==N){if((b!==xa||D!==xa)&&(s.blendEquation(s.FUNC_ADD),b=xa,D=xa),Ke)switch(W){case Ro:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tg:s.blendFunc(s.ONE,s.ONE);break;case ng:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ig:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",W);break}else switch(W){case Ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tg:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ng:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ig:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",W);break}U=null,C=null,T=null,M=null,A.set(0,0,0),I=0,y=W,N=Ke}return}ke=ke||me,ze=ze||we,dt=dt||Se,(me!==b||ke!==D)&&(s.blendEquationSeparate(St[me],St[ke]),b=me,D=ke),(we!==U||Se!==C||ze!==T||dt!==M)&&(s.blendFuncSeparate(en[we],en[Se],en[ze],en[dt]),U=we,C=Se,T=ze,M=dt),(Ee.equals(A)===!1||Mt!==I)&&(s.blendColor(Ee.r,Ee.g,Ee.b,Mt),A.copy(Ee),I=Mt),y=W,N=!1}function Z(W,me){W.side===Fi?Be(s.CULL_FACE):xe(s.CULL_FACE);let we=W.side===qn;me&&(we=!we),Ge(we),W.blending===Ro&&W.transparent===!1?$(ya):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),o.setMask(W.colorWrite);const Se=W.stencilWrite;u.setTest(Se),Se&&(u.setMask(W.stencilWriteMask),u.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),u.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Vt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(W){H!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),H=W)}function Ye(W){W!==cS?(xe(s.CULL_FACE),W!==V&&(W===eg?s.cullFace(s.BACK):W===uS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),V=W}function mt(W){W!==O&&(B&&s.lineWidth(W),O=W)}function Vt(W,me,we){W?(xe(s.POLYGON_OFFSET_FILL),(K!==me||oe!==we)&&(K=me,oe=we,c.getReversed()&&(me=-me,we=-we),s.polygonOffset(me,we))):Be(s.POLYGON_OFFSET_FILL)}function Ve(W){W?xe(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function lt(W){W===void 0&&(W=s.TEXTURE0+se-1),X!==W&&(s.activeTexture(W),X=W)}function Y(W,me,we){we===void 0&&(X===null?we=s.TEXTURE0+se-1:we=X);let Se=k[we];Se===void 0&&(Se={type:void 0,texture:void 0},k[we]=Se),(Se.type!==W||Se.texture!==me)&&(X!==we&&(s.activeTexture(we),X=we),s.bindTexture(W,me||Pe[W]),Se.type=W,Se.texture=me)}function Tt(){const W=k[X];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function gt(){try{s.compressedTexImage2D(...arguments)}catch(W){Gt("WebGLState:",W)}}function ut(){try{s.compressedTexImage3D(...arguments)}catch(W){Gt("WebGLState:",W)}}function Te(){try{s.texSubImage2D(...arguments)}catch(W){Gt("WebGLState:",W)}}function Bt(){try{s.texSubImage3D(...arguments)}catch(W){Gt("WebGLState:",W)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(W){Gt("WebGLState:",W)}}function ct(){try{s.compressedTexSubImage3D(...arguments)}catch(W){Gt("WebGLState:",W)}}function F(){try{s.texStorage2D(...arguments)}catch(W){Gt("WebGLState:",W)}}function P(){try{s.texStorage3D(...arguments)}catch(W){Gt("WebGLState:",W)}}function te(){try{s.texImage2D(...arguments)}catch(W){Gt("WebGLState:",W)}}function fe(){try{s.texImage3D(...arguments)}catch(W){Gt("WebGLState:",W)}}function j(W){return _[W]!==void 0?_[W]:s.getParameter(W)}function Re(W,me){_[W]!==me&&(s.pixelStorei(W,me),_[W]=me)}function Ae(W){re.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),re.copy(W))}function ge(W){_e.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),_e.copy(W))}function ve(W,me){let we=h.get(me);we===void 0&&(we=new WeakMap,h.set(me,we));let Se=we.get(W);Se===void 0&&(Se=s.getUniformBlockIndex(me,W.name),s.uniformBlockBinding(me,Se,Se),we.set(W,Se))}function Ne(W,me,we){const ke=h.get(me).get(W);d[ke]!==we&&(s.bindBufferBase(s.UNIFORM_BUFFER,ke,we),d[ke]=we)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},_={},X=null,k={},m={},d={},g=new WeakMap,w=[],E=null,S=!1,y=null,b=null,U=null,C=null,D=null,T=null,M=null,A=new Pt(0,0,0),I=0,N=!1,H=null,V=null,O=null,K=null,oe=null,re.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:xe,disable:Be,bindFramebuffer:Et,getBoundFramebuffer:ot,drawBuffers:Ct,useProgram:kt,setBlending:$,setMaterial:Z,setFlipSided:Ge,setCullFace:Ye,setLineWidth:mt,setPolygonOffset:Vt,setScissorTest:Ve,activeTexture:lt,bindTexture:Y,unbindTexture:Tt,compressedTexImage2D:gt,compressedTexImage3D:ut,texImage2D:te,texImage3D:fe,pixelStorei:Re,getParameter:j,updateUBOMapping:ve,uniformBlockBinding:Ne,texStorage2D:F,texStorage3D:P,texSubImage2D:Te,texSubImage3D:Bt,compressedTexSubImage2D:nt,compressedTexSubImage3D:ct,scissor:Ae,viewport:ge,reset:De}}function IA(s,e,t,i,a,o,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,v=new WeakMap,_=new Set;let m;const g=new WeakMap,w=new Set,E=new FinalizationRegistry(F=>w.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,P){return S?new OffscreenCanvas(F,P):Fc("canvas")}function b(F,P,te){let fe=1;const j=ct(F);if((j.width>te||j.height>te)&&(fe=te/Math.max(j.width,j.height)),fe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Re=Math.floor(fe*j.width),Ae=Math.floor(fe*j.height);m===void 0&&(m=y(Re,Ae));const ge=P?y(Re,Ae):m;return ge.width=Re,ge.height=Ae,ge.getContext("2d").drawImage(F,0,0,Re,Ae),_t("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Re+"x"+Ae+")."),ge}else return"data"in F&&_t("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),F;return F}function U(F){return F.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function C(F){s.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,P,te,fe,j,Re=!1){if(F!==null){if(s[F]!==void 0)return s[F];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ae;fe&&(Ae=e.get("EXT_texture_norm16"),Ae||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=P;if(P===s.RED&&(te===s.FLOAT&&(ge=s.R32F),te===s.HALF_FLOAT&&(ge=s.R16F),te===s.UNSIGNED_BYTE&&(ge=s.R8),te===s.UNSIGNED_SHORT&&Ae&&(ge=Ae.R16_EXT),te===s.SHORT&&Ae&&(ge=Ae.R16_SNORM_EXT)),P===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ge=s.R8UI),te===s.UNSIGNED_SHORT&&(ge=s.R16UI),te===s.UNSIGNED_INT&&(ge=s.R32UI),te===s.BYTE&&(ge=s.R8I),te===s.SHORT&&(ge=s.R16I),te===s.INT&&(ge=s.R32I)),P===s.RG&&(te===s.FLOAT&&(ge=s.RG32F),te===s.HALF_FLOAT&&(ge=s.RG16F),te===s.UNSIGNED_BYTE&&(ge=s.RG8),te===s.UNSIGNED_SHORT&&Ae&&(ge=Ae.RG16_EXT),te===s.SHORT&&Ae&&(ge=Ae.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ge=s.RG8UI),te===s.UNSIGNED_SHORT&&(ge=s.RG16UI),te===s.UNSIGNED_INT&&(ge=s.RG32UI),te===s.BYTE&&(ge=s.RG8I),te===s.SHORT&&(ge=s.RG16I),te===s.INT&&(ge=s.RG32I)),P===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),te===s.UNSIGNED_INT&&(ge=s.RGB32UI),te===s.BYTE&&(ge=s.RGB8I),te===s.SHORT&&(ge=s.RGB16I),te===s.INT&&(ge=s.RGB32I)),P===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),te===s.UNSIGNED_INT&&(ge=s.RGBA32UI),te===s.BYTE&&(ge=s.RGBA8I),te===s.SHORT&&(ge=s.RGBA16I),te===s.INT&&(ge=s.RGBA32I)),P===s.RGB&&(te===s.UNSIGNED_SHORT&&Ae&&(ge=Ae.RGB16_EXT),te===s.SHORT&&Ae&&(ge=Ae.RGB16_SNORM_EXT),te===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),P===s.RGBA){const ve=Re?Uc:Ft.getTransfer(j);te===s.FLOAT&&(ge=s.RGBA32F),te===s.HALF_FLOAT&&(ge=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ge=ve===Yt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT&&Ae&&(ge=Ae.RGBA16_EXT),te===s.SHORT&&Ae&&(ge=Ae.RGBA16_SNORM_EXT),te===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(F,P){let te;return F?P===null||P===er||P===Ea?te=s.DEPTH24_STENCIL8:P===yi?te=s.DEPTH32F_STENCIL8:P===Do&&(te=s.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===er||P===Ea?te=s.DEPTH_COMPONENT24:P===yi?te=s.DEPTH_COMPONENT32F:P===Do&&(te=s.DEPTH_COMPONENT16),te}function A(F,P){return U(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==ni?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function I(F){const P=new WeakRef(F);i.get(F).__ref=P,w.add(P),E.register(F,P,P)}function N(F){const P=i.get(F).__ref;P!==void 0&&(w.delete(P),E.unregister(P))}function H(F){O(F.target)}function V(F){K(F.target)}function O(F){F.removeEventListener("dispose",H),N(F),se(F),F.isVideoTexture&&v.delete(F),F.isHTMLTexture&&_.delete(F)}function K(F){F.removeEventListener("dispose",V),N(F),z(F)}function oe(){for(const F of w){const P=F.deref();P!==void 0&&(P.isRenderTarget===!0?K(P):O(P))}w.clear(),_.clear()}function se(F){const P=i.get(F);if(P.__webglInit===void 0)return;const te=F.source,fe=g.get(te);if(fe){const j=fe[P.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(F),Object.keys(fe).length===0&&g.delete(te)}i.remove(F)}function B(F){const P=i.get(F);s.deleteTexture(P.__webglTexture);const te=F.source,fe=g.get(te);delete fe[P.__cacheKey],c.memory.textures--}function z(F){const P=i.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();const te=F.depthTexture;if(te&&te.renderTarget===F&&O(te),F.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(P.__webglFramebuffer[j]))for(let Re=0;Re<P.__webglFramebuffer[j].length;Re++)s.deleteFramebuffer(P.__webglFramebuffer[j][Re]);else s.deleteFramebuffer(P.__webglFramebuffer[j]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[j])}else{if(Array.isArray(P.__webglFramebuffer))for(let j=0;j<P.__webglFramebuffer.length;j++)s.deleteFramebuffer(P.__webglFramebuffer[j]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let j=0;j<P.__webglColorRenderbuffer.length;j++)P.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[j]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const fe=F.textures;for(let j=0,Re=fe.length;j<Re;j++){const Ae=i.get(fe[j]);Ae.__webglTexture&&(s.deleteTexture(Ae.__webglTexture),c.memory.textures--),i.remove(fe[j])}i.remove(F)}let q=0;function X(){q=0}function k(){return q}function ie(F){q=F}function ye(){const F=q;return F>=a.maxTextures&&_t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+a.maxTextures),q+=1,F}function re(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function _e(F,P){const te=i.get(F);if(F.isVideoTexture&&Bt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&te.__version!==F.version){const fe=F.image;if(fe===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{$(te,F,P);return}}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+P)}function Me(F,P){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){$(te,F,P);return}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+P)}function Pe(F,P){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){$(te,F,P);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+P)}function xe(F,P){const te=i.get(F);if(F.version>0&&te.__version!==F.version){Z(te,F,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+P)}const Be={[Es]:s.REPEAT,[_r]:s.CLAMP_TO_EDGE,[kd]:s.MIRRORED_REPEAT},Et={[hn]:s.NEAREST,[td]:s.NEAREST_MIPMAP_NEAREST,[rg]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[NS]:s.LINEAR_MIPMAP_NEAREST,[wa]:s.LINEAR_MIPMAP_LINEAR},ot={[FS]:s.NEVER,[Xv]:s.ALWAYS,[OS]:s.LESS,[Vv]:s.LEQUAL,[kS]:s.EQUAL,[Wv]:s.GEQUAL,[BS]:s.GREATER,[zS]:s.NOTEQUAL};function Ct(F,P){let te=P.magFilter,fe=P.minFilter;if(P.type===yi&&P.format!==Mr&&P.format!==vr&&e.has("OES_texture_float_linear")===!1&&((te!==hn||fe!==hn&&fe!==td)&&xr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=hn,fe=fe!==hn&&fe!==ni&&P.mipmaps.length>0?td:hn),s.texParameteri(F,s.TEXTURE_WRAP_S,Be[P.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Be[P.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Be[P.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Et[te]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Et[fe]),P.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ot[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===hn||P.minFilter!==rg&&P.minFilter!==wa||P.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,a.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function kt(F,P){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",H),I(P));const fe=P.source;let j=g.get(fe);j===void 0&&(j={},g.set(fe,j));const Re=re(P);if(Re!==F.__cacheKey){j[Re]===void 0&&(j[Re]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,te=!0),j[Re].usedTimes++;const Ae=j[F.__cacheKey];Ae!==void 0&&(j[F.__cacheKey].usedTimes--,Ae.usedTimes===0&&B(P)),F.__cacheKey=Re,F.__webglTexture=j[Re].texture}return te}function St(F,P,te){return Math.floor(Math.floor(F/te)/P)}function en(F,P,te,fe){const Re=F.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,te,fe,P.data);else{Re.sort((De,W)=>De.start-W.start);let Ae=0;for(let De=1;De<Re.length;De++){const W=Re[Ae],me=Re[De],we=W.start+W.count,Se=St(me.start,P.width,4),ke=St(W.start,P.width,4);me.start<=we+1&&Se===ke&&St(me.start+me.count-1,P.width,4)===Se?W.count=Math.max(W.count,me.start+me.count-W.start):(++Ae,Re[Ae]=me)}Re.length=Ae+1;const ge=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let De=0,W=Re.length;De<W;De++){const me=Re[De],we=Math.floor(me.start/4),Se=Math.ceil(me.count/4),ke=we%P.width,ze=Math.floor(we/P.width),dt=Se,Ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(s.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(s.TEXTURE_2D,0,ke,ze,dt,Ee,te,fe,P.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ge),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function $(F,P,te){let fe=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(fe=s.TEXTURE_3D);const j=kt(F,P),Re=P.source;t.bindTexture(fe,F.__webglTexture,s.TEXTURE0+te);const Ae=i.get(Re);if(Re.version!==Ae.__version||j===!0){if(t.activeTexture(s.TEXTURE0+te),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){const Ee=Ft.getPrimaries(Ft.workingColorSpace),Mt=P.colorSpace===jr?null:Ft.getPrimaries(P.colorSpace),Ke=P.colorSpace===jr||Ee===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let ve=b(P.image,!1,a.maxTextureSize);ve=nt(P,ve);const Ne=o.convert(P.format,P.colorSpace),De=o.convert(P.type);let W=T(P.internalFormat,Ne,De,P.normalized,P.colorSpace,P.isVideoTexture);Ct(fe,P);let me;const we=P.mipmaps,Se=P.isVideoTexture!==!0,ke=Ae.__version===void 0||j===!0,ze=Re.dataReady,dt=A(P,ve);if(P.isDepthTexture)W=M(P.format===vr,P.type),ke&&(Se?t.texStorage2D(s.TEXTURE_2D,1,W,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,W,ve.width,ve.height,0,Ne,De,null));else if(P.isDataTexture)if(we.length>0){Se&&ke&&t.texStorage2D(s.TEXTURE_2D,dt,W,we[0].width,we[0].height);for(let Ee=0,Mt=we.length;Ee<Mt;Ee++)me=we[Ee],Se?ze&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,De,me.data):t.texImage2D(s.TEXTURE_2D,Ee,W,me.width,me.height,0,Ne,De,me.data);P.generateMipmaps=!1}else Se?(ke&&t.texStorage2D(s.TEXTURE_2D,dt,W,ve.width,ve.height),ze&&en(P,ve,Ne,De)):t.texImage2D(s.TEXTURE_2D,0,W,ve.width,ve.height,0,Ne,De,ve.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Se&&ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,W,we[0].width,we[0].height,ve.depth);for(let Ee=0,Mt=we.length;Ee<Mt;Ee++)if(me=we[Ee],P.format!==Ji)if(Ne!==null)if(Se){if(ze)if(P.layerUpdates.size>0){const Ke=zg(me.width,me.height,P.format,P.type);for(const We of P.layerUpdates){const xt=me.data.subarray(We*Ke/me.data.BYTES_PER_ELEMENT,(We+1)*Ke/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,We,me.width,me.height,1,Ne,xt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,ve.depth,Ne,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,W,me.width,me.height,ve.depth,0,me.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ze&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,ve.depth,Ne,De,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,W,me.width,me.height,ve.depth,0,Ne,De,me.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Se&&ke&&t.texStorage2D(s.TEXTURE_2D,dt,W,we[0].width,we[0].height);for(let Ee=0,Mt=we.length;Ee<Mt;Ee++)me=we[Ee],P.format!==Ji?Ne!==null?Se?ze&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,me.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,W,me.width,me.height,0,me.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ze&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,De,me.data):t.texImage2D(s.TEXTURE_2D,Ee,W,me.width,me.height,0,Ne,De,me.data)}else if(P.isDataArrayTexture)if(Se){if(ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,W,ve.width,ve.height,ve.depth),ze)if(P.layerUpdates.size>0){const Ee=zg(ve.width,ve.height,P.format,P.type);for(const Mt of P.layerUpdates){const Ke=ve.data.subarray(Mt*Ee/ve.data.BYTES_PER_ELEMENT,(Mt+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Mt,ve.width,ve.height,1,Ne,De,Ke)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,De,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,W,ve.width,ve.height,ve.depth,0,Ne,De,ve.data);else if(P.isData3DTexture)Se?(ke&&t.texStorage3D(s.TEXTURE_3D,dt,W,ve.width,ve.height,ve.depth),ze&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,De,ve.data)):t.texImage3D(s.TEXTURE_3D,0,W,ve.width,ve.height,ve.depth,0,Ne,De,ve.data);else if(P.isFramebufferTexture){if(ke)if(Se)t.texStorage2D(s.TEXTURE_2D,dt,W,ve.width,ve.height);else{let Ee=ve.width,Mt=ve.height;for(let Ke=0;Ke<dt;Ke++)t.texImage2D(s.TEXTURE_2D,Ke,W,Ee,Mt,0,Ne,De,null),Ee>>=1,Mt>>=1}}else if(P.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const Ee=s.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==Ee){Ee.appendChild(ve),_.add(P),Ee.onpaint=xt=>{const tn=xt.changedElements;for(const Nn of _)tn.includes(Nn.image)&&(Nn.needsUpdate=!0)},Ee.requestPaint();return}let Mt;try{Mt=Ee.getElementImageDefaultSize(ve)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;Ee.requestPaint();return}const Ke=Math.ceil(Mt.width),We=Math.ceil(Mt.height);if(Ke===0||We===0)return;(ke||F.__width!==Ke||F.__height!==We)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ke,We,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ke,F.__height=We),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ve,{width:Ke,height:We}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(we.length>0){if(Se&&ke){const Ee=ct(we[0]);t.texStorage2D(s.TEXTURE_2D,dt,W,Ee.width,Ee.height)}for(let Ee=0,Mt=we.length;Ee<Mt;Ee++)me=we[Ee],Se?ze&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ne,De,me):t.texImage2D(s.TEXTURE_2D,Ee,W,Ne,De,me);P.generateMipmaps=!1}else if(Se){if(ke){const Ee=ct(ve);t.texStorage2D(s.TEXTURE_2D,dt,W,Ee.width,Ee.height)}ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,De,ve)}else t.texImage2D(s.TEXTURE_2D,0,W,Ne,De,ve);U(P)&&P.mipmapsAutoUpdate===!0&&C(fe),Ae.__version=Re.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Z(F,P,te){if(P.image.length!==6)return;const fe=kt(F,P),j=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+te);const Re=i.get(j);if(j.version!==Re.__version||fe===!0){t.activeTexture(s.TEXTURE0+te);const Ae=Ft.getPrimaries(Ft.workingColorSpace),ge=P.colorSpace===jr?null:Ft.getPrimaries(P.colorSpace),ve=P.colorSpace===jr||Ae===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ne=P.isCompressedTexture||P.image[0].isCompressedTexture,De=P.image[0]&&P.image[0].isDataTexture,W=[];for(let We=0;We<6;We++)!Ne&&!De?W[We]=b(P.image[We],!0,a.maxCubemapSize):W[We]=De?P.image[We].image:P.image[We],W[We]=nt(P,W[We]);const me=W[0],we=o.convert(P.format,P.colorSpace),Se=o.convert(P.type);let ke=T(P.internalFormat,we,Se,P.normalized,P.colorSpace);const ze=P.isVideoTexture!==!0,dt=Re.__version===void 0||fe===!0,Ee=j.dataReady;let Mt=A(P,me);Ct(s.TEXTURE_CUBE_MAP,P);let Ke;if(P.isDepthTexture){if(ke=M(P.format===vr,P.type),dt)if(ze)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ke,me.width,me.height);else for(let We=0;We<6;We++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,me.width,me.height,0,we,Se,null)}else if(Ne){ze&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,ke,me.width,me.height);for(let We=0;We<6;We++){Ke=W[We].mipmaps;for(let xt=0;xt<Ke.length;xt++){const tn=Ke[xt];P.format!==Ji?we!==null?ze?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt,0,0,tn.width,tn.height,we,tn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt,ke,tn.width,tn.height,0,tn.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt,0,0,tn.width,tn.height,we,Se,tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt,ke,tn.width,tn.height,0,we,Se,tn.data)}}}else{if(Ke=P.mipmaps,ze&&dt){Ke.length>0&&Mt++;const We=ct(W[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,ke,We.width,We.height)}for(let We=0;We<6;We++)if(De){ze?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,W[We].width,W[We].height,we,Se,W[We].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,W[We].width,W[We].height,0,we,Se,W[We].data);for(let xt=0;xt<Ke.length;xt++){const Nn=Ke[xt].image[We].image;ze?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt+1,0,0,Nn.width,Nn.height,we,Se,Nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt+1,ke,Nn.width,Nn.height,0,we,Se,Nn.data)}}else{ze?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,we,Se,W[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,we,Se,W[We]);for(let xt=0;xt<Ke.length;xt++){const tn=Ke[xt];ze?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt+1,0,0,we,Se,tn.image[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,xt+1,ke,we,Se,tn.image[We])}}}U(P)&&P.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),Re.__version=j.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Ge(F,P,te,fe,j,Re){const Ae=o.convert(te.format,te.colorSpace),ge=o.convert(te.type),ve=T(te.internalFormat,Ae,ge,te.normalized,te.colorSpace),Ne=i.get(P),De=i.get(te);if(De.__renderTarget=P,!Ne.__hasExternalTextures){const W=Math.max(1,P.width>>Re),me=Math.max(1,P.height>>Re);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,Re,ve,W,me,P.depth,0,Ae,ge,null):t.texImage2D(j,Re,ve,W,me,0,Ae,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Te(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,j,De.__webglTexture,0,ut(P)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,j,De.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(F,P,te){if(s.bindRenderbuffer(s.RENDERBUFFER,F),P.depthBuffer){const fe=P.depthTexture,j=fe&&fe.isDepthTexture?fe.type:null,Re=M(P.stencilBuffer,j),Ae=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(P)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(P),Re,P.width,P.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(P),Re,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Re,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,F)}else{const fe=P.textures;for(let j=0;j<fe.length;j++){const Re=fe[j],Ae=o.convert(Re.format,Re.colorSpace),ge=o.convert(Re.type),ve=T(Re.internalFormat,Ae,ge,Re.normalized,Re.colorSpace);Te(P)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(P),ve,P.width,P.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(P),ve,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ve,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(F,P,te){const fe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(P.depthTexture);j.__renderTarget=P;const Re=fe?P.depthTexture.image[0]:P.depthTexture.image;(!j.__webglTexture||Re.width!==P.width||Re.height!==P.height)&&(Re.width=P.width,Re.height=P.height,P.depthTexture.needsUpdate=!0),fe?xe(P.depthTexture,0):_e(P.depthTexture,0);const Ae=j.__webglTexture,ge=ut(P),ve=fe?s.TEXTURE_CUBE_MAP_POSITIVE_X+te:s.TEXTURE_2D,Ne=P.depthTexture.format===vr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===Mr)Te(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ve,Ae,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ve,Ae,0);else if(P.depthTexture.format===vr)Te(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ve,Ae,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ve,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(F){const P=i.get(F),te=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const fe=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),fe){const j=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,fe.removeEventListener("dispose",j)};fe.addEventListener("dispose",j),P.__depthDisposeCallback=j}P.__boundDepthTexture=fe}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(te)for(let fe=0;fe<6;fe++)mt(P.__webglFramebuffer[fe],F,fe);else F.texture.mipmaps.length>0?mt(P.__webglFramebuffer[0],F,0):mt(P.__webglFramebuffer,F,0);else if(te){P.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[fe]),P.__webglDepthbuffer[fe]===void 0)P.__webglDepthbuffer[fe]=s.createRenderbuffer(),Ye(P.__webglDepthbuffer[fe],F,!1);else{const j=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Re)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),Ye(P.__webglDepthbuffer,F,!1);else{const j=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(F,P,te){const fe=i.get(F);P!==void 0&&Ge(fe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Vt(F)}function lt(F){const P=F.texture,te=i.get(F),fe=i.get(P);F.addEventListener("dispose",V),I(F);const j=F.textures,Re=F.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=P.version,c.memory.textures++),Re){te.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(P.mipmaps.length>0){te.__webglFramebuffer[ge]=[];for(let ve=0;ve<P.mipmaps.length;ve++)te.__webglFramebuffer[ge][ve]=s.createFramebuffer()}else te.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(P.mipmaps.length>0){te.__webglFramebuffer=[];for(let ge=0;ge<P.mipmaps.length;ge++)te.__webglFramebuffer[ge]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let ge=0,ve=j.length;ge<ve;ge++){const Ne=i.get(j[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&Te(F)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ge=0;ge<j.length;ge++){const ve=j[ge];te.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[ge]);const Ne=o.convert(ve.format,ve.colorSpace),De=o.convert(ve.type),W=T(ve.internalFormat,Ne,De,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),me=ut(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,me,W,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,te.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,P);for(let ge=0;ge<6;ge++)if(P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)Ge(te.__webglFramebuffer[ge][ve],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ve);else Ge(te.__webglFramebuffer[ge],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);U(P)?C(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ge=0,ve=j.length;ge<ve;ge++){const Ne=j[ge],De=i.get(Ne);let W=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(W=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(W,De.__webglTexture),Ct(W,Ne),Ge(te.__webglFramebuffer,F,Ne,s.COLOR_ATTACHMENT0+ge,W,0),U(Ne)&&C(W)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ge=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,fe.__webglTexture),Ct(ge,P),P.mipmaps.length>0)for(let ve=0;ve<P.mipmaps.length;ve++)Ge(te.__webglFramebuffer[ve],F,P,s.COLOR_ATTACHMENT0,ge,ve);else Ge(te.__webglFramebuffer,F,P,s.COLOR_ATTACHMENT0,ge,0);U(P)?C(ge):P.mipmaps.length>0&&s.texParameteri(ge,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Vt(F)}function Y(F){const P=F.textures;for(let te=0,fe=P.length;te<fe;te++){const j=P[te];if(U(j)&&j.mipmapsAutoUpdate===!0){const Re=D(F),Ae=i.get(j).__webglTexture;t.bindTexture(Re,Ae),C(Re),t.unbindTexture()}}}const Tt=[];function gt(F){if(F.samples>0){if(Te(F)===!1){const P=F.textures,te=F.width,fe=F.height;let j=s.COLOR_BUFFER_BIT;const Re=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=i.get(F),ge=P.length>1;if(ge)for(let Ne=0;Ne<P.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ne=0;Ne<P.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);const De=i.get(P[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,te,fe,0,0,te,fe,j,s.NEAREST),d===!0&&(Tt.length=0,Tt.push(s.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Tt.push(Re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<P.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);const De=i.get(P[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&d){const P=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function ut(F){return Math.min(a.maxSamples,F.samples)}function Te(F){const P=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Bt(F){const P=c.render.frame;v.get(F)!==P&&(v.set(F,P),F.update())}function nt(F,P){const te=F.colorSpace,fe=F.format,j=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==Dc&&te!==jr&&(Ft.getTransfer(te)===Yt?(fe!==Ji||j!==fi)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",te)),P}function ct(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=ye,this.resetTextureUnits=X,this.getTextureUnits=k,this.setTextureUnits=ie,this.setTexture2D=_e,this.setTexture2DArray=Me,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=Ve,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Te,this.dispose=oe}function DA(s,e){function t(i,a=jr){let o;const c=Ft.getTransfer(a);if(i===fi)return s.UNSIGNED_BYTE;if(i===Eh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bv)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===zv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ov)return s.BYTE;if(i===kv)return s.SHORT;if(i===Do)return s.UNSIGNED_SHORT;if(i===wh)return s.INT;if(i===er)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===tr)return s.HALF_FLOAT;if(i===Hv)return s.ALPHA;if(i===Gv)return s.RGB;if(i===Ji)return s.RGBA;if(i===Mr)return s.DEPTH_COMPONENT;if(i===vr)return s.DEPTH_STENCIL;if(i===Ah)return s.RED;if(i===bh)return s.RED_INTEGER;if(i===Ts)return s.RG;if(i===Rh)return s.RG_INTEGER;if(i===Ch)return s.RGBA_INTEGER;if(i===wc||i===Ec||i===Tc||i===Ac)if(c===Yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===wc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===wc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ac)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bd||i===zd||i===Hd||i===Gd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===Lc||i===$d)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Vd||i===Wd)return c===Yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Xd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===qd)return o.COMPRESSED_R11_EAC;if(i===Yd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Lc)return o.COMPRESSED_RG11_EAC;if(i===$d)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jd||i===Kd||i===Zd||i===Jd||i===Qd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===jd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qd)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ih)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return c===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===uh||i===fh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ch)return c===Yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===hh||i===Nc||i===ph)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===dh)return o.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const UA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FA=`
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

}`;class OA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new r_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new As({vertexShader:UA,fragmentShader:FA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kA extends Cs{constructor(e,t){super();const i=this;let a=null,o=1,c=null,u="local-floor",d=1,h=null,v=null,_=null,m=null,g=null,w=null;const E=typeof XRWebGLBinding<"u",S=new OA,y={},b=t.getContextAttributes();let U=null,C=null;const D=[],T=[],M=new yt;let A=null,I=null;const N=new ui;N.viewport=new sn;const H=new ui;H.viewport=new sn;const V=[N,H],O=new XM;let K=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let _e=D[re];return _e===void 0&&(_e=new ud,D[re]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(re){let _e=D[re];return _e===void 0&&(_e=new ud,D[re]=_e),_e.getGripSpace()},this.getHand=function(re){let _e=D[re];return _e===void 0&&(_e=new ud,D[re]=_e),_e.getHandSpace()};function se(re){const _e=T.indexOf(re.inputSource);if(_e===-1)return;const Me=D[_e];Me!==void 0&&(Me.update(re.inputSource,re.frame,h||c),Me.dispatchEvent({type:re.type,data:re.inputSource}))}function B(){a.removeEventListener("select",se),a.removeEventListener("selectstart",se),a.removeEventListener("selectend",se),a.removeEventListener("squeeze",se),a.removeEventListener("squeezestart",se),a.removeEventListener("squeezeend",se),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",z);for(let re=0;re<D.length;re++){const _e=T[re];_e!==null&&(T[re]=null,D[re].disconnect(_e))}K=null,oe=null,S.reset();for(const re in y)delete y[re];if(e.setRenderTarget(U),g=null,m=null,_=null,a=null,C=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),I!==null){const re=I.camera;re.fov=I.fov,re.zoom=I.zoom,re.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){o=re,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){u=re,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(re){if(a=re,a!==null){if(U=e.getRenderTarget(),a.addEventListener("select",se),a.addEventListener("selectstart",se),a.addEventListener("selectend",se),a.addEventListener("squeeze",se),a.addEventListener("squeezestart",se),a.addEventListener("squeezeend",se),a.addEventListener("end",B),a.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Pe=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?vr:Mr,Pe=b.stencil?Ea:er);const Be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:o};_=this.getBinding(),m=_.createProjectionLayer(Be),a.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new Qi(m.textureWidth,m.textureHeight,{format:Ji,type:fi,depthTexture:new Aa(m.textureWidth,m.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(a,t,Me),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new Qi(g.framebufferWidth,g.framebufferHeight,{format:Ji,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await a.requestReferenceSpace(u),ye.setContext(a),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(re){for(let _e=0;_e<re.removed.length;_e++){const Me=re.removed[_e],Pe=T.indexOf(Me);Pe>=0&&(T[Pe]=null,D[Pe].disconnect(Me))}for(let _e=0;_e<re.added.length;_e++){const Me=re.added[_e];let Pe=T.indexOf(Me);if(Pe===-1){for(let Be=0;Be<D.length;Be++)if(Be>=T.length){T.push(Me),Pe=Be;break}else if(T[Be]===null){T[Be]=Me,Pe=Be;break}if(Pe===-1)break}const xe=D[Pe];xe&&xe.connect(Me)}}function q(re,_e){_e===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(_e.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(a===null)return;let _e=re.near,Me=re.far;S.texture!==null&&(S.depthNear>0&&(_e=S.depthNear),S.depthFar>0&&(Me=S.depthFar)),O.near=H.near=N.near=_e,O.far=H.far=N.far=Me,(K!==O.near||oe!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),K=O.near,oe=O.far),O.layers.mask=re.layers.mask|6,N.layers.mask=O.layers.mask&-5,H.layers.mask=O.layers.mask&-3;const Pe=re.parent,xe=O.cameras;q(O,Pe);for(let Be=0;Be<xe.length;Be++)q(xe[Be],Pe);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),I===null&&re.isPerspectiveCamera&&(I={camera:re,fov:re.fov,zoom:re.zoom}),X(re,O,Pe)};function X(re,_e,Me){Me===null?re.matrix.copy(_e.matrixWorld):(re.matrix.copy(Me.matrixWorld),re.matrix.invert(),re.matrix.multiply(_e.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(_e.projectionMatrix),re.projectionMatrixInverse.copy(_e.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Ta*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(m===null&&g===null))return d},this.setFoveation=function(re){d=re,m!==null&&(m.fixedFoveation=re),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=re)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(O)},this.getCameraTexture=function(re){return y[re]};let k=null;function ie(re,_e){if(v=_e.getViewerPose(h||c),w=_e,v!==null){const Me=v.views;g!==null&&(e.setRenderTargetFramebuffer(C,g.framebuffer),e.setRenderTarget(C));let Pe=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,Pe=!0);for(let ot=0;ot<Me.length;ot++){const Ct=Me[ot];let kt=null;if(g!==null)kt=g.getViewport(Ct);else{const en=_.getViewSubImage(m,Ct);kt=en.viewport,ot===0&&(e.setRenderTargetTextures(C,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(C))}let St=V[ot];St===void 0&&(St=new ui,St.layers.enable(ot),St.viewport=new sn,V[ot]=St),St.matrix.fromArray(Ct.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Ct.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(kt.x,kt.y,kt.width,kt.height),ot===0&&(O.matrix.copy(St.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pe===!0&&O.cameras.push(St)}const xe=a.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){_=i.getBinding();const ot=_.getDepthInformation(Me[0]);ot&&ot.isValid&&ot.texture&&S.init(ot,a.renderState)}if(xe&&xe.includes("camera-access")&&E){e.state.unbindTexture(),_=i.getBinding();for(let ot=0;ot<Me.length;ot++){const Ct=Me[ot].camera;if(Ct){let kt=y[Ct];kt||(kt=new r_,y[Ct]=kt);const St=_.getCameraImage(Ct);kt.sourceTexture=St}}}}for(let Me=0;Me<D.length;Me++){const Pe=T[Me],xe=D[Me];Pe!==null&&xe!==void 0&&xe.update(Pe,_e,h||c)}k&&k(re,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),w=null}const ye=new l_;ye.setAnimationLoop(ie),this.setAnimationLoop=function(re){k=re},this.dispose=function(){}}}const BA=new Kt,x_=new wt;x_.set(-1,0,0,0,1,0,0,0,1);function zA(s,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function i(S,y){y.color.getRGB(S.fogColor.value,s_(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function a(S,y,b,U,C){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(S,y):y.isMeshLambertMaterial?(o(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(S,y),_(S,y)):y.isMeshPhongMaterial?(o(S,y),v(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(S,y),m(S,y),y.isMeshPhysicalMaterial&&g(S,y,C)):y.isMeshMatcapMaterial?(o(S,y),w(S,y)):y.isMeshDepthMaterial?o(S,y):y.isMeshDistanceMaterial?(o(S,y),E(S,y)):y.isMeshNormalMaterial?o(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&u(S,y)):y.isPointsMaterial?d(S,y,b,U):y.isSpriteMaterial?h(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===qn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===qn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const b=e.get(y),U=b.envMap,C=b.envMapRotation;U&&(S.envMap.value=U,S.envMapRotation.value.setFromMatrix4(BA.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(x_),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function u(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,b,U){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*b,S.scale.value=U*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function m(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function g(S,y,b){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===qn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=b.texture,S.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const b=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(b.matrixWorld),S.nearDistance.value=b.shadow.camera.near,S.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function HA(s,e,t,i){let a={},o={};function c(b,U){const C=U.program;i.uniformBlockBinding(b,C,a[b.id])}function u(b,U){let C=a[b.id];C===void 0&&(w(b),C=d(b),a[b.id]=C,b.addEventListener("dispose",S));const D=U.program;i.updateUBOMapping(b,D);const T=e.render.frame;o[b.id]!==T&&(h(b),o[b.id]=T)}function d(b){const U=s.createBuffer(),C=b.__size,D=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,C,D),s.bindBuffer(s.UNIFORM_BUFFER,null),U}function h(b){const U=a[b.id],C=b.uniforms,D=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let T=0,M=C.length;T<M;T++){const A=C[T];if(Array.isArray(A))for(let I=0,N=A.length;I<N;I++)v(A[I],T,I,D);else v(A,T,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(b,U,C,D){if(m(b,U,C,D)===!0){const T=b.__offset,M=b.value;if(Array.isArray(M)){let A=0;for(let I=0;I<M.length;I++){const N=M[I],H=E(N,!0);_(N,b.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function _(b,U,C){typeof b=="number"||typeof b=="boolean"?U[C]=b:b.isMatrix3?(U[C]=b.elements[0],U[C+1]=b.elements[1],U[C+2]=b.elements[2],U[C+3]=0,U[C+4]=b.elements[3],U[C+5]=b.elements[4],U[C+6]=b.elements[5],U[C+7]=0,U[C+8]=b.elements[6],U[C+9]=b.elements[7],U[C+10]=b.elements[8],U[C+11]=0):ArrayBuffer.isView(b)?U.set(b.subarray(0,U.length-C),C):b.toArray(U,C)}function m(b,U,C,D){const T=b.value,M=U+"_"+C;if(Array.isArray(T)){D[M]===void 0&&(D[M]=[]);const A=D[M];let I=!1;for(let N=0;N<T.length;N++)g(T[N],A,N)===!0&&(I=!0);return I}return g(T,D,M)}function g(b,U,C){if(U[C]===void 0)return typeof b=="number"||typeof b=="boolean"?U[C]=b:ArrayBuffer.isView(b)?U[C]=b.slice():U[C]=b.clone(),!0;{const D=U[C];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return U[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(D.equals(b)===!1)return D.copy(b),!0}}return!1}function w(b){const U=b.uniforms;let C=0;const D=16;for(let M=0,A=U.length;M<A;M++){const I=Array.isArray(U[M])?U[M]:[U[M]];for(let N=0,H=I.length;N<H;N++){const V=I[N],O=Array.isArray(V.value)?V.value:[V.value],K=Array.isArray(U[M])||Array.isArray(V.value);let oe=C;for(let B=0,z=O.length;B<z;B++){const q=O[B],X=E(q,K),k=C%D,ie=k%X.boundary,ye=k+ie;C+=ie,ye!==0&&D-ye<X.storage&&(C+=D-ye),B===0&&(oe=C),C+=X.storage}const se=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new se((C-oe)/Float32Array.BYTES_PER_ELEMENT),V.__offset=oe}}const T=C%D;return T>0&&(C+=D-T),b.__size=C,b.__cache={},this}function E(b,U){const C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=16,C.storage=48):b.isMatrix4?(C.boundary=16,C.storage=64):b.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(C.boundary=16,C.storage=b.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",b),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function S(b){const U=b.target;U.removeEventListener("dispose",S),s.deleteBuffer(a[U.id]),delete a[U.id],delete o[U.id]}function y(){for(const b in a)s.deleteBuffer(a[b]);a={},o={}}return{bind:c,update:u,dispose:y}}const GA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function VA(){return ji===null&&(ji=new e_(GA,16,16,Ts,tr),ji.name="DFG_LUT",ji.minFilter=ni,ji.magFilter=ni,ji.wrapS=_r,ji.wrapT=_r,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class WA{constructor(e={}){const{canvas:t=VS(),context:i=null,depth:a=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:g=fi}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=c;const E=g,S=new Set([Ch,Rh,bh]),y=new Set([fi,er,Do,Ea,Eh,Th]),b=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let D=null,T=null;const M=[],A=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let H=!1,V=null,O=null,K=null,oe=null;this._outputColorSpace=mn;let se=0,B=0,z=null,q=-1,X=null;const k=new sn,ie=new sn;let ye=null;const re=new Pt(0);let _e=0,Me=t.width,Pe=t.height,xe=1,Be=null,Et=null;const ot=new sn(0,0,Me,Pe),Ct=new sn(0,0,Me,Pe);let kt=!1;const St=new Fo,en=new Fh;let $=!1,Z=!1;const Ge=new Kt,Ye=new ae,mt=new sn,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function lt(){return z===null?xe:1}let Y=i;function Tt(L,J){return t.getContext(L,J)}let gt,ut,Te,Bt,nt,ct,F,P,te,fe,j,Re,Ae,ge,ve,Ne,De,W,me,we,Se,ke,ze;try{const L={alpha:!0,depth:a,stencil:o,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yh}`),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",We,!1),Y===null){const J="webgl2";if(Y=Tt(J,L),Y===null)throw Tt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(L){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Gt("WebGLRenderer: "+L.message),L}function dt(){gt=new YE(Y),gt.init(),Se=new DA(Y,gt),ut=new FE(Y,gt,e,Se),Te=new NA(Y,gt),ut.reversedDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),O=Y.createFramebuffer(),K=Y.createFramebuffer(),oe=Y.createFramebuffer(),Bt=new KE(Y),nt=new _A,ct=new IA(Y,gt,Te,nt,ut,Se,Bt),F=new qE(N),P=new $M(Y),ke=new DE(Y,P),te=new $E(Y,P,Bt,ke),fe=new JE(Y,te,P,ke,Bt),W=new ZE(Y,ut,ct),ve=new OE(nt),j=new vA(N,F,gt,ut,ke,ve),Re=new zA(N,nt),Ae=new yA,ge=new AA(gt),De=new IE(N,F,Te,fe,w,d),Ne=new LA(N,fe,ut),ze=new HA(Y,Bt,ut,Te),me=new UE(Y,gt,Bt),we=new jE(Y,gt,Bt),Bt.programs=j.programs,N.capabilities=ut,N.extensions=gt,N.properties=nt,N.renderLists=Ae,N.shadowMap=Ne,N.state=Te,N.info=Bt}E!==fi&&(I=new eT(E,t.width,t.height,u,a,o));const Ee=new kA(N,Y);this.xr=Ee,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const L=gt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=gt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(L){L===void 0||L===xe||(xe=L,this.setSize(Me,Pe,!1))},this.getSize=function(L){return L.set(Me,Pe)},this.setSize=function(L,J,de=!0){if(Ee.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=L,Pe=J,t.width=Math.floor(L*xe),t.height=Math.floor(J*xe),de===!0&&(t.style.width=L+"px",t.style.height=J+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(Me*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(L,J,de){Me=L,Pe=J,xe=de,t.width=Math.floor(L*de),t.height=Math.floor(J*de),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(E===fi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(ot)},this.setViewport=function(L,J,de,ce){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,J,de,ce),Te.viewport(k.copy(ot).multiplyScalar(lt()).round())},this.getScissor=function(L){return L.copy(Ct)},this.setScissor=function(L,J,de,ce){L.isVector4?Ct.set(L.x,L.y,L.z,L.w):Ct.set(L,J,de,ce),Te.scissor(ie.copy(Ct).multiplyScalar(lt()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(L){Te.setScissorTest(kt=L)},this.setOpaqueSort=function(L){Be=L},this.setTransparentSort=function(L){Et=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,de=!0){let ce=0;if(L){let le=!1;if(z!==null){const Fe=z.texture.format;le=S.has(Fe)}if(le){const Fe=z.texture.type,Ze=y.has(Fe),Oe=De.getClearColor(),Xe=De.getClearAlpha(),st=Oe.r,ft=Oe.g,At=Oe.b;Ze?(b[0]=st,b[1]=ft,b[2]=At,b[3]=Xe,Y.clearBufferuiv(Y.COLOR,0,b)):(U[0]=st,U[1]=ft,U[2]=At,U[3]=Xe,Y.clearBufferiv(Y.COLOR,0,U))}else ce|=Y.COLOR_BUFFER_BIT}J&&(ce|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ce|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&Y.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),V=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",We,!1),I!==null&&I.dispose(),De.dispose(),Ae.dispose(),ge.dispose(),ct.dispose(),nt.dispose(),F.dispose(),fe.dispose(),te.dispose(),ke.dispose(),ze.dispose(),j.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ko),Ee.removeEventListener("sessionend",ki),Bi.stop()};function Mt(L){L.preventDefault(),og("WebGLRenderer: Context Lost."),H=!0}function Ke(){og("WebGLRenderer: Context Restored."),H=!1;const L=Bt.autoReset,J=Ne.enabled,de=Ne.autoUpdate,ce=Ne.needsUpdate,le=Ne.type;dt(),Bt.autoReset=L,Ne.enabled=J,Ne.autoUpdate=de,Ne.needsUpdate=ce,Ne.type=le}function We(L){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function xt(L){const J=L.target;J.removeEventListener("dispose",xt),tn(J)}function tn(L){Nn(L),nt.remove(L)}function Nn(L){const J=nt.get(L).programs;J!==void 0&&(J.forEach(function(de){j.releaseProgram(de)}),(L.isShaderMaterial||L.isNodeMaterial)&&j.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,de,ce,le,Fe){J===null&&(J=Vt);const Ze=le.isMesh&&le.matrixWorld.determinantAffine()<0,Oe=Oa(L,J,de,ce,le);Te.setMaterial(ce,Ze);let Xe=de.index,st=1;if(ce.wireframe===!0){if(Xe=te.getWireframeAttribute(de),Xe===void 0)return;st=2}const ft=de.drawRange,At=de.attributes.position;let et=ft.start*st,bt=(ft.start+ft.count)*st;Fe!==null&&(et=Math.max(et,Fe.start*st),bt=Math.min(bt,(Fe.start+Fe.count)*st)),Xe!==null?(et=Math.max(et,0),bt=Math.min(bt,Xe.count)):At!=null&&(et=Math.max(et,0),bt=Math.min(bt,At.count));const Jt=bt-et;if(Jt<0||Jt===1/0)return;ke.setup(le,ce,Oe,de,Xe);let Xt,Wt=me;if(Xe!==null&&(Xt=P.get(Xe),Wt=we,Wt.setIndex(Xt)),le.isMesh)ce.wireframe===!0?(Te.setLineWidth(ce.wireframeLinewidth*lt()),Wt.setMode(Y.LINES)):Wt.setMode(Y.TRIANGLES);else if(le.isLine){let un=ce.linewidth;un===void 0&&(un=1),Te.setLineWidth(un*lt()),le.isLineSegments?Wt.setMode(Y.LINES):le.isLineLoop?Wt.setMode(Y.LINE_LOOP):Wt.setMode(Y.LINE_STRIP)}else le.isPoints?Wt.setMode(Y.POINTS):le.isSprite&&Wt.setMode(Y.TRIANGLES);if(le.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const un=le._multiDrawStarts,Je=le._multiDrawCounts,_n=le._multiDrawCount,it=Xe?P.get(Xe).bytesPerElement:1,zi=nt.get(ce).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)zi.setValue(Y,"_gl_DrawID",xn),Wt.render(un[xn]/it,Je[xn])}else if(le.isInstancedMesh)Wt.renderInstances(et,Jt,le.count);else if(de.isInstancedBufferGeometry){const un=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Je=Math.min(de.instanceCount,un);Wt.renderInstances(et,Jt,Je)}else Wt.render(et,Jt)};function Ns(L,J,de,ce){V!==null&&L.isNodeMaterial&&V.setObject(ce,L),$===!0&&ve.setState(L,de,!1),L.transparent===!0&&L.side===Fi&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,ns(L,J,ce),L.side=Ms,L.needsUpdate=!0,ns(L,J,ce),L.side=Fi):ns(L,J,ce)}this.compile=function(L,J,de=null){de===null&&(de=L),V!==null&&V.renderStart(L,J,de),T=ge.get(de),T.init(J),A.push(T),de.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(T.pushLight(le),le.castShadow&&T.pushShadow(le))}),L!==de&&L.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(T.pushLight(le),le.castShadow&&T.pushShadow(le))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Z=this.localClippingEnabled,$=ve.init(this.clippingPlanes,Z),$===!0&&ve.setGlobalState(this.clippingPlanes,J),V!==null&&Ne.render(T.state.shadowsArray,de,J);const ce=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let Ze=0;Ze<Fe.length;Ze++){const Oe=Fe[Ze];Ns(Oe,de,J,le),ce.add(Oe)}else Ns(Fe,de,J,le),ce.add(Fe)}),T=A.pop(),V!==null&&V.renderEnd(),ce},this.compileAsync=function(L,J,de=null){const ce=this.compile(L,J,de);return new Promise(le=>{function Fe(){if(ce.forEach(function(Ze){const Xe=nt.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ce.delete(Ze)}),ce.size===0){le(L);return}setTimeout(Fe,10)}gt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ia=null;function Xc(L){Ia&&Ia(L)}function ko(){Bi.stop()}function ki(){Bi.start()}const Bi=new l_;Bi.setAnimationLoop(Xc),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(L){Ia=L,Ee.setAnimationLoop(L),L===null?Bi.stop():Bi.start()},Ee.addEventListener("sessionstart",ko),Ee.addEventListener("sessionend",ki),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(L,J);const de=Ee.enabled===!0&&Ee.isPresenting===!0,ce=I!==null&&(z===null||de)&&I.begin(N,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(J),J=Ee.getCamera()),L.isScene===!0&&L.onBeforeRender(N,L,J,z),T=ge.get(L,A.length),T.init(J),T.state.textureUnits=ct.getTextureUnits(),A.push(T),Ge.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?en.setFromArrayCamera(J):St.setFromProjectionMatrix(Ge,Oi,J.reversedDepth),Z=this.localClippingEnabled,$=ve.init(this.clippingPlanes,Z),D=Ae.get(L,M.length),D.init(),M.push(D),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const Ze=N.xr.getDepthSensingMesh();Ze!==null&&Is(Ze,J,-1/0,N.sortObjects)}Is(L,J,0,N.sortObjects),D.finish(),V!==null&&V.updateLights(T.state.lightsArray),N.sortObjects===!0&&D.sort(Be,Et),Ve=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ve&&De.addToRenderList(D,L),this.info.autoReset===!0&&this.info.reset(),$===!0&&ve.beginShadows();const le=T.state.shadowsArray;if(Ne.render(le,L,J),$===!0&&ve.endShadows(),(ce&&I.hasRenderPass())===!1){const Ze=D.opaque,Oe=D.transmissive;if(T.setupLights(),J.isArrayCamera){const Xe=J.cameras;if(Oe.length>0)for(let st=0,ft=Xe.length;st<ft;st++){const At=Xe[st];Da(Ze,Oe,L,At)}Ve&&De.render(L);for(let st=0,ft=Xe.length;st<ft;st++){const At=Xe[st];Bo(D,L,At,At.viewport)}}else Oe.length>0&&Da(Ze,Oe,L,J),Ve&&De.render(L),Bo(D,L,J)}z!==null&&B===0&&(ct.updateMultisampleRenderTarget(z),ct.updateRenderTargetMipmap(z)),ce&&I.end(N),L.isScene===!0&&L.onAfterRender(N,L,J),ke.resetDefaultState(),q=-1,X=null,A.pop(),A.length>0?(T=A[A.length-1],ct.setTextureUnits(T.state.textureUnits),$===!0&&ve.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?D=M[M.length-1]:D=null,V!==null&&V.renderEnd()};function Is(L,J,de,ce){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)de=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){const Ze=J.isArrayCamera?en:St;if(!L.frustumCulled||L.intersectsFrustum(Ze)){ce&&mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ge);const Oe=fe.update(L),Xe=L.material;Xe.visible&&D.push(L,Oe,Xe,de,mt.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){const Ze=J.isArrayCamera?en:St;if(!L.frustumCulled||L.intersectsFrustum(Ze)){const Oe=fe.update(L),Xe=L.material;if(ce&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),mt.copy(L.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),mt.copy(Oe.boundingSphere.center)),mt.applyMatrix4(L.matrixWorld).applyMatrix4(Ge)),Array.isArray(Xe)){const st=Oe.groups;for(let ft=0,At=st.length;ft<At;ft++){const et=st[ft],bt=Xe[et.materialIndex];bt&&bt.visible&&D.push(L,Oe,bt,de,mt.z,et,J)}}else Xe.visible&&D.push(L,Oe,Xe,de,mt.z,null,J)}}}const Fe=L.children;for(let Ze=0,Oe=Fe.length;Ze<Oe;Ze++)Is(Fe[Ze],J,de,ce)}function Bo(L,J,de,ce){const{opaque:le,transmissive:Fe,transparent:Ze}=L;T.setupLightsView(de),$===!0&&ve.setGlobalState(N.clippingPlanes,de),ce&&Te.viewport(k.copy(ce)),le.length>0&&ts(le,J,de),Fe.length>0&&ts(Fe,J,de),Ze.length>0&&ts(Ze,J,de),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Da(L,J,de,ce){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ce.id]===void 0){const et=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ce.id]=new Qi(1,1,{generateMipmaps:!0,type:et?tr:fi,minFilter:wa,samples:Math.max(4,ut.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const Fe=T.state.transmissionRenderTarget[ce.id],Ze=ce.viewport||k;Fe.setSize(Ze.z*N.transmissionResolutionScale,Ze.w*N.transmissionResolutionScale);const Oe=N.getRenderTarget(),Xe=N.getActiveCubeFace(),st=N.getActiveMipmapLevel();N.setRenderTarget(Fe),N.getClearColor(re),_e=N.getClearAlpha(),_e<1&&N.setClearColor(16777215,.5),N.clear(),Ve&&De.render(de);const ft=N.toneMapping;N.toneMapping=yr;const At=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),T.setupLightsView(ce),$===!0&&ve.setGlobalState(N.clippingPlanes,ce),ts(L,de,ce),ct.updateMultisampleRenderTarget(Fe),ct.updateRenderTargetMipmap(Fe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let bt=0,Jt=J.length;bt<Jt;bt++){const Xt=J[bt],{object:Wt,geometry:un,material:Je,group:_n}=Xt;if(Je.side===Fi&&Wt.layers.test(ce.layers)){const it=Je.side;Je.side=qn,Je.needsUpdate=!0,Ua(Wt,de,ce,un,Je,_n),Je.side=it,Je.needsUpdate=!0,et=!0}}et===!0&&(ct.updateMultisampleRenderTarget(Fe),ct.updateRenderTargetMipmap(Fe))}N.setRenderTarget(Oe,Xe,st),N.setClearColor(re,_e),At!==void 0&&(ce.viewport=At),N.toneMapping=ft}function ts(L,J,de){const ce=J.isScene===!0?J.overrideMaterial:null;for(let le=0,Fe=L.length;le<Fe;le++){const Ze=L[le],{object:Oe,geometry:Xe,group:st}=Ze;let ft=Ze.material;ft.allowOverride===!0&&ce!==null&&(ft=ce),Oe.layers.test(de.layers)&&Ua(Oe,J,de,Xe,ft,st)}}function Ua(L,J,de,ce,le,Fe){V!==null&&le.isNodeMaterial&&V.setObject(L,le),L.onBeforeRender(N,J,de,ce,le,Fe),L.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(N,J,de,ce,L,Fe),le.transparent===!0&&le.side===Fi&&le.forceSinglePass===!1?(le.side=qn,le.needsUpdate=!0,N.renderBufferDirect(de,J,ce,le,L,Fe),le.side=Ms,le.needsUpdate=!0,N.renderBufferDirect(de,J,ce,le,L,Fe),le.side=Fi):N.renderBufferDirect(de,J,ce,le,L,Fe),L.onAfterRender(N,J,de,ce,le,Fe)}function Fa(L){let J=0;for(const de of L)de.texture!==null&&J++;return J}function ns(L,J,de){J.isScene!==!0&&(J=Vt);const ce=nt.get(L),le=T.state.lights,Fe=T.state.shadowsArray,Ze=le.state.version,Oe=j.getParameters(L,le.state,Fe,J,de,T.state.lightProbeGridArray),Xe=j.getProgramCacheKey(Oe);let st=ce.programs;ce.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,ce.fog=J.fog;const ft=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ce.envMap=F.get(L.envMap||ce.environment,ft),ce.envMapRotation=ce.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",xt),st=new Map,ce.programs=st,ce.programVariants=new Map);let At=st.get(Xe);if(At!==void 0){if(ce.currentProgram===At&&ce.lightsStateVersion===Ze)return zo(L,Oe),At}else Oe.uniforms=j.getUniforms(L),V!==null&&L.isNodeMaterial&&V.build(L,de,Oe),L.onBeforeCompile(Oe,N),At=j.acquireProgram(Oe,Xe),st.set(Xe,At),ce.uniforms=Oe.uniforms;const et=ce.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(et.clippingPlanes=ve.uniform),zo(L,Oe),ce.needsLights=Ds(L),ce.lightsStateVersion=Ze,ce.needsLights&&(et.ambientLightColor.value=le.state.ambient,et.sunLights.value=le.state.sun,et.sunLightShadows.value=le.state.sunShadow,et.directionalLights.value=le.state.directional,et.directionalLightShadows.value=le.state.directionalShadow,et.spotLights.value=le.state.spot,et.spotLightShadows.value=le.state.spotShadow,et.rectAreaLights.value=le.state.rectArea,et.ltc_1.value=le.state.rectAreaLTC1,et.ltc_2.value=le.state.rectAreaLTC2,et.pointLights.value=le.state.point,et.pointLightShadows.value=le.state.pointShadow,et.hemisphereLights.value=le.state.hemi,et.sunShadowMatrix.value=le.state.sunShadowMatrix,et.sunShadowCascade.value=le.state.sunShadowCascade,et.directionalShadowMatrix.value=le.state.directionalShadowMatrix,et.spotLightMatrix.value=le.state.spotLightMatrix,et.spotLightMap.value=le.state.spotLightMap,et.pointShadowMatrix.value=le.state.pointShadowMatrix),ce.numLightProbeGrids=Fa(T.state.lightProbeGridArray),ce.currentProgram=At,ce.uniformsList=null,At}function qc(L,J,de,ce,le){const Fe=nt.get(L),Ze=Fe.currentProgram.id+","+ce+","+le;let Oe=Fe.programVariants.get(Ze);return Oe===void 0?(Oe=ns(L,J,de),Fe.programVariants.set(Ze,Oe)):(Fe.currentProgram=Oe,Fe.uniformsList=null,Fe.outputColorSpace=ce,Fe.toneMapping=le),Oe}function an(L){if(L.uniformsList===null){const J=L.currentProgram.getUniforms();L.uniformsList=bc.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function zo(L,J){const de=nt.get(L);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function Oa(L,J,de,ce,le){J.isScene!==!0&&(J=Vt),ct.resetTextureUnits();const Fe=J.fog,Ze=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?J.environment:null,Oe=z===null?N.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ft.workingColorSpace,Xe=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,st=F.get(ce.envMap||Ze,Xe),ft=ce.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,At=!!de.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),et=!!de.morphAttributes.position,bt=!!de.morphAttributes.normal,Jt=!!de.morphAttributes.color;let Xt=yr;ce.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xt=N.toneMapping);const Wt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,un=Wt!==void 0?Wt.length:0,Je=nt.get(ce),_n=T.state.lights;if($===!0&&(Z===!0||L!==X)){const Ot=L===X&&ce.id===q;ve.setState(ce,L,Ot)}let it=!1,zi=!1;ce.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==_n.state.version||le.isBatchedMesh&&Je.batching===!1||!le.isBatchedMesh&&Je.batching===!0||le.isBatchedMesh&&Je.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Je.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Je.instancing===!1||!le.isInstancedMesh&&Je.instancing===!0||le.isSkinnedMesh&&Je.skinning===!1||!le.isSkinnedMesh&&Je.skinning===!0||le.isInstancedMesh&&Je.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Je.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Je.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Je.instancingMorph===!1&&le.morphTexture!==null||Je.envMap!==st||ce.fog===!0&&Je.fog!==Fe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ve.numPlanes||Je.numIntersection!==ve.numIntersection)||Je.vertexAlphas!==ft||Je.vertexTangents!==At||Je.morphTargets!==et||Je.morphNormals!==bt||Je.morphColors!==Jt||Je.morphTargetsCount!==un||Je.numLightProbeGrids!==Fa(T.state.lightProbeGridArray)?it=!0:(Je.outputColorSpace!==Oe||Je.toneMapping!==Xt)&&(zi=!0):(it=!0,Je.__version=ce.version);let xn=Je.currentProgram;(it===!0||zi===!0)&&(xn=zi===!0?qc(ce,J,le,Oe,Xt):ns(ce,J,le),V&&ce.isNodeMaterial&&V.onUpdateProgram(ce,xn,Je));let Er=!1,Si=!1,Hi=!1;const It=xn.getUniforms(),fn=Je.uniforms;if(Te.useProgram(xn.program)&&(Er=!0,Si=!0,Hi=!0),ce.id!==q&&(q=ce.id,Si=!0),Er||X!==L){Te.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),It.setValue(Y,"projectionMatrix",L.projectionMatrix),It.setValue(Y,"viewMatrix",L.matrixWorldInverse);const jt=It.map.cameraPosition;jt!==void 0&&jt.setValue(Y,Ye.setFromMatrixPosition(L.matrixWorld)),ut.logarithmicDepthBuffer&&It.setValue(Y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&It.setValue(Y,"isOrthographic",L.isOrthographicCamera===!0),X!==L&&(X=L,Si=!0,Hi=!0)}if(Je.needsLights&&(_n.state.sunShadowMap.length>0&&It.setValue(Y,"sunShadowMap",_n.state.sunShadowMap,ct),_n.state.directionalShadowMap.length>0&&It.setValue(Y,"directionalShadowMap",_n.state.directionalShadowMap,ct),_n.state.spotShadowMap.length>0&&It.setValue(Y,"spotShadowMap",_n.state.spotShadowMap,ct),_n.state.pointShadowMap.length>0&&It.setValue(Y,"pointShadowMap",_n.state.pointShadowMap,ct)),le.isSkinnedMesh){It.setOptional(Y,le,"bindMatrix"),It.setOptional(Y,le,"bindMatrixInverse");const Ot=le.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),It.setValue(Y,"boneTexture",Ot.boneTexture,ct))}le.isBatchedMesh&&(It.setOptional(Y,le,"batchingTexture"),It.setValue(Y,"batchingTexture",le._matricesTexture,ct),It.setOptional(Y,le,"batchingIdTexture"),It.setValue(Y,"batchingIdTexture",le._indirectTexture,ct),It.setOptional(Y,le,"batchingColorTexture"),le._colorsTexture!==null&&It.setValue(Y,"batchingColorTexture",le._colorsTexture,ct));const In=de.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&W.update(le,de,xn),(Si||Je.receiveShadow!==le.receiveShadow)&&(Je.receiveShadow=le.receiveShadow,It.setValue(Y,"receiveShadow",le.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&J.environment!==null&&(fn.envMapIntensity.value=J.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=VA()),Si){if(It.setValue(Y,"toneMappingExposure",N.toneMappingExposure),Je.needsLights&&Ho(fn,Hi),Fe&&ce.fog===!0&&Re.refreshFogUniforms(fn,Fe),Re.refreshMaterialUniforms(fn,ce,xe,Pe,T.state.transmissionRenderTarget[L.id]),Je.needsLights&&Je.numLightProbeGrids>0){const Ot=C;let jt=0;for(const yn of T.state.lightProbeGridArray)yn.texture!==null&&(Ot.textures[jt]=yn.texture,Ot.min[jt]=yn.boundingBox.min,Ot.max[jt]=yn.boundingBox.max,Ot.resolution[jt]=yn.resolution,Ot.intensity[jt]=yn.intensity,jt++);for(const yn in Ot)Ot[yn].length=jt;fn.probesSH.value=Ot.textures,fn.probesMin.value=Ot.min,fn.probesMax.value=Ot.max,fn.probesResolution.value=Ot.resolution,fn.probesIntensity.value=Ot.intensity}bc.upload(Y,an(Je),fn,ct)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(bc.upload(Y,an(Je),fn,ct),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&It.setValue(Y,"center",le.center),It.setValue(Y,"modelViewMatrix",le.modelViewMatrix),It.setValue(Y,"normalMatrix",le.normalMatrix),It.setValue(Y,"modelMatrix",le.matrixWorld),ce.uniformsGroups!==void 0){const Ot=ce.uniformsGroups;for(let jt=0,yn=Ot.length;jt<yn;jt++){const Tr=Ot[jt];ze.update(Tr,xn),ze.bind(Tr,xn)}}return xn}function Ho(L,J){L.ambientLightColor.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Ds(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,J,de){const ce=nt.get(L);ce.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),nt.get(L.texture).__webglTexture=J,nt.get(L.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:de,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){const de=nt.get(L);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,de=0){z=L,se=J,B=de;let ce=null,le=!1,Fe=!1;if(L){const Oe=nt.get(L);if(Oe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(Y.FRAMEBUFFER,Oe.__webglFramebuffer),k.copy(L.viewport),ie.copy(L.scissor),ye=L.scissorTest,Te.viewport(k),Te.scissor(ie),Te.setScissorTest(ye),q=-1;return}else if(Oe.__webglFramebuffer===void 0)ct.setupRenderTarget(L);else if(Oe.__hasExternalTextures)ct.rebindTextures(L,nt.get(L.texture).__webglTexture,nt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ft=L.depthTexture;if(Oe.__boundDepthTexture!==ft){if(ft!==null&&nt.has(ft)&&(L.width!==ft.image.width||L.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(L)}}const Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Fe=!0);const st=nt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(st[J])?ce=st[J][de]:ce=st[J],le=!0):L.samples>0&&ct.useMultisampledRTT(L)===!1?ce=nt.get(L).__webglMultisampledFramebuffer:Array.isArray(st)?ce=st[de]:ce=st,k.copy(L.viewport),ie.copy(L.scissor),ye=L.scissorTest}else k.copy(ot).multiplyScalar(xe).round(),ie.copy(Ct).multiplyScalar(xe).round(),ye=kt;if(de!==0&&(ce=O),Te.bindFramebuffer(Y.FRAMEBUFFER,ce)&&Te.drawBuffers(L,ce),Te.viewport(k),Te.scissor(ie),Te.setScissorTest(ye),le){const Oe=nt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+J,Oe.__webglTexture,de)}else if(Fe){const Oe=J;for(let Xe=0;Xe<L.textures.length;Xe++){const st=nt.get(L.textures[Xe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Xe,st.__webglTexture,de,Oe)}}else if(L!==null&&de!==0){const Oe=nt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Oe.__webglTexture,de)}q=-1};function Go(L){const J=nt.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=ut.textureFormatReadable(L.format),J.__typeReadable=ut.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,de,ce,le,Fe,Ze,Oe=0){if(!(L&&L.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=nt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){const st=Te.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,Xe);try{const ft=L.textures[Oe],At=ft.format,et=ft.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);const bt=Go(ft);if(bt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-ce&&de>=0&&de<=L.height-le&&Y.readPixels(J,de,ce,le,Se.convert(At),Se.convert(et),Fe)}finally{Te.bindFramebuffer(Y.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(L,J,de,ce,le,Fe,Ze,Oe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=nt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(J>=0&&J<=L.width-ce&&de>=0&&de<=L.height-le){const st=Te.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,Xe);const ft=L.textures[Oe],At=ft.format,et=ft.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Oe);const bt=Go(ft);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Jt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Fe.byteLength,Y.STREAM_READ),Y.readPixels(J,de,ce,le,Se.convert(At),Se.convert(et),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(Y.READ_FRAMEBUFFER,st);const Xt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await WS(Y,Xt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Jt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Fe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Jt),Y.deleteSync(Xt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,de=0){const ce=Math.pow(2,-de),le=Math.floor(L.image.width*ce),Fe=Math.floor(L.image.height*ce),Ze=J!==null?J.x:0,Oe=J!==null?J.y:0;ct.setTexture2D(L,0),Te.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,de,0,0,Ze,Oe,le,Fe),Te.unbindTexture()},this.copyTextureToTexture=function(L,J,de=null,ce=null,le=0,Fe=0){let Ze,Oe,Xe,st,ft,At,et,bt,Jt;const Xt=L.isCompressedTexture?L.mipmaps[Fe]:L.image;if(de!==null)Ze=de.max.x-de.min.x,Oe=de.max.y-de.min.y,Xe=de.isBox3?de.max.z-de.min.z:1,st=de.min.x,ft=de.min.y,At=de.isBox3?de.min.z:0;else{const It=Math.pow(2,-le);Ze=Math.floor(L.width*It),Oe=Math.floor(L.height*It),L.isDataArrayTexture?Xe=Xt.depth:L.isData3DTexture?Xe=Math.floor(Xt.depth*It):Xe=1,st=0,ft=0,At=0}ce!==null?(et=ce.x,bt=ce.y,Jt=ce.z):(et=0,bt=0,Jt=0);const Wt=Se.convert(J.format),un=Se.convert(J.type);let Je;J.isData3DTexture?(ct.setTexture3D(J,0),Je=Y.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ct.setTexture2DArray(J,0),Je=Y.TEXTURE_2D_ARRAY):(ct.setTexture2D(J,0),Je=Y.TEXTURE_2D),Te.activeTexture(Y.TEXTURE0),Te.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,J.flipY),Te.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Te.pixelStorei(Y.UNPACK_ALIGNMENT,J.unpackAlignment);const _n=Te.getParameter(Y.UNPACK_ROW_LENGTH),it=Te.getParameter(Y.UNPACK_IMAGE_HEIGHT),zi=Te.getParameter(Y.UNPACK_SKIP_PIXELS),xn=Te.getParameter(Y.UNPACK_SKIP_ROWS),Er=Te.getParameter(Y.UNPACK_SKIP_IMAGES);Te.pixelStorei(Y.UNPACK_ROW_LENGTH,Xt.width),Te.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Xt.height),Te.pixelStorei(Y.UNPACK_SKIP_PIXELS,st),Te.pixelStorei(Y.UNPACK_SKIP_ROWS,ft),Te.pixelStorei(Y.UNPACK_SKIP_IMAGES,At);const Si=L.isDataArrayTexture||L.isData3DTexture,Hi=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){const It=nt.get(L),fn=nt.get(J),In=nt.get(It.__renderTarget),Ot=nt.get(fn.__renderTarget);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,In.__webglFramebuffer),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let jt=0;jt<Xe;jt++)Si&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nt.get(L).__webglTexture,le,At+jt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nt.get(J).__webglTexture,Fe,Jt+jt)),Y.blitFramebuffer(st,ft,st+Ze,ft+Oe,et,bt,et+Ze,bt+Oe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||nt.has(L)){const It=nt.get(L),fn=nt.get(J);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,K),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,oe);for(let In=0;In<Xe;In++)Si?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,It.__webglTexture,le,At+In):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,It.__webglTexture,le),Hi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,fn.__webglTexture,Fe,Jt+In):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,fn.__webglTexture,Fe),le!==0?Y.blitFramebuffer(st,ft,st+Ze,ft+Oe,et,bt,et+Ze,bt+Oe,Y.COLOR_BUFFER_BIT,Y.NEAREST):Hi?Y.copyTexSubImage3D(Je,Fe,et,bt,Jt+In,st,ft,Ze,Oe):Y.copyTexSubImage2D(Je,Fe,et,bt,st,ft,Ze,Oe);Te.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Hi?L.isDataTexture||L.isData3DTexture?Y.texSubImage3D(Je,Fe,et,bt,Jt,Ze,Oe,Xe,Wt,un,Xt.data):J.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,Fe,et,bt,Jt,Xt.width,Xt.height,Xe,Wt,Xt.data):Y.texSubImage3D(Je,Fe,et,bt,Jt,Ze,Oe,Xe,Wt,un,Xt):L.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Fe,et,bt,Ze,Oe,Wt,un,Xt.data):L.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Fe,et,bt,Xt.width,Xt.height,Wt,Xt.data):Y.texSubImage2D(Y.TEXTURE_2D,Fe,et,bt,Ze,Oe,Wt,un,Xt);Te.pixelStorei(Y.UNPACK_ROW_LENGTH,_n),Te.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,it),Te.pixelStorei(Y.UNPACK_SKIP_PIXELS,zi),Te.pixelStorei(Y.UNPACK_SKIP_ROWS,xn),Te.pixelStorei(Y.UNPACK_SKIP_IMAGES,Er),Fe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Y.generateMipmap(Je),Te.unbindTexture()},this.initRenderTarget=function(L){nt.get(L).__webglFramebuffer===void 0&&ct.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ct.setTextureCube(L,0):L.isData3DTexture?ct.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ct.setTexture2DArray(L,0):ct.setTexture2D(L,0),Te.unbindTexture()},this.resetState=function(){se=0,B=0,z=null,Te.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}class XA extends Zv{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Pn;e.deleteAttribute("uv");const t=new qt({side:qn}),i=new qt,a=new mh(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const o=new at(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const c=new CM(e,i,6),u=new Ln;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),c.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),c.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),c.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),c.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),c.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),c.setMatrixAt(5,u.matrix),this.add(c);const d=new at(e,_a(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const h=new at(e,_a(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const v=new at(e,_a(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new at(e,_a(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new at(e,_a(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new at(e,_a(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _a(s){return new OM({color:0,emissive:16777215,emissiveIntensity:s})}const xc=["#ff4f7a","#ffd23f","#4fc3ff","#7cff6b","#ff9a3f","#c27bff","#ffffff"],lv=["#ff3f7f","#ffd43b","#39b8ff","#52f088","#c26eff","#ff8e30","#ff6ac1"];function qA(s,e){s.beginPath();for(let t=0;t<10;t++){const i=t%2===0?e:e*.45,a=t*Math.PI/5-Math.PI/2;t===0?s.moveTo(Math.cos(a)*i,Math.sin(a)*i):s.lineTo(Math.cos(a)*i,Math.sin(a)*i)}s.closePath(),s.fill()}function Lo(s,e,t,i,a,o){const c=Math.min(o??a/2,i/2,a/2);s.beginPath(),s.moveTo(e+c,t),s.arcTo(e+i,t,e+i,t+a,c),s.arcTo(e+i,t+a,e,t+a,c),s.arcTo(e,t+a,e,t,c),s.arcTo(e,t,e+i,t,c),s.closePath()}function cv(s){if(!s||s.mode!=="aim"||s.pts.length<2)return null;const e=s.pts[s.pts.length-1],t=e.x-s.sx,i=e.y-s.sy,a=Math.hypot(t,i);if(i>-12||a<16)return null;const o=s.pts[Math.floor(s.pts.length/2)],c=Math.atan2(o.x-s.sx,-(o.y-s.sy)||1),u=Math.atan2(e.x-o.x,-(e.y-o.y)||1),d=s.pts.length>4?$t((u-c)*.9,-1,1):0;return{ang:$t(Math.atan2(t,-i)*.22,-.15,.15),pow:$t(a/230,.18,1),spin:d}}function YA(s,e){if(s.mode!=="aim")return null;const t=s.pts,i=t[t.length-1];let a=t.length-1;for(;a>0&&i.t-t[a-1].t<150;)a--;const o=t[Math.max(0,Math.min(a,t.length-2))],c=i.x-o.x,u=i.y-o.y,d=Math.max(16,i.t-o.t)/1e3,h=i.x-s.sx,v=i.y-s.sy,_=Math.hypot(h,v);if(v>-28||_<34)return null;const m=Math.hypot(c,u)/d,g=$t(4.6+m*.0044+Math.min(_,300)*.0042,4.6,11.4),w=$t(Math.atan2(h,-v)*.22,-.15,.15),E=t[Math.floor(t.length/2)],S=Math.atan2(E.x-s.sx,-(E.y-s.sy)||1),y=Math.atan2(i.x-E.x,-(i.y-E.y)||1),b=t.length>5?$t((y-S)*.9,-1,1):0;return{x:$t(e,-.4,.4),ang:w,power:g,spin:b}}function $A(s,e){const t=Math.max(0,s.ballFrames.length-1),i=$t(e/s.dt,0,t),a=Math.floor(i),o=Math.min(t,a+1),c=i-a,u=s.ballFrames[a],d=s.ballFrames[o],h={x:u.x+(d.x-u.x)*c,z:u.z+(d.z-u.z)*c,rot:u.rot+(d.rot-u.rot)*c,gut:u.gut||d.gut,gone:c>.5?d.gone:u.gone},v=s.pinFrames[a],_=s.pinFrames[o],m=v.map((g,w)=>{const E=_[w]??g,S=g.y??0,y=E.y??0,b=g.yaw??0,U=E.yaw??0;return{i:g.i,x:g.x+(E.x-g.x)*c,z:g.z+(E.z-g.z)*c,y:S+(y-S)*c,yaw:b+(U-b)*c,st:c>.5?E.st:g.st,tilt:g.tilt+(E.tilt-g.tilt)*c,fx:g.fx+(E.fx-g.fx)*c,fz:g.fz+(E.fz-g.fz)*c,out:g.out||E.out,wob:g.wob+(E.wob-g.wob)*c}});return{ball:h,pins:m}}function jA(s){const i=document.createElement("canvas");i.width=512,i.height=1024;const a=i.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=1024;const c=o.getContext("2d"),u=-3.5,d=Zr,h=C=>(d-C)/(d-u)*1024,v=39,_=512/v;for(let C=0;C<v;C++){const D=Math.sin(C*12.9898)*43758.5453,T=D-Math.floor(D),M=27+(T-.5)*5,A=66+(T-.5)*14,I=31+(T-.5)*12;a.fillStyle=`hsl(${M}, ${A}%, ${I}%)`,a.fillRect(C*_,0,_+.6,1024),a.fillStyle=`hsla(${M-3}, ${A+6}%, ${I-12}%, 0.28)`;for(let V=0;V<4;V++){const O=C*_+(V+T)/4*_;a.fillRect(O,0,1.4,1024)}const N=3;for(let V=0;V<N;V++){const O=(T*731+V*517)%1024;a.fillStyle="rgba(40,18,4,0.45)",a.fillRect(C*_,O,_,2.4);const K=V%2===0?4:-4;a.fillStyle=`hsla(${M}, ${A}%, ${I+K}%, 0.16)`,a.fillRect(C*_,O,_,360)}a.fillStyle="rgba(38,16,4,0.34)",a.fillRect(C*_,0,1.4,1024);const H=Math.round(34+T*22);c.fillStyle=`rgb(${H},${H},${H})`,c.fillRect(C*_,0,_+.6,1024)}const m=a.createLinearGradient(0,h(0),0,1024);m.addColorStop(0,"rgba(40,16,4,0)"),m.addColorStop(1,"rgba(25,10,2,0.35)"),a.fillStyle=m,a.fillRect(0,h(0),512,1024-h(0));const g=h(Pc),w=c.createLinearGradient(0,g+120,0,g-220);w.addColorStop(0,"rgba(40,40,40,0)"),w.addColorStop(1,"rgba(135,135,135,0.85)"),c.fillStyle=w,c.fillRect(0,0,512,g+120);const E=a.createLinearGradient(0,0,512,0);E.addColorStop(0,"rgba(255,215,150,0)"),E.addColorStop(.5,"rgba(255,235,190,0.16)"),E.addColorStop(1,"rgba(255,215,150,0)"),a.fillStyle=E,a.fillRect(0,0,512,h(0));const S=h(zn-.45);a.fillStyle="rgba(255,232,190,0.16)",a.fillRect(0,0,512,S),a.fillStyle="#331608";for(let C=-3;C<=3;C++){const D=256+C*.135/(Xn*2)*512,T=h(-.6);a.beginPath(),a.arc(D,T,C===0?11:7.5,0,Math.PI*2),a.fill()}for(let C=-3;C<=3;C++){const D=256+C*.13/(Xn*2)*512,T=4.2+Math.abs(C)*.34,M=h(T+.54),A=h(T);a.fillStyle=C===0?"#ffd23f":"#ff2e4c",a.beginPath(),a.moveTo(D,M),a.lineTo(D+22,A),a.lineTo(D,A-16),a.lineTo(D-22,A),a.closePath(),a.fill(),a.strokeStyle="#fff4d4",a.lineWidth=3,a.stroke()}a.fillStyle="rgba(70,32,8,0.65)";for(const C of Ma){const D=256+C.x/(Xn*2)*512,T=h(C.z);a.beginPath(),a.ellipse(D,T,22,11,0,0,Math.PI*2),a.fill()}const y=h(0);a.fillStyle="#1a0406",a.fillRect(0,y-5,512,10),a.fillStyle="#ff2b3a",a.fillRect(0,y-3,512,6);const b=new nr(i);b.colorSpace=mn,b.anisotropy=s;const U=new nr(o);return U.anisotropy=s,{map:b,roughnessMap:U}}function KA(s){const i=document.createElement("canvas");i.width=256,i.height=256;const a=i.getContext("2d"),o=a.createLinearGradient(0,0,0,256);o.addColorStop(0,"#fdfbf6"),o.addColorStop(.75,"#f5efe3"),o.addColorStop(1,"#dfd3be"),a.fillStyle=o,a.fillRect(0,0,256,256);const c=(d,h,v)=>{const _=(1-h)*256,m=(h-d)*256;a.fillStyle=v,a.fillRect(0,_,256,m)};c(.665,.715,"#d81928"),c(.722,.73,"#ffb627"),c(.738,.788,"#d81928"),c(0,.032,"#4a3320");const u=new nr(i);return u.colorSpace=mn,u.anisotropy=s,u}function ZA(s){const i=document.createElement("canvas");i.width=512,i.height=256;const a=i.getContext("2d");a.fillStyle="#060609",a.fillRect(0,0,512,256);const o=a.createRadialGradient(512*.36,256*.5,20,512*.36,256*.5,512*.42);o.addColorStop(0,"rgba(255,140,20,0.45)"),o.addColorStop(.55,"rgba(180,45,8,0.18)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.fillRect(0,0,512,256);const c=(h,v,_,m,g,w,E)=>{const S=a.createLinearGradient(h,v,h+_,v);S.addColorStop(0,w),S.addColorStop(.55,E),S.addColorStop(1,"rgba(255,90,0,0)"),a.fillStyle=S,a.beginPath(),a.moveTo(h,v-m),a.bezierCurveTo(h+_*.3,v-m*1.1+g,h+_*.72,v-m*.25-g,h+_,v+g*.2),a.bezierCurveTo(h+_*.68,v+m*.35-g,h+_*.28,v+m*1.15+g,h,v+m),a.closePath(),a.fill()};for(let h=0;h<14;h++){const v=h/14*Math.PI*2,_=256*.5+Math.sin(v)*(256*.34),m=h*79%512-60,g=290+h%4*95,w=20+h%3*10,E=(h%2===0?1:-1)*(32+h%3*16);c(m,_,g,w,E,"#ff4a0e","#ff9e14"),c(m+18,_,g*.78,w*.56,E*.85,"#ffae24","#fff49e")}const u=(h,v,_)=>{a.fillStyle="rgba(255,215,140,0.35)",a.beginPath(),a.arc(h,v,_+4,0,Math.PI*2),a.fill(),a.fillStyle="#020203",a.beginPath(),a.arc(h,v,_,0,Math.PI*2),a.fill()};u(512*.56,256*.3,17),u(512*.61,256*.31,17),u(512*.585,256*.44,21);const d=new nr(i);return d.colorSpace=mn,d.anisotropy=s,d}function JA(s){const i=document.createElement("canvas");i.width=512,i.height=512;const a=i.getContext("2d");a.fillStyle="#160c08",a.fillRect(0,0,512,512);const o=12,c=6,u=512/o,d=512/c;for(let _=0;_<o;_++){const m=_%2*(d*.5);for(let g=-1;g<=c;g++){const w=Math.sin(_*41.3+g*19.7)*43758.54,E=w-Math.floor(w),S=Math.round(13+E*11),y=Math.round(32+E*16);a.fillStyle=`hsl(18, ${y}%, ${S}%)`,a.fillRect(g*d+m+3,_*u+3,d-6,u-6)}}const h=a.createLinearGradient(0,512*.72,0,512);h.addColorStop(0,"#1c0e07"),h.addColorStop(1,"#0d0603"),a.fillStyle=h,a.fillRect(0,512*.72,512,512*.28);const v=new nr(i);return v.colorSpace=mn,v.wrapS=Es,v.wrapT=Es,v.repeat.set(3,1.4),v.anisotropy=s,v}function QA(s,e,t){const i=document.createElement("canvas");i.width=1024,i.height=192;const a=i.getContext("2d");a.fillStyle="#160805",a.fillRect(0,0,i.width,i.height),a.strokeStyle=e,a.lineWidth=8,a.shadowColor=t,a.shadowBlur=24,Lo(a,18,18,i.width-36,i.height-36,28),a.stroke(),a.font='900 84px ui-rounded, "SF Pro Rounded", system-ui, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle=e,a.shadowBlur=32,a.fillText(s,i.width/2,i.height/2+4),a.shadowBlur=8,a.fillStyle="#fff7df",a.fillText(s,i.width/2,i.height/2+2);const o=new nr(i);return o.colorSpace=mn,o}function eb(s){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),s==="heart"?(t.strokeStyle="#ff4aa8",t.shadowColor="#ff2b8f",t.shadowBlur=24,t.lineWidth=12,t.beginPath(),t.moveTo(128,200),t.bezierCurveTo(30,130,36,52,96,62),t.bezierCurveTo(116,65,128,86,128,92),t.bezierCurveTo(128,86,140,65,160,62),t.bezierCurveTo(220,52,226,130,128,200),t.stroke()):(t.strokeStyle="#ffc43d",t.shadowColor="#ff9618",t.shadowBlur=24,t.lineWidth=11,Lo(t,68,84,96,118,16),t.stroke(),t.beginPath(),t.arc(164,142,30,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.arc(92,72,22,Math.PI,0),t.arc(124,66,24,Math.PI,0),t.arc(150,74,18,Math.PI,0),t.stroke());const i=new nr(e);return i.colorSpace=mn,i}function tb(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,30);return t.addColorStop(0,"rgba(18,7,2,0.52)"),t.addColorStop(.55,"rgba(18,7,2,0.22)"),t.addColorStop(1,"rgba(18,7,2,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new nr(s)}function nb(){const e=[[0,0],[.044,0],[.056,.03],[.072,.09],[.088,.17],[.094,.25],[.092,.34],[.082,.43],[.064,.51],[.046,.57],[.038,.62],[.039,.665],[.046,.705],[.055,.745],[.057,.79],[.048,.828],[.03,.85],[0,.86]].map(([t,i])=>new yt(t,i));return new kh(e,18)}function ib(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],i=32;for(let o=0;o<s.width;o+=i)e.fillStyle=t[o/i%t.length],e.fillRect(o,0,i,s.height);const a=new nr(s);return a.colorSpace=mn,a.wrapS=Es,a.wrapT=Es,a.repeat.set(6,1),a}function rb(s,e){const t=new ti,i=new qt({color:s,roughness:.46,metalness:.04}),a=new qt({color:e,roughness:.55}),o=new qt({color:"#151114",roughness:.1,metalness:.2}),c=new qt({color:"#fffdf9",roughness:.7}),u=new at(new ci(.145,12,10),i);u.scale.set(.95,1.12,.92),u.position.set(0,.155,0),t.add(u);const d=new at(new ci(.055,8,8),c);d.position.set(0,.11,-.135),t.add(d);for(const w of[-1,1]){const E=new at(new ci(.048,8,8),c);E.scale.set(.9,.65,1.35),E.position.set(w*.072,.03,.08),t.add(E)}const h=new at(new ci(.118,12,10),i);h.position.set(0,.34,.02),t.add(h);for(const w of[-1,1]){const E=new at(new ci(.017,6,6),o);E.position.set(w*.044,.355,.125),t.add(E)}const v=new at(new ci(.016,6,6),a);v.scale.set(1.2,.85,.9),v.position.set(0,.325,.136),t.add(v);const _=w=>{const E=new ti;E.position.set(w*.052,.43,.01);const S=new at(new ba(.029,.155,4,8),i);S.position.set(0,.095,0),E.add(S);const y=new at(new ba(.016,.115,3,6),a);return y.position.set(0,.095,.017),E.add(y),E.rotation.z=-w*.16,E.rotation.x=.06,t.add(E),E},m=_(-1),g=_(1);return{group:t,earL:m,earR:g}}function sb(s,e){const t=new ti,i=new qt({color:s,roughness:.32,metalness:.05}),a=new qt({color:e,roughness:.45});for(const o of[-1,1]){const c=new at(new ba(.02,.13,4,6),i);c.position.set(o*.03,.9,0),c.rotation.z=-o*.24,t.add(c);const u=new at(new ba(.011,.09,3,5),a);u.position.set(o*.03,.9,.014),u.rotation.z=-o*.24,t.add(u)}return t}class ab{constructor(e,t){Ue(this,"webglCanvas");Ue(this,"hudCanvas");Ue(this,"hudCtx");Ue(this,"renderer");Ue(this,"scene");Ue(this,"camera");Ue(this,"pmrem");Ue(this,"W",390);Ue(this,"H",844);Ue(this,"DPR",1);Ue(this,"t",0);Ue(this,"shake",0);Ue(this,"emberTimer",0);Ue(this,"baseCamPos",new ae(0,1.95,2.85));Ue(this,"baseLook",new ae(0,-1.7,-9.4));Ue(this,"curCamPos",new ae(0,1.95,2.85));Ue(this,"curLook",new ae(0,-1.7,-9.4));Ue(this,"ballMesh");Ue(this,"ballShadow");Ue(this,"ballGlowRing");Ue(this,"ballGlowMat");Ue(this,"pinMeshes",[]);Ue(this,"pinShadows",[]);Ue(this,"pinEars",[]);Ue(this,"railLedMats",[]);Ue(this,"aimMarkers",[]);Ue(this,"sweeperGroup");Ue(this,"sparkGroup");Ue(this,"sparks",[]);Ue(this,"sparkMats",[]);Ue(this,"sparkGeo");Ue(this,"sparkCursor",0);Ue(this,"kidsGroup");Ue(this,"bunnies",[]);Ue(this,"balloons",[]);Ue(this,"bumperMeshes",[]);Ue(this,"bunnyCelebrateTimer",0);Ue(this,"strikePartyTimer",0);Ue(this,"deckSpot");Ue(this,"hudWasActive",!0);Ue(this,"targetPos",new ae);Ue(this,"targetLook",new ae);Ue(this,"pinLookup",new Array(10));Ue(this,"screenCanvas");Ue(this,"screenCtx");Ue(this,"screenTex");Ue(this,"lastScreenKey","");Ue(this,"boImg");Ue(this,"vanessaImg");Ue(this,"confetti",[]);Ue(this,"risingBalloons",[]);Ue(this,"raycaster",new qM);Ue(this,"floorPlane",new gr(new ae(0,1,0),0));Ue(this,"tmpAxis",new ae);Ue(this,"tmpQuatTilt",new es);Ue(this,"tmpQuatYaw",new es);Ue(this,"tmpUp",new ae(0,1,0));this.webglCanvas=e,this.hudCanvas=t;const i=t.getContext("2d");if(!i)throw new Error("HUD 2D context unavailable");this.hudCtx=i,this.boImg=new Image,this.boImg.src="./assets/bo.jpg",this.vanessaImg=new Image,this.vanessaImg.src="./assets/vanessa.jpg",this.renderer=new WA({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Mh,this.renderer.toneMappingExposure=.96,this.renderer.shadowMap.enabled=!1,this.renderer.outputColorSpace=mn;const a=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());this.scene=new Zv,this.scene.background=new Pt("#0e0603"),this.scene.fog=new Dh("#120703",12,26),this.pmrem=new Oo(this.renderer);const o=new XA,c=this.pmrem.fromScene(o,.04).texture;o.dispose(),this.scene.environment=c,this.scene.environmentIntensity=.45,this.camera=new ui(42,9/16,.1,60),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseLook);const u=new zM("#ffcf99","#1d0c05",.38);this.scene.add(u);const d=new WM("#ffe7c2",.95);d.position.set(1.5,5.2,2.5),this.scene.add(d);const h=new Og("#ffe7bc",26,14,Math.PI*.27,.52,1.35);h.position.set(0,3.4,-10.4),h.target.position.set(0,0,-zn-.3),this.scene.add(h),this.scene.add(h.target),this.deckSpot=h;const v=new Og("#ffd9a0",8,7,Math.PI*.32,.65,1.3);v.position.set(0,2.5,1.4),v.target.position.set(0,0,-.5),this.scene.add(v),this.scene.add(v.target);const _=new mh("#ff3fa0",6.5,12,1.6);_.position.set(-2.2,2,-5.8),this.scene.add(_);const m=new mh("#ffb627",7.2,12,1.6);m.position.set(2.2,2,-6.8),this.scene.add(m);const g=tb(),w=new Ki({map:g,transparent:!0,depthWrite:!1}),E=new Di(1,1),S=Zr- -3.5,{map:y,roughnessMap:b}=jA(a),U=new Di(Xn*2,S),C=new qt({map:y,roughnessMap:b,roughness:.72,metalness:.08}),D=new at(U,C);D.rotation.x=-Math.PI/2,D.position.set(0,0,-4.375),D.receiveShadow=!0,this.scene.add(D);const T=S+.3,M=new ys(S0,S0,T,14,1,!0,-Math.PI/2,Math.PI),A=new qt({color:"#1b1412",roughness:.42,metalness:.58,side:Fi}),I=new qt({color:"#221007",roughness:.5,metalness:.2});for(const Ve of[-1,1]){const lt=new at(M,A);lt.rotation.x=Math.PI/2,lt.position.set(Ve*Cd,0,-4.375),this.scene.add(lt);const Y=new at(new Pn(.016,.04,S),I);Y.position.set(Ve*Xn,-.02,-4.375),this.scene.add(Y);const Tt=new Pn(.14,.08,T),gt=new qt({color:"#2a160c",roughness:.3,metalness:.3}),ut=new at(Tt,gt);ut.position.set(Ve*(ei+.08),.016,-4.375),this.scene.add(ut);const Te=new qt({color:"#3aa0ff",emissive:"#3aa0ff",emissiveIntensity:1.5,roughness:.2});this.railLedMats.push(Te);const Bt=new at(new Pn(.024,.018,T),Te);Bt.position.set(Ve*(ei+.025),.062,-4.375),this.scene.add(Bt)}const N=new qt({map:y,roughnessMap:b,color:"#573722",roughness:.52,metalness:.14}),H=JA(a),V=new qt({map:H,roughness:.88,metalness:.05});for(const Ve of[-1,1]){const lt=new at(new Di(1.5,S+1),N);lt.rotation.x=-Math.PI/2,lt.position.set(Ve*(ei+.94),-.02,-4.375),this.scene.add(lt);const Y=new at(new Pn(.14,.09,S+1),new qt({color:"#1c0e08",roughness:.35,metalness:.45}));Y.position.set(Ve*(ei+1.7),.02,-4.375),this.scene.add(Y);const Tt=new at(new Pn(.3,6.2,S+6),V);Tt.position.set(Ve*3.05,2.8,-5.5),this.scene.add(Tt);const gt=eb(Ve<0?"heart":"beer"),ut=new at(new Di(1.05,1.05),new Ki({map:gt,transparent:!0}));ut.rotation.y=Ve<0?Math.PI/2:-Math.PI/2,ut.position.set(Ve*2.86,1.65,-6.5),this.scene.add(ut);const Te=new at(new Pn(.08,.32,.18),new Ki({color:Ve<0?"#ff6fb8":"#ffc54d"}));Te.position.set(Ve*2.86,1.9,-2.5),this.scene.add(Te)}const O=new qt({color:"#120c09",roughness:.8}),K=new qt({color:"#2b1c12",metalness:.72,roughness:.32}),oe=new Ki({color:"#ffdf99"});for(const Ve of[-2.4,-5.4,-8.4])for(const lt of[-1,1]){const Y=new ti;Y.position.set(lt*1.85,2.55,Ve);const Tt=new at(new ys(.012,.012,.9,6),O);Tt.position.y=.55,Y.add(Tt);const gt=new at(new Oh(.18,.18,16,1,!0),K);gt.position.y=.06,Y.add(gt);const ut=new at(new ci(.06,10,10),oe);ut.position.y=-.01,Y.add(ut),this.scene.add(Y)}const se=new at(new Di(8,S+6),new qt({color:"#120804",roughness:1}));se.rotation.x=Math.PI/2,se.position.set(0,3.2,-5.5),this.scene.add(se);const B=new at(new Pn(4.8,.2,2.4),new qt({color:"#0b0604",roughness:.9}));B.position.set(0,-.35,-13.25),this.scene.add(B);const z=new at(new Pn(6.8,5.2,.4),V);z.position.set(0,2,-14.1),this.scene.add(z);const q=new ti;q.position.set(0,0,-12.15);const X=new at(new Pn(2.36,1.48,.65),new qt({color:"#1c1310",roughness:.36,metalness:.62}));X.position.set(0,1.76,0),q.add(X);for(const Ve of[-1,1]){const lt=new at(new Pn(.18,2.5,.55),new qt({color:"#22120b",roughness:.4,metalness:.5}));lt.position.set(Ve*1.16,1.25,.05),q.add(lt)}const k=QA("SKIDESPRÆLLER","#ffb627","#ff4a1a"),ie=new at(new Di(2.16,.36),new Ki({map:k}));ie.position.set(0,2.26,.335),q.add(ie),this.screenCanvas=document.createElement("canvas"),this.screenCanvas.width=512,this.screenCanvas.height=256,this.screenCtx=this.screenCanvas.getContext("2d"),this.screenTex=new nr(this.screenCanvas),this.screenTex.colorSpace=mn;const ye=new at(new Di(1.98,.92),new Ki({map:this.screenTex}));ye.position.set(0,1.56,.335),q.add(ye),this.scene.add(q),this.sweeperGroup=new ti;const re=new at(new ys(.055,.055,Xn*2+.08,16),new qt({color:"#b6bec7",metalness:.85,roughness:.22}));re.rotation.z=Math.PI/2,this.sweeperGroup.add(re);const _e=new at(new Pn(Xn*2+.08,.26,.08),new qt({color:"#2b3036",metalness:.65,roughness:.35}));_e.position.set(0,.14,0),this.sweeperGroup.add(_e),this.sweeperGroup.position.set(0,.55,-12.95),this.sweeperGroup.visible=!1,this.scene.add(this.sweeperGroup);const Me=nb(),Pe=KA(a),xe=new qt({map:Pe,roughness:.16,metalness:.08,envMapIntensity:.9}),Be=[["#fff7fc","#ff8fcf"],["#fff2d6","#ff9bb5"],["#e6f6ff","#ff8fc6"],["#f3e8ff","#ff8fcf"]];for(let Ve=0;Ve<10;Ve++){const lt=new at(Me,xe),Y=Ma[Ve];lt.position.set(Y.x,0,-Y.z);const[Tt,gt]=Be[Ve%Be.length],ut=sb(Tt,gt);ut.visible=!1,lt.add(ut),this.pinEars.push(ut),this.scene.add(lt),this.pinMeshes.push(lt);const Te=new at(E,w);Te.rotation.x=-Math.PI/2,Te.position.set(Y.x,.004,-Y.z),Te.scale.set(.24,.24,1),this.scene.add(Te),this.pinShadows.push(Te)}this.kidsGroup=new ti,this.kidsGroup.visible=!1,this.scene.add(this.kidsGroup),[{x:-1.24,z:-2.2,coat:"#fff9fc",inner:"#ff85c8",rotY:.72},{x:ei+.28,z:-2.5,coat:"#ffe8f3",inner:"#ff66b2",rotY:-.78},{x:-1.24,z:-5.8,coat:"#e6f5ff",inner:"#ff8ec6",rotY:.65},{x:ei+.28,z:-6.1,coat:"#fff5d2",inner:"#ff90b8",rotY:-.68},{x:-1.22,z:-9.4,coat:"#f2e5ff",inner:"#ff85c8",rotY:.52},{x:ei+.26,z:-9.6,coat:"#fff7ee",inner:"#ff7bc0",rotY:-.52}].forEach((Ve,lt)=>{const Y=rb(Ve.coat,Ve.inner);Y.group.position.set(Ve.x,.04,Ve.z),Y.group.rotation.y=Ve.rotY,this.kidsGroup.add(Y.group),this.bunnies.push({...Y,baseY:.04,phase:lt*1.15});const Tt=new at(E,w);Tt.rotation.x=-Math.PI/2,Tt.position.set(Ve.x,.042,Ve.z),Tt.scale.set(.38,.34,1),this.kidsGroup.add(Tt)});const ot=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],Ct=new ti;Ct.position.set(0,.06,-11.45),ot.forEach((Ve,lt)=>{const Y=1.32-lt*.062,Tt=new at(new zh(Y,.032,8,36,Math.PI),new qt({color:Ve,emissive:Ve,emissiveIntensity:.65,roughness:.25}));Ct.add(Tt)}),this.kidsGroup.add(Ct);const kt=["#ff4f8a","#ffd43b","#4fc3ff","#7cff6b","#c27bff","#ff963f","#ff68b4","#5ef2d6"],St=new t_({color:"#fff5dd",transparent:!0,opacity:.65});for(let Ve=0;Ve<8;Ve++){const lt=Ve%2===0?-1:1,Y=-1.7-Math.floor(Ve/2)*2.55,Tt=lt*(ei+.56),gt=1.38+Ve%3*.16,ut=new ti;ut.position.set(Tt,gt,Y);const Te=new at(new ci(.16,12,10),new qt({color:kt[Ve],roughness:.16,metalness:.14,envMapIntensity:.9}));Te.scale.set(.92,1.12,.92),ut.add(Te);const Bt=new Yn().setFromPoints([new ae(0,-.17,0),new ae(0,-gt+.05,0)]);ut.add(new LM(Bt,St)),this.kidsGroup.add(ut),this.balloons.push({group:ut,baseY:gt,phase:Ve*.85})}const en=ib(),$=zn+.35;for(const Ve of[-1,1]){const lt=new qt({map:en,emissive:"#ffffff",emissiveIntensity:.08,roughness:.25,metalness:.12}),Y=new at(new ys(.068,.068,$,10),lt);Y.rotation.x=Math.PI/2,Y.position.set(Ve*(Xn+.03),-.16,-5.5249999999999995),this.scene.add(Y),this.bumperMeshes.push({mesh:Y,mat:lt,flash:0})}const Z=new ci(Ui,24,18),Ge=ZA(a),Ye=new qt({map:Ge,roughness:.11,metalness:.24,envMapIntensity:1});this.ballMesh=new at(Z,Ye),this.ballMesh.position.set(0,Ui,0),this.scene.add(this.ballMesh),this.ballShadow=new at(E,w),this.ballShadow.rotation.x=-Math.PI/2,this.ballShadow.position.set(0,.005,0),this.ballShadow.scale.set(.36,.36,1),this.scene.add(this.ballShadow),this.ballGlowMat=new Ki({color:"#3aa0ff",transparent:!0,opacity:.65,side:Fi}),this.ballGlowRing=new at(new Bh(Ui*.95,Ui*1.45,32),this.ballGlowMat),this.ballGlowRing.rotation.x=-Math.PI/2,this.ballGlowRing.position.set(0,.006,0),this.scene.add(this.ballGlowRing);const mt=new ci(.028,10,10);for(let Ve=0;Ve<20;Ve++){const lt=new at(mt,new Ki({color:"#ffe9b8",transparent:!0,opacity:.65}));lt.visible=!1,this.scene.add(lt),this.aimMarkers.push(lt)}this.sparkGroup=new ti,this.sparkGeo=new ci(.022,6,5);const Vt=["#ffd85c","#ff8c3a","#ff4b6e","#4ce88a","#44b8ff","#b66bff"];this.sparkMats=Vt.map(Ve=>new Ki({color:Ve}));for(let Ve=0;Ve<64;Ve++){const lt=new at(this.sparkGeo,this.sparkMats[Ve%this.sparkMats.length]);lt.visible=!1,this.sparkGroup.add(lt),this.sparks.push({active:!1,mesh:lt,vx:0,vy:0,vz:0,life:.4,t:0})}this.scene.add(this.sparkGroup),this.resize(window.innerWidth,window.innerHeight)}get width(){return this.W}get height(){return this.H}resize(e,t){const i=Math.max(2,Math.round(e)),a=Math.max(2,Math.round(t));this.DPR=Math.min(window.devicePixelRatio||1,1.5),this.W=i,this.H=a,this.renderer.setPixelRatio(this.DPR),this.renderer.setSize(i,a,!1),this.webglCanvas.style.width=`${i}px`,this.webglCanvas.style.height=`${a}px`,this.hudCanvas.width=Math.round(i*this.DPR),this.hudCanvas.height=Math.round(a*this.DPR),this.hudCanvas.style.width=`${i}px`,this.hudCanvas.style.height=`${a}px`;const o=i/a;this.camera.aspect=o,o<.72?(this.camera.fov=50,this.baseCamPos.set(0,2.12,3.38),this.baseLook.set(0,-1.35,-9.5)):o<1.05?(this.camera.fov=46,this.baseCamPos.set(0,2.06,3.25),this.baseLook.set(0,-1.28,-9.5)):(this.camera.fov=43,this.baseCamPos.set(0,2,3.25),this.baseLook.set(0,-1.15,-9.5)),this.camera.updateProjectionMatrix()}laneXFromScreen(e){const t=e/this.W*2-1,i=-.72;this.raycaster.setFromCamera(new yt(t,i),this.camera);const a=new ae;return this.raycaster.ray.intersectPlane(this.floorPlane,a)?a.x:t*.58}isInPositionZone(e){return e>this.H*.74}triggerThrowLean(){this.shake=Math.max(this.shake,.1)}addShake(e){this.shake=Math.min(1,Math.max(this.shake,e))}spawnSpark(e,t,i,a,o,c,u,d){const h=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.sparks.length,h.active=!0,h.vx=a,h.vy=o,h.vz=c,h.life=u,h.t=0,h.mesh.material=this.sparkMats[d%this.sparkMats.length],h.mesh.position.set(e,t,i),h.mesh.scale.setScalar(1),h.mesh.visible=!0}spawnImpact(e,t,i=.7){const a=Math.min(12,Math.round(4+i*6));for(let o=0;o<a;o++){const c=Math.random()*Math.PI*2,u=.6+Math.random()*2*i;this.spawnSpark(e,.18+Math.random()*.28,-t,Math.cos(c)*u,1.2+Math.random()*2.4*i,Math.sin(c)*u,.35+Math.random()*.3,o%2)}}spawnStrikeBurst(e=0,t=zn+.3){this.spawnImpact(e,t,1.35),this.spawnConfetti(110,!1)}spawnSpareBurst(e=0,t=zn+.3){this.spawnImpact(e,t,1.1),this.spawnConfetti(65,!1)}spawnStrikeCelebration(e=1){for(let i=0;i<28;i++){const a=Math.random()*Math.PI*2,o=.9+Math.random()*2.5;this.spawnSpark((Math.random()-.5)*.4,.35+Math.random()*.35,-11.3,Math.cos(a)*o,2+Math.random()*3,Math.sin(a)*o,.75+Math.random()*.55,i%this.sparkMats.length)}for(let i=0;i<190;i++){const a=i<75,o=i>=75&&i<150,c=a?18+Math.random()*40:o?this.W-18-Math.random()*40:this.W/2+(Math.random()-.5)*110,u=a||o?this.H*.86:this.H*.36,d=a?140+Math.random()*440:o?-140-Math.random()*440:(Math.random()-.5)*660,h=a||o?-480-Math.random()*520:-240-Math.random()*480,v=i%5===0;this.confetti.push({x:c,y:u,vx:d,vy:h,r:Math.random()*6,vr:(Math.random()-.5)*13,w:v?9+Math.random()*6:6+Math.random()*7,h:4+Math.random()*5,c:v?"#ffd83d":xc[Math.random()*xc.length|0],life:3.1+Math.random()*2.1,shape:v?"star":"rect"})}const t=e>=2?26:18;for(let i=0;i<t;i++)this.risingBalloons.push({x:24+Math.random()*Math.max(100,this.W-48),y:this.H+40+Math.random()*260,vx:(Math.random()-.5)*28,vy:-(165+Math.random()*145),r:20+Math.random()*16,color:lv[i%lv.length],swayPhase:Math.random()*Math.PI*2,swayAmp:16+Math.random()*20,life:4.5+Math.random()*2});this.strikePartyTimer=2.6,this.triggerBunnyJump(2.4),this.addShake(.6)}spawnRainbowBoing(e,t){for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2,o=.7+Math.random()*1.8;this.spawnSpark(e,.14,-t,Math.cos(a)*o,1.4+Math.random()*2.1,Math.sin(a)*o,.42+Math.random()*.25,i%this.sparkMats.length)}}triggerBumperFlash(e){const t=e<0?this.bumperMeshes[0]:this.bumperMeshes[1];t&&(t.flash=1),this.addShake(.16)}triggerBunnyJump(e=1.6){this.bunnyCelebrateTimer=Math.max(this.bunnyCelebrateTimer,e)}spawnConfetti(e,t){for(let i=0;i<e;i++){const a=i%6===0;this.confetti.push({x:t?Math.random()*this.W:this.W/2+(Math.random()-.5)*90,y:t?-20-Math.random()*this.H*.5:this.H*.36,vx:t?(Math.random()-.5)*60:(Math.random()-.5)*680,vy:t?80+Math.random()*85:-220-Math.random()*480,r:Math.random()*6,vr:(Math.random()-.5)*12,w:a?9+Math.random()*5:6+Math.random()*6,h:4+Math.random()*5,c:a?"#ffd83d":xc[Math.random()*xc.length|0],life:2.8+Math.random()*2,shape:a?"star":"rect"})}}resetCamera(){this.curCamPos.copy(this.baseCamPos),this.curLook.copy(this.baseLook)}updateJumboScreen(e){var c;const t=[e.mode,e.activePlayerName,e.activePlayerAvatar,e.activePlayerColor,e.activeFrame,e.activeRoll,e.kidsMode?"k":"n",((c=e.banner)==null?void 0:c.title)||""].join("|");if(t===this.lastScreenKey)return;this.lastScreenKey=t;const i=this.screenCtx,a=512,o=256;if(i.fillStyle=e.kidsMode?"#261233":"#160a05",i.fillRect(0,0,a,o),e.kidsMode){const u=i.createLinearGradient(0,0,a,o);u.addColorStop(0,"#ff4b6e"),u.addColorStop(.33,"#ffe033"),u.addColorStop(.66,"#4ce88a"),u.addColorStop(1,"#44b8ff"),i.strokeStyle=u}else i.strokeStyle=e.activePlayerColor;if(i.lineWidth=10,Lo(i,8,8,a-16,o-16,22),i.stroke(),e.banner&&e.banner.title&&e.mode!=="menu")i.textAlign="center",i.textBaseline="middle",i.font="900 72px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.banner.title.replace(/[\u{1F300}-\u{1FAFF}]/gu,"").trim()||e.banner.title,a/2,o*.44),e.banner.subtitle&&(i.font="800 28px ui-rounded, system-ui, sans-serif",i.fillStyle="#fff4dc",i.fillText(e.banner.subtitle,a/2,o*.72));else{const u=No[e.activePlayerAvatar]??No.bo,d=e.activePlayerAvatar==="bo"?this.boImg:e.activePlayerAvatar==="vanessa"?this.vanessaImg:null,h=112,v=o/2,_=72;i.save(),i.beginPath(),i.arc(h,v,_,0,Math.PI*2),i.fillStyle="#2b1608",i.fill(),i.clip(),d&&d.complete&&d.naturalWidth>0?i.drawImage(d,h-_,v-_,_*2,_*2):(i.font="82px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(u.emoji||"🎳",h,v+4)),i.restore(),i.strokeStyle=e.activePlayerColor,i.lineWidth=7,i.beginPath(),i.arc(h,v,_,0,Math.PI*2),i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font="900 54px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffffff",i.fillText(e.activePlayerName.slice(0,12),208,o*.38),i.font="800 32px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.kidsMode?"🐰 BØRNE-SJOV!":e.mode==="menu"?"KLAR TIL KAMP":`RUNDE ${e.activeFrame+1} · KAST ${e.activeRoll}`,208,o*.65)}this.screenTex.needsUpdate=!0}updateSparks(e){for(let t=0;t<this.sparks.length;t++){const i=this.sparks[t];if(!i.active)continue;if(i.t+=e,i.t>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.vy-=7.5*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.02,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e;const a=1-i.t/i.life;i.mesh.scale.setScalar(.35+a*.95)}}drawHudOverlay(e,t){const i=e.mode==="aim"&&e.canInteract?cv(e.drag):null,a=!!(i||this.confetti.length>0||this.risingBalloons.length>0||e.banner||e.slowMoActive||this.strikePartyTimer>0);if(!a&&!this.hudWasActive)return;const o=this.hudCtx;if(o.setTransform(this.DPR,0,0,this.DPR,0,0),o.clearRect(0,0,this.W,this.H),this.hudWasActive=a,!a)return;if(i){const u=this.W-26,d=this.H*.72,h=Math.min(210,this.H*.25);o.fillStyle="rgba(24,10,4,0.82)",o.strokeStyle="rgba(255,182,39,0.75)",o.lineWidth=2.5,Lo(o,u-11,d-h,22,h,11),o.fill(),o.stroke();const v=Math.max(8,(h-8)*i.pow),_=o.createLinearGradient(0,d,0,d-h);_.addColorStop(0,"#66ff7a"),_.addColorStop(.55,"#ffd23f"),_.addColorStop(1,"#ff4040"),o.fillStyle=_,Lo(o,u-7,d-4-v,14,v,7),o.fill()}this.risingBalloons=this.risingBalloons.filter(u=>(u.life-=t)>0&&u.y+u.r*2.2>-80);for(const u of this.risingBalloons){u.swayPhase+=t*2.6,u.x+=(u.vx+Math.sin(u.swayPhase)*u.swayAmp)*t,u.y+=u.vy*t;const d=u.r*.86,h=u.r*1.08;o.strokeStyle="rgba(255,248,225,0.75)",o.lineWidth=1.6,o.beginPath(),o.moveTo(u.x,u.y+h+3),o.quadraticCurveTo(u.x+Math.sin(u.swayPhase*1.4)*12,u.y+h+26,u.x-Math.sin(u.swayPhase)*8,u.y+h+48),o.stroke(),o.fillStyle=u.color,o.beginPath(),o.moveTo(u.x-4,u.y+h+4),o.lineTo(u.x+4,u.y+h+4),o.lineTo(u.x,u.y+h-2),o.closePath(),o.fill(),o.beginPath(),o.ellipse(u.x,u.y,d,h,0,0,Math.PI*2),o.fillStyle=u.color,o.fill(),o.strokeStyle="rgba(255,255,255,0.35)",o.lineWidth=1.5,o.stroke(),o.fillStyle="rgba(255,255,255,0.52)",o.beginPath(),o.ellipse(u.x-d*.32,u.y-h*.32,d*.22,h*.34,-.45,0,Math.PI*2),o.fill()}this.confetti=this.confetti.filter(u=>(u.life-=t)>0&&u.y<this.H+40);for(const u of this.confetti)u.vy+=510*t,u.vx*=.985,u.vy>165&&(u.vy=165+(u.vy-165)*.9),u.x+=u.vx*t+Math.sin(u.life*5)*.6,u.y+=u.vy*t,u.r+=u.vr*t,o.save(),o.translate(u.x,u.y),o.rotate(u.r),o.fillStyle=u.c,u.shape==="star"?qA(o,u.w*.72):(o.scale(1,Math.cos(u.r*1.3)),o.fillRect(-u.w/2,-u.h/2,u.w,u.h)),o.restore();if(this.strikePartyTimer>0&&e.banner){const u=Math.min(.45,this.strikePartyTimer*.35);o.save(),o.globalAlpha=u,o.translate(this.W/2,this.H*.36),o.rotate(this.t*1.15);const d=12,h=Math.max(this.W,this.H)*.5;for(let v=0;v<d;v++)o.rotate(Math.PI*2/d),o.fillStyle=v%2===0?"#ffd83d":"#ff8e30",o.beginPath(),o.moveTo(0,0),o.lineTo(-22,-h),o.lineTo(22,-h),o.closePath(),o.fill();o.restore()}const c=e.banner;if(c){const u=Math.min(1,c.t/.34),d=1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2),h=c.duration-.3,v=c.t>h?Math.max(0,(c.duration-c.t)/.3):1;o.save(),o.globalAlpha=v,o.translate(this.W/2,this.H*.36),o.scale(Math.max(.05,d),Math.max(.05,d)),o.rotate(-.03*(1-u)),o.textAlign="center",o.textBaseline="middle";const _=Math.min(this.W*.88,520);let m=Math.min(64,this.W*.145);o.font=`900 ${m}px system-ui, sans-serif`;const g=o.measureText(c.title).width;g>_&&(m*=_/g),o.font=`900 ${m}px system-ui, sans-serif`,o.lineWidth=6,o.strokeStyle="#3a0a00",o.shadowColor="rgba(0,0,0,0.6)",o.shadowBlur=18,o.strokeText(c.title,0,3),o.shadowBlur=0,o.fillStyle="#c8102e",o.fillText(c.title,0,4),o.fillStyle="#ffffff",o.fillText(c.title,0,0),c.subtitle&&(o.font=`800 ${Math.round(m*.38)}px system-ui, sans-serif`,o.lineWidth=4,o.strokeStyle="#3a0a00",o.strokeText(c.subtitle,0,m*.85),o.fillStyle="#fff3dc",o.fillText(c.subtitle,0,m*.85)),o.restore()}if(e.slowMoActive){const u=o.createRadialGradient(this.W/2,this.H/2,Math.min(this.W,this.H)*.25,this.W/2,this.H/2,Math.max(this.W,this.H)*.72);u.addColorStop(0,"rgba(255,200,80,0)"),u.addColorStop(1,"rgba(255,165,30,0.24)"),o.fillStyle=u,o.fillRect(0,0,this.W,this.H)}}render(e,t){if(this.t+=t,this.shake=Math.max(0,this.shake-t*1.8),this.strikePartyTimer>0){this.strikePartyTimer=Math.max(0,this.strikePartyTimer-t);const m=this.t*2.2%1;this.railLedMats.forEach((g,w)=>{const E=(m+w*.5)%1;g.color.setHSL(E,1,.64),g.emissive.setHSL(E,1,.58),g.emissiveIntensity=2.6}),this.deckSpot.intensity=26+Math.sin(this.t*18)*14+10}else if(e.kidsMode)this.railLedMats.forEach((m,g)=>{const w=(this.t*.3+g*.35)%1;m.color.setHSL(w,.95,.62),m.emissive.setHSL(w,.95,.56),m.emissiveIntensity=1.5}),this.deckSpot.intensity=26;else{for(const m of this.railLedMats)m.color.set(e.activePlayerColor),m.emissive.set(e.activePlayerColor),m.emissiveIntensity=1.5;this.deckSpot.intensity=26}this.ballGlowMat.color.set(e.activePlayerColor),this.kidsGroup.visible=e.kidsMode,this.bunnyCelebrateTimer=Math.max(0,this.bunnyCelebrateTimer-t);const i=e.mode==="replay"||this.bunnyCelebrateTimer>0;if(e.kidsMode){for(const m of this.bunnies){const g=i?9.5:2.6,w=this.bunnyCelebrateTimer>0?.34:e.mode==="replay"?.16:.04,E=Math.abs(Math.sin(this.t*g+m.phase))*w;m.group.position.y=m.baseY+E;const S=Math.sin(this.t*(i?12:4.2)+m.phase)*.14;m.earL.rotation.z=.16+S,m.earR.rotation.z=-.16-S}for(const m of this.balloons)m.group.position.y=m.baseY+Math.sin(this.t*1.9+m.phase)*.1,m.group.rotation.z=Math.sin(this.t*1.3+m.phase)*.08}const a=e.kidsMode?.085:-.16;for(const m of this.bumperMeshes)m.mesh.position.y+=(a-m.mesh.position.y)*Math.min(1,t*8),m.mesh.visible=e.kidsMode||m.mesh.position.y>-.14,m.flash>0?(m.flash=Math.max(0,m.flash-t*3.5),m.mat.emissiveIntensity=.08+m.flash*1.8):m.mat.emissiveIntensity=.08;for(const m of this.pinEars)m.visible=e.kidsMode;const o=e.ball,c=e.mode==="menu"||o.z>Zr+.12;this.ballMesh.visible=!c;const u=$t((Math.abs(o.x)-(Xn-.02))/(Cd-(Xn-.02)),0,1);if(this.ballShadow.visible=!c&&!o.gut&&u<.35,!c){const m=o.gut||u>0?Wl.lerp(Ui,-.01,u*u):Ui;this.ballMesh.position.set(o.x,m,-o.z),this.ballMesh.rotation.set(-o.rot,.25+o.x*.8,0),this.ballShadow.position.set(o.x,.005,-o.z)}if(this.ballGlowRing.visible=e.mode==="aim"&&e.canInteract,this.ballGlowRing.visible){this.ballGlowRing.position.set(o.x,.008,0);const m=1+Math.sin(this.t*4.5)*.08;this.ballGlowRing.scale.set(m,m,1)}e.mode==="replay"&&!o.gut&&!o.gone&&(this.emberTimer+=t,this.emberTimer>.04&&(this.emberTimer=0,this.spawnSpark(o.x+(Math.random()-.5)*.1,.05+Math.random()*.09,-(o.z-.08),(Math.random()-.5)*.35,.35+Math.random()*.7,.6+Math.random()*.4,.32,Math.random()<.5?0:1)));for(let m=0;m<10;m++)this.pinLookup[m]=void 0;for(let m=0;m<e.pins.length;m++){const g=e.pins[m];this.pinLookup[g.i]=g}for(let m=0;m<10;m++){const g=this.pinMeshes[m],w=this.pinShadows[m],E=this.pinLookup[m];if(!E||E.out&&E.z>Zr+.5){g.visible=!1,w.visible=!1;continue}g.visible=!0,w.visible=!0;const S=E.y??0;if(g.position.set(E.x,S,-E.z),E.st===0){const y=Math.sin(this.t*14+E.i*2.1)*.12*E.wob+Math.sin(this.t*2+E.i)*.008;g.rotation.set(y*.4,E.yaw??0,y),w.position.set(E.x,.004,-E.z),w.scale.set(.24,.24,1)}else{this.tmpAxis.set(-E.fz,0,-E.fx),this.tmpAxis.lengthSq()<1e-4&&this.tmpAxis.set(1,0,0),this.tmpAxis.normalize(),this.tmpQuatTilt.setFromAxisAngle(this.tmpAxis,E.tilt),this.tmpQuatYaw.setFromAxisAngle(this.tmpUp,E.yaw??0),g.quaternion.copy(this.tmpQuatTilt).multiply(this.tmpQuatYaw),g.position.y=S+Math.sin(E.tilt)*.075;const y=Math.sin(E.tilt);w.position.set(E.x+E.fx*y*.22,.004,-(E.z+E.fz*y*.22)),w.scale.set(.24+y*.22,.24+y*.22,1)}}const d=e.mode==="aim"&&e.canInteract,h=d?cv(e.drag):null;for(let m=0;m<this.aimMarkers.length;m++){const g=this.aimMarkers[m];if(g.visible=d,!d)continue;const w=(m+1)*.5;if(w>zn-.3){g.visible=!1;continue}const E=h?h.ang:0,S=h?h.spin:0,y=Math.max(0,w-Pc*.65),b=S*.011*y*y,U=e.ball.x+Math.tan(E)*w+b;g.position.set(U,.028,-w);const C=g.material;h?(C.color.setHSL((118-h.pow*118)/360,.96,.56),C.opacity=.95-m*.015,g.scale.setScalar(1.3)):(C.color.set("#ffea99"),C.opacity=.62+.3*Math.sin(this.t*4.5-m*.55),g.scale.setScalar(1))}if(e.mode==="sweep"){this.sweeperGroup.visible=!0;const m=$t(e.sweepProgress,0,1),g=Zr+.65-Math.sin(m*Math.PI)*1.95,w=m>0&&m<1?.08:.65;this.sweeperGroup.position.set(0,w,-g)}else this.sweeperGroup.visible=!1;if(this.updateJumboScreen(e),this.updateSparks(t),this.targetPos.copy(this.baseCamPos),this.targetLook.copy(this.baseLook),e.mode==="replay"){const m=$t(o.z/zn,0,1),g=e.slowMoActive?-5.05:-3.95;this.targetPos.set(o.x*.48,Wl.lerp(this.baseCamPos.y,e.slowMoActive?1.1:1.32,m),Wl.lerp(this.baseCamPos.z,g,m)),this.targetLook.set(o.x*.25,Wl.lerp(-1.55,.28,m),-zn)}else e.mode==="sweep"&&e.sweepProgress<.55&&(this.targetPos.set(0,1.35,-3.5),this.targetLook.set(0,.25,-zn));const v=Math.min(1,t*(e.mode==="replay"?3.8:2.6));this.curCamPos.lerp(this.targetPos,v),this.curLook.lerp(this.targetLook,v);const _=this.shake*.065;this.camera.position.set(this.curCamPos.x+(Math.random()-.5)*_,this.curCamPos.y+(Math.random()-.5)*_,this.curCamPos.z),this.camera.lookAt(this.curLook),this.renderer.render(this.scene,this.camera),this.drawHudOverlay(e,t)}dispose(){this.pmrem.dispose(),this.renderer.dispose()}}const y_="skidespraeller_kids_v1";function uv(){try{return localStorage.getItem(y_)==="1"}catch{return!1}}const ob=[{emoji:"🔔",text:"Koklokke!"},{emoji:"🌟",text:"Du er så god!"},{emoji:"🤣",text:"Haha!"},{emoji:"🎺",text:"Wah-wah!"},{emoji:"🥁",text:"Ba-dum!"},{emoji:"👏",text:"Jubel!"},{emoji:"💨",text:"Prut!"},{emoji:"🦆",text:"Rap-rap!"},{emoji:"🐮",text:"Muh!"},{emoji:"🧸",text:"Piv!"},{emoji:"🐰",text:"Boing!"},{emoji:"🤪",text:"Skidespræller!"}],fv=[{id:"bo",name:"Bo",avatar:"bo",color:"#3aa0ff",isAi:!1},{id:"vanessa",name:"Vanessa",avatar:"vanessa",color:"#ff5fa8",isAi:!1}];function dv(s){return s==="vanessa"||s==="bunny"||s==="unicorn"?"vanessa":s==="bo"?Math.random()<.4?"vanessa":"bo":"auto"}function Ii(s){return{x:s,z:0,rot:0,gut:!1,gone:!1}}function lb(){try{const s=new URLSearchParams(window.location.search).get("room");if(s&&s.trim().length>0)return s.trim().toUpperCase().slice(0,4)}catch{}}function cb(){var St,en;const s=Ut.useRef(null),e=Ut.useRef(null),t=Ut.useRef(null),i=Ut.useRef(null),a=Ut.useRef(null),[o,c]=Ut.useState("menu"),[u,d]=Ut.useState("disconnected"),[h,v]=Ut.useState(null),[_,m]=Ut.useState(null),[g,w]=Ut.useState(null),[E]=Ut.useState(lb),[S,y]=Ut.useState(He.sfxEnabled),[b,U]=Ut.useState(He.musicEnabled),[C,D]=Ut.useState(uv),[T,M]=Ut.useState(!1),[,A]=Ut.useState(0),I=()=>A($=>$+1),N=Ut.useRef({screen:"menu",mode:"local",phase:"aim",players:fv.map(y0),cur:0,standingMask:xi,currentIsSplit:!1,aimX:0,ball:Ii(0),pins:Gr(xi),drag:null,replay:null,replayTime:0,replayEventIdx:0,saidSkide:!1,bonusSoundPlayed:!1,sweepTimer:0,sweepDelay:1,banner:null,reaction:null,aiTimer:0,pendingOutcome:null,pendingOnlineState:null,showHint:!0,kidsMode:uv(),myPlayerId:null,hostId:null,lastAimSent:0,overRecorded:!1,newRecord:!1,streakBannerShown:!1}),H=($,Z,Ge=1.9)=>{N.current.banner={title:$,subtitle:Z,t:0,duration:Ge}},V=($,Z,Ge,Ye)=>{N.current.reaction={id:`${Date.now()}-${Math.random()}`,avatar:$,color:Z,name:Ye,text:Ge,remaining:2.9},I()},O=$=>{var Ge,Ye,mt;const Z=N.current;if(Z.hostId=$.hostId,v($),$.phase==="lobby"){Z.screen!=="online_lobby"&&(Z.screen="online_lobby",c("online_lobby")),Z.players=$.players,Z.cur=$.cur,Z.standingMask=$.standingMask,Z.currentIsSplit=$.currentIsSplit,Z.pins=Gr($.standingMask),Z.ball=Ii(0),Z.replay=null,Z.phase="aim",Z.overRecorded=!1,I();return}if($.phase==="playing"){if(Z.mode="online",Z.screen==="menu"){Z.players=$.players,Z.cur=$.cur,Z.standingMask=$.standingMask,Z.currentIsSplit=$.currentIsSplit,Z.aimX=((Ge=$.players[$.cur])==null?void 0:Ge.aimX)??0,I();return}if(Z.screen!=="playing"&&(Z.screen="playing",c("playing"),Z.overRecorded=!1,Z.newRecord=!1,Z.showHint=!0),Z.phase==="replay"||Z.phase==="sweep"){Z.pendingOnlineState=$;return}Z.players=$.players,Z.cur=$.cur,Z.standingMask=$.standingMask,Z.currentIsSplit=$.currentIsSplit,Z.aimX=((Ye=$.players[$.cur])==null?void 0:Ye.aimX)??0,Z.ball=Ii(Z.aimX),Z.pins=Gr($.standingMask),Z.phase="aim",I();return}if($.phase==="finished"){if(Z.mode="online",Z.phase==="replay"||Z.phase==="sweep"){Z.pendingOnlineState=$;return}Z.players=$.players,Z.cur=$.cur,Z.screen="over",c("over"),Z.overRecorded||(Z.overRecorded=!0,Z.newRecord=T0(Z.players),He.over(),(mt=i.current)==null||mt.spawnConfetti(100,!0)),I()}},K=($,Z,Ge)=>{var Ve;const Ye=N.current;Ye.replay=$,Ye.replayTime=0,Ye.replayEventIdx=0,Ye.saidSkide=!1,Ye.bonusSoundPlayed=!1,Ye.phase="replay",Ye.drag=null,Ye.showHint=!1,Ye.streakBannerShown=!1,(Ve=i.current)==null||Ve.triggerThrowLean(),He.whoosh($.input.power/11),He.playThrowFlair($.input.power,$.input.spin),He.rumbleStart();const mt=Ye.players[$.playerIndex],Vt={streakCount:Z,serverReaction:Ge,playerName:(mt==null?void 0:mt.name)??"Spiller"};Ye._finishInfo=Vt,I()},oe=()=>{var Y,Tt,gt,ut,Te,Bt,nt,ct;const $=N.current,Z=$.replay;if(!Z)return;He.rumbleStop();const Ge=$._finishInfo;Z.knocked>0&&!$.saidSkide&&($.saidSkide=!0,He.playSkide(dv((Y=$.players[Z.playerIndex])==null?void 0:Y.avatar)));const Ye=(Ge==null?void 0:Ge.playerName)??((Tt=$.players[Z.playerIndex])==null?void 0:Tt.name)??"Spiller",mt=(Ge==null?void 0:Ge.streakCount)??((gt=$.pendingOutcome)==null?void 0:gt.streakCount)??0,Vt=lS(Z.resultKind,Ye,Z.knocked,mt,Z.leftSplit),Ve=Z.resultKind==="strike"||Z.resultKind==="spare"||Z.resultKind==="split_spare";H(Vt.title,Vt.subtitle,Ve?2.1:1.55),Z.resultKind==="strike"?(He.strike(mt),$.kidsMode&&window.setTimeout(()=>He.giggle(),480),(ut=i.current)==null||ut.spawnStrikeCelebration(mt),(Te=i.current)==null||Te.addShake(.6)):Z.resultKind==="split_spare"||Z.resultKind==="spare"?(He.spare(),$.kidsMode&&window.setTimeout(()=>He.giggle(),360),(Bt=i.current)==null||Bt.spawnSpareBurst(),(nt=i.current)==null||nt.triggerBunnyJump(1.6),(ct=i.current)==null||ct.addShake(.3)):Z.resultKind==="gutter"||(Z.resultKind==="miss"?He.sad():He.playRollOutcomeFlair(Z.resultKind,Z.knocked,Z.leftSplit,$.kidsMode)),(Z.resultKind==="spare"||Z.resultKind==="split_spare")&&He.playRollOutcomeFlair(Z.resultKind,Z.knocked,!1,$.kidsMode);const lt=(Ge==null?void 0:Ge.serverReaction)??oS($.players,Z.playerIndex,Z.resultKind,Z.knocked,mt);if(lt&&$.players[lt.who]){const F=$.players[lt.who];V(F.avatar,F.color,lt.text)}$.phase="sweep",$.sweepTimer=0,$.sweepDelay=Ve?1.55:.9,I()},se=()=>{var Ge,Ye;const $=N.current;if($.mode==="online"){if($.pendingOnlineState){const mt=$.pendingOnlineState;$.pendingOnlineState=null,$.phase="aim",O(mt)}else $.phase="aim",$.pins=Gr($.standingMask),$.ball=Ii($.aimX);$.replay=null,I();return}const Z=$.pendingOutcome;if($.pendingOutcome=null,$.replay=null,!Z){$.phase="aim",I();return}if(Z.gameOver){$.screen="over",c("over"),$.overRecorded=!0,$.newRecord=T0($.players),He.over(),(Ge=i.current)==null||Ge.spawnConfetti(105,!0),I();return}$.cur=Z.nextCur,$.standingMask=Z.nextStandingMask,$.currentIsSplit=Z.nextIsSplit,$.aimX=((Ye=$.players[$.cur])==null?void 0:Ye.aimX)??0,$.ball=Ii($.aimX),$.pins=Gr($.standingMask),$.phase="aim",$.aiTimer=0,I()},B=$=>{const Z=N.current;if(Z.screen!=="playing"||Z.phase!=="aim")return;const Ge=Math.floor(Math.random()*2e9)+1,Ye=xy($,Z.standingMask,Z.cur,Ge,Z.currentIsSplit),mt=my(Z.players,Z.cur,Z.standingMask,Ye.knocked,Ye.standingAfterMask,Z.currentIsSplit,Ye.resultKind==="gutter");Z.pendingOutcome=mt,Z.players[Z.cur].aimX=$.x,K(Ye,mt.streakCount)},z=$=>{var Ge;He.unlock(),He.click();const Z=N.current;h&&a.current&&(a.current.leaveRoom(),v(null),m(null),Z.myPlayerId=null),M(!1),Z.mode="local",Z.players=$.map(y0),Z.cur=0,Z.standingMask=xi,Z.currentIsSplit=!1,Z.aimX=0,Z.ball=Ii(0),Z.pins=Gr(xi),Z.drag=null,Z.replay=null,Z.pendingOutcome=null,Z.pendingOnlineState=null,Z.phase="aim",Z.banner=null,Z.reaction=null,Z.aiTimer=0,Z.showHint=!0,Z.overRecorded=!1,Z.newRecord=!1,Z.screen="playing",c("playing"),(Ge=i.current)==null||Ge.resetCamera(),I()},q=()=>{const $=N.current;if($.screen!=="playing"||$.phase!=="aim")return!1;const Z=$.players[$.cur];return!Z||Z.isAi?!1:$.mode==="online"?Z.id===$.myPlayerId:!0},X=()=>{const $=N.current;He.rumbleStop(),$.mode==="local"&&$.screen==="playing"&&M(!0),$.drag=null,$.screen="menu",c("menu"),I()},k=()=>{var Z;He.unlock(),He.click();const $=N.current;if(h){if(h.phase==="playing"){$.mode="online",$.players=h.players,$.cur=h.cur,$.standingMask=h.standingMask,$.currentIsSplit=h.currentIsSplit,$.aimX=((Z=h.players[h.cur])==null?void 0:Z.aimX)??0,$.ball=Ii($.aimX),$.pins=Gr(h.standingMask),$.phase="aim",$.replay=null,$.screen="playing",c("playing"),I();return}if(h.phase==="lobby"){$.screen="online_lobby",c("online_lobby"),I();return}if(h.phase==="finished"){$.screen="over",c("over"),I();return}}T&&($.mode="local",$.screen="playing",c("playing"),I())},ie=()=>{var Z;const $=N.current;He.rumbleStop(),M(!1),a.current&&($.mode==="online"||h)&&(a.current.leaveRoom(),v(null),m(null),$.myPlayerId=null),$.screen="menu",$.mode="local",$.phase="aim",$.drag=null,$.replay=null,$.pendingOutcome=null,$.pendingOnlineState=null,$.banner=null,$.reaction=null,$.pins=Gr(xi),$.ball=Ii(0),(Z=i.current)==null||Z.resetCamera(),c("menu"),I()};Ut.useEffect(()=>{const $=new iS;return a.current=$,$.setListeners({onConnChange:Z=>d(Z),onRoomJoined:(Z,Ge,Ye)=>{N.current.myPlayerId=Ge,m(Ge),w(null),O(Ye)},onRoomState:Z=>{O(Z)},onAimUpdate:(Z,Ge)=>{var mt;const Ye=N.current;Ye.mode!=="online"||Ye.phase!=="aim"||Z===Ye.cur&&((mt=Ye.players[Ye.cur])==null?void 0:mt.id)!==Ye.myPlayerId&&(Ye.aimX=Ge,Ye.ball=Ii(Ge))},onThrowBroadcast:(Z,Ge,Ye)=>{N.current.mode==="online"&&K(Z,Ge,Ye)},onReaction:Z=>{var Ge;Z.emoji==="🔔"?He.playBell(.32):Z.emoji==="🌟"?He.sayGood():Z.emoji==="🤣"?He.laugh():Z.emoji==="🎺"?He.sadTrombone():Z.emoji==="🥁"?He.baDumTss():Z.emoji==="👏"?He.crowdCheer():Z.emoji==="💨"?He.fartPffft():Z.emoji==="🦆"?He.duckQuack():Z.emoji==="🐮"?He.mooCow():Z.emoji==="🧸"?He.squeakyToy():Z.emoji==="🐰"?(He.boing(),(Ge=i.current)==null||Ge.triggerBunnyJump(1.4)):Z.emoji==="🤪"&&He.playSkide("auto"),V(Z.avatar,Z.color,`${Z.emoji} ${Z.text}`.trim(),Z.playerName)},onError:Z=>{w(Z)}}),E&&($.connect(),N.current.screen="online_lobby",c("online_lobby")),()=>{$.disconnect()}},[E]),Ut.useEffect(()=>{const $=s.current,Z=e.current,Ge=t.current;if(!$||!Z||!Ge)return;const Ye=new ab(Z,Ge);i.current=Ye;const mt=()=>{const te=$.getBoundingClientRect();Ye.resize(te.width||window.innerWidth,te.height||window.innerHeight)};mt();let Vt=0,Ve=performance.now(),lt=!1;const Y=te=>{var Ne;if(lt)return;const fe=Math.min(.033,(te-Ve)/1e3);Ve=te;const j=N.current;if(j.banner&&(j.banner.t+=fe,j.banner.t>=j.banner.duration&&(j.banner=null)),j.reaction&&(j.reaction.remaining-=fe,j.reaction.remaining<=0&&(j.reaction=null,I())),j.mode==="local"&&j.screen==="playing"&&j.phase==="aim"){const De=j.players[j.cur];if(De!=null&&De.isAi){if(j.aiTimer+=fe,j.aiTimer>.5){const W=$t(Math.sin(j.aiTimer*3.1)*.16,-.35,.35);j.aimX+=(W-j.aimX)*Math.min(1,4*fe),j.ball=Ii(j.aimX)}if(j.aiTimer>1.75){j.aiTimer=0;const W=gv(Math.floor(Math.random()*2e9)+1),me=yy(j.standingMask,De.aiLevel??"normal",W);me.bumpers=j.kidsMode,j.aimX=me.x,B(me)}}}let Re=!1;if(j.phase==="replay"&&j.replay){const De=j.replay,W=De.strikeImpactTime;let me=1;for(De.resultKind==="strike"&&W!==null&&j.replayTime>=W-.05&&j.replayTime<=W+.42&&(me=.38,Re=!0),j.replayTime+=fe*me;j.replayEventIdx<De.events.length&&De.events[j.replayEventIdx].t<=j.replayTime;){const Se=De.events[j.replayEventIdx++];Se.kind==="clack"?(He.clack(Se.power),Ye.spawnImpact(Se.x,Se.z,Se.power),Ye.addShake(Math.min(.28,Se.power*.25))):Se.kind==="topple"?(He.playBell(.3),j.saidSkide?j.bonusSoundPlayed||(j.bonusSoundPlayed=!0,He.playPinBonus(j.kidsMode)):(j.saidSkide=!0,He.playSkide(dv((Ne=j.players[De.playerIndex])==null?void 0:Ne.avatar)))):Se.kind==="thud"?(He.thud(),Ye.spawnImpact(Se.x,Se.z,.45)):Se.kind==="gutter"?He.gutter():Se.kind==="boing"?(He.playBumperBounce(),Ye.spawnRainbowBoing(Se.x,Se.z),Ye.triggerBumperFlash(Se.x<0?-1:1),Ye.triggerBunnyJump(.9)):Se.kind==="clink"&&He.clink(Se.power)}const we=$A(De,j.replayTime);j.ball=we.ball,j.pins=we.pins,j.ball.gone?He.rumbleSet(0):j.ball.gut?He.rumbleSet(.55):He.rumbleSet($t(De.input.power/10,.35,1)),j.replayTime>=De.duration&&oe()}else if(j.phase==="sweep"){const De=j.sweepTimer;j.sweepTimer+=fe,De<j.sweepDelay&&j.sweepTimer>=j.sweepDelay&&He.sweep(),j.sweepTimer>=j.sweepDelay+.92&&se()}const Ae=j.players[j.cur]??j.players[0],ge=Ae?Math.max(1,Math.min(3,(Ae.frames[Ae.frame]||[]).length+1)):1,ve=j.phase==="sweep"&&j.sweepTimer>=j.sweepDelay?$t((j.sweepTimer-j.sweepDelay)/.9,0,1):0;Ye.render({mode:j.screen==="menu"||j.screen==="local_setup"||j.screen==="online_lobby"?"menu":j.screen==="over"?"over":j.phase==="sweep"?"sweep":j.phase==="replay"?"replay":"aim",activePlayerName:(Ae==null?void 0:Ae.name)??"Bo",activePlayerAvatar:(Ae==null?void 0:Ae.avatar)??"bo",activePlayerColor:(Ae==null?void 0:Ae.color)??"#3aa0ff",activeIsAi:!!(Ae!=null&&Ae.isAi),activeFrame:(Ae==null?void 0:Ae.frame)??0,activeRoll:ge,aimX:j.aimX,canInteract:q(),ball:j.ball,pins:j.pins,drag:j.drag,sweepProgress:ve,banner:j.banner,slowMoActive:Re,kidsMode:j.kidsMode},fe),Vt=requestAnimationFrame(Y)};Vt=requestAnimationFrame(Y);const Tt=te=>{const fe=Z.getBoundingClientRect();return{x:te.clientX-fe.left,y:te.clientY-fe.top}},gt=te=>{const fe=N.current;if(fe.aimX=te,fe.ball=Ii(te),fe.players[fe.cur]&&(fe.players[fe.cur].aimX=te),fe.mode==="online"&&a.current){const j=performance.now();j-fe.lastAimSent>60&&(fe.lastAimSent=j,a.current.send({type:"aim_update",aimX:te}))}},ut=te=>{if(He.unlock(),!q())return;te.cancelable&&te.preventDefault();const fe=Tt(te),j=$t(Ye.laneXFromScreen(fe.x),-.54,.54),Re=Ye.isInPositionZone(fe.y)?"position":"aim";N.current.drag={mode:Re,sx:fe.x,sy:fe.y,pts:[{x:fe.x,y:fe.y,t:performance.now()}]},gt(j);try{Z.setPointerCapture(te.pointerId)}catch{}},Te=te=>{const fe=N.current.drag;if(!fe)return;const j=Tt(te),Re=performance.now();fe.pts.push({x:j.x,y:j.y,t:Re}),fe.pts.length>40&&fe.pts.shift(),fe.mode==="position"&&(j.y-fe.sy<-34?(fe.mode="aim",fe.sx=j.x,fe.sy=j.y,fe.pts=[{x:j.x,y:j.y,t:Re}]):gt($t(Ye.laneXFromScreen(j.x),-.54,.54)))},Bt=te=>{var ve;const fe=N.current,j=fe.drag;if(!j||(fe.drag=null,He.unlock(),!q()))return;const Re=Tt(te);if(j.pts.push({x:Re.x,y:Re.y,t:performance.now()}),j.mode==="position")return;const Ae=YA(j,fe.aimX);if(!Ae){H("👆","Swipe opad for at kaste!",1.1);return}const ge={...Ae,bumpers:fe.kidsMode};fe.mode==="online"?((ve=a.current)==null||ve.send({type:"throw_ball",input:ge}),fe.showHint=!1):B(ge)},nt=()=>{N.current.drag=null},ct=te=>{var j;if(!q())return;const fe=N.current;if(te.code==="ArrowLeft")gt($t(fe.aimX-.05,-.54,.54));else if(te.code==="ArrowRight")gt($t(fe.aimX+.05,-.54,.54));else if(te.code==="Space"||te.code==="ArrowUp"){te.preventDefault();const Re={x:fe.aimX,ang:-fe.aimX*.055,power:8.8,spin:0,bumpers:fe.kidsMode};fe.mode==="online"?(j=a.current)==null||j.send({type:"throw_ball",input:Re}):B(Re)}},F=()=>He.unlock(),P=["touchstart","pointerdown","click"];return P.forEach(te=>window.addEventListener(te,F,{passive:!0,capture:!0})),Z.addEventListener("pointerdown",ut,{passive:!1}),Z.addEventListener("pointermove",Te,{passive:!1}),Z.addEventListener("pointerup",Bt),Z.addEventListener("pointercancel",nt),window.addEventListener("keydown",ct),window.addEventListener("resize",mt),()=>{lt=!0,cancelAnimationFrame(Vt),P.forEach(te=>window.removeEventListener(te,F,{capture:!0})),Z.removeEventListener("pointerdown",ut),Z.removeEventListener("pointermove",Te),Z.removeEventListener("pointerup",Bt),Z.removeEventListener("pointercancel",nt),window.removeEventListener("keydown",ct),window.removeEventListener("resize",mt),Ye.dispose(),He.rumbleStop()}},[]);const ye=N.current,re=ye.mode==="online",_e=!!(re&&_&&ye.hostId===_),Me=o==="playing"&&ye.phase==="aim"&&!((St=ye.players[ye.cur])!=null&&St.isAi)&&(!re||((en=ye.players[ye.cur])==null?void 0:en.id)===_),Pe=()=>{var $;if(He.unlock(),He.click(),w(null),h&&h.phase==="playing"){k();return}($=a.current)==null||$.connect(),N.current.screen="online_lobby",c("online_lobby")},xe=()=>{const $=!S;y($),He.setSfxEnabled($)},Be=()=>{const $=!b;U($),He.setMusicEnabled($)},Et=()=>{var Z;He.unlock();const $=!C;D($),N.current.kidsMode=$;try{localStorage.setItem(y_,$?"1":"0")}catch{}$?(He.bunnyHop(),(Z=i.current)==null||Z.triggerBunnyJump(1.6),H("🐰 BØRNE-SJOV!","Kaniner, regnbue & bander er TIL!",1.5)):He.click()},ot=$=>{var Z;He.unlock(),$==="vanessa"?He.playSkide("vanessa"):$==="bo"?He.playSkide("bo"):$==="du_er_god"?He.sayGood():$==="haha"?He.laugh():$==="trombone"?He.sadTrombone():$==="rimshot"?He.baDumTss():$==="fart"?He.fartPffft():$==="duck"?He.duckQuack():$==="moo"?He.mooCow():$==="squeak"?He.squeakyToy():$==="cheer"?He.crowdCheer():$==="boing"&&(He.boing(),(Z=i.current)==null||Z.triggerBunnyJump(1.2))},Ct=()=>{He.testSound(),y(!0)},kt=()=>{var $;He.unlock(),He.click(),re?($=a.current)==null||$.send({type:"rematch"}):z(ye.players.map(Z=>({id:Z.id,name:Z.name,avatar:Z.avatar,color:Z.color,isAi:Z.isAi,aiLevel:Z.aiLevel})))};return ee.jsxs("div",{ref:s,className:"app-root",children:[ee.jsx("canvas",{ref:e,className:"game-canvas"}),ee.jsx("canvas",{ref:t,className:"game-canvas",style:{pointerEvents:"none"}}),re&&o==="playing"&&u!=="connected"&&ee.jsx("div",{className:"conn-pill",children:u==="connecting"?"Forbinder igen...":"Offline – prøver igen"}),(o==="playing"||o==="over")&&ee.jsx(aS,{players:ye.players,cur:ye.cur,roomCode:re?h==null?void 0:h.code:null,isMyTurn:re&&Me,isOver:o==="over"}),o==="playing"&&ye.showHint&&Me&&ee.jsx("div",{className:"hint-pill",children:"👆 Swipe opad · træk nederst for at flytte"}),o==="playing"&&re&&!Me&&ee.jsx("div",{className:"spectator-bar","aria-label":"Hurtige reaktioner",children:ob.map($=>ee.jsxs("button",{type:"button",className:"react-btn",onClick:()=>{var Z;He.unlock(),(Z=a.current)==null||Z.send({type:"send_reaction",emoji:$.emoji,text:$.text})},children:[$.emoji," ",$.text]},$.text))}),ye.reaction&&o!=="menu"&&ee.jsxs("div",{className:"reaction-toast",children:[ee.jsxs("div",{className:"reaction-bubble",children:[ye.reaction.name?ee.jsx("div",{style:{fontSize:11,color:"#c8102e",fontWeight:900},children:ye.reaction.name}):null,ye.reaction.text]}),ee.jsx(Ss,{avatar:ye.reaction.avatar,size:58,active:!0,color:ye.reaction.color})]}),ee.jsx(Ay,{showMenuBtn:o!=="menu",sfxOn:S,musicOn:b,kidsMode:C,onToggleSfx:xe,onToggleMusic:Be,onToggleKidsMode:Et,onPlayFunny:ot,onTestSound:Ct,onMenu:o==="playing"?X:ie}),o==="menu"&&ee.jsx(Ly,{kidsMode:C,resumeLabel:h?h.phase==="playing"?`▶ Tilbage til kampen (#${h.code})`:`▶ Tilbage til rum #${h.code}`:T?"▶ Fortsæt lokal kamp":null,onResume:k,onLeaveOnline:h?ie:void 0,onToggleKidsMode:Et,onQuickPlay:()=>z(fv),onOpenOnline:Pe,onOpenLocalSetup:()=>{He.unlock(),He.click(),N.current.screen="local_setup",c("local_setup")},onTestSound:Ct}),o==="local_setup"&&ee.jsx(Cy,{onStart:$=>z($),onCancel:()=>{N.current.screen="menu",c("menu")}}),o==="online_lobby"&&ee.jsx(rS,{initialCode:E,connState:u,room:h,playerId:_,error:g,onCreateRoom:($,Z)=>{var Ge;He.unlock(),w(null),(Ge=a.current)==null||Ge.send({type:"create_room",name:$,avatar:Z})},onJoinRoom:($,Z,Ge)=>{var Ye;He.unlock(),w(null),(Ye=a.current)==null||Ye.send({type:"join_room",code:$,name:Z,avatar:Ge})},onUpdateProfile:($,Z)=>{var Ge;(Ge=a.current)==null||Ge.send({type:"update_profile",name:$,avatar:Z})},onAddAi:$=>{var Z;(Z=a.current)==null||Z.send({type:"add_ai",level:$})},onRemovePlayer:$=>{var Z;(Z=a.current)==null||Z.send({type:"remove_player",playerId:$})},onStartGame:()=>{var $;He.unlock(),($=a.current)==null||$.send({type:"start_game"})},onLeave:()=>{var $;($=a.current)==null||$.leaveRoom(),v(null),m(null),w(null),N.current.myPlayerId=null},onBack:ie}),o==="over"&&ee.jsx(by,{players:ye.players,isOnline:re,isHost:_e,newRecord:ye.newRecord,onRematch:kt,onMenu:ie})]})}uy.createRoot(document.getElementById("root")).render(ee.jsx(Ut.StrictMode,{children:ee.jsx(cb,{})}));
