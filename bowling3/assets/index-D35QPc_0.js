var hS=Object.defineProperty;var dS=(s,e,t)=>e in s?hS(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var xe=(s,e,t)=>dS(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var th={exports:{}},La={},nh={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg;function pS(){if(rg)return Mt;rg=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),l=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),m=Symbol.iterator;function v(B){return B===null||typeof B!="object"?null:(B=m&&B[m]||B["@@iterator"],typeof B=="function"?B:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function M(B,ne,Pe){this.props=B,this.context=ne,this.refs=E,this.updater=Pe||_}M.prototype.isReactComponent={},M.prototype.setState=function(B,ne){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ne,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function y(){}y.prototype=M.prototype;function T(B,ne,Pe){this.props=B,this.context=ne,this.refs=E,this.updater=Pe||_}var L=T.prototype=new y;L.constructor=T,w(L,M.prototype),L.isPureReactComponent=!0;var R=Array.isArray,N=Object.prototype.hasOwnProperty,b={current:null},x={key:!0,ref:!0,__self:!0,__source:!0};function A(B,ne,Pe){var oe,ye={},be=null,Ue=null;if(ne!=null)for(oe in ne.ref!==void 0&&(Ue=ne.ref),ne.key!==void 0&&(be=""+ne.key),ne)N.call(ne,oe)&&!x.hasOwnProperty(oe)&&(ye[oe]=ne[oe]);var Se=arguments.length-2;if(Se===1)ye.children=Pe;else if(1<Se){for(var Xe=Array(Se),Ke=0;Ke<Se;Ke++)Xe[Ke]=arguments[Ke+2];ye.children=Xe}if(B&&B.defaultProps)for(oe in Se=B.defaultProps,Se)ye[oe]===void 0&&(ye[oe]=Se[oe]);return{$$typeof:s,type:B,key:be,ref:Ue,props:ye,_owner:b.current}}function U(B,ne){return{$$typeof:s,type:B.type,key:ne,ref:B.ref,props:B.props,_owner:B._owner}}function D(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function G(B){var ne={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Pe){return ne[Pe]})}var V=/\/+/g;function k(B,ne){return typeof B=="object"&&B!==null&&B.key!=null?G(""+B.key):ne.toString(36)}function H(B,ne,Pe,oe,ye){var be=typeof B;(be==="undefined"||be==="boolean")&&(B=null);var Ue=!1;if(B===null)Ue=!0;else switch(be){case"string":case"number":Ue=!0;break;case"object":switch(B.$$typeof){case s:case e:Ue=!0}}if(Ue)return Ue=B,ye=ye(Ue),B=oe===""?"."+k(Ue,0):oe,R(ye)?(Pe="",B!=null&&(Pe=B.replace(V,"$&/")+"/"),H(ye,ne,Pe,"",function(Ke){return Ke})):ye!=null&&(D(ye)&&(ye=U(ye,Pe+(!ye.key||Ue&&Ue.key===ye.key?"":(""+ye.key).replace(V,"$&/")+"/")+B)),ne.push(ye)),1;if(Ue=0,oe=oe===""?".":oe+":",R(B))for(var Se=0;Se<B.length;Se++){be=B[Se];var Xe=oe+k(be,Se);Ue+=H(be,ne,Pe,Xe,ye)}else if(Xe=v(B),typeof Xe=="function")for(B=Xe.call(B),Se=0;!(be=B.next()).done;)be=be.value,Xe=oe+k(be,Se++),Ue+=H(be,ne,Pe,Xe,ye);else if(be==="object")throw ne=String(B),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return Ue}function ee(B,ne,Pe){if(B==null)return B;var oe=[],ye=0;return H(B,oe,"","",function(be){return ne.call(Pe,be,ye++)}),oe}function he(B){if(B._status===-1){var ne=B._result;ne=ne(),ne.then(function(Pe){(B._status===0||B._status===-1)&&(B._status=1,B._result=Pe)},function(Pe){(B._status===0||B._status===-1)&&(B._status=2,B._result=Pe)}),B._status===-1&&(B._status=0,B._result=ne)}if(B._status===1)return B._result.default;throw B._result}var q={current:null},O={transition:null},Q={ReactCurrentDispatcher:q,ReactCurrentBatchConfig:O,ReactCurrentOwner:b};function j(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:ee,forEach:function(B,ne,Pe){ee(B,function(){ne.apply(this,arguments)},Pe)},count:function(B){var ne=0;return ee(B,function(){ne++}),ne},toArray:function(B){return ee(B,function(ne){return ne})||[]},only:function(B){if(!D(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Mt.Component=M,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=T,Mt.StrictMode=i,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,Mt.act=j,Mt.cloneElement=function(B,ne,Pe){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var oe=w({},B.props),ye=B.key,be=B.ref,Ue=B._owner;if(ne!=null){if(ne.ref!==void 0&&(be=ne.ref,Ue=b.current),ne.key!==void 0&&(ye=""+ne.key),B.type&&B.type.defaultProps)var Se=B.type.defaultProps;for(Xe in ne)N.call(ne,Xe)&&!x.hasOwnProperty(Xe)&&(oe[Xe]=ne[Xe]===void 0&&Se!==void 0?Se[Xe]:ne[Xe])}var Xe=arguments.length-2;if(Xe===1)oe.children=Pe;else if(1<Xe){Se=Array(Xe);for(var Ke=0;Ke<Xe;Ke++)Se[Ke]=arguments[Ke+2];oe.children=Se}return{$$typeof:s,type:B.type,key:ye,ref:be,props:oe,_owner:Ue}},Mt.createContext=function(B){return B={$$typeof:l,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:a,_context:B},B.Consumer=B},Mt.createElement=A,Mt.createFactory=function(B){var ne=A.bind(null,B);return ne.type=B,ne},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(B){return{$$typeof:u,render:B}},Mt.isValidElement=D,Mt.lazy=function(B){return{$$typeof:p,_payload:{_status:-1,_result:B},_init:he}},Mt.memo=function(B,ne){return{$$typeof:d,type:B,compare:ne===void 0?null:ne}},Mt.startTransition=function(B){var ne=O.transition;O.transition={};try{B()}finally{O.transition=ne}},Mt.unstable_act=j,Mt.useCallback=function(B,ne){return q.current.useCallback(B,ne)},Mt.useContext=function(B){return q.current.useContext(B)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(B){return q.current.useDeferredValue(B)},Mt.useEffect=function(B,ne){return q.current.useEffect(B,ne)},Mt.useId=function(){return q.current.useId()},Mt.useImperativeHandle=function(B,ne,Pe){return q.current.useImperativeHandle(B,ne,Pe)},Mt.useInsertionEffect=function(B,ne){return q.current.useInsertionEffect(B,ne)},Mt.useLayoutEffect=function(B,ne){return q.current.useLayoutEffect(B,ne)},Mt.useMemo=function(B,ne){return q.current.useMemo(B,ne)},Mt.useReducer=function(B,ne,Pe){return q.current.useReducer(B,ne,Pe)},Mt.useRef=function(B){return q.current.useRef(B)},Mt.useState=function(B){return q.current.useState(B)},Mt.useSyncExternalStore=function(B,ne,Pe){return q.current.useSyncExternalStore(B,ne,Pe)},Mt.useTransition=function(){return q.current.useTransition()},Mt.version="18.3.1",Mt}var sg;function tp(){return sg||(sg=1,nh.exports=pS()),nh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var og;function mS(){if(og)return La;og=1;var s=tp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function l(u,h,d){var p,m={},v=null,_=null;d!==void 0&&(v=""+d),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(_=h.ref);for(p in h)i.call(h,p)&&!a.hasOwnProperty(p)&&(m[p]=h[p]);if(u&&u.defaultProps)for(p in h=u.defaultProps,h)m[p]===void 0&&(m[p]=h[p]);return{$$typeof:e,type:u,key:v,ref:_,props:m,_owner:o.current}}return La.Fragment=t,La.jsx=l,La.jsxs=l,La}var ag;function gS(){return ag||(ag=1,th.exports=mS()),th.exports}var re=gS(),Wt=tp(),fc={},ih={exports:{}},pi={},rh={exports:{}},sh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lg;function vS(){return lg||(lg=1,(function(s){function e(O,Q){var j=O.length;O.push(Q);e:for(;0<j;){var B=j-1>>>1,ne=O[B];if(0<o(ne,Q))O[B]=Q,O[j]=ne,j=B;else break e}}function t(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var Q=O[0],j=O.pop();if(j!==Q){O[0]=j;e:for(var B=0,ne=O.length,Pe=ne>>>1;B<Pe;){var oe=2*(B+1)-1,ye=O[oe],be=oe+1,Ue=O[be];if(0>o(ye,j))be<ne&&0>o(Ue,ye)?(O[B]=Ue,O[be]=j,B=be):(O[B]=ye,O[oe]=j,B=oe);else if(be<ne&&0>o(Ue,j))O[B]=Ue,O[be]=j,B=be;else break e}}return Q}function o(O,Q){var j=O.sortIndex-Q.sortIndex;return j!==0?j:O.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;s.unstable_now=function(){return a.now()}}else{var l=Date,u=l.now();s.unstable_now=function(){return l.now()-u}}var h=[],d=[],p=1,m=null,v=3,_=!1,w=!1,E=!1,M=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(O){for(var Q=t(d);Q!==null;){if(Q.callback===null)i(d);else if(Q.startTime<=O)i(d),Q.sortIndex=Q.expirationTime,e(h,Q);else break;Q=t(d)}}function R(O){if(E=!1,L(O),!w)if(t(h)!==null)w=!0,he(N);else{var Q=t(d);Q!==null&&q(R,Q.startTime-O)}}function N(O,Q){w=!1,E&&(E=!1,y(A),A=-1),_=!0;var j=v;try{for(L(Q),m=t(h);m!==null&&(!(m.expirationTime>Q)||O&&!G());){var B=m.callback;if(typeof B=="function"){m.callback=null,v=m.priorityLevel;var ne=B(m.expirationTime<=Q);Q=s.unstable_now(),typeof ne=="function"?m.callback=ne:m===t(h)&&i(h),L(Q)}else i(h);m=t(h)}if(m!==null)var Pe=!0;else{var oe=t(d);oe!==null&&q(R,oe.startTime-Q),Pe=!1}return Pe}finally{m=null,v=j,_=!1}}var b=!1,x=null,A=-1,U=5,D=-1;function G(){return!(s.unstable_now()-D<U)}function V(){if(x!==null){var O=s.unstable_now();D=O;var Q=!0;try{Q=x(!0,O)}finally{Q?k():(b=!1,x=null)}}else b=!1}var k;if(typeof T=="function")k=function(){T(V)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,ee=H.port2;H.port1.onmessage=V,k=function(){ee.postMessage(null)}}else k=function(){M(V,0)};function he(O){x=O,b||(b=!0,k())}function q(O,Q){A=M(function(){O(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(O){O.callback=null},s.unstable_continueExecution=function(){w||_||(w=!0,he(N))},s.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<O?Math.floor(1e3/O):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(O){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var j=v;v=Q;try{return O()}finally{v=j}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(O,Q){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var j=v;v=O;try{return Q()}finally{v=j}},s.unstable_scheduleCallback=function(O,Q,j){var B=s.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?B+j:B):j=B,O){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=j+ne,O={id:p++,callback:Q,priorityLevel:O,startTime:j,expirationTime:ne,sortIndex:-1},j>B?(O.sortIndex=j,e(d,O),t(h)===null&&O===t(d)&&(E?(y(A),A=-1):E=!0,q(R,j-B))):(O.sortIndex=ne,e(h,O),w||_||(w=!0,he(N))),O},s.unstable_shouldYield=G,s.unstable_wrapCallback=function(O){var Q=v;return function(){var j=v;v=Q;try{return O.apply(this,arguments)}finally{v=j}}}})(sh)),sh}var cg;function _S(){return cg||(cg=1,rh.exports=vS()),rh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ug;function xS(){if(ug)return pi;ug=1;var s=tp(),e=_S();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,c=1;c<arguments.length;c++)r+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function a(n,r){l(n,r),l(n+"Capture",r)}function l(n,r){for(o[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function v(n){return h.call(m,n)?!0:h.call(p,n)?!1:d.test(n)?m[n]=!0:(p[n]=!0,!1)}function _(n,r,c,f){if(c!==null&&c.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:c!==null?!c.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,r,c,f){if(r===null||typeof r>"u"||_(n,r,c,f))return!0;if(f)return!1;if(c!==null)switch(c.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,c,f,g,S,P){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=g,this.mustUseProperty=c,this.propertyName=n,this.type=r,this.sanitizeURL=S,this.removeEmptyString=P}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];M[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function T(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,T);M[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,T);M[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,T);M[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,r,c,f){var g=M.hasOwnProperty(r)?M[r]:null;(g!==null?g.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(w(r,c,g,f)&&(c=null),f||g===null?v(r)&&(c===null?n.removeAttribute(r):n.setAttribute(r,""+c)):g.mustUseProperty?n[g.propertyName]=c===null?g.type===3?!1:"":c:(r=g.attributeName,f=g.attributeNamespace,c===null?n.removeAttribute(r):(g=g.type,c=g===3||g===4&&c===!0?"":""+c,f?n.setAttributeNS(f,r,c):n.setAttribute(r,c))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),b=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),G=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),q=Symbol.for("react.offscreen"),O=Symbol.iterator;function Q(n){return n===null||typeof n!="object"?null:(n=O&&n[O]||n["@@iterator"],typeof n=="function"?n:null)}var j=Object.assign,B;function ne(n){if(B===void 0)try{throw Error()}catch(c){var r=c.stack.trim().match(/\n( *(at )?)/);B=r&&r[1]||""}return`
`+B+n}var Pe=!1;function oe(n,r){if(!n||Pe)return"";Pe=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(de){var f=de}Reflect.construct(n,[],r)}else{try{r.call()}catch(de){f=de}n.call(r.prototype)}else{try{throw Error()}catch(de){f=de}n()}}catch(de){if(de&&f&&typeof de.stack=="string"){for(var g=de.stack.split(`
`),S=f.stack.split(`
`),P=g.length-1,X=S.length-1;1<=P&&0<=X&&g[P]!==S[X];)X--;for(;1<=P&&0<=X;P--,X--)if(g[P]!==S[X]){if(P!==1||X!==1)do if(P--,X--,0>X||g[P]!==S[X]){var Z=`
`+g[P].replace(" at new "," at ");return n.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",n.displayName)),Z}while(1<=P&&0<=X);break}}}finally{Pe=!1,Error.prepareStackTrace=c}return(n=n?n.displayName||n.name:"")?ne(n):""}function ye(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function be(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case x:return"Fragment";case b:return"Portal";case U:return"Profiler";case A:return"StrictMode";case k:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case G:return(n.displayName||"Context")+".Consumer";case D:return(n._context.displayName||"Context")+".Provider";case V:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ee:return r=n.displayName||null,r!==null?r:be(n.type)||"Memo";case he:r=n._payload,n=n._init;try{return be(n(r))}catch{}}return null}function Ue(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(r);case 8:return r===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Xe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ke(n){var r=Xe(n)?"checked":"value",c=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),f=""+n[r];if(!n.hasOwnProperty(r)&&typeof c<"u"&&typeof c.get=="function"&&typeof c.set=="function"){var g=c.get,S=c.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return g.call(this)},set:function(P){f=""+P,S.call(this,P)}}),Object.defineProperty(n,r,{enumerable:c.enumerable}),{getValue:function(){return f},setValue:function(P){f=""+P},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function nt(n){n._valueTracker||(n._valueTracker=Ke(n))}function Rt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var c=r.getValue(),f="";return n&&(f=Xe(n)?n.checked?"true":"false":n.value),n=f,n!==c?(r.setValue(n),!0):!1}function Ct(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vt(n,r){var c=r.checked;return j({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:c??n._wrapperState.initialChecked})}function ln(n,r){var c=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;c=Se(r.value!=null?r.value:c),n._wrapperState={initialChecked:f,initialValue:c,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Xt(n,r){r=r.checked,r!=null&&L(n,"checked",r,!1)}function Pn(n,r){Xt(n,r);var c=Se(r.value),f=r.type;if(c!=null)f==="number"?(c===0&&n.value===""||n.value!=c)&&(n.value=""+c):n.value!==""+c&&(n.value=""+c);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Ln(n,r.type,c):r.hasOwnProperty("defaultValue")&&Ln(n,r.type,Se(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Nt(n,r,c){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,c||r===n.value||(n.value=r),n.defaultValue=r}c=n.name,c!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,c!==""&&(n.name=c)}function Ln(n,r,c){(r!=="number"||Ct(n.ownerDocument)!==n)&&(c==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+c&&(n.defaultValue=""+c))}var Kt=Array.isArray;function rn(n,r,c,f){if(n=n.options,r){r={};for(var g=0;g<c.length;g++)r["$"+c[g]]=!0;for(c=0;c<n.length;c++)g=r.hasOwnProperty("$"+n[c].value),n[c].selected!==g&&(n[c].selected=g),g&&f&&(n[c].defaultSelected=!0)}else{for(c=""+Se(c),r=null,g=0;g<n.length;g++){if(n[g].value===c){n[g].selected=!0,f&&(n[g].defaultSelected=!0);return}r!==null||n[g].disabled||(r=n[g])}r!==null&&(r.selected=!0)}}function In(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return j({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Bn(n,r){var c=r.value;if(c==null){if(c=r.children,r=r.defaultValue,c!=null){if(r!=null)throw Error(t(92));if(Kt(c)){if(1<c.length)throw Error(t(93));c=c[0]}r=c}r==null&&(r=""),c=r}n._wrapperState={initialValue:Se(c)}}function te(n,r){var c=Se(r.value),f=Se(r.defaultValue);c!=null&&(c=""+c,c!==n.value&&(n.value=c),r.defaultValue==null&&n.defaultValue!==c&&(n.defaultValue=c)),f!=null&&(n.defaultValue=""+f)}function zn(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function Ot(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ft(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?Ot(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var z,$=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,c,f,g){MSApp.execUnsafeLocalFunction(function(){return n(r,c,f,g)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(z=z||document.createElement("div"),z.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=z.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function Te(n,r){if(r){var c=n.firstChild;if(c&&c===n.lastChild&&c.nodeType===3){c.nodeValue=r;return}}n.textContent=r}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){F.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ee[r]=Ee[n]})});function C(n,r,c){return r==null||typeof r=="boolean"||r===""?"":c||typeof r!="number"||r===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+r).trim():r+"px"}function se(n,r){n=n.style;for(var c in r)if(r.hasOwnProperty(c)){var f=c.indexOf("--")===0,g=C(c,r[c],f);c==="float"&&(c="cssFloat"),f?n.setProperty(c,g):n[c]=g}}var we=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ve(n,r){if(r){if(we[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function De(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fe=null;function pe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Le=null,Ye=null;function Y(n){if(n=ga(n)){if(typeof me!="function")throw Error(t(280));var r=n.stateNode;r&&(r=bl(r),me(n.stateNode,n.type,r))}}function ge(n){Le?Ye?Ye.push(n):Ye=[n]:Le=n}function Ae(){if(Le){var n=Le,r=Ye;if(Ye=Le=null,Y(n),r)for(n=0;n<r.length;n++)Y(r[n])}}function Ne(n,r){return n(r)}function Be(){}var _e=!1;function Me(n,r,c){if(_e)return n(r,c);_e=!0;try{return Ne(n,r,c)}finally{_e=!1,(Le!==null||Ye!==null)&&(Be(),Ae())}}function W(n,r){var c=n.stateNode;if(c===null)return null;var f=bl(c);if(f===null)return null;c=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(c&&typeof c!="function")throw Error(t(231,r,typeof c));return c}var ot=!1;if(u)try{var Ve={};Object.defineProperty(Ve,"passive",{get:function(){ot=!0}}),window.addEventListener("test",Ve,Ve),window.removeEventListener("test",Ve,Ve)}catch{ot=!1}function Ge(n,r,c,f,g,S,P,X,Z){var de=Array.prototype.slice.call(arguments,3);try{r.apply(c,de)}catch(Ce){this.onError(Ce)}}var ut=!1,qt=null,Sn=!1,Bt=null,Wn={onError:function(n){ut=!0,qt=n}};function gi(n,r,c,f,g,S,P,X,Z){ut=!1,qt=null,Ge.apply(Wn,arguments)}function ti(n,r,c,f,g,S,P,X,Z){if(gi.apply(this,arguments),ut){if(ut){var de=qt;ut=!1,qt=null}else throw Error(t(198));Sn||(Sn=!0,Bt=de)}}function Gt(n){var r=n,c=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(c=r.return),n=r.return;while(n)}return r.tag===3?c:null}function tr(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function $s(n){if(Gt(n)!==n)throw Error(t(188))}function ll(n){var r=n.alternate;if(!r){if(r=Gt(n),r===null)throw Error(t(188));return r!==n?null:n}for(var c=n,f=r;;){var g=c.return;if(g===null)break;var S=g.alternate;if(S===null){if(f=g.return,f!==null){c=f;continue}break}if(g.child===S.child){for(S=g.child;S;){if(S===c)return $s(g),n;if(S===f)return $s(g),r;S=S.sibling}throw Error(t(188))}if(c.return!==f.return)c=g,f=S;else{for(var P=!1,X=g.child;X;){if(X===c){P=!0,c=g,f=S;break}if(X===f){P=!0,f=g,c=S;break}X=X.sibling}if(!P){for(X=S.child;X;){if(X===c){P=!0,c=S,f=g;break}if(X===f){P=!0,f=S,c=g;break}X=X.sibling}if(!P)throw Error(t(189))}}if(c.alternate!==f)throw Error(t(190))}if(c.tag!==3)throw Error(t(188));return c.stateNode.current===c?n:r}function Qo(n){return n=ll(n),n!==null?vs(n):null}function vs(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=vs(n);if(r!==null)return r;n=n.sibling}return null}var Zo=e.unstable_scheduleCallback,Jo=e.unstable_cancelCallback,_s=e.unstable_shouldYield,Tu=e.unstable_requestPaint,tn=e.unstable_now,cl=e.unstable_getCurrentPriorityLevel,ea=e.unstable_ImmediatePriority,ul=e.unstable_UserBlockingPriority,js=e.unstable_NormalPriority,fl=e.unstable_LowPriority,I=e.unstable_IdlePriority,K=null,ue=null;function le(n){if(ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(K,n,void 0,(n.current.flags&128)===128)}catch{}}var ae=Math.clz32?Math.clz32:We,He=Math.log,Je=Math.LN2;function We(n){return n>>>=0,n===0?32:31-(He(n)/Je|0)|0}var qe=64,lt=4194304;function ct(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _t(n,r){var c=n.pendingLanes;if(c===0)return 0;var f=0,g=n.suspendedLanes,S=n.pingedLanes,P=c&268435455;if(P!==0){var X=P&~g;X!==0?f=ct(X):(S&=P,S!==0&&(f=ct(S)))}else P=c&~g,P!==0?f=ct(P):S!==0&&(f=ct(S));if(f===0)return 0;if(r!==0&&r!==f&&(r&g)===0&&(g=f&-f,S=r&-r,g>=S||g===16&&(S&4194240)!==0))return r;if((f&4)!==0&&(f|=c&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=f;0<r;)c=31-ae(r),g=1<<c,f|=n[c],r&=~g;return f}function it(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xt(n,r){for(var c=n.suspendedLanes,f=n.pingedLanes,g=n.expirationTimes,S=n.pendingLanes;0<S;){var P=31-ae(S),X=1<<P,Z=g[P];Z===-1?((X&c)===0||(X&f)!==0)&&(g[P]=it(X,r)):Z<=r&&(n.expiredLanes|=X),S&=~X}}function $t(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ht(){var n=qe;return qe<<=1,(qe&4194240)===0&&(qe=64),n}function kt(n){for(var r=[],c=0;31>c;c++)r.push(n);return r}function cn(n,r,c){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-ae(r),n[r]=c}function et(n,r){var c=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<c;){var g=31-ae(c),S=1<<g;r[g]=0,f[g]=-1,n[g]=-1,c&=~S}}function Mn(n,r){var c=n.entangledLanes|=r;for(n=n.entanglements;c;){var f=31-ae(c),g=1<<f;g&r|n[f]&r&&(n[f]|=r),c&=~g}}var st=0;function nr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var wn,Br,Oi,ir,wt,un=!1,Xn=[],Pt=null,Yt=null,En=null,zr=new Map,ta=new Map,Vr=[],Dx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vp(n,r){switch(n){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":Yt=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":zr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":ta.delete(r.pointerId)}}function na(n,r,c,f,g,S){return n===null||n.nativeEvent!==S?(n={blockedOn:r,domEventName:c,eventSystemFlags:f,nativeEvent:S,targetContainers:[g]},r!==null&&(r=ga(r),r!==null&&Br(r)),n):(n.eventSystemFlags|=f,r=n.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),n)}function Ux(n,r,c,f,g){switch(r){case"focusin":return Pt=na(Pt,n,r,c,f,g),!0;case"dragenter":return Yt=na(Yt,n,r,c,f,g),!0;case"mouseover":return En=na(En,n,r,c,f,g),!0;case"pointerover":var S=g.pointerId;return zr.set(S,na(zr.get(S)||null,n,r,c,f,g)),!0;case"gotpointercapture":return S=g.pointerId,ta.set(S,na(ta.get(S)||null,n,r,c,f,g)),!0}return!1}function Gp(n){var r=xs(n.target);if(r!==null){var c=Gt(r);if(c!==null){if(r=c.tag,r===13){if(r=tr(c),r!==null){n.blockedOn=r,wt(n.priority,function(){Oi(c)});return}}else if(r===3&&c.stateNode.current.memoizedState.isDehydrated){n.blockedOn=c.tag===3?c.stateNode.containerInfo:null;return}}}n.blockedOn=null}function hl(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var c=Au(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(c===null){c=n.nativeEvent;var f=new c.constructor(c.type,c);Fe=f,c.target.dispatchEvent(f),Fe=null}else return r=ga(c),r!==null&&Br(r),n.blockedOn=c,!1;r.shift()}return!0}function Hp(n,r,c){hl(n)&&c.delete(r)}function Fx(){un=!1,Pt!==null&&hl(Pt)&&(Pt=null),Yt!==null&&hl(Yt)&&(Yt=null),En!==null&&hl(En)&&(En=null),zr.forEach(Hp),ta.forEach(Hp)}function ia(n,r){n.blockedOn===r&&(n.blockedOn=null,un||(un=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Fx)))}function ra(n){function r(g){return ia(g,n)}if(0<Xn.length){ia(Xn[0],n);for(var c=1;c<Xn.length;c++){var f=Xn[c];f.blockedOn===n&&(f.blockedOn=null)}}for(Pt!==null&&ia(Pt,n),Yt!==null&&ia(Yt,n),En!==null&&ia(En,n),zr.forEach(r),ta.forEach(r),c=0;c<Vr.length;c++)f=Vr[c],f.blockedOn===n&&(f.blockedOn=null);for(;0<Vr.length&&(c=Vr[0],c.blockedOn===null);)Gp(c),c.blockedOn===null&&Vr.shift()}var Ks=R.ReactCurrentBatchConfig,dl=!0;function kx(n,r,c,f){var g=st,S=Ks.transition;Ks.transition=null;try{st=1,bu(n,r,c,f)}finally{st=g,Ks.transition=S}}function Ox(n,r,c,f){var g=st,S=Ks.transition;Ks.transition=null;try{st=4,bu(n,r,c,f)}finally{st=g,Ks.transition=S}}function bu(n,r,c,f){if(dl){var g=Au(n,r,c,f);if(g===null)Wu(n,r,f,pl,c),Vp(n,f);else if(Ux(g,n,r,c,f))f.stopPropagation();else if(Vp(n,f),r&4&&-1<Dx.indexOf(n)){for(;g!==null;){var S=ga(g);if(S!==null&&wn(S),S=Au(n,r,c,f),S===null&&Wu(n,r,f,pl,c),S===g)break;g=S}g!==null&&f.stopPropagation()}else Wu(n,r,f,null,c)}}var pl=null;function Au(n,r,c,f){if(pl=null,n=pe(f),n=xs(n),n!==null)if(r=Gt(n),r===null)n=null;else if(c=r.tag,c===13){if(n=tr(r),n!==null)return n;n=null}else if(c===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return pl=n,null}function Wp(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cl()){case ea:return 1;case ul:return 4;case js:case fl:return 16;case I:return 536870912;default:return 16}default:return 16}}var Gr=null,Ru=null,ml=null;function Xp(){if(ml)return ml;var n,r=Ru,c=r.length,f,g="value"in Gr?Gr.value:Gr.textContent,S=g.length;for(n=0;n<c&&r[n]===g[n];n++);var P=c-n;for(f=1;f<=P&&r[c-f]===g[S-f];f++);return ml=g.slice(n,1<f?1-f:void 0)}function gl(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function vl(){return!0}function qp(){return!1}function vi(n){function r(c,f,g,S,P){this._reactName=c,this._targetInst=g,this.type=f,this.nativeEvent=S,this.target=P,this.currentTarget=null;for(var X in n)n.hasOwnProperty(X)&&(c=n[X],this[X]=c?c(S):S[X]);return this.isDefaultPrevented=(S.defaultPrevented!=null?S.defaultPrevented:S.returnValue===!1)?vl:qp,this.isPropagationStopped=qp,this}return j(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var c=this.nativeEvent;c&&(c.preventDefault?c.preventDefault():typeof c.returnValue!="unknown"&&(c.returnValue=!1),this.isDefaultPrevented=vl)},stopPropagation:function(){var c=this.nativeEvent;c&&(c.stopPropagation?c.stopPropagation():typeof c.cancelBubble!="unknown"&&(c.cancelBubble=!0),this.isPropagationStopped=vl)},persist:function(){},isPersistent:vl}),r}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cu=vi(Qs),sa=j({},Qs,{view:0,detail:0}),Bx=vi(sa),Pu,Lu,oa,_l=j({},sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==oa&&(oa&&n.type==="mousemove"?(Pu=n.screenX-oa.screenX,Lu=n.screenY-oa.screenY):Lu=Pu=0,oa=n),Pu)},movementY:function(n){return"movementY"in n?n.movementY:Lu}}),Yp=vi(_l),zx=j({},_l,{dataTransfer:0}),Vx=vi(zx),Gx=j({},sa,{relatedTarget:0}),Iu=vi(Gx),Hx=j({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),Wx=vi(Hx),Xx=j({},Qs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qx=vi(Xx),Yx=j({},Qs,{data:0}),$p=vi(Yx),$x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qx(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Kx[n])?!!r[n]:!1}function Nu(){return Qx}var Zx=j({},sa,{key:function(n){if(n.key){var r=$x[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=gl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?jx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nu,charCode:function(n){return n.type==="keypress"?gl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?gl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Jx=vi(Zx),ey=j({},_l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jp=vi(ey),ty=j({},sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nu}),ny=vi(ty),iy=j({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ry=vi(iy),sy=j({},_l,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),oy=vi(sy),ay=[9,13,27,32],Du=u&&"CompositionEvent"in window,aa=null;u&&"documentMode"in document&&(aa=document.documentMode);var ly=u&&"TextEvent"in window&&!aa,Kp=u&&(!Du||aa&&8<aa&&11>=aa),Qp=" ",Zp=!1;function Jp(n,r){switch(n){case"keyup":return ay.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function em(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zs=!1;function cy(n,r){switch(n){case"compositionend":return em(r);case"keypress":return r.which!==32?null:(Zp=!0,Qp);case"textInput":return n=r.data,n===Qp&&Zp?null:n;default:return null}}function uy(n,r){if(Zs)return n==="compositionend"||!Du&&Jp(n,r)?(n=Xp(),ml=Ru=Gr=null,Zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Kp&&r.locale!=="ko"?null:r.data;default:return null}}var fy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tm(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!fy[n.type]:r==="textarea"}function nm(n,r,c,f){ge(f),r=wl(r,"onChange"),0<r.length&&(c=new Cu("onChange","change",null,c,f),n.push({event:c,listeners:r}))}var la=null,ca=null;function hy(n){ym(n,0)}function xl(n){var r=io(n);if(Rt(r))return n}function dy(n,r){if(n==="change")return r}var im=!1;if(u){var Uu;if(u){var Fu="oninput"in document;if(!Fu){var rm=document.createElement("div");rm.setAttribute("oninput","return;"),Fu=typeof rm.oninput=="function"}Uu=Fu}else Uu=!1;im=Uu&&(!document.documentMode||9<document.documentMode)}function sm(){la&&(la.detachEvent("onpropertychange",om),ca=la=null)}function om(n){if(n.propertyName==="value"&&xl(ca)){var r=[];nm(r,ca,n,pe(n)),Me(hy,r)}}function py(n,r,c){n==="focusin"?(sm(),la=r,ca=c,la.attachEvent("onpropertychange",om)):n==="focusout"&&sm()}function my(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return xl(ca)}function gy(n,r){if(n==="click")return xl(r)}function vy(n,r){if(n==="input"||n==="change")return xl(r)}function _y(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Bi=typeof Object.is=="function"?Object.is:_y;function ua(n,r){if(Bi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var c=Object.keys(n),f=Object.keys(r);if(c.length!==f.length)return!1;for(f=0;f<c.length;f++){var g=c[f];if(!h.call(r,g)||!Bi(n[g],r[g]))return!1}return!0}function am(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function lm(n,r){var c=am(n);n=0;for(var f;c;){if(c.nodeType===3){if(f=n+c.textContent.length,n<=r&&f>=r)return{node:c,offset:r-n};n=f}e:{for(;c;){if(c.nextSibling){c=c.nextSibling;break e}c=c.parentNode}c=void 0}c=am(c)}}function cm(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?cm(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function um(){for(var n=window,r=Ct();r instanceof n.HTMLIFrameElement;){try{var c=typeof r.contentWindow.location.href=="string"}catch{c=!1}if(c)n=r.contentWindow;else break;r=Ct(n.document)}return r}function ku(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function xy(n){var r=um(),c=n.focusedElem,f=n.selectionRange;if(r!==c&&c&&c.ownerDocument&&cm(c.ownerDocument.documentElement,c)){if(f!==null&&ku(c)){if(r=f.start,n=f.end,n===void 0&&(n=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(n,c.value.length);else if(n=(r=c.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var g=c.textContent.length,S=Math.min(f.start,g);f=f.end===void 0?S:Math.min(f.end,g),!n.extend&&S>f&&(g=f,f=S,S=g),g=lm(c,S);var P=lm(c,f);g&&P&&(n.rangeCount!==1||n.anchorNode!==g.node||n.anchorOffset!==g.offset||n.focusNode!==P.node||n.focusOffset!==P.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),n.removeAllRanges(),S>f?(n.addRange(r),n.extend(P.node,P.offset)):(r.setEnd(P.node,P.offset),n.addRange(r)))}}for(r=[],n=c;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<r.length;c++)n=r[c],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var yy=u&&"documentMode"in document&&11>=document.documentMode,Js=null,Ou=null,fa=null,Bu=!1;function fm(n,r,c){var f=c.window===c?c.document:c.nodeType===9?c:c.ownerDocument;Bu||Js==null||Js!==Ct(f)||(f=Js,"selectionStart"in f&&ku(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),fa&&ua(fa,f)||(fa=f,f=wl(Ou,"onSelect"),0<f.length&&(r=new Cu("onSelect","select",null,r,c),n.push({event:r,listeners:f}),r.target=Js)))}function yl(n,r){var c={};return c[n.toLowerCase()]=r.toLowerCase(),c["Webkit"+n]="webkit"+r,c["Moz"+n]="moz"+r,c}var eo={animationend:yl("Animation","AnimationEnd"),animationiteration:yl("Animation","AnimationIteration"),animationstart:yl("Animation","AnimationStart"),transitionend:yl("Transition","TransitionEnd")},zu={},hm={};u&&(hm=document.createElement("div").style,"AnimationEvent"in window||(delete eo.animationend.animation,delete eo.animationiteration.animation,delete eo.animationstart.animation),"TransitionEvent"in window||delete eo.transitionend.transition);function Sl(n){if(zu[n])return zu[n];if(!eo[n])return n;var r=eo[n],c;for(c in r)if(r.hasOwnProperty(c)&&c in hm)return zu[n]=r[c];return n}var dm=Sl("animationend"),pm=Sl("animationiteration"),mm=Sl("animationstart"),gm=Sl("transitionend"),vm=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hr(n,r){vm.set(n,r),a(r,[n])}for(var Vu=0;Vu<_m.length;Vu++){var Gu=_m[Vu],Sy=Gu.toLowerCase(),My=Gu[0].toUpperCase()+Gu.slice(1);Hr(Sy,"on"+My)}Hr(dm,"onAnimationEnd"),Hr(pm,"onAnimationIteration"),Hr(mm,"onAnimationStart"),Hr("dblclick","onDoubleClick"),Hr("focusin","onFocus"),Hr("focusout","onBlur"),Hr(gm,"onTransitionEnd"),l("onMouseEnter",["mouseout","mouseover"]),l("onMouseLeave",["mouseout","mouseover"]),l("onPointerEnter",["pointerout","pointerover"]),l("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wy=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function xm(n,r,c){var f=n.type||"unknown-event";n.currentTarget=c,ti(f,r,void 0,n),n.currentTarget=null}function ym(n,r){r=(r&4)!==0;for(var c=0;c<n.length;c++){var f=n[c],g=f.event;f=f.listeners;e:{var S=void 0;if(r)for(var P=f.length-1;0<=P;P--){var X=f[P],Z=X.instance,de=X.currentTarget;if(X=X.listener,Z!==S&&g.isPropagationStopped())break e;xm(g,X,de),S=Z}else for(P=0;P<f.length;P++){if(X=f[P],Z=X.instance,de=X.currentTarget,X=X.listener,Z!==S&&g.isPropagationStopped())break e;xm(g,X,de),S=Z}}}if(Sn)throw n=Bt,Sn=!1,Bt=null,n}function Qt(n,r){var c=r[Ku];c===void 0&&(c=r[Ku]=new Set);var f=n+"__bubble";c.has(f)||(Sm(r,n,2,!1),c.add(f))}function Hu(n,r,c){var f=0;r&&(f|=4),Sm(c,n,f,r)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function da(n){if(!n[Ml]){n[Ml]=!0,i.forEach(function(c){c!=="selectionchange"&&(wy.has(c)||Hu(c,!1,n),Hu(c,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Ml]||(r[Ml]=!0,Hu("selectionchange",!1,r))}}function Sm(n,r,c,f){switch(Wp(r)){case 1:var g=kx;break;case 4:g=Ox;break;default:g=bu}c=g.bind(null,r,c,n),g=void 0,!ot||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),f?g!==void 0?n.addEventListener(r,c,{capture:!0,passive:g}):n.addEventListener(r,c,!0):g!==void 0?n.addEventListener(r,c,{passive:g}):n.addEventListener(r,c,!1)}function Wu(n,r,c,f,g){var S=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var P=f.tag;if(P===3||P===4){var X=f.stateNode.containerInfo;if(X===g||X.nodeType===8&&X.parentNode===g)break;if(P===4)for(P=f.return;P!==null;){var Z=P.tag;if((Z===3||Z===4)&&(Z=P.stateNode.containerInfo,Z===g||Z.nodeType===8&&Z.parentNode===g))return;P=P.return}for(;X!==null;){if(P=xs(X),P===null)return;if(Z=P.tag,Z===5||Z===6){f=S=P;continue e}X=X.parentNode}}f=f.return}Me(function(){var de=S,Ce=pe(c),Ie=[];e:{var Re=vm.get(n);if(Re!==void 0){var je=Cu,tt=n;switch(n){case"keypress":if(gl(c)===0)break e;case"keydown":case"keyup":je=Jx;break;case"focusin":tt="focus",je=Iu;break;case"focusout":tt="blur",je=Iu;break;case"beforeblur":case"afterblur":je=Iu;break;case"click":if(c.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":je=Yp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":je=Vx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":je=ny;break;case dm:case pm:case mm:je=Wx;break;case gm:je=ry;break;case"scroll":je=Bx;break;case"wheel":je=oy;break;case"copy":case"cut":case"paste":je=qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":je=jp}var rt=(r&4)!==0,pn=!rt&&n==="scroll",ce=rt?Re!==null?Re+"Capture":null:Re;rt=[];for(var ie=de,fe;ie!==null;){fe=ie;var Oe=fe.stateNode;if(fe.tag===5&&Oe!==null&&(fe=Oe,ce!==null&&(Oe=W(ie,ce),Oe!=null&&rt.push(pa(ie,Oe,fe)))),pn)break;ie=ie.return}0<rt.length&&(Re=new je(Re,tt,null,c,Ce),Ie.push({event:Re,listeners:rt}))}}if((r&7)===0){e:{if(Re=n==="mouseover"||n==="pointerover",je=n==="mouseout"||n==="pointerout",Re&&c!==Fe&&(tt=c.relatedTarget||c.fromElement)&&(xs(tt)||tt[vr]))break e;if((je||Re)&&(Re=Ce.window===Ce?Ce:(Re=Ce.ownerDocument)?Re.defaultView||Re.parentWindow:window,je?(tt=c.relatedTarget||c.toElement,je=de,tt=tt?xs(tt):null,tt!==null&&(pn=Gt(tt),tt!==pn||tt.tag!==5&&tt.tag!==6)&&(tt=null)):(je=null,tt=de),je!==tt)){if(rt=Yp,Oe="onMouseLeave",ce="onMouseEnter",ie="mouse",(n==="pointerout"||n==="pointerover")&&(rt=jp,Oe="onPointerLeave",ce="onPointerEnter",ie="pointer"),pn=je==null?Re:io(je),fe=tt==null?Re:io(tt),Re=new rt(Oe,ie+"leave",je,c,Ce),Re.target=pn,Re.relatedTarget=fe,Oe=null,xs(Ce)===de&&(rt=new rt(ce,ie+"enter",tt,c,Ce),rt.target=fe,rt.relatedTarget=pn,Oe=rt),pn=Oe,je&&tt)t:{for(rt=je,ce=tt,ie=0,fe=rt;fe;fe=to(fe))ie++;for(fe=0,Oe=ce;Oe;Oe=to(Oe))fe++;for(;0<ie-fe;)rt=to(rt),ie--;for(;0<fe-ie;)ce=to(ce),fe--;for(;ie--;){if(rt===ce||ce!==null&&rt===ce.alternate)break t;rt=to(rt),ce=to(ce)}rt=null}else rt=null;je!==null&&Mm(Ie,Re,je,rt,!1),tt!==null&&pn!==null&&Mm(Ie,pn,tt,rt,!0)}}e:{if(Re=de?io(de):window,je=Re.nodeName&&Re.nodeName.toLowerCase(),je==="select"||je==="input"&&Re.type==="file")var at=dy;else if(tm(Re))if(im)at=vy;else{at=my;var ft=py}else(je=Re.nodeName)&&je.toLowerCase()==="input"&&(Re.type==="checkbox"||Re.type==="radio")&&(at=gy);if(at&&(at=at(n,de))){nm(Ie,at,c,Ce);break e}ft&&ft(n,Re,de),n==="focusout"&&(ft=Re._wrapperState)&&ft.controlled&&Re.type==="number"&&Ln(Re,"number",Re.value)}switch(ft=de?io(de):window,n){case"focusin":(tm(ft)||ft.contentEditable==="true")&&(Js=ft,Ou=de,fa=null);break;case"focusout":fa=Ou=Js=null;break;case"mousedown":Bu=!0;break;case"contextmenu":case"mouseup":case"dragend":Bu=!1,fm(Ie,c,Ce);break;case"selectionchange":if(yy)break;case"keydown":case"keyup":fm(Ie,c,Ce)}var ht;if(Du)e:{switch(n){case"compositionstart":var mt="onCompositionStart";break e;case"compositionend":mt="onCompositionEnd";break e;case"compositionupdate":mt="onCompositionUpdate";break e}mt=void 0}else Zs?Jp(n,c)&&(mt="onCompositionEnd"):n==="keydown"&&c.keyCode===229&&(mt="onCompositionStart");mt&&(Kp&&c.locale!=="ko"&&(Zs||mt!=="onCompositionStart"?mt==="onCompositionEnd"&&Zs&&(ht=Xp()):(Gr=Ce,Ru="value"in Gr?Gr.value:Gr.textContent,Zs=!0)),ft=wl(de,mt),0<ft.length&&(mt=new $p(mt,n,null,c,Ce),Ie.push({event:mt,listeners:ft}),ht?mt.data=ht:(ht=em(c),ht!==null&&(mt.data=ht)))),(ht=ly?cy(n,c):uy(n,c))&&(de=wl(de,"onBeforeInput"),0<de.length&&(Ce=new $p("onBeforeInput","beforeinput",null,c,Ce),Ie.push({event:Ce,listeners:de}),Ce.data=ht))}ym(Ie,r)})}function pa(n,r,c){return{instance:n,listener:r,currentTarget:c}}function wl(n,r){for(var c=r+"Capture",f=[];n!==null;){var g=n,S=g.stateNode;g.tag===5&&S!==null&&(g=S,S=W(n,c),S!=null&&f.unshift(pa(n,S,g)),S=W(n,r),S!=null&&f.push(pa(n,S,g))),n=n.return}return f}function to(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mm(n,r,c,f,g){for(var S=r._reactName,P=[];c!==null&&c!==f;){var X=c,Z=X.alternate,de=X.stateNode;if(Z!==null&&Z===f)break;X.tag===5&&de!==null&&(X=de,g?(Z=W(c,S),Z!=null&&P.unshift(pa(c,Z,X))):g||(Z=W(c,S),Z!=null&&P.push(pa(c,Z,X)))),c=c.return}P.length!==0&&n.push({event:r,listeners:P})}var Ey=/\r\n?/g,Ty=/\u0000|\uFFFD/g;function wm(n){return(typeof n=="string"?n:""+n).replace(Ey,`
`).replace(Ty,"")}function El(n,r,c){if(r=wm(r),wm(n)!==r&&c)throw Error(t(425))}function Tl(){}var Xu=null,qu=null;function Yu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var $u=typeof setTimeout=="function"?setTimeout:void 0,by=typeof clearTimeout=="function"?clearTimeout:void 0,Em=typeof Promise=="function"?Promise:void 0,Ay=typeof queueMicrotask=="function"?queueMicrotask:typeof Em<"u"?function(n){return Em.resolve(null).then(n).catch(Ry)}:$u;function Ry(n){setTimeout(function(){throw n})}function ju(n,r){var c=r,f=0;do{var g=c.nextSibling;if(n.removeChild(c),g&&g.nodeType===8)if(c=g.data,c==="/$"){if(f===0){n.removeChild(g),ra(r);return}f--}else c!=="$"&&c!=="$?"&&c!=="$!"||f++;c=g}while(c);ra(r)}function Wr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Tm(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var c=n.data;if(c==="$"||c==="$!"||c==="$?"){if(r===0)return n;r--}else c==="/$"&&r++}n=n.previousSibling}return null}var no=Math.random().toString(36).slice(2),rr="__reactFiber$"+no,ma="__reactProps$"+no,vr="__reactContainer$"+no,Ku="__reactEvents$"+no,Cy="__reactListeners$"+no,Py="__reactHandles$"+no;function xs(n){var r=n[rr];if(r)return r;for(var c=n.parentNode;c;){if(r=c[vr]||c[rr]){if(c=r.alternate,r.child!==null||c!==null&&c.child!==null)for(n=Tm(n);n!==null;){if(c=n[rr])return c;n=Tm(n)}return r}n=c,c=n.parentNode}return null}function ga(n){return n=n[rr]||n[vr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function io(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function bl(n){return n[ma]||null}var Qu=[],ro=-1;function Xr(n){return{current:n}}function Zt(n){0>ro||(n.current=Qu[ro],Qu[ro]=null,ro--)}function jt(n,r){ro++,Qu[ro]=n.current,n.current=r}var qr={},qn=Xr(qr),ci=Xr(!1),ys=qr;function so(n,r){var c=n.type.contextTypes;if(!c)return qr;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var g={},S;for(S in c)g[S]=r[S];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=g),g}function ui(n){return n=n.childContextTypes,n!=null}function Al(){Zt(ci),Zt(qn)}function bm(n,r,c){if(qn.current!==qr)throw Error(t(168));jt(qn,r),jt(ci,c)}function Am(n,r,c){var f=n.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return c;f=f.getChildContext();for(var g in f)if(!(g in r))throw Error(t(108,Ue(n)||"Unknown",g));return j({},c,f)}function Rl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||qr,ys=qn.current,jt(qn,n),jt(ci,ci.current),!0}function Rm(n,r,c){var f=n.stateNode;if(!f)throw Error(t(169));c?(n=Am(n,r,ys),f.__reactInternalMemoizedMergedChildContext=n,Zt(ci),Zt(qn),jt(qn,n)):Zt(ci),jt(ci,c)}var _r=null,Cl=!1,Zu=!1;function Cm(n){_r===null?_r=[n]:_r.push(n)}function Ly(n){Cl=!0,Cm(n)}function Yr(){if(!Zu&&_r!==null){Zu=!0;var n=0,r=st;try{var c=_r;for(st=1;n<c.length;n++){var f=c[n];do f=f(!0);while(f!==null)}_r=null,Cl=!1}catch(g){throw _r!==null&&(_r=_r.slice(n+1)),Zo(ea,Yr),g}finally{st=r,Zu=!1}}return null}var oo=[],ao=0,Pl=null,Ll=0,Ai=[],Ri=0,Ss=null,xr=1,yr="";function Ms(n,r){oo[ao++]=Ll,oo[ao++]=Pl,Pl=n,Ll=r}function Pm(n,r,c){Ai[Ri++]=xr,Ai[Ri++]=yr,Ai[Ri++]=Ss,Ss=n;var f=xr;n=yr;var g=32-ae(f)-1;f&=~(1<<g),c+=1;var S=32-ae(r)+g;if(30<S){var P=g-g%5;S=(f&(1<<P)-1).toString(32),f>>=P,g-=P,xr=1<<32-ae(r)+g|c<<g|f,yr=S+n}else xr=1<<S|c<<g|f,yr=n}function Ju(n){n.return!==null&&(Ms(n,1),Pm(n,1,0))}function ef(n){for(;n===Pl;)Pl=oo[--ao],oo[ao]=null,Ll=oo[--ao],oo[ao]=null;for(;n===Ss;)Ss=Ai[--Ri],Ai[Ri]=null,yr=Ai[--Ri],Ai[Ri]=null,xr=Ai[--Ri],Ai[Ri]=null}var _i=null,xi=null,nn=!1,zi=null;function Lm(n,r){var c=Ii(5,null,null,0);c.elementType="DELETED",c.stateNode=r,c.return=n,r=n.deletions,r===null?(n.deletions=[c],n.flags|=16):r.push(c)}function Im(n,r){switch(n.tag){case 5:var c=n.type;return r=r.nodeType!==1||c.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,_i=n,xi=Wr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,_i=n,xi=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(c=Ss!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:r,treeContext:c,retryLane:1073741824},c=Ii(18,null,null,0),c.stateNode=r,c.return=n,n.child=c,_i=n,xi=null,!0):!1;default:return!1}}function tf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function nf(n){if(nn){var r=xi;if(r){var c=r;if(!Im(n,r)){if(tf(n))throw Error(t(418));r=Wr(c.nextSibling);var f=_i;r&&Im(n,r)?Lm(f,c):(n.flags=n.flags&-4097|2,nn=!1,_i=n)}}else{if(tf(n))throw Error(t(418));n.flags=n.flags&-4097|2,nn=!1,_i=n}}}function Nm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;_i=n}function Il(n){if(n!==_i)return!1;if(!nn)return Nm(n),nn=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!Yu(n.type,n.memoizedProps)),r&&(r=xi)){if(tf(n))throw Dm(),Error(t(418));for(;r;)Lm(n,r),r=Wr(r.nextSibling)}if(Nm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var c=n.data;if(c==="/$"){if(r===0){xi=Wr(n.nextSibling);break e}r--}else c!=="$"&&c!=="$!"&&c!=="$?"||r++}n=n.nextSibling}xi=null}}else xi=_i?Wr(n.stateNode.nextSibling):null;return!0}function Dm(){for(var n=xi;n;)n=Wr(n.nextSibling)}function lo(){xi=_i=null,nn=!1}function rf(n){zi===null?zi=[n]:zi.push(n)}var Iy=R.ReactCurrentBatchConfig;function va(n,r,c){if(n=c.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(c._owner){if(c=c._owner,c){if(c.tag!==1)throw Error(t(309));var f=c.stateNode}if(!f)throw Error(t(147,n));var g=f,S=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===S?r.ref:(r=function(P){var X=g.refs;P===null?delete X[S]:X[S]=P},r._stringRef=S,r)}if(typeof n!="string")throw Error(t(284));if(!c._owner)throw Error(t(290,n))}return n}function Nl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Um(n){var r=n._init;return r(n._payload)}function Fm(n){function r(ce,ie){if(n){var fe=ce.deletions;fe===null?(ce.deletions=[ie],ce.flags|=16):fe.push(ie)}}function c(ce,ie){if(!n)return null;for(;ie!==null;)r(ce,ie),ie=ie.sibling;return null}function f(ce,ie){for(ce=new Map;ie!==null;)ie.key!==null?ce.set(ie.key,ie):ce.set(ie.index,ie),ie=ie.sibling;return ce}function g(ce,ie){return ce=ts(ce,ie),ce.index=0,ce.sibling=null,ce}function S(ce,ie,fe){return ce.index=fe,n?(fe=ce.alternate,fe!==null?(fe=fe.index,fe<ie?(ce.flags|=2,ie):fe):(ce.flags|=2,ie)):(ce.flags|=1048576,ie)}function P(ce){return n&&ce.alternate===null&&(ce.flags|=2),ce}function X(ce,ie,fe,Oe){return ie===null||ie.tag!==6?(ie=jf(fe,ce.mode,Oe),ie.return=ce,ie):(ie=g(ie,fe),ie.return=ce,ie)}function Z(ce,ie,fe,Oe){var at=fe.type;return at===x?Ce(ce,ie,fe.props.children,Oe,fe.key):ie!==null&&(ie.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===he&&Um(at)===ie.type)?(Oe=g(ie,fe.props),Oe.ref=va(ce,ie,fe),Oe.return=ce,Oe):(Oe=ic(fe.type,fe.key,fe.props,null,ce.mode,Oe),Oe.ref=va(ce,ie,fe),Oe.return=ce,Oe)}function de(ce,ie,fe,Oe){return ie===null||ie.tag!==4||ie.stateNode.containerInfo!==fe.containerInfo||ie.stateNode.implementation!==fe.implementation?(ie=Kf(fe,ce.mode,Oe),ie.return=ce,ie):(ie=g(ie,fe.children||[]),ie.return=ce,ie)}function Ce(ce,ie,fe,Oe,at){return ie===null||ie.tag!==7?(ie=Ps(fe,ce.mode,Oe,at),ie.return=ce,ie):(ie=g(ie,fe),ie.return=ce,ie)}function Ie(ce,ie,fe){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return ie=jf(""+ie,ce.mode,fe),ie.return=ce,ie;if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case N:return fe=ic(ie.type,ie.key,ie.props,null,ce.mode,fe),fe.ref=va(ce,null,ie),fe.return=ce,fe;case b:return ie=Kf(ie,ce.mode,fe),ie.return=ce,ie;case he:var Oe=ie._init;return Ie(ce,Oe(ie._payload),fe)}if(Kt(ie)||Q(ie))return ie=Ps(ie,ce.mode,fe,null),ie.return=ce,ie;Nl(ce,ie)}return null}function Re(ce,ie,fe,Oe){var at=ie!==null?ie.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return at!==null?null:X(ce,ie,""+fe,Oe);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:return fe.key===at?Z(ce,ie,fe,Oe):null;case b:return fe.key===at?de(ce,ie,fe,Oe):null;case he:return at=fe._init,Re(ce,ie,at(fe._payload),Oe)}if(Kt(fe)||Q(fe))return at!==null?null:Ce(ce,ie,fe,Oe,null);Nl(ce,fe)}return null}function je(ce,ie,fe,Oe,at){if(typeof Oe=="string"&&Oe!==""||typeof Oe=="number")return ce=ce.get(fe)||null,X(ie,ce,""+Oe,at);if(typeof Oe=="object"&&Oe!==null){switch(Oe.$$typeof){case N:return ce=ce.get(Oe.key===null?fe:Oe.key)||null,Z(ie,ce,Oe,at);case b:return ce=ce.get(Oe.key===null?fe:Oe.key)||null,de(ie,ce,Oe,at);case he:var ft=Oe._init;return je(ce,ie,fe,ft(Oe._payload),at)}if(Kt(Oe)||Q(Oe))return ce=ce.get(fe)||null,Ce(ie,ce,Oe,at,null);Nl(ie,Oe)}return null}function tt(ce,ie,fe,Oe){for(var at=null,ft=null,ht=ie,mt=ie=0,Un=null;ht!==null&&mt<fe.length;mt++){ht.index>mt?(Un=ht,ht=null):Un=ht.sibling;var Dt=Re(ce,ht,fe[mt],Oe);if(Dt===null){ht===null&&(ht=Un);break}n&&ht&&Dt.alternate===null&&r(ce,ht),ie=S(Dt,ie,mt),ft===null?at=Dt:ft.sibling=Dt,ft=Dt,ht=Un}if(mt===fe.length)return c(ce,ht),nn&&Ms(ce,mt),at;if(ht===null){for(;mt<fe.length;mt++)ht=Ie(ce,fe[mt],Oe),ht!==null&&(ie=S(ht,ie,mt),ft===null?at=ht:ft.sibling=ht,ft=ht);return nn&&Ms(ce,mt),at}for(ht=f(ce,ht);mt<fe.length;mt++)Un=je(ht,ce,mt,fe[mt],Oe),Un!==null&&(n&&Un.alternate!==null&&ht.delete(Un.key===null?mt:Un.key),ie=S(Un,ie,mt),ft===null?at=Un:ft.sibling=Un,ft=Un);return n&&ht.forEach(function(ns){return r(ce,ns)}),nn&&Ms(ce,mt),at}function rt(ce,ie,fe,Oe){var at=Q(fe);if(typeof at!="function")throw Error(t(150));if(fe=at.call(fe),fe==null)throw Error(t(151));for(var ft=at=null,ht=ie,mt=ie=0,Un=null,Dt=fe.next();ht!==null&&!Dt.done;mt++,Dt=fe.next()){ht.index>mt?(Un=ht,ht=null):Un=ht.sibling;var ns=Re(ce,ht,Dt.value,Oe);if(ns===null){ht===null&&(ht=Un);break}n&&ht&&ns.alternate===null&&r(ce,ht),ie=S(ns,ie,mt),ft===null?at=ns:ft.sibling=ns,ft=ns,ht=Un}if(Dt.done)return c(ce,ht),nn&&Ms(ce,mt),at;if(ht===null){for(;!Dt.done;mt++,Dt=fe.next())Dt=Ie(ce,Dt.value,Oe),Dt!==null&&(ie=S(Dt,ie,mt),ft===null?at=Dt:ft.sibling=Dt,ft=Dt);return nn&&Ms(ce,mt),at}for(ht=f(ce,ht);!Dt.done;mt++,Dt=fe.next())Dt=je(ht,ce,mt,Dt.value,Oe),Dt!==null&&(n&&Dt.alternate!==null&&ht.delete(Dt.key===null?mt:Dt.key),ie=S(Dt,ie,mt),ft===null?at=Dt:ft.sibling=Dt,ft=Dt);return n&&ht.forEach(function(fS){return r(ce,fS)}),nn&&Ms(ce,mt),at}function pn(ce,ie,fe,Oe){if(typeof fe=="object"&&fe!==null&&fe.type===x&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:e:{for(var at=fe.key,ft=ie;ft!==null;){if(ft.key===at){if(at=fe.type,at===x){if(ft.tag===7){c(ce,ft.sibling),ie=g(ft,fe.props.children),ie.return=ce,ce=ie;break e}}else if(ft.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===he&&Um(at)===ft.type){c(ce,ft.sibling),ie=g(ft,fe.props),ie.ref=va(ce,ft,fe),ie.return=ce,ce=ie;break e}c(ce,ft);break}else r(ce,ft);ft=ft.sibling}fe.type===x?(ie=Ps(fe.props.children,ce.mode,Oe,fe.key),ie.return=ce,ce=ie):(Oe=ic(fe.type,fe.key,fe.props,null,ce.mode,Oe),Oe.ref=va(ce,ie,fe),Oe.return=ce,ce=Oe)}return P(ce);case b:e:{for(ft=fe.key;ie!==null;){if(ie.key===ft)if(ie.tag===4&&ie.stateNode.containerInfo===fe.containerInfo&&ie.stateNode.implementation===fe.implementation){c(ce,ie.sibling),ie=g(ie,fe.children||[]),ie.return=ce,ce=ie;break e}else{c(ce,ie);break}else r(ce,ie);ie=ie.sibling}ie=Kf(fe,ce.mode,Oe),ie.return=ce,ce=ie}return P(ce);case he:return ft=fe._init,pn(ce,ie,ft(fe._payload),Oe)}if(Kt(fe))return tt(ce,ie,fe,Oe);if(Q(fe))return rt(ce,ie,fe,Oe);Nl(ce,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,ie!==null&&ie.tag===6?(c(ce,ie.sibling),ie=g(ie,fe),ie.return=ce,ce=ie):(c(ce,ie),ie=jf(fe,ce.mode,Oe),ie.return=ce,ce=ie),P(ce)):c(ce,ie)}return pn}var co=Fm(!0),km=Fm(!1),Dl=Xr(null),Ul=null,uo=null,sf=null;function of(){sf=uo=Ul=null}function af(n){var r=Dl.current;Zt(Dl),n._currentValue=r}function lf(n,r,c){for(;n!==null;){var f=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),n===c)break;n=n.return}}function fo(n,r){Ul=n,sf=uo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(fi=!0),n.firstContext=null)}function Ci(n){var r=n._currentValue;if(sf!==n)if(n={context:n,memoizedValue:r,next:null},uo===null){if(Ul===null)throw Error(t(308));uo=n,Ul.dependencies={lanes:0,firstContext:n}}else uo=uo.next=n;return r}var ws=null;function cf(n){ws===null?ws=[n]:ws.push(n)}function Om(n,r,c,f){var g=r.interleaved;return g===null?(c.next=c,cf(r)):(c.next=g.next,g.next=c),r.interleaved=c,Sr(n,f)}function Sr(n,r){n.lanes|=r;var c=n.alternate;for(c!==null&&(c.lanes|=r),c=n,n=n.return;n!==null;)n.childLanes|=r,c=n.alternate,c!==null&&(c.childLanes|=r),c=n,n=n.return;return c.tag===3?c.stateNode:null}var $r=!1;function uf(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bm(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Mr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function jr(n,r,c){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(It&2)!==0){var g=f.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),f.pending=r,Sr(n,c)}return g=f.interleaved,g===null?(r.next=r,cf(f)):(r.next=g.next,g.next=r),f.interleaved=r,Sr(n,c)}function Fl(n,r,c){if(r=r.updateQueue,r!==null&&(r=r.shared,(c&4194240)!==0)){var f=r.lanes;f&=n.pendingLanes,c|=f,r.lanes=c,Mn(n,c)}}function zm(n,r){var c=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,c===f)){var g=null,S=null;if(c=c.firstBaseUpdate,c!==null){do{var P={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};S===null?g=S=P:S=S.next=P,c=c.next}while(c!==null);S===null?g=S=r:S=S.next=r}else g=S=r;c={baseState:f.baseState,firstBaseUpdate:g,lastBaseUpdate:S,shared:f.shared,effects:f.effects},n.updateQueue=c;return}n=c.lastBaseUpdate,n===null?c.firstBaseUpdate=r:n.next=r,c.lastBaseUpdate=r}function kl(n,r,c,f){var g=n.updateQueue;$r=!1;var S=g.firstBaseUpdate,P=g.lastBaseUpdate,X=g.shared.pending;if(X!==null){g.shared.pending=null;var Z=X,de=Z.next;Z.next=null,P===null?S=de:P.next=de,P=Z;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,X=Ce.lastBaseUpdate,X!==P&&(X===null?Ce.firstBaseUpdate=de:X.next=de,Ce.lastBaseUpdate=Z))}if(S!==null){var Ie=g.baseState;P=0,Ce=de=Z=null,X=S;do{var Re=X.lane,je=X.eventTime;if((f&Re)===Re){Ce!==null&&(Ce=Ce.next={eventTime:je,lane:0,tag:X.tag,payload:X.payload,callback:X.callback,next:null});e:{var tt=n,rt=X;switch(Re=r,je=c,rt.tag){case 1:if(tt=rt.payload,typeof tt=="function"){Ie=tt.call(je,Ie,Re);break e}Ie=tt;break e;case 3:tt.flags=tt.flags&-65537|128;case 0:if(tt=rt.payload,Re=typeof tt=="function"?tt.call(je,Ie,Re):tt,Re==null)break e;Ie=j({},Ie,Re);break e;case 2:$r=!0}}X.callback!==null&&X.lane!==0&&(n.flags|=64,Re=g.effects,Re===null?g.effects=[X]:Re.push(X))}else je={eventTime:je,lane:Re,tag:X.tag,payload:X.payload,callback:X.callback,next:null},Ce===null?(de=Ce=je,Z=Ie):Ce=Ce.next=je,P|=Re;if(X=X.next,X===null){if(X=g.shared.pending,X===null)break;Re=X,X=Re.next,Re.next=null,g.lastBaseUpdate=Re,g.shared.pending=null}}while(!0);if(Ce===null&&(Z=Ie),g.baseState=Z,g.firstBaseUpdate=de,g.lastBaseUpdate=Ce,r=g.shared.interleaved,r!==null){g=r;do P|=g.lane,g=g.next;while(g!==r)}else S===null&&(g.shared.lanes=0);bs|=P,n.lanes=P,n.memoizedState=Ie}}function Vm(n,r,c){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var f=n[r],g=f.callback;if(g!==null){if(f.callback=null,f=c,typeof g!="function")throw Error(t(191,g));g.call(f)}}}var _a={},sr=Xr(_a),xa=Xr(_a),ya=Xr(_a);function Es(n){if(n===_a)throw Error(t(174));return n}function ff(n,r){switch(jt(ya,r),jt(xa,n),jt(sr,_a),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Ft(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Ft(r,n)}Zt(sr),jt(sr,r)}function ho(){Zt(sr),Zt(xa),Zt(ya)}function Gm(n){Es(ya.current);var r=Es(sr.current),c=Ft(r,n.type);r!==c&&(jt(xa,n),jt(sr,c))}function hf(n){xa.current===n&&(Zt(sr),Zt(xa))}var sn=Xr(0);function Ol(n){for(var r=n;r!==null;){if(r.tag===13){var c=r.memoizedState;if(c!==null&&(c=c.dehydrated,c===null||c.data==="$?"||c.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var df=[];function pf(){for(var n=0;n<df.length;n++)df[n]._workInProgressVersionPrimary=null;df.length=0}var Bl=R.ReactCurrentDispatcher,mf=R.ReactCurrentBatchConfig,Ts=0,on=null,Tn=null,Nn=null,zl=!1,Sa=!1,Ma=0,Ny=0;function Yn(){throw Error(t(321))}function gf(n,r){if(r===null)return!1;for(var c=0;c<r.length&&c<n.length;c++)if(!Bi(n[c],r[c]))return!1;return!0}function vf(n,r,c,f,g,S){if(Ts=S,on=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Bl.current=n===null||n.memoizedState===null?ky:Oy,n=c(f,g),Sa){S=0;do{if(Sa=!1,Ma=0,25<=S)throw Error(t(301));S+=1,Nn=Tn=null,r.updateQueue=null,Bl.current=By,n=c(f,g)}while(Sa)}if(Bl.current=Hl,r=Tn!==null&&Tn.next!==null,Ts=0,Nn=Tn=on=null,zl=!1,r)throw Error(t(300));return n}function _f(){var n=Ma!==0;return Ma=0,n}function or(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nn===null?on.memoizedState=Nn=n:Nn=Nn.next=n,Nn}function Pi(){if(Tn===null){var n=on.alternate;n=n!==null?n.memoizedState:null}else n=Tn.next;var r=Nn===null?on.memoizedState:Nn.next;if(r!==null)Nn=r,Tn=n;else{if(n===null)throw Error(t(310));Tn=n,n={memoizedState:Tn.memoizedState,baseState:Tn.baseState,baseQueue:Tn.baseQueue,queue:Tn.queue,next:null},Nn===null?on.memoizedState=Nn=n:Nn=Nn.next=n}return Nn}function wa(n,r){return typeof r=="function"?r(n):r}function xf(n){var r=Pi(),c=r.queue;if(c===null)throw Error(t(311));c.lastRenderedReducer=n;var f=Tn,g=f.baseQueue,S=c.pending;if(S!==null){if(g!==null){var P=g.next;g.next=S.next,S.next=P}f.baseQueue=g=S,c.pending=null}if(g!==null){S=g.next,f=f.baseState;var X=P=null,Z=null,de=S;do{var Ce=de.lane;if((Ts&Ce)===Ce)Z!==null&&(Z=Z.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),f=de.hasEagerState?de.eagerState:n(f,de.action);else{var Ie={lane:Ce,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};Z===null?(X=Z=Ie,P=f):Z=Z.next=Ie,on.lanes|=Ce,bs|=Ce}de=de.next}while(de!==null&&de!==S);Z===null?P=f:Z.next=X,Bi(f,r.memoizedState)||(fi=!0),r.memoizedState=f,r.baseState=P,r.baseQueue=Z,c.lastRenderedState=f}if(n=c.interleaved,n!==null){g=n;do S=g.lane,on.lanes|=S,bs|=S,g=g.next;while(g!==n)}else g===null&&(c.lanes=0);return[r.memoizedState,c.dispatch]}function yf(n){var r=Pi(),c=r.queue;if(c===null)throw Error(t(311));c.lastRenderedReducer=n;var f=c.dispatch,g=c.pending,S=r.memoizedState;if(g!==null){c.pending=null;var P=g=g.next;do S=n(S,P.action),P=P.next;while(P!==g);Bi(S,r.memoizedState)||(fi=!0),r.memoizedState=S,r.baseQueue===null&&(r.baseState=S),c.lastRenderedState=S}return[S,f]}function Hm(){}function Wm(n,r){var c=on,f=Pi(),g=r(),S=!Bi(f.memoizedState,g);if(S&&(f.memoizedState=g,fi=!0),f=f.queue,Sf(Ym.bind(null,c,f,n),[n]),f.getSnapshot!==r||S||Nn!==null&&Nn.memoizedState.tag&1){if(c.flags|=2048,Ea(9,qm.bind(null,c,f,g,r),void 0,null),Dn===null)throw Error(t(349));(Ts&30)!==0||Xm(c,r,g)}return g}function Xm(n,r,c){n.flags|=16384,n={getSnapshot:r,value:c},r=on.updateQueue,r===null?(r={lastEffect:null,stores:null},on.updateQueue=r,r.stores=[n]):(c=r.stores,c===null?r.stores=[n]:c.push(n))}function qm(n,r,c,f){r.value=c,r.getSnapshot=f,$m(r)&&jm(n)}function Ym(n,r,c){return c(function(){$m(r)&&jm(n)})}function $m(n){var r=n.getSnapshot;n=n.value;try{var c=r();return!Bi(n,c)}catch{return!0}}function jm(n){var r=Sr(n,1);r!==null&&Wi(r,n,1,-1)}function Km(n){var r=or();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:n},r.queue=n,n=n.dispatch=Fy.bind(null,on,n),[r.memoizedState,n]}function Ea(n,r,c,f){return n={tag:n,create:r,destroy:c,deps:f,next:null},r=on.updateQueue,r===null?(r={lastEffect:null,stores:null},on.updateQueue=r,r.lastEffect=n.next=n):(c=r.lastEffect,c===null?r.lastEffect=n.next=n:(f=c.next,c.next=n,n.next=f,r.lastEffect=n)),n}function Qm(){return Pi().memoizedState}function Vl(n,r,c,f){var g=or();on.flags|=n,g.memoizedState=Ea(1|r,c,void 0,f===void 0?null:f)}function Gl(n,r,c,f){var g=Pi();f=f===void 0?null:f;var S=void 0;if(Tn!==null){var P=Tn.memoizedState;if(S=P.destroy,f!==null&&gf(f,P.deps)){g.memoizedState=Ea(r,c,S,f);return}}on.flags|=n,g.memoizedState=Ea(1|r,c,S,f)}function Zm(n,r){return Vl(8390656,8,n,r)}function Sf(n,r){return Gl(2048,8,n,r)}function Jm(n,r){return Gl(4,2,n,r)}function e0(n,r){return Gl(4,4,n,r)}function t0(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function n0(n,r,c){return c=c!=null?c.concat([n]):null,Gl(4,4,t0.bind(null,r,n),c)}function Mf(){}function i0(n,r){var c=Pi();r=r===void 0?null:r;var f=c.memoizedState;return f!==null&&r!==null&&gf(r,f[1])?f[0]:(c.memoizedState=[n,r],n)}function r0(n,r){var c=Pi();r=r===void 0?null:r;var f=c.memoizedState;return f!==null&&r!==null&&gf(r,f[1])?f[0]:(n=n(),c.memoizedState=[n,r],n)}function s0(n,r,c){return(Ts&21)===0?(n.baseState&&(n.baseState=!1,fi=!0),n.memoizedState=c):(Bi(c,r)||(c=Ht(),on.lanes|=c,bs|=c,n.baseState=!0),r)}function Dy(n,r){var c=st;st=c!==0&&4>c?c:4,n(!0);var f=mf.transition;mf.transition={};try{n(!1),r()}finally{st=c,mf.transition=f}}function o0(){return Pi().memoizedState}function Uy(n,r,c){var f=Jr(n);if(c={lane:f,action:c,hasEagerState:!1,eagerState:null,next:null},a0(n))l0(r,c);else if(c=Om(n,r,c,f),c!==null){var g=ii();Wi(c,n,f,g),c0(c,r,f)}}function Fy(n,r,c){var f=Jr(n),g={lane:f,action:c,hasEagerState:!1,eagerState:null,next:null};if(a0(n))l0(r,g);else{var S=n.alternate;if(n.lanes===0&&(S===null||S.lanes===0)&&(S=r.lastRenderedReducer,S!==null))try{var P=r.lastRenderedState,X=S(P,c);if(g.hasEagerState=!0,g.eagerState=X,Bi(X,P)){var Z=r.interleaved;Z===null?(g.next=g,cf(r)):(g.next=Z.next,Z.next=g),r.interleaved=g;return}}catch{}finally{}c=Om(n,r,g,f),c!==null&&(g=ii(),Wi(c,n,f,g),c0(c,r,f))}}function a0(n){var r=n.alternate;return n===on||r!==null&&r===on}function l0(n,r){Sa=zl=!0;var c=n.pending;c===null?r.next=r:(r.next=c.next,c.next=r),n.pending=r}function c0(n,r,c){if((c&4194240)!==0){var f=r.lanes;f&=n.pendingLanes,c|=f,r.lanes=c,Mn(n,c)}}var Hl={readContext:Ci,useCallback:Yn,useContext:Yn,useEffect:Yn,useImperativeHandle:Yn,useInsertionEffect:Yn,useLayoutEffect:Yn,useMemo:Yn,useReducer:Yn,useRef:Yn,useState:Yn,useDebugValue:Yn,useDeferredValue:Yn,useTransition:Yn,useMutableSource:Yn,useSyncExternalStore:Yn,useId:Yn,unstable_isNewReconciler:!1},ky={readContext:Ci,useCallback:function(n,r){return or().memoizedState=[n,r===void 0?null:r],n},useContext:Ci,useEffect:Zm,useImperativeHandle:function(n,r,c){return c=c!=null?c.concat([n]):null,Vl(4194308,4,t0.bind(null,r,n),c)},useLayoutEffect:function(n,r){return Vl(4194308,4,n,r)},useInsertionEffect:function(n,r){return Vl(4,2,n,r)},useMemo:function(n,r){var c=or();return r=r===void 0?null:r,n=n(),c.memoizedState=[n,r],n},useReducer:function(n,r,c){var f=or();return r=c!==void 0?c(r):r,f.memoizedState=f.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},f.queue=n,n=n.dispatch=Uy.bind(null,on,n),[f.memoizedState,n]},useRef:function(n){var r=or();return n={current:n},r.memoizedState=n},useState:Km,useDebugValue:Mf,useDeferredValue:function(n){return or().memoizedState=n},useTransition:function(){var n=Km(!1),r=n[0];return n=Dy.bind(null,n[1]),or().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,c){var f=on,g=or();if(nn){if(c===void 0)throw Error(t(407));c=c()}else{if(c=r(),Dn===null)throw Error(t(349));(Ts&30)!==0||Xm(f,r,c)}g.memoizedState=c;var S={value:c,getSnapshot:r};return g.queue=S,Zm(Ym.bind(null,f,S,n),[n]),f.flags|=2048,Ea(9,qm.bind(null,f,S,c,r),void 0,null),c},useId:function(){var n=or(),r=Dn.identifierPrefix;if(nn){var c=yr,f=xr;c=(f&~(1<<32-ae(f)-1)).toString(32)+c,r=":"+r+"R"+c,c=Ma++,0<c&&(r+="H"+c.toString(32)),r+=":"}else c=Ny++,r=":"+r+"r"+c.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Oy={readContext:Ci,useCallback:i0,useContext:Ci,useEffect:Sf,useImperativeHandle:n0,useInsertionEffect:Jm,useLayoutEffect:e0,useMemo:r0,useReducer:xf,useRef:Qm,useState:function(){return xf(wa)},useDebugValue:Mf,useDeferredValue:function(n){var r=Pi();return s0(r,Tn.memoizedState,n)},useTransition:function(){var n=xf(wa)[0],r=Pi().memoizedState;return[n,r]},useMutableSource:Hm,useSyncExternalStore:Wm,useId:o0,unstable_isNewReconciler:!1},By={readContext:Ci,useCallback:i0,useContext:Ci,useEffect:Sf,useImperativeHandle:n0,useInsertionEffect:Jm,useLayoutEffect:e0,useMemo:r0,useReducer:yf,useRef:Qm,useState:function(){return yf(wa)},useDebugValue:Mf,useDeferredValue:function(n){var r=Pi();return Tn===null?r.memoizedState=n:s0(r,Tn.memoizedState,n)},useTransition:function(){var n=yf(wa)[0],r=Pi().memoizedState;return[n,r]},useMutableSource:Hm,useSyncExternalStore:Wm,useId:o0,unstable_isNewReconciler:!1};function Vi(n,r){if(n&&n.defaultProps){r=j({},r),n=n.defaultProps;for(var c in n)r[c]===void 0&&(r[c]=n[c]);return r}return r}function wf(n,r,c,f){r=n.memoizedState,c=c(f,r),c=c==null?r:j({},r,c),n.memoizedState=c,n.lanes===0&&(n.updateQueue.baseState=c)}var Wl={isMounted:function(n){return(n=n._reactInternals)?Gt(n)===n:!1},enqueueSetState:function(n,r,c){n=n._reactInternals;var f=ii(),g=Jr(n),S=Mr(f,g);S.payload=r,c!=null&&(S.callback=c),r=jr(n,S,g),r!==null&&(Wi(r,n,g,f),Fl(r,n,g))},enqueueReplaceState:function(n,r,c){n=n._reactInternals;var f=ii(),g=Jr(n),S=Mr(f,g);S.tag=1,S.payload=r,c!=null&&(S.callback=c),r=jr(n,S,g),r!==null&&(Wi(r,n,g,f),Fl(r,n,g))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var c=ii(),f=Jr(n),g=Mr(c,f);g.tag=2,r!=null&&(g.callback=r),r=jr(n,g,f),r!==null&&(Wi(r,n,f,c),Fl(r,n,f))}};function u0(n,r,c,f,g,S,P){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,S,P):r.prototype&&r.prototype.isPureReactComponent?!ua(c,f)||!ua(g,S):!0}function f0(n,r,c){var f=!1,g=qr,S=r.contextType;return typeof S=="object"&&S!==null?S=Ci(S):(g=ui(r)?ys:qn.current,f=r.contextTypes,S=(f=f!=null)?so(n,g):qr),r=new r(c,S),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Wl,n.stateNode=r,r._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=g,n.__reactInternalMemoizedMaskedChildContext=S),r}function h0(n,r,c,f){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(c,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(c,f),r.state!==n&&Wl.enqueueReplaceState(r,r.state,null)}function Ef(n,r,c,f){var g=n.stateNode;g.props=c,g.state=n.memoizedState,g.refs={},uf(n);var S=r.contextType;typeof S=="object"&&S!==null?g.context=Ci(S):(S=ui(r)?ys:qn.current,g.context=so(n,S)),g.state=n.memoizedState,S=r.getDerivedStateFromProps,typeof S=="function"&&(wf(n,r,S,c),g.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&Wl.enqueueReplaceState(g,g.state,null),kl(n,c,g,f),g.state=n.memoizedState),typeof g.componentDidMount=="function"&&(n.flags|=4194308)}function po(n,r){try{var c="",f=r;do c+=ye(f),f=f.return;while(f);var g=c}catch(S){g=`
Error generating stack: `+S.message+`
`+S.stack}return{value:n,source:r,stack:g,digest:null}}function Tf(n,r,c){return{value:n,source:null,stack:c??null,digest:r??null}}function bf(n,r){try{console.error(r.value)}catch(c){setTimeout(function(){throw c})}}var zy=typeof WeakMap=="function"?WeakMap:Map;function d0(n,r,c){c=Mr(-1,c),c.tag=3,c.payload={element:null};var f=r.value;return c.callback=function(){Ql||(Ql=!0,Vf=f),bf(n,r)},c}function p0(n,r,c){c=Mr(-1,c),c.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var g=r.value;c.payload=function(){return f(g)},c.callback=function(){bf(n,r)}}var S=n.stateNode;return S!==null&&typeof S.componentDidCatch=="function"&&(c.callback=function(){bf(n,r),typeof f!="function"&&(Qr===null?Qr=new Set([this]):Qr.add(this));var P=r.stack;this.componentDidCatch(r.value,{componentStack:P!==null?P:""})}),c}function m0(n,r,c){var f=n.pingCache;if(f===null){f=n.pingCache=new zy;var g=new Set;f.set(r,g)}else g=f.get(r),g===void 0&&(g=new Set,f.set(r,g));g.has(c)||(g.add(c),n=eS.bind(null,n,r,c),r.then(n,n))}function g0(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function v0(n,r,c,f,g){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,c.flags|=131072,c.flags&=-52805,c.tag===1&&(c.alternate===null?c.tag=17:(r=Mr(-1,1),r.tag=2,jr(c,r,1))),c.lanes|=1),n):(n.flags|=65536,n.lanes=g,n)}var Vy=R.ReactCurrentOwner,fi=!1;function ni(n,r,c,f){r.child=n===null?km(r,null,c,f):co(r,n.child,c,f)}function _0(n,r,c,f,g){c=c.render;var S=r.ref;return fo(r,g),f=vf(n,r,c,f,S,g),c=_f(),n!==null&&!fi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,wr(n,r,g)):(nn&&c&&Ju(r),r.flags|=1,ni(n,r,f,g),r.child)}function x0(n,r,c,f,g){if(n===null){var S=c.type;return typeof S=="function"&&!$f(S)&&S.defaultProps===void 0&&c.compare===null&&c.defaultProps===void 0?(r.tag=15,r.type=S,y0(n,r,S,f,g)):(n=ic(c.type,null,f,r,r.mode,g),n.ref=r.ref,n.return=r,r.child=n)}if(S=n.child,(n.lanes&g)===0){var P=S.memoizedProps;if(c=c.compare,c=c!==null?c:ua,c(P,f)&&n.ref===r.ref)return wr(n,r,g)}return r.flags|=1,n=ts(S,f),n.ref=r.ref,n.return=r,r.child=n}function y0(n,r,c,f,g){if(n!==null){var S=n.memoizedProps;if(ua(S,f)&&n.ref===r.ref)if(fi=!1,r.pendingProps=f=S,(n.lanes&g)!==0)(n.flags&131072)!==0&&(fi=!0);else return r.lanes=n.lanes,wr(n,r,g)}return Af(n,r,c,f,g)}function S0(n,r,c){var f=r.pendingProps,g=f.children,S=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},jt(go,yi),yi|=c;else{if((c&1073741824)===0)return n=S!==null?S.baseLanes|c:c,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,jt(go,yi),yi|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=S!==null?S.baseLanes:c,jt(go,yi),yi|=f}else S!==null?(f=S.baseLanes|c,r.memoizedState=null):f=c,jt(go,yi),yi|=f;return ni(n,r,g,c),r.child}function M0(n,r){var c=r.ref;(n===null&&c!==null||n!==null&&n.ref!==c)&&(r.flags|=512,r.flags|=2097152)}function Af(n,r,c,f,g){var S=ui(c)?ys:qn.current;return S=so(r,S),fo(r,g),c=vf(n,r,c,f,S,g),f=_f(),n!==null&&!fi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~g,wr(n,r,g)):(nn&&f&&Ju(r),r.flags|=1,ni(n,r,c,g),r.child)}function w0(n,r,c,f,g){if(ui(c)){var S=!0;Rl(r)}else S=!1;if(fo(r,g),r.stateNode===null)ql(n,r),f0(r,c,f),Ef(r,c,f,g),f=!0;else if(n===null){var P=r.stateNode,X=r.memoizedProps;P.props=X;var Z=P.context,de=c.contextType;typeof de=="object"&&de!==null?de=Ci(de):(de=ui(c)?ys:qn.current,de=so(r,de));var Ce=c.getDerivedStateFromProps,Ie=typeof Ce=="function"||typeof P.getSnapshotBeforeUpdate=="function";Ie||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(X!==f||Z!==de)&&h0(r,P,f,de),$r=!1;var Re=r.memoizedState;P.state=Re,kl(r,f,P,g),Z=r.memoizedState,X!==f||Re!==Z||ci.current||$r?(typeof Ce=="function"&&(wf(r,c,Ce,f),Z=r.memoizedState),(X=$r||u0(r,c,X,f,Re,Z,de))?(Ie||typeof P.UNSAFE_componentWillMount!="function"&&typeof P.componentWillMount!="function"||(typeof P.componentWillMount=="function"&&P.componentWillMount(),typeof P.UNSAFE_componentWillMount=="function"&&P.UNSAFE_componentWillMount()),typeof P.componentDidMount=="function"&&(r.flags|=4194308)):(typeof P.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=Z),P.props=f,P.state=Z,P.context=de,f=X):(typeof P.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{P=r.stateNode,Bm(n,r),X=r.memoizedProps,de=r.type===r.elementType?X:Vi(r.type,X),P.props=de,Ie=r.pendingProps,Re=P.context,Z=c.contextType,typeof Z=="object"&&Z!==null?Z=Ci(Z):(Z=ui(c)?ys:qn.current,Z=so(r,Z));var je=c.getDerivedStateFromProps;(Ce=typeof je=="function"||typeof P.getSnapshotBeforeUpdate=="function")||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(X!==Ie||Re!==Z)&&h0(r,P,f,Z),$r=!1,Re=r.memoizedState,P.state=Re,kl(r,f,P,g);var tt=r.memoizedState;X!==Ie||Re!==tt||ci.current||$r?(typeof je=="function"&&(wf(r,c,je,f),tt=r.memoizedState),(de=$r||u0(r,c,de,f,Re,tt,Z)||!1)?(Ce||typeof P.UNSAFE_componentWillUpdate!="function"&&typeof P.componentWillUpdate!="function"||(typeof P.componentWillUpdate=="function"&&P.componentWillUpdate(f,tt,Z),typeof P.UNSAFE_componentWillUpdate=="function"&&P.UNSAFE_componentWillUpdate(f,tt,Z)),typeof P.componentDidUpdate=="function"&&(r.flags|=4),typeof P.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof P.componentDidUpdate!="function"||X===n.memoizedProps&&Re===n.memoizedState||(r.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||X===n.memoizedProps&&Re===n.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=tt),P.props=f,P.state=tt,P.context=Z,f=de):(typeof P.componentDidUpdate!="function"||X===n.memoizedProps&&Re===n.memoizedState||(r.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||X===n.memoizedProps&&Re===n.memoizedState||(r.flags|=1024),f=!1)}return Rf(n,r,c,f,S,g)}function Rf(n,r,c,f,g,S){M0(n,r);var P=(r.flags&128)!==0;if(!f&&!P)return g&&Rm(r,c,!1),wr(n,r,S);f=r.stateNode,Vy.current=r;var X=P&&typeof c.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,n!==null&&P?(r.child=co(r,n.child,null,S),r.child=co(r,null,X,S)):ni(n,r,X,S),r.memoizedState=f.state,g&&Rm(r,c,!0),r.child}function E0(n){var r=n.stateNode;r.pendingContext?bm(n,r.pendingContext,r.pendingContext!==r.context):r.context&&bm(n,r.context,!1),ff(n,r.containerInfo)}function T0(n,r,c,f,g){return lo(),rf(g),r.flags|=256,ni(n,r,c,f),r.child}var Cf={dehydrated:null,treeContext:null,retryLane:0};function Pf(n){return{baseLanes:n,cachePool:null,transitions:null}}function b0(n,r,c){var f=r.pendingProps,g=sn.current,S=!1,P=(r.flags&128)!==0,X;if((X=P)||(X=n!==null&&n.memoizedState===null?!1:(g&2)!==0),X?(S=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(g|=1),jt(sn,g&1),n===null)return nf(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(P=f.children,n=f.fallback,S?(f=r.mode,S=r.child,P={mode:"hidden",children:P},(f&1)===0&&S!==null?(S.childLanes=0,S.pendingProps=P):S=rc(P,f,0,null),n=Ps(n,f,c,null),S.return=r,n.return=r,S.sibling=n,r.child=S,r.child.memoizedState=Pf(c),r.memoizedState=Cf,n):Lf(r,P));if(g=n.memoizedState,g!==null&&(X=g.dehydrated,X!==null))return Gy(n,r,P,f,X,g,c);if(S){S=f.fallback,P=r.mode,g=n.child,X=g.sibling;var Z={mode:"hidden",children:f.children};return(P&1)===0&&r.child!==g?(f=r.child,f.childLanes=0,f.pendingProps=Z,r.deletions=null):(f=ts(g,Z),f.subtreeFlags=g.subtreeFlags&14680064),X!==null?S=ts(X,S):(S=Ps(S,P,c,null),S.flags|=2),S.return=r,f.return=r,f.sibling=S,r.child=f,f=S,S=r.child,P=n.child.memoizedState,P=P===null?Pf(c):{baseLanes:P.baseLanes|c,cachePool:null,transitions:P.transitions},S.memoizedState=P,S.childLanes=n.childLanes&~c,r.memoizedState=Cf,f}return S=n.child,n=S.sibling,f=ts(S,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=c),f.return=r,f.sibling=null,n!==null&&(c=r.deletions,c===null?(r.deletions=[n],r.flags|=16):c.push(n)),r.child=f,r.memoizedState=null,f}function Lf(n,r){return r=rc({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Xl(n,r,c,f){return f!==null&&rf(f),co(r,n.child,null,c),n=Lf(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Gy(n,r,c,f,g,S,P){if(c)return r.flags&256?(r.flags&=-257,f=Tf(Error(t(422))),Xl(n,r,P,f)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(S=f.fallback,g=r.mode,f=rc({mode:"visible",children:f.children},g,0,null),S=Ps(S,g,P,null),S.flags|=2,f.return=r,S.return=r,f.sibling=S,r.child=f,(r.mode&1)!==0&&co(r,n.child,null,P),r.child.memoizedState=Pf(P),r.memoizedState=Cf,S);if((r.mode&1)===0)return Xl(n,r,P,null);if(g.data==="$!"){if(f=g.nextSibling&&g.nextSibling.dataset,f)var X=f.dgst;return f=X,S=Error(t(419)),f=Tf(S,f,void 0),Xl(n,r,P,f)}if(X=(P&n.childLanes)!==0,fi||X){if(f=Dn,f!==null){switch(P&-P){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(f.suspendedLanes|P))!==0?0:g,g!==0&&g!==S.retryLane&&(S.retryLane=g,Sr(n,g),Wi(f,n,g,-1))}return Yf(),f=Tf(Error(t(421))),Xl(n,r,P,f)}return g.data==="$?"?(r.flags|=128,r.child=n.child,r=tS.bind(null,n),g._reactRetry=r,null):(n=S.treeContext,xi=Wr(g.nextSibling),_i=r,nn=!0,zi=null,n!==null&&(Ai[Ri++]=xr,Ai[Ri++]=yr,Ai[Ri++]=Ss,xr=n.id,yr=n.overflow,Ss=r),r=Lf(r,f.children),r.flags|=4096,r)}function A0(n,r,c){n.lanes|=r;var f=n.alternate;f!==null&&(f.lanes|=r),lf(n.return,r,c)}function If(n,r,c,f,g){var S=n.memoizedState;S===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:c,tailMode:g}:(S.isBackwards=r,S.rendering=null,S.renderingStartTime=0,S.last=f,S.tail=c,S.tailMode=g)}function R0(n,r,c){var f=r.pendingProps,g=f.revealOrder,S=f.tail;if(ni(n,r,f.children,c),f=sn.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&A0(n,c,r);else if(n.tag===19)A0(n,c,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(jt(sn,f),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(c=r.child,g=null;c!==null;)n=c.alternate,n!==null&&Ol(n)===null&&(g=c),c=c.sibling;c=g,c===null?(g=r.child,r.child=null):(g=c.sibling,c.sibling=null),If(r,!1,g,c,S);break;case"backwards":for(c=null,g=r.child,r.child=null;g!==null;){if(n=g.alternate,n!==null&&Ol(n)===null){r.child=g;break}n=g.sibling,g.sibling=c,c=g,g=n}If(r,!0,c,null,S);break;case"together":If(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function ql(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function wr(n,r,c){if(n!==null&&(r.dependencies=n.dependencies),bs|=r.lanes,(c&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,c=ts(n,n.pendingProps),r.child=c,c.return=r;n.sibling!==null;)n=n.sibling,c=c.sibling=ts(n,n.pendingProps),c.return=r;c.sibling=null}return r.child}function Hy(n,r,c){switch(r.tag){case 3:E0(r),lo();break;case 5:Gm(r);break;case 1:ui(r.type)&&Rl(r);break;case 4:ff(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,g=r.memoizedProps.value;jt(Dl,f._currentValue),f._currentValue=g;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(jt(sn,sn.current&1),r.flags|=128,null):(c&r.child.childLanes)!==0?b0(n,r,c):(jt(sn,sn.current&1),n=wr(n,r,c),n!==null?n.sibling:null);jt(sn,sn.current&1);break;case 19:if(f=(c&r.childLanes)!==0,(n.flags&128)!==0){if(f)return R0(n,r,c);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),jt(sn,sn.current),f)break;return null;case 22:case 23:return r.lanes=0,S0(n,r,c)}return wr(n,r,c)}var C0,Nf,P0,L0;C0=function(n,r){for(var c=r.child;c!==null;){if(c.tag===5||c.tag===6)n.appendChild(c.stateNode);else if(c.tag!==4&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===r)break;for(;c.sibling===null;){if(c.return===null||c.return===r)return;c=c.return}c.sibling.return=c.return,c=c.sibling}},Nf=function(){},P0=function(n,r,c,f){var g=n.memoizedProps;if(g!==f){n=r.stateNode,Es(sr.current);var S=null;switch(c){case"input":g=vt(n,g),f=vt(n,f),S=[];break;case"select":g=j({},g,{value:void 0}),f=j({},f,{value:void 0}),S=[];break;case"textarea":g=In(n,g),f=In(n,f),S=[];break;default:typeof g.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=Tl)}ve(c,f);var P;c=null;for(de in g)if(!f.hasOwnProperty(de)&&g.hasOwnProperty(de)&&g[de]!=null)if(de==="style"){var X=g[de];for(P in X)X.hasOwnProperty(P)&&(c||(c={}),c[P]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?S||(S=[]):(S=S||[]).push(de,null));for(de in f){var Z=f[de];if(X=g!=null?g[de]:void 0,f.hasOwnProperty(de)&&Z!==X&&(Z!=null||X!=null))if(de==="style")if(X){for(P in X)!X.hasOwnProperty(P)||Z&&Z.hasOwnProperty(P)||(c||(c={}),c[P]="");for(P in Z)Z.hasOwnProperty(P)&&X[P]!==Z[P]&&(c||(c={}),c[P]=Z[P])}else c||(S||(S=[]),S.push(de,c)),c=Z;else de==="dangerouslySetInnerHTML"?(Z=Z?Z.__html:void 0,X=X?X.__html:void 0,Z!=null&&X!==Z&&(S=S||[]).push(de,Z)):de==="children"?typeof Z!="string"&&typeof Z!="number"||(S=S||[]).push(de,""+Z):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(Z!=null&&de==="onScroll"&&Qt("scroll",n),S||X===Z||(S=[])):(S=S||[]).push(de,Z))}c&&(S=S||[]).push("style",c);var de=S;(r.updateQueue=de)&&(r.flags|=4)}},L0=function(n,r,c,f){c!==f&&(r.flags|=4)};function Ta(n,r){if(!nn)switch(n.tailMode){case"hidden":r=n.tail;for(var c=null;r!==null;)r.alternate!==null&&(c=r),r=r.sibling;c===null?n.tail=null:c.sibling=null;break;case"collapsed":c=n.tail;for(var f=null;c!==null;)c.alternate!==null&&(f=c),c=c.sibling;f===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function $n(n){var r=n.alternate!==null&&n.alternate.child===n.child,c=0,f=0;if(r)for(var g=n.child;g!==null;)c|=g.lanes|g.childLanes,f|=g.subtreeFlags&14680064,f|=g.flags&14680064,g.return=n,g=g.sibling;else for(g=n.child;g!==null;)c|=g.lanes|g.childLanes,f|=g.subtreeFlags,f|=g.flags,g.return=n,g=g.sibling;return n.subtreeFlags|=f,n.childLanes=c,r}function Wy(n,r,c){var f=r.pendingProps;switch(ef(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $n(r),null;case 1:return ui(r.type)&&Al(),$n(r),null;case 3:return f=r.stateNode,ho(),Zt(ci),Zt(qn),pf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(Il(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,zi!==null&&(Wf(zi),zi=null))),Nf(n,r),$n(r),null;case 5:hf(r);var g=Es(ya.current);if(c=r.type,n!==null&&r.stateNode!=null)P0(n,r,c,f,g),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return $n(r),null}if(n=Es(sr.current),Il(r)){f=r.stateNode,c=r.type;var S=r.memoizedProps;switch(f[rr]=r,f[ma]=S,n=(r.mode&1)!==0,c){case"dialog":Qt("cancel",f),Qt("close",f);break;case"iframe":case"object":case"embed":Qt("load",f);break;case"video":case"audio":for(g=0;g<ha.length;g++)Qt(ha[g],f);break;case"source":Qt("error",f);break;case"img":case"image":case"link":Qt("error",f),Qt("load",f);break;case"details":Qt("toggle",f);break;case"input":ln(f,S),Qt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!S.multiple},Qt("invalid",f);break;case"textarea":Bn(f,S),Qt("invalid",f)}ve(c,S),g=null;for(var P in S)if(S.hasOwnProperty(P)){var X=S[P];P==="children"?typeof X=="string"?f.textContent!==X&&(S.suppressHydrationWarning!==!0&&El(f.textContent,X,n),g=["children",X]):typeof X=="number"&&f.textContent!==""+X&&(S.suppressHydrationWarning!==!0&&El(f.textContent,X,n),g=["children",""+X]):o.hasOwnProperty(P)&&X!=null&&P==="onScroll"&&Qt("scroll",f)}switch(c){case"input":nt(f),Nt(f,S,!0);break;case"textarea":nt(f),zn(f);break;case"select":case"option":break;default:typeof S.onClick=="function"&&(f.onclick=Tl)}f=g,r.updateQueue=f,f!==null&&(r.flags|=4)}else{P=g.nodeType===9?g:g.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ot(c)),n==="http://www.w3.org/1999/xhtml"?c==="script"?(n=P.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=P.createElement(c,{is:f.is}):(n=P.createElement(c),c==="select"&&(P=n,f.multiple?P.multiple=!0:f.size&&(P.size=f.size))):n=P.createElementNS(n,c),n[rr]=r,n[ma]=f,C0(n,r,!1,!1),r.stateNode=n;e:{switch(P=De(c,f),c){case"dialog":Qt("cancel",n),Qt("close",n),g=f;break;case"iframe":case"object":case"embed":Qt("load",n),g=f;break;case"video":case"audio":for(g=0;g<ha.length;g++)Qt(ha[g],n);g=f;break;case"source":Qt("error",n),g=f;break;case"img":case"image":case"link":Qt("error",n),Qt("load",n),g=f;break;case"details":Qt("toggle",n),g=f;break;case"input":ln(n,f),g=vt(n,f),Qt("invalid",n);break;case"option":g=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},g=j({},f,{value:void 0}),Qt("invalid",n);break;case"textarea":Bn(n,f),g=In(n,f),Qt("invalid",n);break;default:g=f}ve(c,g),X=g;for(S in X)if(X.hasOwnProperty(S)){var Z=X[S];S==="style"?se(n,Z):S==="dangerouslySetInnerHTML"?(Z=Z?Z.__html:void 0,Z!=null&&$(n,Z)):S==="children"?typeof Z=="string"?(c!=="textarea"||Z!=="")&&Te(n,Z):typeof Z=="number"&&Te(n,""+Z):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(o.hasOwnProperty(S)?Z!=null&&S==="onScroll"&&Qt("scroll",n):Z!=null&&L(n,S,Z,P))}switch(c){case"input":nt(n),Nt(n,f,!1);break;case"textarea":nt(n),zn(n);break;case"option":f.value!=null&&n.setAttribute("value",""+Se(f.value));break;case"select":n.multiple=!!f.multiple,S=f.value,S!=null?rn(n,!!f.multiple,S,!1):f.defaultValue!=null&&rn(n,!!f.multiple,f.defaultValue,!0);break;default:typeof g.onClick=="function"&&(n.onclick=Tl)}switch(c){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return $n(r),null;case 6:if(n&&r.stateNode!=null)L0(n,r,n.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(c=Es(ya.current),Es(sr.current),Il(r)){if(f=r.stateNode,c=r.memoizedProps,f[rr]=r,(S=f.nodeValue!==c)&&(n=_i,n!==null))switch(n.tag){case 3:El(f.nodeValue,c,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&El(f.nodeValue,c,(n.mode&1)!==0)}S&&(r.flags|=4)}else f=(c.nodeType===9?c:c.ownerDocument).createTextNode(f),f[rr]=r,r.stateNode=f}return $n(r),null;case 13:if(Zt(sn),f=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(nn&&xi!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Dm(),lo(),r.flags|=98560,S=!1;else if(S=Il(r),f!==null&&f.dehydrated!==null){if(n===null){if(!S)throw Error(t(318));if(S=r.memoizedState,S=S!==null?S.dehydrated:null,!S)throw Error(t(317));S[rr]=r}else lo(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;$n(r),S=!1}else zi!==null&&(Wf(zi),zi=null),S=!0;if(!S)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=c,r):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(sn.current&1)!==0?bn===0&&(bn=3):Yf())),r.updateQueue!==null&&(r.flags|=4),$n(r),null);case 4:return ho(),Nf(n,r),n===null&&da(r.stateNode.containerInfo),$n(r),null;case 10:return af(r.type._context),$n(r),null;case 17:return ui(r.type)&&Al(),$n(r),null;case 19:if(Zt(sn),S=r.memoizedState,S===null)return $n(r),null;if(f=(r.flags&128)!==0,P=S.rendering,P===null)if(f)Ta(S,!1);else{if(bn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(P=Ol(n),P!==null){for(r.flags|=128,Ta(S,!1),f=P.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=c,c=r.child;c!==null;)S=c,n=f,S.flags&=14680066,P=S.alternate,P===null?(S.childLanes=0,S.lanes=n,S.child=null,S.subtreeFlags=0,S.memoizedProps=null,S.memoizedState=null,S.updateQueue=null,S.dependencies=null,S.stateNode=null):(S.childLanes=P.childLanes,S.lanes=P.lanes,S.child=P.child,S.subtreeFlags=0,S.deletions=null,S.memoizedProps=P.memoizedProps,S.memoizedState=P.memoizedState,S.updateQueue=P.updateQueue,S.type=P.type,n=P.dependencies,S.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),c=c.sibling;return jt(sn,sn.current&1|2),r.child}n=n.sibling}S.tail!==null&&tn()>vo&&(r.flags|=128,f=!0,Ta(S,!1),r.lanes=4194304)}else{if(!f)if(n=Ol(P),n!==null){if(r.flags|=128,f=!0,c=n.updateQueue,c!==null&&(r.updateQueue=c,r.flags|=4),Ta(S,!0),S.tail===null&&S.tailMode==="hidden"&&!P.alternate&&!nn)return $n(r),null}else 2*tn()-S.renderingStartTime>vo&&c!==1073741824&&(r.flags|=128,f=!0,Ta(S,!1),r.lanes=4194304);S.isBackwards?(P.sibling=r.child,r.child=P):(c=S.last,c!==null?c.sibling=P:r.child=P,S.last=P)}return S.tail!==null?(r=S.tail,S.rendering=r,S.tail=r.sibling,S.renderingStartTime=tn(),r.sibling=null,c=sn.current,jt(sn,f?c&1|2:c&1),r):($n(r),null);case 22:case 23:return qf(),f=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(yi&1073741824)!==0&&($n(r),r.subtreeFlags&6&&(r.flags|=8192)):$n(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Xy(n,r){switch(ef(r),r.tag){case 1:return ui(r.type)&&Al(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return ho(),Zt(ci),Zt(qn),pf(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return hf(r),null;case 13:if(Zt(sn),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));lo()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Zt(sn),null;case 4:return ho(),null;case 10:return af(r.type._context),null;case 22:case 23:return qf(),null;case 24:return null;default:return null}}var Yl=!1,jn=!1,qy=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function mo(n,r){var c=n.ref;if(c!==null)if(typeof c=="function")try{c(null)}catch(f){fn(n,r,f)}else c.current=null}function Df(n,r,c){try{c()}catch(f){fn(n,r,f)}}var I0=!1;function Yy(n,r){if(Xu=dl,n=um(),ku(n)){if("selectionStart"in n)var c={start:n.selectionStart,end:n.selectionEnd};else e:{c=(c=n.ownerDocument)&&c.defaultView||window;var f=c.getSelection&&c.getSelection();if(f&&f.rangeCount!==0){c=f.anchorNode;var g=f.anchorOffset,S=f.focusNode;f=f.focusOffset;try{c.nodeType,S.nodeType}catch{c=null;break e}var P=0,X=-1,Z=-1,de=0,Ce=0,Ie=n,Re=null;t:for(;;){for(var je;Ie!==c||g!==0&&Ie.nodeType!==3||(X=P+g),Ie!==S||f!==0&&Ie.nodeType!==3||(Z=P+f),Ie.nodeType===3&&(P+=Ie.nodeValue.length),(je=Ie.firstChild)!==null;)Re=Ie,Ie=je;for(;;){if(Ie===n)break t;if(Re===c&&++de===g&&(X=P),Re===S&&++Ce===f&&(Z=P),(je=Ie.nextSibling)!==null)break;Ie=Re,Re=Ie.parentNode}Ie=je}c=X===-1||Z===-1?null:{start:X,end:Z}}else c=null}c=c||{start:0,end:0}}else c=null;for(qu={focusedElem:n,selectionRange:c},dl=!1,Qe=r;Qe!==null;)if(r=Qe,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Qe=n;else for(;Qe!==null;){r=Qe;try{var tt=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(tt!==null){var rt=tt.memoizedProps,pn=tt.memoizedState,ce=r.stateNode,ie=ce.getSnapshotBeforeUpdate(r.elementType===r.type?rt:Vi(r.type,rt),pn);ce.__reactInternalSnapshotBeforeUpdate=ie}break;case 3:var fe=r.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Oe){fn(r,r.return,Oe)}if(n=r.sibling,n!==null){n.return=r.return,Qe=n;break}Qe=r.return}return tt=I0,I0=!1,tt}function ba(n,r,c){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var g=f=f.next;do{if((g.tag&n)===n){var S=g.destroy;g.destroy=void 0,S!==void 0&&Df(r,c,S)}g=g.next}while(g!==f)}}function $l(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var c=r=r.next;do{if((c.tag&n)===n){var f=c.create;c.destroy=f()}c=c.next}while(c!==r)}}function Uf(n){var r=n.ref;if(r!==null){var c=n.stateNode;switch(n.tag){case 5:n=c;break;default:n=c}typeof r=="function"?r(n):r.current=n}}function N0(n){var r=n.alternate;r!==null&&(n.alternate=null,N0(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[rr],delete r[ma],delete r[Ku],delete r[Cy],delete r[Py])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function D0(n){return n.tag===5||n.tag===3||n.tag===4}function U0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||D0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ff(n,r,c){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?c.nodeType===8?c.parentNode.insertBefore(n,r):c.insertBefore(n,r):(c.nodeType===8?(r=c.parentNode,r.insertBefore(n,c)):(r=c,r.appendChild(n)),c=c._reactRootContainer,c!=null||r.onclick!==null||(r.onclick=Tl));else if(f!==4&&(n=n.child,n!==null))for(Ff(n,r,c),n=n.sibling;n!==null;)Ff(n,r,c),n=n.sibling}function kf(n,r,c){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?c.insertBefore(n,r):c.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(kf(n,r,c),n=n.sibling;n!==null;)kf(n,r,c),n=n.sibling}var Vn=null,Gi=!1;function Kr(n,r,c){for(c=c.child;c!==null;)F0(n,r,c),c=c.sibling}function F0(n,r,c){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(K,c)}catch{}switch(c.tag){case 5:jn||mo(c,r);case 6:var f=Vn,g=Gi;Vn=null,Kr(n,r,c),Vn=f,Gi=g,Vn!==null&&(Gi?(n=Vn,c=c.stateNode,n.nodeType===8?n.parentNode.removeChild(c):n.removeChild(c)):Vn.removeChild(c.stateNode));break;case 18:Vn!==null&&(Gi?(n=Vn,c=c.stateNode,n.nodeType===8?ju(n.parentNode,c):n.nodeType===1&&ju(n,c),ra(n)):ju(Vn,c.stateNode));break;case 4:f=Vn,g=Gi,Vn=c.stateNode.containerInfo,Gi=!0,Kr(n,r,c),Vn=f,Gi=g;break;case 0:case 11:case 14:case 15:if(!jn&&(f=c.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){g=f=f.next;do{var S=g,P=S.destroy;S=S.tag,P!==void 0&&((S&2)!==0||(S&4)!==0)&&Df(c,r,P),g=g.next}while(g!==f)}Kr(n,r,c);break;case 1:if(!jn&&(mo(c,r),f=c.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=c.memoizedProps,f.state=c.memoizedState,f.componentWillUnmount()}catch(X){fn(c,r,X)}Kr(n,r,c);break;case 21:Kr(n,r,c);break;case 22:c.mode&1?(jn=(f=jn)||c.memoizedState!==null,Kr(n,r,c),jn=f):Kr(n,r,c);break;default:Kr(n,r,c)}}function k0(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var c=n.stateNode;c===null&&(c=n.stateNode=new qy),r.forEach(function(f){var g=nS.bind(null,n,f);c.has(f)||(c.add(f),f.then(g,g))})}}function Hi(n,r){var c=r.deletions;if(c!==null)for(var f=0;f<c.length;f++){var g=c[f];try{var S=n,P=r,X=P;e:for(;X!==null;){switch(X.tag){case 5:Vn=X.stateNode,Gi=!1;break e;case 3:Vn=X.stateNode.containerInfo,Gi=!0;break e;case 4:Vn=X.stateNode.containerInfo,Gi=!0;break e}X=X.return}if(Vn===null)throw Error(t(160));F0(S,P,g),Vn=null,Gi=!1;var Z=g.alternate;Z!==null&&(Z.return=null),g.return=null}catch(de){fn(g,r,de)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)O0(r,n),r=r.sibling}function O0(n,r){var c=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Hi(r,n),ar(n),f&4){try{ba(3,n,n.return),$l(3,n)}catch(rt){fn(n,n.return,rt)}try{ba(5,n,n.return)}catch(rt){fn(n,n.return,rt)}}break;case 1:Hi(r,n),ar(n),f&512&&c!==null&&mo(c,c.return);break;case 5:if(Hi(r,n),ar(n),f&512&&c!==null&&mo(c,c.return),n.flags&32){var g=n.stateNode;try{Te(g,"")}catch(rt){fn(n,n.return,rt)}}if(f&4&&(g=n.stateNode,g!=null)){var S=n.memoizedProps,P=c!==null?c.memoizedProps:S,X=n.type,Z=n.updateQueue;if(n.updateQueue=null,Z!==null)try{X==="input"&&S.type==="radio"&&S.name!=null&&Xt(g,S),De(X,P);var de=De(X,S);for(P=0;P<Z.length;P+=2){var Ce=Z[P],Ie=Z[P+1];Ce==="style"?se(g,Ie):Ce==="dangerouslySetInnerHTML"?$(g,Ie):Ce==="children"?Te(g,Ie):L(g,Ce,Ie,de)}switch(X){case"input":Pn(g,S);break;case"textarea":te(g,S);break;case"select":var Re=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!S.multiple;var je=S.value;je!=null?rn(g,!!S.multiple,je,!1):Re!==!!S.multiple&&(S.defaultValue!=null?rn(g,!!S.multiple,S.defaultValue,!0):rn(g,!!S.multiple,S.multiple?[]:"",!1))}g[ma]=S}catch(rt){fn(n,n.return,rt)}}break;case 6:if(Hi(r,n),ar(n),f&4){if(n.stateNode===null)throw Error(t(162));g=n.stateNode,S=n.memoizedProps;try{g.nodeValue=S}catch(rt){fn(n,n.return,rt)}}break;case 3:if(Hi(r,n),ar(n),f&4&&c!==null&&c.memoizedState.isDehydrated)try{ra(r.containerInfo)}catch(rt){fn(n,n.return,rt)}break;case 4:Hi(r,n),ar(n);break;case 13:Hi(r,n),ar(n),g=n.child,g.flags&8192&&(S=g.memoizedState!==null,g.stateNode.isHidden=S,!S||g.alternate!==null&&g.alternate.memoizedState!==null||(zf=tn())),f&4&&k0(n);break;case 22:if(Ce=c!==null&&c.memoizedState!==null,n.mode&1?(jn=(de=jn)||Ce,Hi(r,n),jn=de):Hi(r,n),ar(n),f&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!Ce&&(n.mode&1)!==0)for(Qe=n,Ce=n.child;Ce!==null;){for(Ie=Qe=Ce;Qe!==null;){switch(Re=Qe,je=Re.child,Re.tag){case 0:case 11:case 14:case 15:ba(4,Re,Re.return);break;case 1:mo(Re,Re.return);var tt=Re.stateNode;if(typeof tt.componentWillUnmount=="function"){f=Re,c=Re.return;try{r=f,tt.props=r.memoizedProps,tt.state=r.memoizedState,tt.componentWillUnmount()}catch(rt){fn(f,c,rt)}}break;case 5:mo(Re,Re.return);break;case 22:if(Re.memoizedState!==null){V0(Ie);continue}}je!==null?(je.return=Re,Qe=je):V0(Ie)}Ce=Ce.sibling}e:for(Ce=null,Ie=n;;){if(Ie.tag===5){if(Ce===null){Ce=Ie;try{g=Ie.stateNode,de?(S=g.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none"):(X=Ie.stateNode,Z=Ie.memoizedProps.style,P=Z!=null&&Z.hasOwnProperty("display")?Z.display:null,X.style.display=C("display",P))}catch(rt){fn(n,n.return,rt)}}}else if(Ie.tag===6){if(Ce===null)try{Ie.stateNode.nodeValue=de?"":Ie.memoizedProps}catch(rt){fn(n,n.return,rt)}}else if((Ie.tag!==22&&Ie.tag!==23||Ie.memoizedState===null||Ie===n)&&Ie.child!==null){Ie.child.return=Ie,Ie=Ie.child;continue}if(Ie===n)break e;for(;Ie.sibling===null;){if(Ie.return===null||Ie.return===n)break e;Ce===Ie&&(Ce=null),Ie=Ie.return}Ce===Ie&&(Ce=null),Ie.sibling.return=Ie.return,Ie=Ie.sibling}}break;case 19:Hi(r,n),ar(n),f&4&&k0(n);break;case 21:break;default:Hi(r,n),ar(n)}}function ar(n){var r=n.flags;if(r&2){try{e:{for(var c=n.return;c!==null;){if(D0(c)){var f=c;break e}c=c.return}throw Error(t(160))}switch(f.tag){case 5:var g=f.stateNode;f.flags&32&&(Te(g,""),f.flags&=-33);var S=U0(n);kf(n,S,g);break;case 3:case 4:var P=f.stateNode.containerInfo,X=U0(n);Ff(n,X,P);break;default:throw Error(t(161))}}catch(Z){fn(n,n.return,Z)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function $y(n,r,c){Qe=n,B0(n)}function B0(n,r,c){for(var f=(n.mode&1)!==0;Qe!==null;){var g=Qe,S=g.child;if(g.tag===22&&f){var P=g.memoizedState!==null||Yl;if(!P){var X=g.alternate,Z=X!==null&&X.memoizedState!==null||jn;X=Yl;var de=jn;if(Yl=P,(jn=Z)&&!de)for(Qe=g;Qe!==null;)P=Qe,Z=P.child,P.tag===22&&P.memoizedState!==null?G0(g):Z!==null?(Z.return=P,Qe=Z):G0(g);for(;S!==null;)Qe=S,B0(S),S=S.sibling;Qe=g,Yl=X,jn=de}z0(n)}else(g.subtreeFlags&8772)!==0&&S!==null?(S.return=g,Qe=S):z0(n)}}function z0(n){for(;Qe!==null;){var r=Qe;if((r.flags&8772)!==0){var c=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:jn||$l(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!jn)if(c===null)f.componentDidMount();else{var g=r.elementType===r.type?c.memoizedProps:Vi(r.type,c.memoizedProps);f.componentDidUpdate(g,c.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var S=r.updateQueue;S!==null&&Vm(r,S,f);break;case 3:var P=r.updateQueue;if(P!==null){if(c=null,r.child!==null)switch(r.child.tag){case 5:c=r.child.stateNode;break;case 1:c=r.child.stateNode}Vm(r,P,c)}break;case 5:var X=r.stateNode;if(c===null&&r.flags&4){c=X;var Z=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":Z.autoFocus&&c.focus();break;case"img":Z.src&&(c.src=Z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var de=r.alternate;if(de!==null){var Ce=de.memoizedState;if(Ce!==null){var Ie=Ce.dehydrated;Ie!==null&&ra(Ie)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}jn||r.flags&512&&Uf(r)}catch(Re){fn(r,r.return,Re)}}if(r===n){Qe=null;break}if(c=r.sibling,c!==null){c.return=r.return,Qe=c;break}Qe=r.return}}function V0(n){for(;Qe!==null;){var r=Qe;if(r===n){Qe=null;break}var c=r.sibling;if(c!==null){c.return=r.return,Qe=c;break}Qe=r.return}}function G0(n){for(;Qe!==null;){var r=Qe;try{switch(r.tag){case 0:case 11:case 15:var c=r.return;try{$l(4,r)}catch(Z){fn(r,c,Z)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var g=r.return;try{f.componentDidMount()}catch(Z){fn(r,g,Z)}}var S=r.return;try{Uf(r)}catch(Z){fn(r,S,Z)}break;case 5:var P=r.return;try{Uf(r)}catch(Z){fn(r,P,Z)}}}catch(Z){fn(r,r.return,Z)}if(r===n){Qe=null;break}var X=r.sibling;if(X!==null){X.return=r.return,Qe=X;break}Qe=r.return}}var jy=Math.ceil,jl=R.ReactCurrentDispatcher,Of=R.ReactCurrentOwner,Li=R.ReactCurrentBatchConfig,It=0,Dn=null,vn=null,Gn=0,yi=0,go=Xr(0),bn=0,Aa=null,bs=0,Kl=0,Bf=0,Ra=null,hi=null,zf=0,vo=1/0,Er=null,Ql=!1,Vf=null,Qr=null,Zl=!1,Zr=null,Jl=0,Ca=0,Gf=null,ec=-1,tc=0;function ii(){return(It&6)!==0?tn():ec!==-1?ec:ec=tn()}function Jr(n){return(n.mode&1)===0?1:(It&2)!==0&&Gn!==0?Gn&-Gn:Iy.transition!==null?(tc===0&&(tc=Ht()),tc):(n=st,n!==0||(n=window.event,n=n===void 0?16:Wp(n.type)),n)}function Wi(n,r,c,f){if(50<Ca)throw Ca=0,Gf=null,Error(t(185));cn(n,c,f),((It&2)===0||n!==Dn)&&(n===Dn&&((It&2)===0&&(Kl|=c),bn===4&&es(n,Gn)),di(n,f),c===1&&It===0&&(r.mode&1)===0&&(vo=tn()+500,Cl&&Yr()))}function di(n,r){var c=n.callbackNode;xt(n,r);var f=_t(n,n===Dn?Gn:0);if(f===0)c!==null&&Jo(c),n.callbackNode=null,n.callbackPriority=0;else if(r=f&-f,n.callbackPriority!==r){if(c!=null&&Jo(c),r===1)n.tag===0?Ly(W0.bind(null,n)):Cm(W0.bind(null,n)),Ay(function(){(It&6)===0&&Yr()}),c=null;else{switch(nr(f)){case 1:c=ea;break;case 4:c=ul;break;case 16:c=js;break;case 536870912:c=I;break;default:c=js}c=Z0(c,H0.bind(null,n))}n.callbackPriority=r,n.callbackNode=c}}function H0(n,r){if(ec=-1,tc=0,(It&6)!==0)throw Error(t(327));var c=n.callbackNode;if(_o()&&n.callbackNode!==c)return null;var f=_t(n,n===Dn?Gn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||r)r=nc(n,f);else{r=f;var g=It;It|=2;var S=q0();(Dn!==n||Gn!==r)&&(Er=null,vo=tn()+500,Rs(n,r));do try{Zy();break}catch(X){X0(n,X)}while(!0);of(),jl.current=S,It=g,vn!==null?r=0:(Dn=null,Gn=0,r=bn)}if(r!==0){if(r===2&&(g=$t(n),g!==0&&(f=g,r=Hf(n,g))),r===1)throw c=Aa,Rs(n,0),es(n,f),di(n,tn()),c;if(r===6)es(n,f);else{if(g=n.current.alternate,(f&30)===0&&!Ky(g)&&(r=nc(n,f),r===2&&(S=$t(n),S!==0&&(f=S,r=Hf(n,S))),r===1))throw c=Aa,Rs(n,0),es(n,f),di(n,tn()),c;switch(n.finishedWork=g,n.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:Cs(n,hi,Er);break;case 3:if(es(n,f),(f&130023424)===f&&(r=zf+500-tn(),10<r)){if(_t(n,0)!==0)break;if(g=n.suspendedLanes,(g&f)!==f){ii(),n.pingedLanes|=n.suspendedLanes&g;break}n.timeoutHandle=$u(Cs.bind(null,n,hi,Er),r);break}Cs(n,hi,Er);break;case 4:if(es(n,f),(f&4194240)===f)break;for(r=n.eventTimes,g=-1;0<f;){var P=31-ae(f);S=1<<P,P=r[P],P>g&&(g=P),f&=~S}if(f=g,f=tn()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*jy(f/1960))-f,10<f){n.timeoutHandle=$u(Cs.bind(null,n,hi,Er),f);break}Cs(n,hi,Er);break;case 5:Cs(n,hi,Er);break;default:throw Error(t(329))}}}return di(n,tn()),n.callbackNode===c?H0.bind(null,n):null}function Hf(n,r){var c=Ra;return n.current.memoizedState.isDehydrated&&(Rs(n,r).flags|=256),n=nc(n,r),n!==2&&(r=hi,hi=c,r!==null&&Wf(r)),n}function Wf(n){hi===null?hi=n:hi.push.apply(hi,n)}function Ky(n){for(var r=n;;){if(r.flags&16384){var c=r.updateQueue;if(c!==null&&(c=c.stores,c!==null))for(var f=0;f<c.length;f++){var g=c[f],S=g.getSnapshot;g=g.value;try{if(!Bi(S(),g))return!1}catch{return!1}}}if(c=r.child,r.subtreeFlags&16384&&c!==null)c.return=r,r=c;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function es(n,r){for(r&=~Bf,r&=~Kl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var c=31-ae(r),f=1<<c;n[c]=-1,r&=~f}}function W0(n){if((It&6)!==0)throw Error(t(327));_o();var r=_t(n,0);if((r&1)===0)return di(n,tn()),null;var c=nc(n,r);if(n.tag!==0&&c===2){var f=$t(n);f!==0&&(r=f,c=Hf(n,f))}if(c===1)throw c=Aa,Rs(n,0),es(n,r),di(n,tn()),c;if(c===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Cs(n,hi,Er),di(n,tn()),null}function Xf(n,r){var c=It;It|=1;try{return n(r)}finally{It=c,It===0&&(vo=tn()+500,Cl&&Yr())}}function As(n){Zr!==null&&Zr.tag===0&&(It&6)===0&&_o();var r=It;It|=1;var c=Li.transition,f=st;try{if(Li.transition=null,st=1,n)return n()}finally{st=f,Li.transition=c,It=r,(It&6)===0&&Yr()}}function qf(){yi=go.current,Zt(go)}function Rs(n,r){n.finishedWork=null,n.finishedLanes=0;var c=n.timeoutHandle;if(c!==-1&&(n.timeoutHandle=-1,by(c)),vn!==null)for(c=vn.return;c!==null;){var f=c;switch(ef(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Al();break;case 3:ho(),Zt(ci),Zt(qn),pf();break;case 5:hf(f);break;case 4:ho();break;case 13:Zt(sn);break;case 19:Zt(sn);break;case 10:af(f.type._context);break;case 22:case 23:qf()}c=c.return}if(Dn=n,vn=n=ts(n.current,null),Gn=yi=r,bn=0,Aa=null,Bf=Kl=bs=0,hi=Ra=null,ws!==null){for(r=0;r<ws.length;r++)if(c=ws[r],f=c.interleaved,f!==null){c.interleaved=null;var g=f.next,S=c.pending;if(S!==null){var P=S.next;S.next=g,f.next=P}c.pending=f}ws=null}return n}function X0(n,r){do{var c=vn;try{if(of(),Bl.current=Hl,zl){for(var f=on.memoizedState;f!==null;){var g=f.queue;g!==null&&(g.pending=null),f=f.next}zl=!1}if(Ts=0,Nn=Tn=on=null,Sa=!1,Ma=0,Of.current=null,c===null||c.return===null){bn=1,Aa=r,vn=null;break}e:{var S=n,P=c.return,X=c,Z=r;if(r=Gn,X.flags|=32768,Z!==null&&typeof Z=="object"&&typeof Z.then=="function"){var de=Z,Ce=X,Ie=Ce.tag;if((Ce.mode&1)===0&&(Ie===0||Ie===11||Ie===15)){var Re=Ce.alternate;Re?(Ce.updateQueue=Re.updateQueue,Ce.memoizedState=Re.memoizedState,Ce.lanes=Re.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var je=g0(P);if(je!==null){je.flags&=-257,v0(je,P,X,S,r),je.mode&1&&m0(S,de,r),r=je,Z=de;var tt=r.updateQueue;if(tt===null){var rt=new Set;rt.add(Z),r.updateQueue=rt}else tt.add(Z);break e}else{if((r&1)===0){m0(S,de,r),Yf();break e}Z=Error(t(426))}}else if(nn&&X.mode&1){var pn=g0(P);if(pn!==null){(pn.flags&65536)===0&&(pn.flags|=256),v0(pn,P,X,S,r),rf(po(Z,X));break e}}S=Z=po(Z,X),bn!==4&&(bn=2),Ra===null?Ra=[S]:Ra.push(S),S=P;do{switch(S.tag){case 3:S.flags|=65536,r&=-r,S.lanes|=r;var ce=d0(S,Z,r);zm(S,ce);break e;case 1:X=Z;var ie=S.type,fe=S.stateNode;if((S.flags&128)===0&&(typeof ie.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Qr===null||!Qr.has(fe)))){S.flags|=65536,r&=-r,S.lanes|=r;var Oe=p0(S,X,r);zm(S,Oe);break e}}S=S.return}while(S!==null)}$0(c)}catch(at){r=at,vn===c&&c!==null&&(vn=c=c.return);continue}break}while(!0)}function q0(){var n=jl.current;return jl.current=Hl,n===null?Hl:n}function Yf(){(bn===0||bn===3||bn===2)&&(bn=4),Dn===null||(bs&268435455)===0&&(Kl&268435455)===0||es(Dn,Gn)}function nc(n,r){var c=It;It|=2;var f=q0();(Dn!==n||Gn!==r)&&(Er=null,Rs(n,r));do try{Qy();break}catch(g){X0(n,g)}while(!0);if(of(),It=c,jl.current=f,vn!==null)throw Error(t(261));return Dn=null,Gn=0,bn}function Qy(){for(;vn!==null;)Y0(vn)}function Zy(){for(;vn!==null&&!_s();)Y0(vn)}function Y0(n){var r=Q0(n.alternate,n,yi);n.memoizedProps=n.pendingProps,r===null?$0(n):vn=r,Of.current=null}function $0(n){var r=n;do{var c=r.alternate;if(n=r.return,(r.flags&32768)===0){if(c=Wy(c,r,yi),c!==null){vn=c;return}}else{if(c=Xy(c,r),c!==null){c.flags&=32767,vn=c;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{bn=6,vn=null;return}}if(r=r.sibling,r!==null){vn=r;return}vn=r=n}while(r!==null);bn===0&&(bn=5)}function Cs(n,r,c){var f=st,g=Li.transition;try{Li.transition=null,st=1,Jy(n,r,c,f)}finally{Li.transition=g,st=f}return null}function Jy(n,r,c,f){do _o();while(Zr!==null);if((It&6)!==0)throw Error(t(327));c=n.finishedWork;var g=n.finishedLanes;if(c===null)return null;if(n.finishedWork=null,n.finishedLanes=0,c===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var S=c.lanes|c.childLanes;if(et(n,S),n===Dn&&(vn=Dn=null,Gn=0),(c.subtreeFlags&2064)===0&&(c.flags&2064)===0||Zl||(Zl=!0,Z0(js,function(){return _o(),null})),S=(c.flags&15990)!==0,(c.subtreeFlags&15990)!==0||S){S=Li.transition,Li.transition=null;var P=st;st=1;var X=It;It|=4,Of.current=null,Yy(n,c),O0(c,n),xy(qu),dl=!!Xu,qu=Xu=null,n.current=c,$y(c),Tu(),It=X,st=P,Li.transition=S}else n.current=c;if(Zl&&(Zl=!1,Zr=n,Jl=g),S=n.pendingLanes,S===0&&(Qr=null),le(c.stateNode),di(n,tn()),r!==null)for(f=n.onRecoverableError,c=0;c<r.length;c++)g=r[c],f(g.value,{componentStack:g.stack,digest:g.digest});if(Ql)throw Ql=!1,n=Vf,Vf=null,n;return(Jl&1)!==0&&n.tag!==0&&_o(),S=n.pendingLanes,(S&1)!==0?n===Gf?Ca++:(Ca=0,Gf=n):Ca=0,Yr(),null}function _o(){if(Zr!==null){var n=nr(Jl),r=Li.transition,c=st;try{if(Li.transition=null,st=16>n?16:n,Zr===null)var f=!1;else{if(n=Zr,Zr=null,Jl=0,(It&6)!==0)throw Error(t(331));var g=It;for(It|=4,Qe=n.current;Qe!==null;){var S=Qe,P=S.child;if((Qe.flags&16)!==0){var X=S.deletions;if(X!==null){for(var Z=0;Z<X.length;Z++){var de=X[Z];for(Qe=de;Qe!==null;){var Ce=Qe;switch(Ce.tag){case 0:case 11:case 15:ba(8,Ce,S)}var Ie=Ce.child;if(Ie!==null)Ie.return=Ce,Qe=Ie;else for(;Qe!==null;){Ce=Qe;var Re=Ce.sibling,je=Ce.return;if(N0(Ce),Ce===de){Qe=null;break}if(Re!==null){Re.return=je,Qe=Re;break}Qe=je}}}var tt=S.alternate;if(tt!==null){var rt=tt.child;if(rt!==null){tt.child=null;do{var pn=rt.sibling;rt.sibling=null,rt=pn}while(rt!==null)}}Qe=S}}if((S.subtreeFlags&2064)!==0&&P!==null)P.return=S,Qe=P;else e:for(;Qe!==null;){if(S=Qe,(S.flags&2048)!==0)switch(S.tag){case 0:case 11:case 15:ba(9,S,S.return)}var ce=S.sibling;if(ce!==null){ce.return=S.return,Qe=ce;break e}Qe=S.return}}var ie=n.current;for(Qe=ie;Qe!==null;){P=Qe;var fe=P.child;if((P.subtreeFlags&2064)!==0&&fe!==null)fe.return=P,Qe=fe;else e:for(P=ie;Qe!==null;){if(X=Qe,(X.flags&2048)!==0)try{switch(X.tag){case 0:case 11:case 15:$l(9,X)}}catch(at){fn(X,X.return,at)}if(X===P){Qe=null;break e}var Oe=X.sibling;if(Oe!==null){Oe.return=X.return,Qe=Oe;break e}Qe=X.return}}if(It=g,Yr(),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(K,n)}catch{}f=!0}return f}finally{st=c,Li.transition=r}}return!1}function j0(n,r,c){r=po(c,r),r=d0(n,r,1),n=jr(n,r,1),r=ii(),n!==null&&(cn(n,1,r),di(n,r))}function fn(n,r,c){if(n.tag===3)j0(n,n,c);else for(;r!==null;){if(r.tag===3){j0(r,n,c);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Qr===null||!Qr.has(f))){n=po(c,n),n=p0(r,n,1),r=jr(r,n,1),n=ii(),r!==null&&(cn(r,1,n),di(r,n));break}}r=r.return}}function eS(n,r,c){var f=n.pingCache;f!==null&&f.delete(r),r=ii(),n.pingedLanes|=n.suspendedLanes&c,Dn===n&&(Gn&c)===c&&(bn===4||bn===3&&(Gn&130023424)===Gn&&500>tn()-zf?Rs(n,0):Bf|=c),di(n,r)}function K0(n,r){r===0&&((n.mode&1)===0?r=1:(r=lt,lt<<=1,(lt&130023424)===0&&(lt=4194304)));var c=ii();n=Sr(n,r),n!==null&&(cn(n,r,c),di(n,c))}function tS(n){var r=n.memoizedState,c=0;r!==null&&(c=r.retryLane),K0(n,c)}function nS(n,r){var c=0;switch(n.tag){case 13:var f=n.stateNode,g=n.memoizedState;g!==null&&(c=g.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),K0(n,c)}var Q0;Q0=function(n,r,c){if(n!==null)if(n.memoizedProps!==r.pendingProps||ci.current)fi=!0;else{if((n.lanes&c)===0&&(r.flags&128)===0)return fi=!1,Hy(n,r,c);fi=(n.flags&131072)!==0}else fi=!1,nn&&(r.flags&1048576)!==0&&Pm(r,Ll,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;ql(n,r),n=r.pendingProps;var g=so(r,qn.current);fo(r,c),g=vf(null,r,f,n,g,c);var S=_f();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,ui(f)?(S=!0,Rl(r)):S=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,uf(r),g.updater=Wl,r.stateNode=g,g._reactInternals=r,Ef(r,f,n,c),r=Rf(null,r,f,!0,S,c)):(r.tag=0,nn&&S&&Ju(r),ni(null,r,g,c),r=r.child),r;case 16:f=r.elementType;e:{switch(ql(n,r),n=r.pendingProps,g=f._init,f=g(f._payload),r.type=f,g=r.tag=rS(f),n=Vi(f,n),g){case 0:r=Af(null,r,f,n,c);break e;case 1:r=w0(null,r,f,n,c);break e;case 11:r=_0(null,r,f,n,c);break e;case 14:r=x0(null,r,f,Vi(f.type,n),c);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,g=r.pendingProps,g=r.elementType===f?g:Vi(f,g),Af(n,r,f,g,c);case 1:return f=r.type,g=r.pendingProps,g=r.elementType===f?g:Vi(f,g),w0(n,r,f,g,c);case 3:e:{if(E0(r),n===null)throw Error(t(387));f=r.pendingProps,S=r.memoizedState,g=S.element,Bm(n,r),kl(r,f,null,c);var P=r.memoizedState;if(f=P.element,S.isDehydrated)if(S={element:f,isDehydrated:!1,cache:P.cache,pendingSuspenseBoundaries:P.pendingSuspenseBoundaries,transitions:P.transitions},r.updateQueue.baseState=S,r.memoizedState=S,r.flags&256){g=po(Error(t(423)),r),r=T0(n,r,f,c,g);break e}else if(f!==g){g=po(Error(t(424)),r),r=T0(n,r,f,c,g);break e}else for(xi=Wr(r.stateNode.containerInfo.firstChild),_i=r,nn=!0,zi=null,c=km(r,null,f,c),r.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{if(lo(),f===g){r=wr(n,r,c);break e}ni(n,r,f,c)}r=r.child}return r;case 5:return Gm(r),n===null&&nf(r),f=r.type,g=r.pendingProps,S=n!==null?n.memoizedProps:null,P=g.children,Yu(f,g)?P=null:S!==null&&Yu(f,S)&&(r.flags|=32),M0(n,r),ni(n,r,P,c),r.child;case 6:return n===null&&nf(r),null;case 13:return b0(n,r,c);case 4:return ff(r,r.stateNode.containerInfo),f=r.pendingProps,n===null?r.child=co(r,null,f,c):ni(n,r,f,c),r.child;case 11:return f=r.type,g=r.pendingProps,g=r.elementType===f?g:Vi(f,g),_0(n,r,f,g,c);case 7:return ni(n,r,r.pendingProps,c),r.child;case 8:return ni(n,r,r.pendingProps.children,c),r.child;case 12:return ni(n,r,r.pendingProps.children,c),r.child;case 10:e:{if(f=r.type._context,g=r.pendingProps,S=r.memoizedProps,P=g.value,jt(Dl,f._currentValue),f._currentValue=P,S!==null)if(Bi(S.value,P)){if(S.children===g.children&&!ci.current){r=wr(n,r,c);break e}}else for(S=r.child,S!==null&&(S.return=r);S!==null;){var X=S.dependencies;if(X!==null){P=S.child;for(var Z=X.firstContext;Z!==null;){if(Z.context===f){if(S.tag===1){Z=Mr(-1,c&-c),Z.tag=2;var de=S.updateQueue;if(de!==null){de=de.shared;var Ce=de.pending;Ce===null?Z.next=Z:(Z.next=Ce.next,Ce.next=Z),de.pending=Z}}S.lanes|=c,Z=S.alternate,Z!==null&&(Z.lanes|=c),lf(S.return,c,r),X.lanes|=c;break}Z=Z.next}}else if(S.tag===10)P=S.type===r.type?null:S.child;else if(S.tag===18){if(P=S.return,P===null)throw Error(t(341));P.lanes|=c,X=P.alternate,X!==null&&(X.lanes|=c),lf(P,c,r),P=S.sibling}else P=S.child;if(P!==null)P.return=S;else for(P=S;P!==null;){if(P===r){P=null;break}if(S=P.sibling,S!==null){S.return=P.return,P=S;break}P=P.return}S=P}ni(n,r,g.children,c),r=r.child}return r;case 9:return g=r.type,f=r.pendingProps.children,fo(r,c),g=Ci(g),f=f(g),r.flags|=1,ni(n,r,f,c),r.child;case 14:return f=r.type,g=Vi(f,r.pendingProps),g=Vi(f.type,g),x0(n,r,f,g,c);case 15:return y0(n,r,r.type,r.pendingProps,c);case 17:return f=r.type,g=r.pendingProps,g=r.elementType===f?g:Vi(f,g),ql(n,r),r.tag=1,ui(f)?(n=!0,Rl(r)):n=!1,fo(r,c),f0(r,f,g),Ef(r,f,g,c),Rf(null,r,f,!0,n,c);case 19:return R0(n,r,c);case 22:return S0(n,r,c)}throw Error(t(156,r.tag))};function Z0(n,r){return Zo(n,r)}function iS(n,r,c,f){this.tag=n,this.key=c,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(n,r,c,f){return new iS(n,r,c,f)}function $f(n){return n=n.prototype,!(!n||!n.isReactComponent)}function rS(n){if(typeof n=="function")return $f(n)?1:0;if(n!=null){if(n=n.$$typeof,n===V)return 11;if(n===ee)return 14}return 2}function ts(n,r){var c=n.alternate;return c===null?(c=Ii(n.tag,r,n.key,n.mode),c.elementType=n.elementType,c.type=n.type,c.stateNode=n.stateNode,c.alternate=n,n.alternate=c):(c.pendingProps=r,c.type=n.type,c.flags=0,c.subtreeFlags=0,c.deletions=null),c.flags=n.flags&14680064,c.childLanes=n.childLanes,c.lanes=n.lanes,c.child=n.child,c.memoizedProps=n.memoizedProps,c.memoizedState=n.memoizedState,c.updateQueue=n.updateQueue,r=n.dependencies,c.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},c.sibling=n.sibling,c.index=n.index,c.ref=n.ref,c}function ic(n,r,c,f,g,S){var P=2;if(f=n,typeof n=="function")$f(n)&&(P=1);else if(typeof n=="string")P=5;else e:switch(n){case x:return Ps(c.children,g,S,r);case A:P=8,g|=8;break;case U:return n=Ii(12,c,r,g|2),n.elementType=U,n.lanes=S,n;case k:return n=Ii(13,c,r,g),n.elementType=k,n.lanes=S,n;case H:return n=Ii(19,c,r,g),n.elementType=H,n.lanes=S,n;case q:return rc(c,g,S,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case D:P=10;break e;case G:P=9;break e;case V:P=11;break e;case ee:P=14;break e;case he:P=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=Ii(P,c,r,g),r.elementType=n,r.type=f,r.lanes=S,r}function Ps(n,r,c,f){return n=Ii(7,n,f,r),n.lanes=c,n}function rc(n,r,c,f){return n=Ii(22,n,f,r),n.elementType=q,n.lanes=c,n.stateNode={isHidden:!1},n}function jf(n,r,c){return n=Ii(6,n,null,r),n.lanes=c,n}function Kf(n,r,c){return r=Ii(4,n.children!==null?n.children:[],n.key,r),r.lanes=c,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function sS(n,r,c,f,g){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=kt(0),this.expirationTimes=kt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=kt(0),this.identifierPrefix=f,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function Qf(n,r,c,f,g,S,P,X,Z){return n=new sS(n,r,c,X,Z),r===1?(r=1,S===!0&&(r|=8)):r=0,S=Ii(3,null,null,r),n.current=S,S.stateNode=n,S.memoizedState={element:f,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null},uf(S),n}function oS(n,r,c){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:b,key:f==null?null:""+f,children:n,containerInfo:r,implementation:c}}function J0(n){if(!n)return qr;n=n._reactInternals;e:{if(Gt(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(ui(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var c=n.type;if(ui(c))return Am(n,c,r)}return r}function eg(n,r,c,f,g,S,P,X,Z){return n=Qf(c,f,!0,n,g,S,P,X,Z),n.context=J0(null),c=n.current,f=ii(),g=Jr(c),S=Mr(f,g),S.callback=r??null,jr(c,S,g),n.current.lanes=g,cn(n,g,f),di(n,f),n}function sc(n,r,c,f){var g=r.current,S=ii(),P=Jr(g);return c=J0(c),r.context===null?r.context=c:r.pendingContext=c,r=Mr(S,P),r.payload={element:n},f=f===void 0?null:f,f!==null&&(r.callback=f),n=jr(g,r,P),n!==null&&(Wi(n,g,P,S),Fl(n,g,P)),P}function oc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function tg(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var c=n.retryLane;n.retryLane=c!==0&&c<r?c:r}}function Zf(n,r){tg(n,r),(n=n.alternate)&&tg(n,r)}function aS(){return null}var ng=typeof reportError=="function"?reportError:function(n){console.error(n)};function Jf(n){this._internalRoot=n}ac.prototype.render=Jf.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));sc(n,r,null,null)},ac.prototype.unmount=Jf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;As(function(){sc(null,n,null,null)}),r[vr]=null}};function ac(n){this._internalRoot=n}ac.prototype.unstable_scheduleHydration=function(n){if(n){var r=ir();n={blockedOn:null,target:n,priority:r};for(var c=0;c<Vr.length&&r!==0&&r<Vr[c].priority;c++);Vr.splice(c,0,n),c===0&&Gp(n)}};function eh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function lc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ig(){}function lS(n,r,c,f,g){if(g){if(typeof f=="function"){var S=f;f=function(){var de=oc(P);S.call(de)}}var P=eg(r,f,n,0,null,!1,!1,"",ig);return n._reactRootContainer=P,n[vr]=P.current,da(n.nodeType===8?n.parentNode:n),As(),P}for(;g=n.lastChild;)n.removeChild(g);if(typeof f=="function"){var X=f;f=function(){var de=oc(Z);X.call(de)}}var Z=Qf(n,0,!1,null,null,!1,!1,"",ig);return n._reactRootContainer=Z,n[vr]=Z.current,da(n.nodeType===8?n.parentNode:n),As(function(){sc(r,Z,c,f)}),Z}function cc(n,r,c,f,g){var S=c._reactRootContainer;if(S){var P=S;if(typeof g=="function"){var X=g;g=function(){var Z=oc(P);X.call(Z)}}sc(r,P,n,g)}else P=lS(c,r,n,g,f);return oc(P)}wn=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var c=ct(r.pendingLanes);c!==0&&(Mn(r,c|1),di(r,tn()),(It&6)===0&&(vo=tn()+500,Yr()))}break;case 13:As(function(){var f=Sr(n,1);if(f!==null){var g=ii();Wi(f,n,1,g)}}),Zf(n,1)}},Br=function(n){if(n.tag===13){var r=Sr(n,134217728);if(r!==null){var c=ii();Wi(r,n,134217728,c)}Zf(n,134217728)}},Oi=function(n){if(n.tag===13){var r=Jr(n),c=Sr(n,r);if(c!==null){var f=ii();Wi(c,n,r,f)}Zf(n,r)}},ir=function(){return st},wt=function(n,r){var c=st;try{return st=n,r()}finally{st=c}},me=function(n,r,c){switch(r){case"input":if(Pn(n,c),r=c.name,c.type==="radio"&&r!=null){for(c=n;c.parentNode;)c=c.parentNode;for(c=c.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<c.length;r++){var f=c[r];if(f!==n&&f.form===n.form){var g=bl(f);if(!g)throw Error(t(90));Rt(f),Pn(f,g)}}}break;case"textarea":te(n,c);break;case"select":r=c.value,r!=null&&rn(n,!!c.multiple,r,!1)}},Ne=Xf,Be=As;var cS={usingClientEntryPoint:!1,Events:[ga,io,bl,ge,Ae,Xf]},Pa={findFiberByHostInstance:xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},uS={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Qo(n),n===null?null:n.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||aS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{K=uc.inject(uS),ue=uc}catch{}}return pi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cS,pi.createPortal=function(n,r){var c=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!eh(r))throw Error(t(200));return oS(n,r,null,c)},pi.createRoot=function(n,r){if(!eh(n))throw Error(t(299));var c=!1,f="",g=ng;return r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=Qf(n,1,!1,null,null,c,!1,f,g),n[vr]=r.current,da(n.nodeType===8?n.parentNode:n),new Jf(r)},pi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Qo(r),n=n===null?null:n.stateNode,n},pi.flushSync=function(n){return As(n)},pi.hydrate=function(n,r,c){if(!lc(r))throw Error(t(200));return cc(null,n,r,!0,c)},pi.hydrateRoot=function(n,r,c){if(!eh(n))throw Error(t(405));var f=c!=null&&c.hydratedSources||null,g=!1,S="",P=ng;if(c!=null&&(c.unstable_strictMode===!0&&(g=!0),c.identifierPrefix!==void 0&&(S=c.identifierPrefix),c.onRecoverableError!==void 0&&(P=c.onRecoverableError)),r=eg(r,null,n,1,c??null,g,!1,S,P),n[vr]=r.current,da(n),f)for(n=0;n<f.length;n++)c=f[n],g=c._getVersion,g=g(c._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[c,g]:r.mutableSourceEagerHydrationData.push(c,g);return new ac(r)},pi.render=function(n,r,c){if(!lc(r))throw Error(t(200));return cc(null,n,r,!1,c)},pi.unmountComponentAtNode=function(n){if(!lc(n))throw Error(t(40));return n._reactRootContainer?(As(function(){cc(null,null,n,!1,function(){n._reactRootContainer=null,n[vr]=null})}),!0):!1},pi.unstable_batchedUpdates=Xf,pi.unstable_renderSubtreeIntoContainer=function(n,r,c,f){if(!lc(c))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cc(n,r,c,!1,f)},pi.version="18.3.1-next-f1338f8080-20240426",pi}var fg;function yS(){if(fg)return ih.exports;fg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ih.exports=xS(),ih.exports}var hg;function SS(){if(hg)return fc;hg=1;var s=yS();return fc.createRoot=s.createRoot,fc.hydrateRoot=s.hydrateRoot,fc}var MS=SS();const y_=[{id:"bo",label:"Bo",color:"#3aa0ff",image:"./assets/bo.jpg"},{id:"vanessa",label:"Vanessa",color:"#ff5fa8",image:"./assets/vanessa.jpg"},{id:"lion",label:"Løve",color:"#ffb627",emoji:"🦁"},{id:"fox",label:"Ræv",color:"#ff7a33",emoji:"🦊"},{id:"crown",label:"Konge",color:"#ffd84d",emoji:"👑"},{id:"fire",label:"Ild",color:"#ff4838",emoji:"🔥"},{id:"guitar",label:"Rock",color:"#b56bff",emoji:"🎸"},{id:"beer",label:"Skål",color:"#52d17c",emoji:"🍺"},{id:"bunny",label:"Kanin",color:"#ff7fd4",emoji:"🐰"},{id:"unicorn",label:"Enhjørning",color:"#b084ff",emoji:"🦄"}],Ka=Object.fromEntries(y_.map(s=>[s.id,s])),Fi=1023;function wS(){return{strikes:0,spares:0,gutters:0,bestRoll:0,splitsConverted:0}}function dg(s){return{...s,frames:Array.from({length:10},()=>[]),frame:0,done:!1,aimX:0,stats:wS()}}const ES=[[1,2,4],[0,2,3,4],[0,1,4,5],[1,4,6,7],[0,1,2,3,5,7,8],[2,4,8,9],[3,7],[3,4,6,8],[4,5,7,9],[5,8]];function S_(s){let e=0,t=s&Fi;for(;t>0;)e+=t&1,t>>=1;return e}function M_(s){const e=s&Fi;if((e&1)!==0)return!1;const t=[];for(let a=0;a<10;a++)(e&1<<a)!==0&&t.push(a);if(t.length<2)return!1;const i=new Set([t[0]]),o=[t[0]];for(;o.length>0;){const a=o.shift();for(const l of ES[a])(e&1<<l)!==0&&!i.has(l)&&(i.add(l),o.push(l))}return i.size<t.length}function w_(s){const e=[];s.forEach(a=>a.forEach(l=>e.push(l)));const t=[];let i=0,o=0;for(let a=0;a<10;a++){const l=s[a]||[];if(!l.length){t.push(null);continue}if(a===9){const u=l[0]===10||l.length>=2&&l[0]+l[1]===10?3:2;if(l.length<u){t.push(null);continue}o+=l.reduce((h,d)=>h+d,0),t.push(o);continue}if(l[0]===10){e.length>i+2?(o+=10+e[i+1]+e[i+2],t.push(o)):t.push(null),i+=1;continue}if(l.length<2){t.push(null),i+=l.length;continue}l[0]+l[1]===10?e.length>i+2?(o+=10+e[i+2],t.push(o)):t.push(null):(o+=l[0]+l[1],t.push(o)),i+=2}for(let a=0;a<10;a++)if(t[a]==null){for(let l=a+1;l<10;l++)t[l]=null;break}return t}function tu(s){const e=w_(s).filter(t=>t!=null);return e.length?e[e.length-1]:0}function TS(s,e){const t=[],i=u=>u===0?"–":String(u);if(!e)return s[0]===10?["","X"]:(s.length>0&&t.push(i(s[0])),s.length>1&&t.push(s[0]+s[1]===10?"/":i(s[1])),t);const o=s[0],a=s[1],l=s[2];return o!=null&&t.push(o===10?"X":i(o)),a!=null&&t.push(o===10?a===10?"X":i(a):o+a===10?"/":i(a)),l!=null&&t.push(o===10&&a<10?a+l===10?"/":l===10?"X":i(l):l===10?"X":o!==10&&o+a===10?i(l):a===10&&l===10?"X":i(l)),t}function bS(s,e){let t=0;for(let i=e;i>=0;i--){const o=s[i];if(!o||o.length===0)break;if(i===9){let a=0;for(let l=o.length-1;l>=0&&o[l]===10;l--)a++;if(a===0)return 0;if(t+=a,a<o.length)return t}else if(o[0]===10)t++;else break}return t}function pg(s,e,t,i,o,a,l=!1){const u=s[e],h=u.frame,d=u.frames[h],p=S_(t),m=Math.max(0,Math.min(p,i)),v=o&Fi,_=m===p||v===0,w=p===10;d.push(m),m>u.stats.bestRoll&&(u.stats.bestRoll=m);let E="normal";_&&w?(E="strike",u.stats.strikes+=1):_?(E=a?"split_spare":"spare",u.stats.spares+=1,a&&(u.stats.splitsConverted+=1)):m===0&&(E=l?"gutter":"miss",l&&(u.stats.gutters+=1));let M="rack",y=!1;if(h<9)d.length===1&&d[0]===10||d.length===2?y=!0:M="keep";else{const A=d[0],U=d[1];d.length===1?M=A===10?"rack":"keep":d.length===2&&(A===10||A+U===10)?M=A===10&&U<10?"keep":"rack":y=!0}const T=M==="keep"&&M_(v),L=E==="strike"?bS(u.frames,h):0;let R=e,N=M==="rack"?Fi:v,b=M==="keep"?T:!1,x=!1;if(y){u.frame>=9?u.done=!0:u.frame+=1;const A=s.length;let U=-1;for(let D=1;D<=A;D++){const G=(e+D)%A;if(!s[G].done){U=G;break}}U===-1?x=!0:R=U,N=Fi,b=!1}return{nextCur:R,nextStandingMask:N,nextIsSplit:b,gameOver:x,resultKind:E,leftSplit:T,streakCount:L}}const E_=[{id:"flamme",label:"Flammen",tagline:"God til det hele",mass:6,hook:1,speed:1,glow:"#ff9a2a",stats:{power:3,hook:3,speed:3}},{id:"galakse",label:"Galaksen",tagline:"Skruer vildt",mass:5.6,hook:1.65,speed:.98,glow:"#a05bff",stats:{power:3,hook:5,speed:3}},{id:"kanon",label:"Kanonen",tagline:"Tung og stabil",mass:8,hook:.5,speed:.94,glow:"#ff3b30",stats:{power:5,hook:1,speed:2}},{id:"ko",label:"Koen",tagline:"Let og hurtig. Muh!",mass:5,hook:.9,speed:1.1,glow:"#ff8fc0",stats:{power:2,hook:3,speed:5}},{id:"disko",label:"Diskokuglen",tagline:"Fest og lidt skru",mass:5.8,hook:1.25,speed:1.02,glow:"#4fd8ff",stats:{power:3,hook:4,speed:3}}],AS="flamme",rl=Object.fromEntries(E_.map(s=>[s.id,s]));function np(s){return typeof s=="string"&&Object.prototype.hasOwnProperty.call(rl,s)?s:AS}function RS(s,e){return s==="bo"?"flamme":s==="vanessa"?"galakse":["kanon","ko","disko","flamme"][e%4]}const Zn=.68,wi=.96,nu=(Zn+wi)/2,mg=(wi-Zn)/2,kn=11,Hn=kn+1.25,dr=.13,CS=.075,oh=1.4,qc=7.2,Qa=[];for(let s=0;s<4;s++)for(let e=0;e<=s;e++)Qa.push({x:(e-s/2)*.325,z:kn+s*.268});function bt(s,e,t){return Math.max(e,Math.min(t,s))}function T_(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function b_(s){const e=[];for(let t=0;t<Qa.length;t++){if((s&1<<t)===0)continue;const i=Qa[t];e.push({i:t,x:i.x,z:i.z,y:0,vx:0,vz:0,vy:0,yaw:0,vyaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0})}return e}function PS(s){let e=0;for(const t of s)t.st===0&&!t.out&&(e|=1<<t.i);return e&Fi}function xo(s){return b_(s).map(e=>({i:e.i,x:e.x,z:e.z,y:0,yaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0}))}function ah(s){if(s.st===0)return{x:s.x,z:s.z,r:CS,vx:s.vx,vz:s.vz};const e=Math.sin(s.tilt)*.22;return{x:s.x+s.fx*e,z:s.z+s.fz*e,r:.088,vx:s.vx,vz:s.vz}}function gg(s,e,t,i,o){const a=t.x-s.x,l=t.z-s.z,u=Math.hypot(a,l),h=s.r+t.r;if(u>=h||u<1e-6)return 0;const d=a/u,p=l/u,m=h-u,v=1/e+1/i;s.x-=d*m*(1/e)/v,s.z-=p*m*(1/e)/v,t.x+=d*m*(1/i)/v,t.z+=p*m*(1/i)/v;const _=(t.vx-s.vx)*d+(t.vz-s.vz)*p;if(_>0)return 0;const E=-(1+(o?.58:.68))*_/v;return s.vx-=E*d/e,s.vz-=E*p/e,t.vx+=E*d/i,t.vz+=E*p/i,-_}function ip(s){const e=Number.isFinite(s.x)?bt(s.x,-.54,.54):0,t=Number.isFinite(s.ang)?bt(s.ang,-.2,.2):0,i=Number.isFinite(s.power)?bt(s.power,3.8,11.5):7.5,o=Number.isFinite(s.spin)?bt(s.spin,-1,1):0;return{x:e,ang:t,power:i,spin:o,bumpers:!!s.bumpers,ball:np(s.ball)}}const xn=1/120;function A_(s,e){const t=s.power*e.speed;return{x:s.x,z:0,vx:Math.sin(s.ang)*t,vz:Math.cos(s.ang)*t,spin:s.spin*.52*e.hook,rot:0,gut:!1,gone:!1,hit:!1}}function R_(s,e){let t=null;const i=s.z<qc;s.gut||(s.vx+=s.spin*(i?.45:1.85)*xn);const o=Math.hypot(s.vx,s.vz);if(o>.01){const a=Math.max(0,o-(i?.14:.24)*xn);s.vx*=a/o,s.vz*=a/o}if(s.x+=s.vx*xn,s.z+=s.vz*xn,s.rot+=o*xn/dr,e&&s.z<kn-.35){const a=Zn-dr*.55;if(Math.abs(s.x)>a){const l=Math.sign(s.x);s.x=l*a,(Math.sign(s.vx)===l||Math.abs(s.vx)<.05)&&(s.vx=-s.vx*.84,Math.abs(s.vx)<.35&&(s.vx=-l*.45)),s.spin*=-.4,t="boing"}}else!s.gut&&Math.abs(s.x)>Zn-.015&&s.z<kn-.4&&(s.gut=!0,t="gutter");if(s.gut){const a=Math.sign(s.x||1)*nu;s.x+=(a-s.x)*Math.min(1,20*xn),s.vx*=.85}else Math.abs(s.x)>wi-dr&&(s.x=Math.sign(s.x)*(wi-dr),s.vx*=-.25);return t}function LS(s,e=.5){const t=ip(s),i=A_(t,rl[np(t.ball)]),o=[];let a=e;for(let l=0;l<1200&&i.z<kn-.25&&(R_(i,!!t.bumpers),!(i.z>=a&&(o.push({x:i.x,z:i.z,gut:i.gut}),a+=e,i.gut)));l++);return o}function Et(s){return Math.round(s*1e3)/1e3}function C_(s,e,t,i,o=!1){const a=ip(s),l=T_(i),u=4,h=xn*u,d=7,p=b_(e&Fi),m=p.length,v=rl[np(a.ball)],_=v.mass;for(const q of p)q.x+=(l()-.5)*.013,q.z+=(l()-.5)*.013;const w=A_(a,v),E=[],M=[],y=[];let T=null,L=-1,R=-1;const N=()=>{E.push({x:Et(w.x),z:Et(w.z),rot:Et(w.rot),gut:w.gut,gone:w.gone}),M.push(p.map(q=>({i:q.i,x:Et(q.x),z:Et(q.z),y:Et(q.y),yaw:Et(q.yaw),st:q.st,tilt:Et(q.tilt),fx:Et(q.fx),fz:Et(q.fz),out:q.out,wob:Et(q.wob)})))},b=(q,O,Q,j,B=.7)=>{if(q.st!==0)return;const ne=Math.hypot(O,Q)||1;q.st=1,q.fx=O/ne+(l()-.5)*.42,q.fz=Q/ne+(l()-.3)*.32;const Pe=Math.hypot(q.fx,q.fz)||1;q.fx/=Pe,q.fz/=Pe,q.tilt=.05,q.vy=Math.max(q.vy,bt(B*.28,.28,1.55)),q.vyaw=(l()-.5)*11,y.push({t:Et(j),kind:"topple",power:.7,x:Et(q.x),z:Et(q.z),pinIndex:q.i}),l()<.5&&y.push({t:Et(j),kind:"clink",power:.65,x:Et(q.x),z:Et(q.z)})};let x=0,A=0,U=0;for(N();x<d;){if(A++,x=A*xn,!w.gone){const O=R_(w,!!a.bumpers);O==="gutter"?y.push({t:Et(x),kind:"gutter",power:1,x:Et(w.x),z:Et(w.z)}):O==="boing"&&x-R>.15&&(R=x,y.push({t:Et(x),kind:"boing",power:.9,x:Et(w.x),z:Et(w.z)}));const Q=Math.hypot(w.vx,w.vz);if((w.z>Hn+.35||Q<.35&&w.z>1)&&(w.gone=!0),!w.gut){const j={x:w.x,z:w.z,r:dr,vx:w.vx,vz:w.vz};for(const B of p){if(B.out)continue;const ne=ah(B),Pe=ne.x,oe=ne.z,ye=gg(j,_,ne,oh,!0);ye>0&&(B.x+=ne.x-Pe,B.z+=ne.z-oe,B.vx=ne.vx,B.vz=ne.vz,w.x=j.x,w.z=j.z,w.vx=j.vx,w.vz=j.vz,w.hit||(w.hit=!0,T=Et(x)),x-L>.028&&(L=x,y.push({t:Et(x),kind:"clack",power:Et(bt(ye/6,.2,1)),x:Et(B.x),z:Et(B.z),pinIndex:B.i})),B.st===0?b(B,B.vx,B.vz,x,ye):(B.vy=Math.max(B.vy,bt(ye*.22,.2,1.35)),B.vyaw+=(l()-.5)*8))}}}for(let O=0;O<p.length;O++)for(let Q=O+1;Q<p.length;Q++){const j=p[O],B=p[Q];if(j.out||B.out||j.st===0&&B.st===0&&Math.hypot(j.vx,j.vz)+Math.hypot(B.vx,B.vz)<.04)continue;const ne=ah(j),Pe=ah(B),oe=ne.x,ye=ne.z,be=Pe.x,Ue=Pe.z,Se=gg(ne,oh,Pe,oh,!1);Se>0&&(j.x+=ne.x-oe,j.z+=ne.z-ye,B.x+=Pe.x-be,B.z+=Pe.z-Ue,j.vx=ne.vx,j.vz=ne.vz,B.vx=Pe.vx,B.vz=Pe.vz,Se>.32?(x-L>.032&&(L=x,y.push({t:Et(x),kind:"clack",power:Et(bt(Se/4,.18,1)),x:Et((j.x+B.x)/2),z:Et((j.z+B.z)/2)})),j.st===0&&b(j,j.vx,j.vz,x,Se),B.st===0&&b(B,B.vx,B.vz,x,Se)):(j.wob=Math.max(j.wob,.55),B.wob=Math.max(B.wob,.55)))}for(const O of p){if(O.out)continue;O.st===1&&(O.tilt+=(2.7+O.tilt*9.5)*xn,O.vx+=O.fx*.95*xn,O.vz+=O.fz*.95*xn,O.tilt>=Math.PI/2&&(O.tilt=Math.PI/2,O.st=2,y.push({t:Et(x),kind:"thud",power:.75,x:Et(O.x+O.fx*.35),z:Et(O.z+O.fz*.35),pinIndex:O.i})));const Q=Math.hypot(O.vx,O.vz),j=O.st===0?2.9:2.1;if(Q>0){const oe=Math.max(0,Q-j*xn);O.vx*=oe/Q,O.vz*=oe/Q}O.x+=O.vx*xn,O.z+=O.vz*xn;const B=O.z>Hn+.12,ne=!B&&Math.abs(O.x)>Zn+.02,Pe=B?-1.2:ne&&O.st===2?-.1:0;if(ne&&O.st===2){const oe=O.fz>=0?1:-1,ye=Math.min(1,9*xn);O.fx+=(0-O.fx)*ye,O.fz+=(oe-O.fz)*ye;const be=Math.hypot(O.fx,O.fz)||1;O.fx/=be,O.fz/=be,O.x+=(Math.sign(O.x)*nu-O.x)*ye}(O.y>Pe||O.vy>0)&&(O.vy-=9.8*xn,O.y+=O.vy*xn,O.y<=Pe&&(O.y=Pe,Math.abs(O.vy)>.65?O.vy*=-.26:O.vy=0)),Math.abs(O.vyaw)>.05&&(O.yaw+=O.vyaw*xn,O.vyaw*=O.st===2?.96:.99),O.wob>0&&(O.wob=Math.max(0,O.wob-xn*1.2)),Math.abs(O.x)>Zn+.04&&(O.st===0&&b(O,Math.sign(O.x),.3,x),Math.abs(O.x)>wi&&(O.x=Math.sign(O.x)*wi,O.vx=0)),O.z>Hn+.15&&(O.st===0&&b(O,O.vx,1,x),O.z>Hn+.6&&(O.out=!0)),O.z<kn-2.5&&(O.z=kn-2.5,O.vz=0)}A%u===0&&N();const q=p.every(O=>O.out||O.st!==1&&Math.hypot(O.vx,O.vz)<.045);if(w.gone&&q&&x>.9){if(U+=xn,U>=.35){A%u!==0&&N();break}}else U=0}const D=PS(p),G=S_(D),V=Math.max(0,m-G),k=G===0,H=m===10;let ee="normal";k&&H?ee="strike":k?ee=o?"split_spare":"spare":V===0&&(ee=w.gut?"gutter":"miss");const he=!k&&M_(D);return{playerIndex:t,input:a,seed:i,dt:h,duration:Et(x),ballFrames:E,pinFrames:M,events:y,knocked:V,standingAfterMask:D,resultKind:ee,leftSplit:he,strikeImpactTime:ee==="strike"?T:null}}const IS={easy:{tries:1,xErr:.16,angErr:.05,powErr:1.6},normal:{tries:4,xErr:.075,angErr:.021,powErr:.9},pro:{tries:22,xErr:.012,angErr:.0035,powErr:.25}};function NS(s,e,t,i){const o=IS[e],a=[];for(let d=0;d<10;d++)(s&1<<d)!==0&&a.push(Qa[d]);const l=a.length===10||a.length===0,u=()=>{let d;l?d=(t()<.5?1:-1)*(.04+t()*.12):d=a[Math.floor(t()*a.length)].x+(t()-.5)*.24;const p=bt(d*.6+(t()-.5)*.5,-.4,.4),m=bt(Math.atan2(d-p,kn),-.14,.14);return{x:p,ang:m,power:7.6+t()*2.6,spin:0,ball:i}};let h=u();if(o.tries>1){let d=-1;for(let p=0;p<o.tries;p++){const m=u();let v=0;for(let _=0;_<2;_++)v+=C_(m,s,0,1+Math.floor(t()*1e9)).knocked;v>d&&(d=v,h=m)}}return ip({x:bt(h.x+(t()-.5)*2*o.xErr,-.4,.4),ang:bt(h.ang+(t()-.5)*2*o.angErr,-.16,.16),power:h.power+(t()-.5)*2*o.powErr,spin:(t()-.5)*(e==="easy"?.3:.06),ball:i})}const DS=.36;function yo(s){var t;if(s.resultKind!=="strike"&&s.resultKind!=="split_spare")return null;const e=(t=s.events.find(i=>i.kind==="clack"))==null?void 0:t.t;return e==null?null:{from:Math.max(0,e-.3),to:Math.min(s.duration,e+.72)}}const vg={voice_bo:"./assets/skidespraeller.mp3",voice_vanessa:"./assets/skidespraeller_vanessa.mp3",hit:"./assets/kegle_hit.mp3",bell:"./assets/koklokke.mp3"},_g=["voice_bo","voice_vanessa","hit","bell"],P_="skidespraeller_audio_v3",US="./assets/baggrundsmusik.mp3";function FS(){try{const s=localStorage.getItem(P_);if(s){const e=JSON.parse(s);return{sfxOn:e.sfxOn!==!1,musicOn:e.musicOn!==!1,musicVol:typeof e.musicVol=="number"?ks(e.musicVol,0,1):.5}}}catch{}return{sfxOn:!0,musicOn:!0,musicVol:.5}}function hc(s){try{localStorage.setItem(P_,JSON.stringify(s))}catch{}}function ks(s,e,t){return Math.max(e,Math.min(t,s))}function lh(s){try{s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}const is=s=>440*Math.pow(2,(s-69)/12);class kS{constructor(){xe(this,"ac",null);xe(this,"master",null);xe(this,"sfxBus",null);xe(this,"noiseBuf",null);xe(this,"rumbleNode",null);xe(this,"buffers",{});xe(this,"bufferLoading",{});xe(this,"pendingVoice",null);xe(this,"pendingVoiceAt",0);xe(this,"clipPool",{voice_bo:[],voice_vanessa:[],hit:[],bell:[]});xe(this,"clipUnlocked",{voice_bo:!1,voice_vanessa:!1,hit:!1,bell:!1});xe(this,"clipUnlocking",{voice_bo:!1,voice_vanessa:!1,hit:!1,bell:!1});xe(this,"prefs",FS());xe(this,"lastClack",0);xe(this,"bellNext",0);xe(this,"voiceToggle",0);xe(this,"musicEl",null);xe(this,"musicGain",null);xe(this,"duckGain",null)}get sfxEnabled(){return this.prefs.sfxOn}get musicEnabled(){return this.prefs.musicOn}get musicVolume(){return this.prefs.musicVol}musicLevel(){return this.prefs.musicVol*this.prefs.musicVol*1.1}startMusic(){if(!(!this.prefs.musicOn||!this.ac||!this.master||document.hidden)){if(!this.musicEl)try{const e=document.createElement("audio");e.src=US,e.loop=!0,e.preload="auto",e.setAttribute("playsinline","");const t=this.ac.createMediaElementSource(e);this.musicGain=this.ac.createGain(),this.musicGain.gain.value=0,this.duckGain=this.ac.createGain(),t.connect(this.musicGain),this.musicGain.connect(this.duckGain),this.duckGain.connect(this.ac.destination),this.musicEl=e,document.addEventListener("visibilitychange",()=>{var i;document.hidden?(i=this.musicEl)==null||i.pause():this.startMusic()})}catch{return}this.musicEl.paused&&(lh(this.musicEl.play()),this.fadeMusic(this.musicLevel(),.5))}}fadeMusic(e,t){if(!this.ac||!this.musicGain)return;const i=this.ac.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setTargetAtTime(e,i,t)}duckMusic(e,t=.3){if(!this.ac||!this.duckGain)return;const i=this.ac.currentTime,o=this.duckGain.gain;o.cancelScheduledValues(i),o.setTargetAtTime(t,i,.06),o.setTargetAtTime(1,i+e,.45)}setMusicEnabled(e){var t;this.prefs.musicOn=e,hc(this.prefs),e?(this.ensureContext(),this.startMusic()):((t=this.musicEl)==null||t.pause(),this.musicGain&&this.ac&&(this.musicGain.gain.cancelScheduledValues(this.ac.currentTime),this.musicGain.gain.value=0))}setMusicVolume(e){this.prefs.musicVol=ks(e,0,1),hc(this.prefs),this.fadeMusic(this.musicLevel(),.05)}ensureContext(){if(!this.ac)try{const e=window,t=e.AudioContext||e.webkitAudioContext;if(!t)return null;this.ac=new t;const i=this.ac.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=10,i.ratio.value=4,this.master=this.ac.createGain(),this.master.gain.value=1,this.sfxBus=this.ac.createGain(),this.sfxBus.gain.value=this.prefs.sfxOn?1.1:0,this.sfxBus.connect(this.master),this.master.connect(i),i.connect(this.ac.destination)}catch{this.ac=null}return this.ac&&this.ac.state!=="running"&&lh(this.ac.resume()),this.ac}loadBuffer(e){!this.ac||this.buffers[e]||this.bufferLoading[e]||(this.bufferLoading[e]=!0,fetch(vg[e]).then(t=>t.arrayBuffer()).then(t=>this.ac?this.ac.decodeAudioData(t):(this.bufferLoading[e]=!1,null)).then(t=>{this.bufferLoading[e]=!1,t&&(this.buffers[e]=t,this.pendingVoice===e&&performance.now()-this.pendingVoiceAt<3e3&&(this.pendingVoice=null,this.playBuffer(e,1.3)))}).catch(()=>{this.bufferLoading[e]=!1}))}playBuffer(e,t=1){if(!this.prefs.sfxOn||!this.ac||!this.sfxBus)return!1;const i=this.buffers[e];if(!i)return!1;try{const o=this.ac.createBufferSource();o.buffer=i;const a=this.ac.createGain();return a.gain.value=t,o.connect(a),a.connect(this.sfxBus),o.start(0),!0}catch{return!1}}makeClipEl(e){try{const t=document.createElement("audio");return t.preload="auto",t.setAttribute("playsinline",""),t.playsInline=!0,t.src=vg[e],t.load(),t}catch{return null}}poolFor(e){const t=this.clipPool[e];if(!t.length){const i=this.makeClipEl(e);i&&t.push(i)}return t}unlock(){try{const t=navigator;t.audioSession&&(t.audioSession.type="playback")}catch{}const e=this.ensureContext();if(e){try{const t=e.createBuffer(1,1,22050),i=e.createBufferSource();i.buffer=t,i.connect(e.destination),i.start(0)}catch{}for(const t of _g)this.loadBuffer(t);this.startMusic()}["voice_bo","voice_vanessa"].forEach(t=>{if(this.clipUnlocked[t]||this.clipUnlocking[t])return;const i=this.poolFor(t);if(!i.length)return;this.clipUnlocking[t]=!0;const o=i[0],a=l=>{if(l&&o.volume===0)try{o.pause(),o.currentTime=0}catch{}o.volume===0&&(o.volume=1),this.clipUnlocking[t]=!1,l&&(this.clipUnlocked[t]=!0)};try{o.muted=!1,o.volume=0;const l=o.play();l&&typeof l.then=="function"?l.then(()=>a(!0),()=>a(!1)):a(!0)}catch{a(!1)}})}setSfxEnabled(e){if(this.prefs.sfxOn=e,hc(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=e?1.1:0),!e){this.rumbleStop(),this.pendingVoice=null;for(const t of _g)this.clipPool[t].forEach(i=>{try{i.pause()}catch{}})}}playClip(e,t=1){if(!this.prefs.sfxOn)return!1;if(this.playBuffer(e,t))return!0;const i=this.poolFor(e);if(!i.length)return!1;const o=i[0];try{return o.currentTime=0,o.muted=!1,o.volume=ks(t,0,1),lh(o.play()),!0}catch{return!1}}playSkide(e="auto"){if(!this.prefs.sfxOn)return;let t;e==="bo"?t="voice_bo":e==="vanessa"?t="voice_vanessa":(t=this.voiceToggle%2===0?"voice_vanessa":"voice_bo",this.voiceToggle++),this.duckMusic(1.6),!this.playBuffer(t,1.35)&&(this.pendingVoice=t,this.pendingVoiceAt=performance.now(),this.ensureContext(),this.loadBuffer(t),this.playClip(t,1))}testSound(){this.prefs.sfxOn=!0,hc(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=1.1),this.unlock(),this.playSkide("vanessa"),window.setTimeout(()=>this.playBell(.42),1050)}getNoise(){const e=this.ac;if(!this.noiseBuf){this.noiseBuf=e.createBuffer(1,e.sampleRate,e.sampleRate);const t=this.noiseBuf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}return this.noiseBuf}tone(e,t,i={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const o=this.ac.currentTime+(i.delay??0),a=this.ac.createOscillator(),l=this.ac.createGain();a.type=i.type??"sine",a.frequency.setValueAtTime(e,o),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i.vol??.22,o+(i.attack??.012)),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(this.sfxBus),a.start(o),a.stop(o+t+.05)}catch{}}noise(e,t={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const i=this.ac.currentTime+(t.delay??0),o=this.ac.createBufferSource(),a=this.ac.createBiquadFilter(),l=this.ac.createGain();o.buffer=this.getNoise(),o.loop=!0,a.type=t.type??"lowpass",a.Q.value=t.q??1,a.frequency.setValueAtTime(t.f??1200,i),t.to&&a.frequency.exponentialRampToValueAtTime(t.to,i+e),t.attack?(l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(t.vol??.28,i+t.attack)):l.gain.setValueAtTime(t.vol??.28,i),l.gain.exponentialRampToValueAtTime(1e-4,i+e),o.connect(a),a.connect(l),l.connect(this.sfxBus),o.start(i),o.stop(i+e+.05)}catch{}}cowbell(e=.28,t=.45,i=0,o=1){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const a=this.ac.currentTime+i,l=this.ac.createBiquadFilter(),u=this.ac.createGain();l.type="bandpass",l.frequency.value=2100*o,l.Q.value=.9,u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(e,a+.003),u.gain.exponentialRampToValueAtTime(e*.32,a+.06),u.gain.exponentialRampToValueAtTime(1e-4,a+t),[562,845].forEach(p=>{const m=this.ac.createOscillator();m.type="square",m.frequency.value=p*o,m.connect(l),m.start(a),m.stop(a+t+.05)});const h=this.ac.createOscillator(),d=this.ac.createGain();h.type="triangle",h.frequency.value=562*o,d.gain.value=.32,h.connect(d),d.connect(u),h.start(a),h.stop(a+t+.05),l.connect(u),u.connect(this.sfxBus),this.noise(.025,{type:"highpass",f:4e3,vol:e*.45,delay:i})}catch{}}playBell(e=.32){if(!this.prefs.sfxOn)return;if(!this.ac){this.playClip("bell",ks(e*2.1,.3,1));return}const t=this.ac.currentTime;this.bellNext=Math.max(this.bellNext,t);const i=this.bellNext-t;i>1.2||(this.cowbell(e,.48,i,.96+Math.random()*.08),this.playBuffer("bell",ks(e*1.9,.3,1)),this.bellNext+=.1)}wood(e,t,i=.12,o=0){[1,1.9,3.1].forEach((a,l)=>this.tone(e*.28*a,i/(1+l*.8),{type:"triangle",vol:t*1.3/(1+l),delay:o,attack:.001}))}click(){this.tone(900,.055,{type:"square",vol:.06})}whoosh(e){this.noise(.42,{type:"bandpass",f:380,to:2200,vol:.18+e*.1,q:1.4}),this.tone(210,.28,{type:"sine",to:90,vol:.12})}clack(e){if(!this.prefs.sfxOn||(this.playBuffer("hit",ks(e,.35,1)),!this.ac))return;const t=this.ac.currentTime;if(t-this.lastClack<.032)return;this.lastClack=t;const i=ks(e,.18,1);this.noise(.065,{type:"highpass",f:3e3,vol:.28*i}),this.wood(1700+Math.random()*1400,.2*i,.12),this.tone(300+Math.random()*100,.1,{type:"sine",to:140,vol:.16*i})}thud(){this.prefs.sfxOn&&(this.playBuffer("hit",.65),this.noise(.11,{type:"bandpass",f:2400,vol:.16,q:1.5}),this.wood(1100+Math.random()*600,.11,.11),this.tone(120,.11,{type:"sine",to:60,vol:.14}))}clink(e=.6){const t=1900+Math.random()*900;this.wood(t,.13*e),this.wood(t*1.13,.08*e,.1,.032),this.noise(.035,{type:"highpass",f:5e3,vol:.1*e})}boing(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(560,t+.08),i.frequency.exponentialRampToValueAtTime(240,t+.16),i.frequency.exponentialRampToValueAtTime(490,t+.24),i.frequency.exponentialRampToValueAtTime(300,t+.36);const a=e.createOscillator(),l=e.createGain();a.frequency.value=26,l.gain.value=34,a.connect(l),l.connect(i.frequency),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.42,t+.015),o.gain.exponentialRampToValueAtTime(1e-4,t+.39),i.connect(o),o.connect(this.sfxBus),i.start(t),a.start(t),i.stop(t+.42),a.stop(t+.42)}catch{}}slideWhistleDown(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(1350,t),i.frequency.exponentialRampToValueAtTime(230,t+.62),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(1e-4,t+.66),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.68),this.noise(.5,{type:"bandpass",f:1800,to:500,vol:.05,q:4})}catch{}}slideWhistleUp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(320,t),i.frequency.exponentialRampToValueAtTime(1450,t+.26),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.22,t+.03),o.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.32)}catch{}}honk(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.17].forEach(t=>{try{const i=e.currentTime+t,o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1080,o.Q.value=2.4;const a=e.createGain();a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.36,i+.012),a.gain.exponentialRampToValueAtTime(1e-4,i+.13),[330,415].forEach(l=>{const u=e.createOscillator();u.type="sawtooth",u.frequency.setValueAtTime(l,i),u.frequency.linearRampToValueAtTime(l*.94,i+.12),u.connect(o),u.start(i),u.stop(i+.15)}),o.connect(a),a.connect(this.sfxBus)}catch{}})}fartPffft(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createOscillator(),a=e.createGain(),l=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(76,t),i.frequency.exponentialRampToValueAtTime(42,t+.42),o.type="sine",o.frequency.setValueAtTime(28,t),o.frequency.linearRampToValueAtTime(17,t+.42),a.gain.value=.2,l.type="lowpass",l.frequency.setValueAtTime(340,t),l.frequency.linearRampToValueAtTime(160,t+.42),u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.42,t+.025),u.gain.exponentialRampToValueAtTime(1e-4,t+.44),o.connect(a),a.connect(u.gain),i.connect(l),l.connect(u),u.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.46),o.stop(t+.46),this.noise(.36,{type:"bandpass",f:560,to:210,vol:.16,q:1.6})}catch{}}partyHorn(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(750,t),i.frequency.exponentialRampToValueAtTime(1600,t+.25),i.Q.value=1.8;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.3,t+.03),o.gain.setValueAtTime(.26,t+.34),o.gain.exponentialRampToValueAtTime(1e-4,t+.56),["sawtooth","square"].forEach((a,l)=>{const u=e.createOscillator();u.type=a,u.frequency.setValueAtTime(260+l*8,t),u.frequency.exponentialRampToValueAtTime(520+l*12,t+.2),u.connect(i),u.start(t),u.stop(t+.58)}),i.connect(o),o.connect(this.sfxBus),[76,79,84,88].forEach((a,l)=>this.tone(is(a),.2,{type:"triangle",vol:.11,delay:.18+l*.05}))}catch{}}bunnyHop(){this.prefs.sfxOn&&(this.tone(380,.11,{type:"sine",to:880,vol:.22,delay:0}),this.tone(520,.12,{type:"sine",to:1120,vol:.2,delay:.1}))}burp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createOscillator(),a=e.createGain(),l=e.createBiquadFilter(),u=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(98,t),i.frequency.exponentialRampToValueAtTime(52,t+.52),o.type="sine",o.frequency.value=18,a.gain.value=16,l.type="bandpass",l.frequency.setValueAtTime(420,t),l.frequency.exponentialRampToValueAtTime(760,t+.16),l.frequency.exponentialRampToValueAtTime(260,t+.52),l.Q.value=2.6,u.gain.setValueAtTime(.001,t),u.gain.exponentialRampToValueAtTime(.45,t+.05),u.gain.exponentialRampToValueAtTime(.32,t+.34),u.gain.exponentialRampToValueAtTime(1e-4,t+.56),o.connect(a),a.connect(i.frequency),i.connect(l),l.connect(u),u.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.58),o.stop(t+.58)}catch{}}duckQuack(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.19,.37].forEach((t,i)=>{try{const o=e.currentTime+t,a=e.createOscillator(),l=e.createBiquadFilter(),u=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(260+i*14,o),a.frequency.linearRampToValueAtTime(220,o+.13),l.type="bandpass",l.frequency.setValueAtTime(920,o),l.frequency.exponentialRampToValueAtTime(1650,o+.05),l.frequency.exponentialRampToValueAtTime(720,o+.13),l.Q.value=3.2,u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(.4,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+.15),a.connect(l),l.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+.16)}catch{}})}mooCow(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createBiquadFilter(),a=e.createBiquadFilter(),l=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(138,t),i.frequency.linearRampToValueAtTime(178,t+.25),i.frequency.linearRampToValueAtTime(155,t+.62),i.frequency.linearRampToValueAtTime(118,t+.92),o.type="bandpass",o.frequency.setValueAtTime(480,t),o.frequency.linearRampToValueAtTime(600,t+.35),o.frequency.linearRampToValueAtTime(380,t+.92),o.Q.value=3,a.type="bandpass",a.frequency.value=1080,a.Q.value=4,l.gain.setValueAtTime(.001,t),l.gain.exponentialRampToValueAtTime(.38,t+.12),l.gain.setValueAtTime(.34,t+.65),l.gain.exponentialRampToValueAtTime(1e-4,t+.96),i.connect(o),i.connect(a),o.connect(l),a.connect(l),l.connect(this.sfxBus),i.start(t),i.stop(t+1)}catch{}}squeakyToy(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.18].forEach((t,i)=>{try{const o=e.currentTime+t,a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.setValueAtTime(1450+i*140,o),a.frequency.exponentialRampToValueAtTime(2450,o+.05),a.frequency.exponentialRampToValueAtTime(1180,o+.13),l.gain.setValueAtTime(.001,o),l.gain.exponentialRampToValueAtTime(.26,o+.015),l.gain.exponentialRampToValueAtTime(1e-4,o+.15),a.connect(l),l.connect(this.sfxBus),a.start(o),a.stop(o+.16)}catch{}})}sadTrombone(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{m:58,t:0,d:.34,sag:-.6},{m:57,t:.36,d:.34,sag:-.6},{m:56,t:.72,d:.34,sag:-.6},{m:55,t:1.08,d:.85,sag:-1.8}];for(const i of t)try{const o=e.currentTime+i.t,a=e.createOscillator(),l=e.createBiquadFilter(),u=e.createGain(),h=is(i.m);a.type="sawtooth",a.frequency.setValueAtTime(h,o),a.frequency.exponentialRampToValueAtTime(h*Math.pow(2,i.sag/12),o+i.d),l.type="lowpass",l.frequency.setValueAtTime(950,o),l.frequency.exponentialRampToValueAtTime(420,o+i.d),u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(.22,o+.03),u.gain.setValueAtTime(.18,o+i.d*.7),u.gain.exponentialRampToValueAtTime(1e-4,o+i.d),a.connect(l),l.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+i.d+.04)}catch{}}giggle(){this.prefs.sfxOn&&[520,620,560,720,860].forEach((e,t)=>{this.tone(e,.09,{type:"sine",to:e*1.32,vol:.19,delay:t*.095})})}woohoo(){this.prefs.sfxOn&&(this.tone(340,.2,{type:"triangle",to:620,vol:.22,delay:0}),this.tone(520,.34,{type:"sine",to:980,vol:.24,delay:.16}),this.tone(680,.28,{type:"triangle",to:1120,vol:.1,delay:.18}))}popPlop(){this.prefs.sfxOn&&(this.tone(240,.09,{type:"sine",to:760,vol:.32,attack:.004}),this.noise(.03,{type:"highpass",f:2600,vol:.15}))}laserZap(){this.prefs.sfxOn&&(this.tone(1380,.22,{type:"sawtooth",to:185,vol:.13,attack:.005}),this.tone(1520,.18,{type:"sine",to:260,vol:.18,attack:.004}))}cartoonSlip(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1420,t+.12),i.frequency.exponentialRampToValueAtTime(260,t+.48),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.28,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+.5),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.52)}catch{}}frogRibbit(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.22].forEach(t=>{try{const i=e.currentTime+t,o=e.createOscillator(),a=e.createOscillator(),l=e.createGain(),u=e.createBiquadFilter(),h=e.createGain();o.type="sawtooth",o.frequency.setValueAtTime(210,i),o.frequency.exponentialRampToValueAtTime(440,i+.07),o.frequency.exponentialRampToValueAtTime(175,i+.16),a.frequency.value=32,l.gain.value=28,u.type="bandpass",u.frequency.value=680,u.Q.value=2.6,h.gain.setValueAtTime(.001,i),h.gain.exponentialRampToValueAtTime(.32,i+.018),h.gain.exponentialRampToValueAtTime(1e-4,i+.17),a.connect(l),l.connect(o.frequency),o.connect(u),u.connect(h),h.connect(this.sfxBus),o.start(i),a.start(i),o.stop(i+.19),a.stop(i+.19)}catch{}})}baDumTss(){this.prefs.sfxOn&&(this.tone(185,.14,{type:"triangle",to:90,vol:.34,delay:0,attack:.004}),this.tone(140,.18,{type:"triangle",to:65,vol:.36,delay:.17,attack:.004}),this.noise(.06,{type:"highpass",f:1800,vol:.16,delay:.17}),this.noise(.38,{type:"highpass",f:4200,vol:.22,delay:.34}))}playThrowFlair(e,t){this.prefs.sfxOn&&(e>=10.2?this.slideWhistleUp():Math.abs(t)>=.45?this.laserZap():e<=5.5&&(Math.random()<.5?this.squeakyToy():this.frogRibbit()))}playPinBonus(e){if(!this.prefs.sfxOn||Math.random()>.36)return;const t=e?[()=>this.giggle(),()=>this.squeakyToy(),()=>this.popPlop(),()=>this.duckQuack(),()=>this.mooCow()]:[()=>this.popPlop(),()=>this.squeakyToy(),()=>this.duckQuack(),()=>this.mooCow(),()=>this.frogRibbit()];t[Math.floor(Math.random()*t.length)]()}playBumperBounce(){if(!this.prefs.sfxOn)return;const e=Math.random();e<.65?this.boing():e<.85?this.squeakyToy():this.popPlop()}playRollOutcomeFlair(e,t,i,o){if(this.prefs.sfxOn){if(i){Math.random()<.5?this.baDumTss():this.honk();return}if(e==="spare"||e==="split_spare"){window.setTimeout(()=>this.woohoo(),320);return}if(e==="normal"&&t>=7){o&&Math.random()<.5?this.giggle():this.woohoo();return}if(e==="normal"&&t>=1&&t<=3){const a=[()=>this.baDumTss(),()=>this.duckQuack(),()=>this.frogRibbit(),()=>this.burp(),()=>this.honk(),()=>this.squeakyToy()];a[Math.floor(Math.random()*a.length)]()}}}taDa(){this.prefs.sfxOn&&([60,64,67].forEach(e=>this.tone(is(e),.22,{type:"triangle",vol:.14,delay:0})),[67,71,74,79].forEach(e=>this.tone(is(e),.85,{type:"triangle",vol:.16,delay:.18})),this.partyHorn())}gutter(){this.noise(.35,{type:"lowpass",f:400,to:120,vol:.35}),this.tone(140,.3,{type:"square",to:70,vol:.06}),Math.random()<.5?this.slideWhistleDown():this.cartoonSlip();const e=Math.random();e<.16?window.setTimeout(()=>this.fartPffft(),380):e<.28?window.setTimeout(()=>this.duckQuack(),380):e<.4?window.setTimeout(()=>this.burp(),380):e<.5?window.setTimeout(()=>this.honk(),380):e<.6?window.setTimeout(()=>this.frogRibbit(),380):e<.7&&window.setTimeout(()=>this.mooCow(),380)}sad(){Math.random()<.65?this.sadTrombone():this.baDumTss()}crowdCheer(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!e||!this.sfxBus)return;const t=[{f0:560,f1:1580,q:1.4,vol:.2},{f0:1050,f1:2350,q:1.8,vol:.14}];for(const i of t)try{const o=e.currentTime,a=e.createBufferSource();a.buffer=this.getNoise(),a.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.Q.value=i.q,l.frequency.setValueAtTime(i.f0,o),l.frequency.exponentialRampToValueAtTime(i.f1,o+.45),l.frequency.exponentialRampToValueAtTime(i.f0*1.25,o+1.5);const u=e.createGain();u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(i.vol,o+.22),u.gain.setValueAtTime(i.vol*.85,o+.82),u.gain.exponentialRampToValueAtTime(1e-4,o+1.58),a.connect(l),l.connect(u),u.connect(this.sfxBus),a.start(o),a.stop(o+1.62)}catch{}}balloonPops(){this.prefs.sfxOn&&[.14,.34,.56].forEach((e,t)=>{this.tone(580+t*65,.08,{type:"sine",to:120,vol:.28,delay:e,attack:.002}),this.noise(.045,{type:"highpass",f:2200,vol:.18,delay:e})})}spare(){this.cowbell(.32,.3,0),this.cowbell(.36,1.1,.16),this.partyHorn(),[67,72,76,79].forEach((e,t)=>this.tone(is(e),.28,{type:"triangle",vol:.13,delay:t*.08}))}strike(e=1){this.duckMusic(3);const t=Math.min(4,Math.max(0,(e-1)*2));this.crowdCheer(),this.balloonPops(),[0,.11,.22,.33].forEach(o=>this.cowbell(.32,.3,o)),this.cowbell(.42,1.9,.46),window.setTimeout(()=>this.partyHorn(),280);const i=this.ac;if(i&&this.sfxBus&&this.prefs.sfxOn){const o=[{m:60+t,t:0,d:.16},{m:64+t,t:.11,d:.16},{m:67+t,t:.22,d:.18},{m:72+t,t:.36,d:.95},{m:76+t,t:.36,d:.95},{m:79+t,t:.36,d:.95}];for(const a of o)try{const l=i.currentTime+a.t,u=i.createOscillator(),h=i.createBiquadFilter(),d=i.createGain();u.type="sawtooth",u.frequency.setValueAtTime(is(a.m),l),h.type="lowpass",h.frequency.setValueAtTime(2200,l),h.frequency.exponentialRampToValueAtTime(900,l+a.d),d.gain.setValueAtTime(.001,l),d.gain.exponentialRampToValueAtTime(.11,l+.02),d.gain.exponentialRampToValueAtTime(1e-4,l+a.d),u.connect(h),h.connect(d),d.connect(this.sfxBus),u.start(l),u.stop(l+a.d+.05)}catch{}}[76,79,83,84,88].forEach((o,a)=>{this.tone(is(o+t),.42,{type:"sine",vol:.13,delay:.38+a*.075})})}sweep(){this.noise(.85,{type:"bandpass",f:300,to:900,vol:.18,q:1,attack:.18})}over(){this.taDa(),[60,64,67,72,67,72,76,79].forEach((e,t)=>this.tone(is(e),.3,{type:"triangle",vol:.12,delay:t*.12}))}rumbleStart(){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn||this.rumbleNode))try{const e=this.ac.createBufferSource(),t=this.ac.createBiquadFilter(),i=this.ac.createGain();e.buffer=this.getNoise(),e.loop=!0,t.type="lowpass",t.frequency.value=160,t.Q.value=2,i.gain.value=1e-4,e.connect(t),t.connect(i),i.connect(this.sfxBus),e.start(),this.rumbleNode={s:e,g:i,fl:t}}catch{}}rumbleSet(e){if(this.rumbleNode&&this.ac)try{this.rumbleNode.g.gain.setTargetAtTime(e*.5,this.ac.currentTime,.05),this.rumbleNode.fl.frequency.setTargetAtTime(120+e*140,this.ac.currentTime,.1)}catch{}}rumbleStop(){if(this.rumbleNode){try{this.ac&&this.rumbleNode.g.gain.setTargetAtTime(1e-4,this.ac.currentTime,.08);const e=this.rumbleNode.s;window.setTimeout(()=>{try{e.stop()}catch{}},360)}catch{}this.rumbleNode=null}}}const ze=new kS;function ch({label:s,value:e}){return re.jsxs("div",{className:"ball-stat",children:[re.jsx("span",{children:s}),re.jsx("span",{className:"ball-bar","aria-label":`${e} af 5`,children:re.jsx("i",{style:{width:`${e*20}%`}})})]})}function OS({value:s,onPick:e}){const[t,i]=Wt.useState(!1);return re.jsxs(re.Fragment,{children:[re.jsxs("button",{type:"button",className:"ball-btn",onClick:()=>i(!0),"aria-label":"Skift kugle",children:[re.jsx("img",{src:`./assets/balls/${s}.png`,alt:""}),re.jsx("span",{children:rl[s].label})]}),t&&re.jsx("div",{className:"overlay-backdrop sheet",onClick:()=>i(!1),children:re.jsxs("div",{className:"pub-card ball-sheet",onClick:o=>o.stopPropagation(),children:[re.jsx("h2",{children:"Vælg kugle"}),re.jsx("div",{className:"ball-list",children:E_.map(o=>re.jsxs("button",{type:"button",className:`ball-card ${o.id===s?"on":""}`,onClick:()=>{e(o.id),i(!1)},children:[re.jsx("img",{src:`./assets/balls/${o.id}.png`,alt:""}),re.jsxs("div",{className:"ball-info",children:[re.jsx("b",{children:o.label}),re.jsx("small",{children:o.tagline})]}),re.jsxs("div",{className:"ball-stats",children:[re.jsx(ch,{label:"Tyngde",value:o.stats.power}),re.jsx(ch,{label:"Skru",value:o.stats.hook}),re.jsx(ch,{label:"Fart",value:o.stats.speed})]})]},o.id))})]})})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rp="188",BS=0,xg=1,zS=2,Wa=1,VS=2,Ga=3,zs=0,oi=1,Qi=2,Os=0,Xa=1,iu=2,yg=3,Sg=4,GS=5,Fo=100,HS=101,WS=102,XS=103,qS=104,YS=200,$S=201,jS=202,KS=203,L_=204,I_=205,QS=206,ZS=207,JS=208,e1=209,t1=210,n1=211,i1=212,r1=213,s1=214,hd=0,dd=1,pd=2,Za=3,md=4,gd=5,vd=6,_d=7,sp=0,o1=1,a1=2,Dr=0,op=1,ap=2,lp=3,cp=4,up=5,fp=6,_u=7,N_=300,hs=301,Vs=302,Yc=303,$c=304,ds=1e3,Ir=1001,xd=1002,hn=1003,uh=1004,Mg=1005,mi=1006,l1=1007,Bo=1008,Ti=1009,D_=1010,U_=1011,Ja=1012,hp=1013,mr=1014,ki=1015,ai=1016,dp=1017,pp=1018,zo=1020,F_=35902,k_=35899,O_=1021,B_=1022,pr=1023,Or=1026,Lr=1027,mp=1028,gp=1029,Gs=1030,vp=1031,_p=1033,jc=33776,Kc=33777,Qc=33778,Zc=33779,yd=35840,Sd=35841,Md=35842,wd=35843,Ed=36196,Td=37492,bd=37496,Ad=37488,Rd=37489,ru=37490,Cd=37491,Pd=37808,Ld=37809,Id=37810,Nd=37811,Dd=37812,Ud=37813,Fd=37814,kd=37815,Od=37816,Bd=37817,zd=37818,Vd=37819,Gd=37820,Hd=37821,Wd=36492,Xd=36494,qd=36495,Yd=36283,$d=36284,su=36285,jd=36286,c1=3200,ou=0,u1=1,cs="",An="srgb",au="srgb-linear",lu="linear",zt="srgb",fh=7680,f1=519,h1=512,d1=513,p1=514,z_=515,m1=516,g1=517,V_=518,G_=519,v1=35044,wg="300 es",Zi=2e3,el=2001;function _1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cu(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function x1(){const s=cu("canvas");return s.style.display="block",s}const Eg={};function Tg(...s){const e="THREE."+s.shift();console.log(e,...s)}function H_(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function dt(...s){s=H_(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ut(...s){s=H_(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nr(...s){const e=s.join(" ");e in Eg||(Eg[e]=!0,dt(...s))}function y1(s,e,t){return new Promise(function(i,o){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const S1={[hd]:hd,[pd]:vd,[md]:md,[Za]:gd,[dd]:dd,[vd]:pd,[_d]:_d,[gd]:Za};class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bg=1234567;const qa=Math.PI/180,Vo=180/Math.PI;function Yo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[s&255]+Kn[s>>8&255]+Kn[s>>16&255]+Kn[s>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function St(s,e,t){return Math.max(e,Math.min(t,s))}function xp(s,e){return(s%e+e)%e}function M1(s,e,t,i,o){return i+(s-e)*(o-i)/(t-e)}function w1(s,e,t){return s!==e?(t-s)/(e-s):0}function Ya(s,e,t){return(1-t)*s+t*e}function E1(s,e,t,i){return Ya(s,e,1-Math.exp(-t*i))}function T1(s,e=1){return e-Math.abs(xp(s,e*2)-e)}function b1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function A1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function R1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function C1(s,e){return s+Math.random()*(e-s)}function P1(s){return s*(.5-Math.random())}function L1(s){s!==void 0&&(bg=s);let e=bg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I1(s){return s*qa}function N1(s){return s*Vo}function D1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function U1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function uu(s){return Math.pow(2,Math.floor(Math.log2(s)))}function F1(s,e,t,i,o){const a=Math.cos,l=Math.sin,u=a(t/2),h=l(t/2),d=a((e+i)/2),p=l((e+i)/2),m=a((e-i)/2),v=l((e-i)/2),_=a((i-e)/2),w=l((i-e)/2);switch(o){case"XYX":s.set(u*p,h*m,h*v,u*d);break;case"YZY":s.set(h*v,u*p,h*m,u*d);break;case"ZXZ":s.set(h*m,h*v,u*p,u*d);break;case"XZX":s.set(u*p,h*w,h*_,u*d);break;case"YXY":s.set(h*_,u*p,h*w,u*d);break;case"ZYZ":s.set(h*w,h*_,u*p,u*d);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function yp(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W_(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=yp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function X_(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=yp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const hh={DEG2RAD:qa,RAD2DEG:Vo,generateUUID:Yo,clamp:St,euclideanModulo:xp,mapLinear:M1,inverseLerp:w1,lerp:Ya,damp:E1,pingpong:T1,smoothstep:b1,smootherstep:A1,randInt:R1,randFloat:C1,randFloatSpread:P1,seededRandom:L1,degToRad:I1,radToDeg:N1,isPowerOfTwo:D1,ceilPowerOfTwo:U1,floorPowerOfTwo:uu,setQuaternionFromProperEuler:F1,normalize:X_,denormalize:W_},kp=class kp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*i-l*o+e.x,this.y=a*o+l*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kp.prototype.isVector2=!0;let Ze=kp;class Ur{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,a,l,u){let h=i[o+0],d=i[o+1],p=i[o+2],m=i[o+3],v=a[l+0],_=a[l+1],w=a[l+2],E=a[l+3];if(m!==E||h!==v||d!==_||p!==w){let M=h*v+d*_+p*w+m*E;M<0&&(v=-v,_=-_,w=-w,E=-E,M=-M);let y=1-u;if(M<.9995){const T=Math.acos(M),L=Math.sin(T);y=Math.sin(y*T)/L,u=Math.sin(u*T)/L,h=h*y+v*u,d=d*y+_*u,p=p*y+w*u,m=m*y+E*u}else{h=h*y+v*u,d=d*y+_*u,p=p*y+w*u,m=m*y+E*u;const T=1/Math.sqrt(h*h+d*d+p*p+m*m);h*=T,d*=T,p*=T,m*=T}}e[t]=h,e[t+1]=d,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,o,a,l){const u=i[o],h=i[o+1],d=i[o+2],p=i[o+3],m=a[l],v=a[l+1],_=a[l+2],w=a[l+3];return e[t]=u*w+p*m+h*_-d*v,e[t+1]=h*w+p*v+d*m-u*_,e[t+2]=d*w+p*_+u*v-h*m,e[t+3]=p*w-u*m-h*v-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,a=e._z,l=e._order,u=Math.cos,h=Math.sin,d=u(i/2),p=u(o/2),m=u(a/2),v=h(i/2),_=h(o/2),w=h(a/2);switch(l){case"XYZ":this._x=v*p*m+d*_*w,this._y=d*_*m-v*p*w,this._z=d*p*w+v*_*m,this._w=d*p*m-v*_*w;break;case"YXZ":this._x=v*p*m+d*_*w,this._y=d*_*m-v*p*w,this._z=d*p*w-v*_*m,this._w=d*p*m+v*_*w;break;case"ZXY":this._x=v*p*m-d*_*w,this._y=d*_*m+v*p*w,this._z=d*p*w+v*_*m,this._w=d*p*m-v*_*w;break;case"ZYX":this._x=v*p*m-d*_*w,this._y=d*_*m+v*p*w,this._z=d*p*w-v*_*m,this._w=d*p*m+v*_*w;break;case"YZX":this._x=v*p*m+d*_*w,this._y=d*_*m+v*p*w,this._z=d*p*w-v*_*m,this._w=d*p*m-v*_*w;break;case"XZY":this._x=v*p*m-d*_*w,this._y=d*_*m-v*p*w,this._z=d*p*w+v*_*m,this._w=d*p*m+v*_*w;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],a=t[8],l=t[1],u=t[5],h=t[9],d=t[2],p=t[6],m=t[10],v=i+u+m;if(v>0){const _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(p-h)*_,this._y=(a-d)*_,this._z=(l-o)*_}else if(i>u&&i>m){const _=2*Math.sqrt(1+i-u-m);this._w=(p-h)/_,this._x=.25*_,this._y=(o+l)/_,this._z=(a+d)/_}else if(u>m){const _=2*Math.sqrt(1+u-i-m);this._w=(a-d)/_,this._x=(o+l)/_,this._y=.25*_,this._z=(h+p)/_}else{const _=2*Math.sqrt(1+m-i-u);this._w=(l-o)/_,this._x=(a+d)/_,this._y=(h+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,a=e._z,l=e._w,u=t._x,h=t._y,d=t._z,p=t._w;return this._x=i*p+l*u+o*d-a*h,this._y=o*p+l*h+a*u-i*d,this._z=a*p+l*d+i*h-o*u,this._w=l*p-i*u-o*h-a*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,o=e._y,a=e._z,l=e._w,u=this.dot(e);u<0&&(i=-i,o=-o,a=-a,l=-l,u=-u);let h=1-t;if(u<.9995){const d=Math.acos(u),p=Math.sin(d);h=Math.sin(h*d)/p,t=Math.sin(t*d)/p,this._x=this._x*h+i*t,this._y=this._y*h+o*t,this._z=this._z*h+a*t,this._w=this._w*h+l*t,this._onChangeCallback()}else this._x=this._x*h+i*t,this._y=this._y*h+o*t,this._z=this._z*h+a*t,this._w=this._w*h+l*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Op=class Op{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*o,this.y=a[1]*t+a[4]*i+a[7]*o,this.z=a[2]*t+a[5]*i+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=e.elements,l=1/(a[3]*t+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*o+a[12])*l,this.y=(a[1]*t+a[5]*i+a[9]*o+a[13])*l,this.z=(a[2]*t+a[6]*i+a[10]*o+a[14])*l,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,a=e.x,l=e.y,u=e.z,h=e.w,d=2*(l*o-u*i),p=2*(u*t-a*o),m=2*(a*i-l*t);return this.x=t+h*d+l*m-u*p,this.y=i+h*p+u*d-a*m,this.z=o+h*m+a*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o,this.y=a[1]*t+a[5]*i+a[9]*o,this.z=a[2]*t+a[6]*i+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,a=e.z,l=t.x,u=t.y,h=t.z;return this.x=o*h-a*u,this.y=a*l-i*h,this.z=i*u-o*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Op.prototype.isVector3=!0;let J=Op;const dh=new J,Ag=new Ur,Bp=class Bp{constructor(e,t,i,o,a,l,u,h,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,l,u,h,d)}set(e,t,i,o,a,l,u,h,d){const p=this.elements;return p[0]=e,p[1]=o,p[2]=u,p[3]=t,p[4]=a,p[5]=h,p[6]=i,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,l=i[0],u=i[3],h=i[6],d=i[1],p=i[4],m=i[7],v=i[2],_=i[5],w=i[8],E=o[0],M=o[3],y=o[6],T=o[1],L=o[4],R=o[7],N=o[2],b=o[5],x=o[8];return a[0]=l*E+u*T+h*N,a[3]=l*M+u*L+h*b,a[6]=l*y+u*R+h*x,a[1]=d*E+p*T+m*N,a[4]=d*M+p*L+m*b,a[7]=d*y+p*R+m*x,a[2]=v*E+_*T+w*N,a[5]=v*M+_*L+w*b,a[8]=v*y+_*R+w*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],l=e[4],u=e[5],h=e[6],d=e[7],p=e[8];return t*l*p-t*u*d-i*a*p+i*u*h+o*a*d-o*l*h}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],l=e[4],u=e[5],h=e[6],d=e[7],p=e[8],m=p*l-u*d,v=u*h-p*a,_=d*a-l*h,w=t*m+i*v+o*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=m*E,e[1]=(o*d-p*i)*E,e[2]=(u*i-o*l)*E,e[3]=v*E,e[4]=(p*t-o*h)*E,e[5]=(o*a-u*t)*E,e[6]=_*E,e[7]=(i*h-d*t)*E,e[8]=(l*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,a,l,u){const h=Math.cos(a),d=Math.sin(a);return this.set(i*h,i*d,-i*(h*l+d*u)+l+e,-o*d,o*h,-o*(-d*l+h*u)+u+t,0,0,1),this}scale(e,t){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(e,t)),this}rotate(e){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-e)),this}translate(e,t){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;let gt=Bp;const ph=new gt,Rg=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cg=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k1(){const s={enabled:!0,workingColorSpace:au,spaces:{},convert:function(o,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===zt&&(o.r=Fr(o.r),o.g=Fr(o.g),o.b=Fr(o.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===zt&&(o.r=Oo(o.r),o.g=Oo(o.g),o.b=Oo(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===cs?lu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,l){return o.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[au]:{primaries:e,whitePoint:i,transfer:lu,toXYZ:Rg,fromXYZ:Cg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Rg,fromXYZ:Cg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),s}const Tt=k1();function Fr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let So;class O1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{So===void 0&&(So=cu("canvas")),So.width=e.width,So.height=e.height;const o=So.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=So}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Fr(a[l]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fr(t[i]/255)*255):t[i]=Fr(t[i]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let B1=0;class Sp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Yo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,u=o.length;l<u;l++)o[l].isDataTexture?a.push(mh(o[l].image)):a.push(mh(o[l]))}else a=mh(o);i.url=a}return t||(e.images[this.uuid]=i),i}}function mh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?O1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let z1=0;const gh=new J;class ei extends Hs{constructor(e=ei.DEFAULT_IMAGE,t=ei.DEFAULT_MAPPING,i=Ir,o=Ir,a=mi,l=Bo,u=pr,h=Ti,d=ei.DEFAULT_ANISOTROPY,p=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Yo(),this.name="",this.source=new Sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=N_;ei.DEFAULT_ANISOTROPY=1;const zp=class zp{constructor(e=0,t=0,i=0,o=1){this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*o+l[12]*a,this.y=l[1]*t+l[5]*i+l[9]*o+l[13]*a,this.z=l[2]*t+l[6]*i+l[10]*o+l[14]*a,this.w=l[3]*t+l[7]*i+l[11]*o+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=St(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,o,a;const h=e.elements,d=h[0],p=h[4],m=h[8],v=h[1],_=h[5],w=h[9],E=h[2],M=h[6],y=h[10];if(Math.abs(p-v)<.01&&Math.abs(m-E)<.01&&Math.abs(w-M)<.01){if(Math.abs(p+v)<.1&&Math.abs(m+E)<.1&&Math.abs(w+M)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(d+1)/2,R=(_+1)/2,N=(y+1)/2,b=(p+v)/4,x=(m+E)/4,A=(w+M)/4;return L>R&&L>N?L<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(L),o=b/i,a=x/i):R>N?R<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(R),i=b/o,a=A/o):N<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(N),i=x/a,o=A/a),this.set(i,o,a,t),this}let T=Math.sqrt((M-w)*(M-w)+(m-E)*(m-E)+(v-p)*(v-p));return Math.abs(T)<.001&&(T=1),this.x=(M-w)/T,this.y=(m-E)/T,this.z=(v-p)/T,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zp.prototype.isVector4=!0;let en=zp;class V1 extends Hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=new ei({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,l=this.textures.length;a<l;a++){const u=this.textures[a],h=u.images?u.images[0]:u.image;h.width=e,h.height=t,h.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Sp(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends V1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class q_ extends ei{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class G1 extends ei{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,t,i,o,a,l,u,h,d,p,m,v,_,w,E,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,l,u,h,d,p,m,v,_,w,E,M)}set(e,t,i,o,a,l,u,h,d,p,m,v,_,w,E,M){const y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=o,y[1]=a,y[5]=l,y[9]=u,y[13]=h,y[2]=d,y[6]=p,y[10]=m,y[14]=v,y[3]=_,y[7]=w,y[11]=E,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,o=1/Mo.setFromMatrixColumn(e,0).length(),a=1/Mo.setFromMatrixColumn(e,1).length(),l=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*l,t[9]=i[9]*l,t[10]=i[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,a=e.z,l=Math.cos(i),u=Math.sin(i),h=Math.cos(o),d=Math.sin(o),p=Math.cos(a),m=Math.sin(a);if(e.order==="XYZ"){const v=l*p,_=l*m,w=u*p,E=u*m;t[0]=h*p,t[4]=-h*m,t[8]=d,t[1]=_+w*d,t[5]=v-E*d,t[9]=-u*h,t[2]=E-v*d,t[6]=w+_*d,t[10]=l*h}else if(e.order==="YXZ"){const v=h*p,_=h*m,w=d*p,E=d*m;t[0]=v+E*u,t[4]=w*u-_,t[8]=l*d,t[1]=l*m,t[5]=l*p,t[9]=-u,t[2]=_*u-w,t[6]=E+v*u,t[10]=l*h}else if(e.order==="ZXY"){const v=h*p,_=h*m,w=d*p,E=d*m;t[0]=v-E*u,t[4]=-l*m,t[8]=w+_*u,t[1]=_+w*u,t[5]=l*p,t[9]=E-v*u,t[2]=-l*d,t[6]=u,t[10]=l*h}else if(e.order==="ZYX"){const v=l*p,_=l*m,w=u*p,E=u*m;t[0]=h*p,t[4]=w*d-_,t[8]=v*d+E,t[1]=h*m,t[5]=E*d+v,t[9]=_*d-w,t[2]=-d,t[6]=u*h,t[10]=l*h}else if(e.order==="YZX"){const v=l*h,_=l*d,w=u*h,E=u*d;t[0]=h*p,t[4]=E-v*m,t[8]=w*m+_,t[1]=m,t[5]=l*p,t[9]=-u*p,t[2]=-d*p,t[6]=_*m+w,t[10]=v-E*m}else if(e.order==="XZY"){const v=l*h,_=l*d,w=u*h,E=u*d;t[0]=h*p,t[4]=-m,t[8]=d*p,t[1]=v*m+E,t[5]=l*p,t[9]=_*m-w,t[2]=w*m-_,t[6]=u*p,t[10]=E*m+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,W1)}lookAt(e,t,i){const o=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),rs.crossVectors(i,Si),rs.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),rs.crossVectors(i,Si)),rs.normalize(),dc.crossVectors(Si,rs),o[0]=rs.x,o[4]=dc.x,o[8]=Si.x,o[1]=rs.y,o[5]=dc.y,o[9]=Si.y,o[2]=rs.z,o[6]=dc.z,o[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,l=i[0],u=i[4],h=i[8],d=i[12],p=i[1],m=i[5],v=i[9],_=i[13],w=i[2],E=i[6],M=i[10],y=i[14],T=i[3],L=i[7],R=i[11],N=i[15],b=o[0],x=o[4],A=o[8],U=o[12],D=o[1],G=o[5],V=o[9],k=o[13],H=o[2],ee=o[6],he=o[10],q=o[14],O=o[3],Q=o[7],j=o[11],B=o[15];return a[0]=l*b+u*D+h*H+d*O,a[4]=l*x+u*G+h*ee+d*Q,a[8]=l*A+u*V+h*he+d*j,a[12]=l*U+u*k+h*q+d*B,a[1]=p*b+m*D+v*H+_*O,a[5]=p*x+m*G+v*ee+_*Q,a[9]=p*A+m*V+v*he+_*j,a[13]=p*U+m*k+v*q+_*B,a[2]=w*b+E*D+M*H+y*O,a[6]=w*x+E*G+M*ee+y*Q,a[10]=w*A+E*V+M*he+y*j,a[14]=w*U+E*k+M*q+y*B,a[3]=T*b+L*D+R*H+N*O,a[7]=T*x+L*G+R*ee+N*Q,a[11]=T*A+L*V+R*he+N*j,a[15]=T*U+L*k+R*q+N*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[12],l=e[1],u=e[5],h=e[9],d=e[13],p=e[2],m=e[6],v=e[10],_=e[14],w=e[3],E=e[7],M=e[11],y=e[15],T=h*_-d*v,L=u*_-d*m,R=u*v-h*m,N=l*_-d*p,b=l*v-h*p,x=l*m-u*p;return t*(E*T-M*L+y*R)-i*(w*T-M*N+y*b)+o*(w*L-E*N+y*x)-a*(w*R-E*b+M*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[1],l=e[5],u=e[9],h=e[2],d=e[6],p=e[10];return t*(l*p-u*d)-i*(a*p-u*h)+o*(a*d-l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],l=e[4],u=e[5],h=e[6],d=e[7],p=e[8],m=e[9],v=e[10],_=e[11],w=e[12],E=e[13],M=e[14],y=e[15],T=t*u-i*l,L=t*h-o*l,R=t*d-a*l,N=i*h-o*u,b=i*d-a*u,x=o*d-a*h,A=p*E-m*w,U=p*M-v*w,D=p*y-_*w,G=m*M-v*E,V=m*y-_*E,k=v*y-_*M,H=T*k-L*V+R*G+N*D-b*U+x*A;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/H;return e[0]=(u*k-h*V+d*G)*ee,e[1]=(o*V-i*k-a*G)*ee,e[2]=(E*x-M*b+y*N)*ee,e[3]=(v*b-m*x-_*N)*ee,e[4]=(h*D-l*k-d*U)*ee,e[5]=(t*k-o*D+a*U)*ee,e[6]=(M*R-w*x-y*L)*ee,e[7]=(p*x-v*R+_*L)*ee,e[8]=(l*V-u*D+d*A)*ee,e[9]=(i*D-t*V-a*A)*ee,e[10]=(w*b-E*R+y*T)*ee,e[11]=(m*R-p*b-_*T)*ee,e[12]=(u*U-l*G-h*A)*ee,e[13]=(t*G-i*U+o*A)*ee,e[14]=(E*L-w*N-M*T)*ee,e[15]=(p*N-m*L+v*T)*ee,this}scale(e){const t=this.elements,i=e.x,o=e.y,a=e.z;return t[0]*=i,t[4]*=o,t[8]*=a,t[1]*=i,t[5]*=o,t[9]*=a,t[2]*=i,t[6]*=o,t[10]*=a,t[3]*=i,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),a=1-i,l=e.x,u=e.y,h=e.z,d=a*l,p=a*u;return this.set(d*l+i,d*u-o*h,d*h+o*u,0,d*u+o*h,p*u+i,p*h-o*l,0,d*h-o*u,p*h+o*l,a*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,a,l){return this.set(1,i,a,0,e,1,l,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,a=t._x,l=t._y,u=t._z,h=t._w,d=a+a,p=l+l,m=u+u,v=a*d,_=a*p,w=a*m,E=l*p,M=l*m,y=u*m,T=h*d,L=h*p,R=h*m,N=i.x,b=i.y,x=i.z;return o[0]=(1-(E+y))*N,o[1]=(_+R)*N,o[2]=(w-L)*N,o[3]=0,o[4]=(_-R)*b,o[5]=(1-(v+y))*b,o[6]=(M+T)*b,o[7]=0,o[8]=(w+L)*x,o[9]=(M-T)*x,o[10]=(1-(v+E))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let l=Mo.set(o[0],o[1],o[2]).length();const u=Mo.set(o[4],o[5],o[6]).length(),h=Mo.set(o[8],o[9],o[10]).length();a<0&&(l=-l),Xi.copy(this);const d=1/l,p=1/u,m=1/h;return Xi.elements[0]*=d,Xi.elements[1]*=d,Xi.elements[2]*=d,Xi.elements[4]*=p,Xi.elements[5]*=p,Xi.elements[6]*=p,Xi.elements[8]*=m,Xi.elements[9]*=m,Xi.elements[10]*=m,t.setFromRotationMatrix(Xi),i.x=l,i.y=u,i.z=h,this}makePerspective(e,t,i,o,a,l,u=Zi,h=!1){const d=this.elements,p=2*a/(t-e),m=2*a/(i-o),v=(t+e)/(t-e),_=(i+o)/(i-o);let w,E;if(h)w=a/(l-a),E=l*a/(l-a);else if(u===Zi)w=-(l+a)/(l-a),E=-2*l*a/(l-a);else if(u===el)w=-l/(l-a),E=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=p,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=w,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,o,a,l,u=Zi,h=!1){const d=this.elements,p=2/(t-e),m=2/(i-o),v=-(t+e)/(t-e),_=-(i+o)/(i-o);let w,E;if(h)w=1/(l-a),E=l/(l-a);else if(u===Zi)w=-2/(l-a),E=-(l+a)/(l-a);else if(u===el)w=-1/(l-a),E=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=p,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=m,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=w,d[14]=E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vu.prototype.isMatrix4=!0;let Lt=vu;const Mo=new J,Xi=new Lt,H1=new J(0,0,0),W1=new J(1,1,1),rs=new J,dc=new J,Si=new J,Pg=new Lt,Lg=new Ur;class gr{constructor(e=0,t=0,i=0,o=gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,a=o[0],l=o[4],u=o[8],h=o[1],d=o[5],p=o[9],m=o[2],v=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-St(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lg.setFromEuler(this),this.setFromQuaternion(Lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gr.DEFAULT_ORDER="XYZ";class Mp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X1=0;const Ig=new J,wo=new Ur,Tr=new Lt,pc=new J,Ia=new J,q1=new J,Y1=new Ur,Ng=new J(1,0,0),Dg=new J(0,1,0),Ug=new J(0,0,1),Fg={type:"added"},$1={type:"removed"},Eo={type:"childadded",child:null},vh={type:"childremoved",child:null};let _h=!0,xh=!0;class On extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new J,t=new gr,i=new Ur,o=new J(1,1,1);function a(){i.setFromEuler(t,!1)}function l(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Lt},normalMatrix:{value:new gt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=_h,this.matrixWorldAutoUpdate=xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Mp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(Ng,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Ug,e)}translateOnAxis(e,t){return Ig.copy(e).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ng,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(Ia,pc,this.up):Tr.lookAt(pc,Ia,this.up),this.quaternion.setFromRotationMatrix(Tr),o&&(Tr.extractRotation(o.matrixWorld),wo.setFromRotationMatrix(Tr),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fg),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($1),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fg),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const l=this.children[i].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*o,a[13]+=i-a[1]*t-a[5]*i-a[9]*o,a[14]+=o-a[2]*t-a[6]*i-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(u=>({...u})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let d=0,p=h.length;d<p;d++){const m=h[d];a(e.shapes,m)}else a(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,d=this.material.length;h<d;h++)u.push(a(e.materials,this.material[h]));o.material=u}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(a(e.animations,h))}}if(t){const u=l(e.geometries),h=l(e.materials),d=l(e.textures),p=l(e.images),m=l(e.shapes),v=l(e.skeletons),_=l(e.animations),w=l(e.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),d.length>0&&(i.textures=d),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),v.length>0&&(i.skeletons=v),_.length>0&&(i.animations=_),w.length>0&&(i.nodes=w)}return i.object=o,i;function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh=e}}On.DEFAULT_UP=new J(0,1,0);class dn extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j1={type:"move"};class yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,a=null,l=null;const u=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(const E of e.hand.values()){const M=t.getJointPose(E,i),y=this._getHandJoint(d,E);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],v=p.position.distanceTo(m.position),_=.02,w=.005;d.inputState.pinching&&v>_+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=_-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Sh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=Tt.workingColorSpace){if(e=xp(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,l=2*i-a;this.r=Sh(l,a,e+1/3),this.g=Sh(l,a,e),this.b=Sh(l,a,e-1/3)}return Tt.colorSpaceToWorking(this,o),this}setStyle(e,t=An){function i(a){a!==void 0&&parseFloat(a)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const l=o[1],u=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const i=Y_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Tt.workingToColorSpace(Qn.copy(this),e),Math.round(St(Qn.r*255,0,255))*65536+Math.round(St(Qn.g*255,0,255))*256+Math.round(St(Qn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Qn.copy(this),t);const i=Qn.r,o=Qn.g,a=Qn.b,l=Math.max(i,o,a),u=Math.min(i,o,a);let h,d;const p=(u+l)/2;if(u===l)h=0,d=0;else{const m=l-u;switch(d=p<=.5?m/(l+u):m/(2-l-u),l){case i:h=(o-a)/m+(o<a?6:0);break;case o:h=(a-i)/m+2;break;case a:h=(i-o)/m+4;break}h/=6}return e.h=h,e.s=d,e.l=p,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=An){Tt.workingToColorSpace(Qn.copy(this),e);const t=Qn.r,i=Qn.g,o=Qn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ls),qi.s===0&&(qi.h=Ls.h),Ls.s===0&&(Ls.h=qi.h);const i=Ya(qi.h,Ls.h,t),o=Ya(qi.s,Ls.s,t),a=Ya(qi.l,Ls.l,t);return this.setHSL(i,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*o,this.g=a[1]*t+a[4]*i+a[7]*o,this.b=a[2]*t+a[5]*i+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new pt;pt.NAMES=Y_;class wp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=i}clone(){return new wp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $_ extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yi=new J,br=new J,Mh=new J,Ar=new J,To=new J,bo=new J,kg=new J,wh=new J,Eh=new J,Th=new J,bh=new en,Ah=new en,Rh=new en;class us{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Yi.subVectors(e,t),o.cross(Yi);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,i,o,a){Yi.subVectors(o,t),br.subVectors(i,t),Mh.subVectors(e,t);const l=Yi.dot(Yi),u=Yi.dot(br),h=Yi.dot(Mh),d=br.dot(br),p=br.dot(Mh),m=l*d-u*u;if(m===0)return a.set(0,0,0),null;const v=1/m,_=(d*h-u*p)*v,w=(l*p-u*h)*v;return a.set(1-_-w,w,_)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(e,t,i,o,a,l,u,h){return this.getBarycoord(e,t,i,o,Ar)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Ar.x),h.addScaledVector(l,Ar.y),h.addScaledVector(u,Ar.z),h)}static getInterpolatedAttribute(e,t,i,o,a,l){return bh.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),bh.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,i),Rh.fromBufferAttribute(e,o),l.setScalar(0),l.addScaledVector(bh,a.x),l.addScaledVector(Ah,a.y),l.addScaledVector(Rh,a.z),l}static isFrontFacing(e,t,i,o){return Yi.subVectors(i,t),br.subVectors(e,t),Yi.cross(br).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),br.subVectors(this.a,this.b),Yi.cross(br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return us.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return us.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,a){return us.getInterpolation(e,this.a,this.b,this.c,t,i,o,a)}containsPoint(e){return us.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return us.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,a=this.c;let l,u;To.subVectors(o,i),bo.subVectors(a,i),wh.subVectors(e,i);const h=To.dot(wh),d=bo.dot(wh);if(h<=0&&d<=0)return t.copy(i);Eh.subVectors(e,o);const p=To.dot(Eh),m=bo.dot(Eh);if(p>=0&&m<=p)return t.copy(o);const v=h*m-p*d;if(v<=0&&h>=0&&p<=0&&h-p>0)return l=h/(h-p),t.copy(i).addScaledVector(To,l);Th.subVectors(e,a);const _=To.dot(Th),w=bo.dot(Th);if(w>=0&&_<=w)return t.copy(a);const E=_*d-h*w;if(E<=0&&d>=0&&w<=0)return u=d/(d-w),t.copy(i).addScaledVector(bo,u);const M=p*w-_*m;if(M<=0&&m-p>=0&&_-w>=0)return kg.subVectors(a,o),u=(m-p)/(m-p+(_-w)),t.copy(o).addScaledVector(kg,u);const y=1/(M+E+v);return l=E*y,u=v*y,t.copy(i).addScaledVector(To,l).addScaledVector(bo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ws{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,u=a.count;l<u;l++)e.isMesh===!0?e.getVertexPosition(l,$i):$i.fromBufferAttribute(a,l),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}const o=e.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Na),gc.subVectors(this.max,Na),Ao.subVectors(e.a,Na),Ro.subVectors(e.b,Na),Co.subVectors(e.c,Na),!Ch(K1,Ao,Ro,Co,gc)))return!1;ss.subVectors(Ro,Ao),os.subVectors(Co,Ro),Is.subVectors(Ao,Co);let t=[0,-ss.z,ss.y,0,-os.z,os.y,0,-Is.z,Is.y,ss.z,0,-ss.x,os.z,0,-os.x,Is.z,0,-Is.x,-ss.y,ss.x,0,-os.y,os.x,0,-Is.y,Is.x,0];return Ch(t,Ao,Ro,Co,gc)?(vc.crossVectors(ss,os),t=[vc.x,vc.y,vc.z],Ch(t,Ao,Ro,Co,gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rr=[new J,new J,new J,new J,new J,new J,new J,new J],$i=new J,mc=new Ws,Ao=new J,Ro=new J,Co=new J,ss=new J,os=new J,Is=new J,Na=new J,gc=new J,vc=new J,Ns=new J,K1=[1,0,0,0,1,0,0,0,1];function Ch(s,e,t,i,o){for(let a=0,l=s.length-3;a<=l;a+=3){Ns.fromArray(s,a);const u=o.x*Math.abs(Ns.x)+o.y*Math.abs(Ns.y)+o.z*Math.abs(Ns.z),h=e.dot(Ns),d=t.dot(Ns),p=i.dot(Ns);if(Math.max(-Math.max(h,d,p),Math.min(h,d,p))>u)return!1}return!0}const _n=new J,_c=new Ze;let Q1=0;class kr extends Hs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=v1,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?yp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):X_(e,this.array)}}class j_ extends kr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class K_ extends kr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class At extends kr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Z1=new Ws,Da=new J,Ph=new J;class Xs{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Z1.setFromPoints(e).getCenter(i);let o=0;for(let a=0,l=e.length;a<l;a++)o=Math.max(o,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);const t=Da.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Da,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(Ph)),this.expandByPoint(Da.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let J1=0;const Ni=new Lt,Lh=new On,Po=new J,Mi=new Ws,Ua=new Ws,lr=new J,xc=new J,yc=new J;class gn extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_1(e)?K_:j_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new gt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,a=e.length;o<a;o++){const l=e[o];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new At(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const a=t[i];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,Mi.min),yc.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){const u=t[a];Ua.setFromBufferAttribute(u),this.morphTargetsRelative?(xc.addVectors(Mi.min,Ua.min),yc.addVectors(Mi.max,Ua.max),Mi.expandByPoint(xc),Mi.expandByPoint(yc)):(Mi.expandByPoint(Ua.min),Mi.expandByPoint(Ua.max))}Mi.getCenter(i);let o=0;for(let a=0,l=e.count;a<l;a++)lr.fromBufferAttribute(e,a),o=Math.max(o,i.distanceToSquared(lr));if(t)for(let a=0,l=t.length;a<l;a++){const u=t[a],h=this.morphTargetsRelative;for(let d=0,p=u.count;d<p;d++)lr.fromBufferAttribute(u,d),h&&(Po.fromBufferAttribute(e,d),lr.add(Po)),o=Math.max(o,i.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,a=t.uv;let l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new kr(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));const u=[],h=[],d=new Uint8Array(i.count);for(let U=0;U<i.count;U++)u[U]=new J,h[U]=new J;const p=new J,m=new J,v=new J,_=new Ze,w=new Ze,E=new Ze,M=new J,y=new J;function T(U,D,G){d[U]=d[D]=d[G]=1,p.fromBufferAttribute(i,U),m.fromBufferAttribute(i,D),v.fromBufferAttribute(i,G),_.fromBufferAttribute(a,U),w.fromBufferAttribute(a,D),E.fromBufferAttribute(a,G),m.sub(p),v.sub(p),w.sub(_),E.sub(_);const V=1/(w.x*E.y-E.x*w.y);isFinite(V)&&(M.copy(m).multiplyScalar(E.y).addScaledVector(v,-w.y).multiplyScalar(V),y.copy(v).multiplyScalar(w.x).addScaledVector(m,-E.x).multiplyScalar(V),u[U].add(M),u[D].add(M),u[G].add(M),h[U].add(y),h[D].add(y),h[G].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let U=0,D=L.length;U<D;++U){const G=L[U],V=G.start,k=G.count;for(let H=V,ee=Math.min(e.count,V+k);H<ee;H+=3)T(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const R=new J,N=new J,b=new J,x=new J;function A(U){b.fromBufferAttribute(o,U),x.copy(b);const D=u[U];R.copy(D),R.sub(b.multiplyScalar(b.dot(D))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),N.crossVectors(x,D);const V=N.dot(h[U])<0?-1:1;l.setXYZW(U,R.x,R.y,R.z,V)}for(let U=0,D=i.count;U<D;++U)d[U]&&A(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,_=i.count;v<_;v++)i.setXYZ(v,0,0,0);const o=new J,a=new J,l=new J,u=new J,h=new J,d=new J,p=new J,m=new J;if(e)for(let v=0,_=e.count;v<_;v+=3){const w=e.getX(v+0),E=e.getX(v+1),M=e.getX(v+2);o.fromBufferAttribute(t,w),a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,M),p.subVectors(l,a),m.subVectors(o,a),p.cross(m),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),u.add(p),h.add(p),d.add(p),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(E,h.x,h.y,h.z),i.setXYZ(M,d.x,d.y,d.z)}else for(let v=0,_=t.count;v<_;v+=3)o.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),p.subVectors(l,a),m.subVectors(o,a),p.cross(m),i.setXYZ(v+0,p.x,p.y,p.z),i.setXYZ(v+1,p.x,p.y,p.z),i.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function e(u,h){const d=u.array,p=u.itemSize,m=u.normalized,v=new d.constructor(h.length*p);let _=0,w=0;for(let E=0,M=h.length;E<M;E++){u.isInterleavedBufferAttribute?_=h[E]*u.data.stride+u.offset:_=h[E]*p;for(let y=0;y<p;y++)v[w++]=d[_++]}return new kr(v,p,m)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,o=this.attributes;for(const u in o){const h=o[u],d=e(h,i);t.setAttribute(u,d)}const a=this.morphAttributes;for(const u in a){const h=[],d=a[u];for(let p=0,m=d.length;p<m;p++){const v=d[p],_=e(v,i);h.push(_)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let u=0,h=l.length;u<h;u++){const d=l[u];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const d=i[h];e.data.attributes[h]=d.toJSON(e.data)}const o={};let a=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],p=[];for(let m=0,v=d.length;m<v;m++){const _=d[m];p.push(_.toJSON(e.data))}p.length>0&&(o[h]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const d in o){const p=o[d];this.setAttribute(d,p.clone(t))}const a=e.morphAttributes;for(const d in a){const p=[],m=a[d];for(let v=0,_=m.length;v<_;v++)p.push(m[v].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let d=0,p=l.length;d<p;d++){const m=l[d];this.addGroup(m.start,m.count,m.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new J,eM=new J,tM=new gt;class Ui{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Ih.subVectors(i,t).cross(eM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const o=e.delta(Ih),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(o,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tM.getNormalMatrix(e),o=this.coplanarPoint(Ih).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nM=0;class ms extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=Xa,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=L_,this.blendDst=I_,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector2&&i&&i.isVector2||o&&o.isEuler&&i&&i.isEuler||o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}if(t){const a=o(e.textures),l=o(e.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Cr=new J,Nh=new J,Sc=new J,Mc=new J;class xu{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Nh.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),Mc.copy(this.origin).sub(Nh);const a=e.distanceTo(t)*.5,l=-this.direction.dot(Sc),u=Mc.dot(this.direction),h=-Mc.dot(Sc),d=Mc.lengthSq(),p=Math.abs(1-l*l);let m,v,_,w;if(p>0)if(m=l*h-u,v=l*u-h,w=a*p,m>=0)if(v>=-w)if(v<=w){const E=1/p;m*=E,v*=E,_=m*(m+l*v+2*u)+v*(l*m+v+2*h)+d}else v=a,m=Math.max(0,-(l*v+u)),_=-m*m+v*(v+2*h)+d;else v=-a,m=Math.max(0,-(l*v+u)),_=-m*m+v*(v+2*h)+d;else v<=-w?(m=Math.max(0,-(-l*a+u)),v=m>0?-a:Math.min(Math.max(-a,-h),a),_=-m*m+v*(v+2*h)+d):v<=w?(m=0,v=Math.min(Math.max(-a,-h),a),_=v*(v+2*h)+d):(m=Math.max(0,-(l*a+u)),v=m>0?a:Math.min(Math.max(-a,-h),a),_=-m*m+v*(v+2*h)+d);else v=l>0?-a:a,m=Math.max(0,-(l*v+u)),_=-m*m+v*(v+2*h)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(Nh).addScaledVector(Sc,v),_}intersectSphere(e,t){if(e.radius<0)return null;Cr.subVectors(e.center,this.origin);const i=Cr.dot(this.direction),o=Cr.dot(Cr)-i*i,a=e.radius*e.radius;if(o>a)return null;const l=Math.sqrt(a-o),u=i-l,h=i+l;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,a,l,u,h;const d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,v=this.origin;return d>=0?(i=(e.min.x-v.x)*d,o=(e.max.x-v.x)*d):(i=(e.max.x-v.x)*d,o=(e.min.x-v.x)*d),p>=0?(a=(e.min.y-v.y)*p,l=(e.max.y-v.y)*p):(a=(e.max.y-v.y)*p,l=(e.min.y-v.y)*p),i>l||a>o||((a>i||isNaN(i))&&(i=a),(l<o||isNaN(o))&&(o=l),m>=0?(u=(e.min.z-v.z)*m,h=(e.max.z-v.z)*m):(u=(e.max.z-v.z)*m,h=(e.min.z-v.z)*m),i>h||u>o)||((u>i||i!==i)&&(i=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,i,o,a){const l=this.origin,u=this.direction,h=u.x,d=u.y,p=u.z,m=e.x-l.x,v=e.y-l.y,_=e.z-l.z,w=t.x-l.x,E=t.y-l.y,M=t.z-l.z,y=i.x-l.x,T=i.y-l.y,L=i.z-l.z,R=Math.abs(h),N=Math.abs(d),b=Math.abs(p);let x,A,U,D,G,V,k,H,ee,he,q,O;if(R>=N&&R>=b?(U=h,V=m,ee=w,O=y,h>=0?(x=d,A=p,D=v,G=_,k=E,H=M,he=T,q=L):(x=p,A=d,D=_,G=v,k=M,H=E,he=L,q=T)):N>=b?(U=d,V=v,ee=E,O=T,d>=0?(x=p,A=h,D=_,G=m,k=M,H=w,he=L,q=y):(x=h,A=p,D=m,G=_,k=w,H=M,he=y,q=L)):(U=p,V=_,ee=M,O=L,p>=0?(x=h,A=d,D=m,G=v,k=w,H=E,he=y,q=T):(x=d,A=h,D=v,G=m,k=E,H=w,he=T,q=y)),U===0)return null;const Q=x/U,j=A/U,B=1/U,ne=D-Q*V,Pe=G-j*V,oe=k-Q*ee,ye=H-j*ee,be=he-Q*O,Ue=q-j*O,Se=be*ye-Ue*oe,Xe=ne*Ue-Pe*be,Ke=oe*Pe-ye*ne;if(o){if(Se<0||Xe<0||Ke<0)return null}else if((Se<0||Xe<0||Ke<0)&&(Se>0||Xe>0||Ke>0))return null;const nt=Se+Xe+Ke;if(nt===0)return null;const Rt=B*(Se*V+Xe*ee+Ke*O);return(nt>0?Rt<0:Rt>0)?null:this.at(Rt/nt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Og=new Lt,Ds=new xu,wc=new Xs,Bg=new J,Ec=new J,Tc=new J,bc=new J,zg=new J,Vg=new J,Gg=new J,Ac=new Ze,Rc=new Ze,Cc=new Ze,Dh=new en,Pc=new en,Hg=new J,Lc=new J;class ke extends On{constructor(e=new gn,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const o=this.geometry,a=o.attributes[e],l=o.morphAttributes[e],u=o.morphTargetsRelative;i.fromBufferAttribute(a,t);const h=this.morphTargetInfluences;if(l&&h){Pc.setScalar(0);for(let d=0,p=l.length;d<p;d++){const m=h[d];m!==0&&(Dh.fromBufferAttribute(l[d],t),u?Pc.addScaledVector(Dh,m):Pc.addScaledVector(Dh.sub(i),m))}i.add(Pc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(a),Ds.copy(e.ray).recast(e.near),!(wc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(wc,Bg)===null||Ds.origin.distanceToSquared(Bg)>(e.far-e.near)**2))&&(Og.copy(a).invert(),Ds.copy(e.ray).applyMatrix4(Og),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let o;const a=this.geometry,l=this.material,u=a.index,h=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,v=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(l))for(let w=0,E=v.length;w<E;w++){const M=v[w],y=l[M.materialIndex],T=Math.max(M.start,_.start),L=Math.min(u.count,Math.min(M.start+M.count,_.start+_.count));for(let R=T,N=L;R<N;R+=3){const b=u.getX(R),x=u.getX(R+1),A=u.getX(R+2);o=Ic(this,y,e,i,d,p,m,b,x,A),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const w=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let M=w,y=E;M<y;M+=3){const T=u.getX(M),L=u.getX(M+1),R=u.getX(M+2);o=Ic(this,l,e,i,d,p,m,T,L,R),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(l))for(let w=0,E=v.length;w<E;w++){const M=v[w],y=l[M.materialIndex],T=Math.max(M.start,_.start),L=Math.min(h.count,Math.min(M.start+M.count,_.start+_.count));for(let R=T,N=L;R<N;R+=3){const b=R,x=R+1,A=R+2;o=Ic(this,y,e,i,d,p,m,b,x,A),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const w=Math.max(0,_.start),E=Math.min(h.count,_.start+_.count);for(let M=w,y=E;M<y;M+=3){const T=M,L=M+1,R=M+2;o=Ic(this,l,e,i,d,p,m,T,L,R),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function iM(s,e,t,i,o,a,l,u){let h;if(e.side===oi?h=i.intersectTriangle(l,a,o,!0,u):h=i.intersectTriangle(o,a,l,e.side===zs,u),h===null)return null;Lc.copy(u),Lc.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(Lc);return d<t.near||d>t.far?null:{distance:d,point:Lc.clone(),object:s}}function Ic(s,e,t,i,o,a,l,u,h,d){s.getVertexAttribute("position",u,Ec),s.getVertexAttribute("position",h,Tc),s.getVertexAttribute("position",d,bc);const p=iM(s,e,t,i,Ec,Tc,bc,Hg);if(p){const m=new J;us.getBarycoord(Hg,Ec,Tc,bc,m),o&&(s.getVertexAttribute("uv",u,Ac),s.getVertexAttribute("uv",h,Rc),s.getVertexAttribute("uv",d,Cc),p.uv=new Ze().addScaledVector(Ac,m.x).addScaledVector(Rc,m.y).addScaledVector(Cc,m.z)),a&&(s.getVertexAttribute("uv1",u,Ac),s.getVertexAttribute("uv1",h,Rc),s.getVertexAttribute("uv1",d,Cc),p.uv1=new Ze().addScaledVector(Ac,m.x).addScaledVector(Rc,m.y).addScaledVector(Cc,m.z)),l&&(s.getVertexAttribute("normal",u,zg),s.getVertexAttribute("normal",h,Vg),s.getVertexAttribute("normal",d,Gg),p.normal=new J().addScaledVector(zg,m.x).addScaledVector(Vg,m.y).addScaledVector(Gg,m.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const v={a:u,b:h,c:d,normal:new J,materialIndex:0};us.getNormal(Ec,Tc,bc,v.normal),p.face=v,p.barycoord=m}return p}class Q_ extends ei{constructor(e=null,t=1,i=1,o,a,l,u,h,d=hn,p=hn,m,v){super(null,l,u,h,d,p,o,a,m,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wg extends kr{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new Lt,Xg=new Lt,Nc=[],qg=new Ws,rM=new Lt,Fa=new ke,ka=new Xs;class sl extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,rM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ws),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),qg.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(qg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),ka.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=i.length+1,l=e*a+1;for(let u=0;u<i.length;u++)i[u]=o[l+u]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,Lo),Xg.multiplyMatrices(i,Lo),Fa.matrixWorld=Xg,Fa.raycast(e,Nc);for(let l=0,u=Nc.length;l<u;l++){const h=Nc[l];h.instanceId=a,h.object=this,t.push(h)}Nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Q_(new Float32Array(o*this.count),o,this.count,mp,ki));const a=this.morphTexture.source.data.data;let l=0;for(let d=0;d<i.length;d++)l+=i[d];const u=this.geometry.morphTargetsRelative?1:1-l,h=o*e;return a[h]=u,a.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Us=new Xs,sM=new Ze(.5,.5),Dc=new J;class tl{constructor(e=new Ui,t=new Ui,i=new Ui,o=new Ui,a=new Ui,l=new Ui){this.planes=[e,t,i,o,a,l]}set(e,t,i,o,a,l){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(o),u[4].copy(a),u[5].copy(l),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){const o=this.planes,a=e.elements,l=a[0],u=a[1],h=a[2],d=a[3],p=a[4],m=a[5],v=a[6],_=a[7],w=a[8],E=a[9],M=a[10],y=a[11],T=a[12],L=a[13],R=a[14],N=a[15];if(o[0].setComponents(d-l,_-p,y-w,N-T).normalize(),o[1].setComponents(d+l,_+p,y+w,N+T).normalize(),o[2].setComponents(d+u,_+m,y+E,N+L).normalize(),o[3].setComponents(d-u,_-m,y-E,N-L).normalize(),i)o[4].setComponents(h,v,M,R).normalize(),o[5].setComponents(d-h,_-v,y-M,N-R).normalize();else if(o[4].setComponents(d-h,_-v,y-M,N-R).normalize(),t===Zi)o[5].setComponents(d+h,_+v,y+M,N+R).normalize();else if(t===el)o[5].setComponents(h,v,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=sM.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(Dc.x=o.normal.x>0?e.max.x:e.min.x,Dc.y=o.normal.y>0?e.max.y:e.min.y,Dc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yg=new Lt;class Ep{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let o=0;o<t.length;o++){const a=t[o];Yg.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[o]===void 0&&(i[o]=new tl),i[o].setFromProjectionMatrix(Yg,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new tl),t[o].copy(i[o]);return this._count=e._count,this}clone(){return new Ep().copy(this)}}class Tp extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const fu=new J,hu=new J,$g=new Lt,Oa=new xu,Uc=new Xs,Uh=new J,jg=new J;class Z_ extends On{constructor(e=new gn,t=new Tp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,a=t.count;o<a;o++)fu.fromBufferAttribute(t,o-1),hu.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=fu.distanceTo(hu);e.setAttribute("lineDistance",new At(i,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(o),Uc.radius+=a,e.ray.intersectsSphere(Uc)===!1)return;$g.copy(o).invert(),Oa.copy(e.ray).applyMatrix4($g);const u=a/o.getMaxScaleOnAxis(),h=u*u,d=this.isLineSegments?2:1,p=i.index,v=i.attributes.position;if(p!==null){const _=Math.max(0,l.start),w=Math.min(p.count,l.start+l.count);for(let E=_,M=w-1;E<M;E+=d){const y=p.getX(E),T=p.getX(E+1),L=Fc(this,e,Oa,h,y,T,E);L&&t.push(L)}if(this.isLineLoop){const E=p.getX(w-1),M=p.getX(_),y=Fc(this,e,Oa,h,E,M,w-1);y&&t.push(y)}}else{const _=Math.max(0,l.start),w=Math.min(v.count,l.start+l.count);for(let E=_,M=w-1;E<M;E+=d){const y=Fc(this,e,Oa,h,E,E+1,E);y&&t.push(y)}if(this.isLineLoop){const E=Fc(this,e,Oa,h,w-1,_,w-1);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function Fc(s,e,t,i,o,a,l){const u=s.geometry.attributes.position;if(fu.fromBufferAttribute(u,o),hu.fromBufferAttribute(u,a),t.distanceSqToSegment(fu,hu,Uh,jg)>i)return;Uh.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(Uh);if(!(d<e.near||d>e.far))return{distance:d,point:jg.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}class J_ extends ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kg=new Lt,Kd=new xu,kc=new Xs,Oc=new J;class oM extends On{constructor(e=new gn,t=new J_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(o),kc.radius+=a,e.ray.intersectsSphere(kc)===!1)return;Kg.copy(o).invert(),Kd.copy(e.ray).applyMatrix4(Kg);const u=a/o.getMaxScaleOnAxis(),h=u*u,d=i.index,m=i.attributes.position;if(d!==null){const v=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let w=v,E=_;w<E;w++){const M=d.getX(w);Oc.fromBufferAttribute(m,M),Qg(Oc,M,h,o,e,t,this)}}else{const v=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let w=v,E=_;w<E;w++)Oc.fromBufferAttribute(m,w),Qg(Oc,w,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function Qg(s,e,t,i,o,a,l){const u=Kd.distanceSqToPoint(s);if(u<t){const h=new J;Kd.closestPointToPoint(s,h),h.applyMatrix4(i);const d=o.ray.origin.distanceTo(h);if(d<o.near||d>o.far)return;a.push({distance:d,distanceToRay:Math.sqrt(u),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class ex extends ei{constructor(e=[],t=hs,i,o,a,l,u,h,d,p){super(e,t,i,o,a,l,u,h,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gs extends ei{constructor(e,t,i,o,a,l,u,h,d){super(e,t,i,o,a,l,u,h,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends ei{constructor(e,t,i=mr,o,a,l,u=hn,h=hn,d,p=Or,m=1){if(p!==Or&&p!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:m};super(v,o,a,l,u,h,p,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tx extends Go{constructor(e,t=mr,i=hs,o,a,l=hn,u=hn,h,d=Or){const p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];super(e,e,t,i,o,a,l,u,h,d),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nx extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class si extends gn{constructor(e=1,t=1,i=1,o=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:a,depthSegments:l};const u=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);const h=[],d=[],p=[],m=[];let v=0,_=0;w("z","y","x",-1,-1,i,t,e,l,a,0),w("z","y","x",1,-1,i,t,-e,l,a,1),w("x","z","y",1,1,e,i,t,o,l,2),w("x","z","y",1,-1,e,i,-t,o,l,3),w("x","y","z",1,-1,e,t,i,o,a,4),w("x","y","z",-1,-1,e,t,-i,o,a,5),this.setIndex(h),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(m,2));function w(E,M,y,T,L,R,N,b,x,A,U){const D=R/x,G=N/A,V=R/2,k=N/2,H=b/2,ee=x+1,he=A+1;let q=0,O=0;const Q=new J;for(let j=0;j<he;j++){const B=j*G-k;for(let ne=0;ne<ee;ne++){const Pe=ne*D-V;Q[E]=Pe*T,Q[M]=B*L,Q[y]=H,d.push(Q.x,Q.y,Q.z),Q[E]=0,Q[M]=0,Q[y]=b>0?1:-1,p.push(Q.x,Q.y,Q.z),m.push(ne/x),m.push(1-j/A),q+=1}}for(let j=0;j<A;j++)for(let B=0;B<x;B++){const ne=v+B+ee*j,Pe=v+B+ee*(j+1),oe=v+(B+1)+ee*(j+1),ye=v+(B+1)+ee*j;h.push(ne,Pe,ye),h.push(Pe,oe,ye),O+=6}u.addGroup(_,O,U),_+=O,v+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ho extends gn{constructor(e=1,t=1,i=4,o=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),a=Math.max(1,Math.floor(a));const l=[],u=[],h=[],d=[],p=t/2,m=Math.PI/2*e,v=t,_=2*m+v,w=i*2+a,E=o+1,M=new J,y=new J;for(let T=0;T<=w;T++){let L=0,R=0,N=0,b=0;if(T<=i){const U=T/i,D=U*Math.PI/2;R=-p-e*Math.cos(D),N=e*Math.sin(D),b=-e*Math.cos(D),L=U*m}else if(T<=i+a){const U=(T-i)/a;R=-p+U*t,N=e,b=0,L=m+U*v}else{const U=(T-i-a)/i,D=U*Math.PI/2;R=p+e*Math.sin(D),N=e*Math.cos(D),b=e*Math.sin(D),L=m+v+U*m}const x=Math.max(0,Math.min(1,L/_));let A=0;T===0?A=-.5/o:T===w&&(A=.5/o);for(let U=0;U<=o;U++){const D=U/o,G=D*Math.PI*2,V=Math.sin(G),k=Math.cos(G);y.x=-N*k,y.y=R,y.z=N*V,u.push(y.x,y.y,y.z),M.set(-N*k,b,N*V),M.normalize(),h.push(M.x,M.y,M.z),d.push(D+A,x)}if(T>0){const U=(T-1)*E;for(let D=0;D<o;D++){const G=U+D,V=U+D+1,k=T*E+D,H=T*E+D+1;l.push(G,V,k),l.push(V,H,k)}}}this.setIndex(l),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class yu extends gn{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const a=[],l=[],u=[],h=[],d=new J,p=new Ze;l.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let m=0,v=3;m<=t;m++,v+=3){const _=i+m/t*o;d.x=e*Math.cos(_),d.y=e*Math.sin(_),l.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(l[v]/e+1)/2,p.y=(l[v+1]/e+1)/2,h.push(p.x,p.y)}for(let m=1;m<=t;m++)a.push(m,m+1,0);this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends gn{constructor(e=1,t=1,i=1,o=32,a=1,l=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:h};const d=this;o=Math.floor(o),a=Math.floor(a);const p=[],m=[],v=[],_=[];let w=0;const E=[],M=i/2;let y=0;T(),l===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(p),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(_,2));function T(){const R=new J,N=new J;let b=0;const x=(t-e)/i;for(let A=0;A<=a;A++){const U=[],D=A/a,G=D*(t-e)+e;for(let V=0;V<=o;V++){const k=V/o,H=k*h+u,ee=Math.sin(H),he=Math.cos(H);N.x=G*ee,N.y=-D*i+M,N.z=G*he,m.push(N.x,N.y,N.z),R.set(ee,x,he).normalize(),v.push(R.x,R.y,R.z),_.push(k,1-D),U.push(w++)}E.push(U)}for(let A=0;A<o;A++)for(let U=0;U<a;U++){const D=E[U][A],G=E[U+1][A],V=E[U+1][A+1],k=E[U][A+1];(e>0||U!==0)&&(p.push(D,G,k),b+=3),(t>0||U!==a-1)&&(p.push(G,V,k),b+=3)}d.addGroup(y,b,0),y+=b}function L(R){const N=w,b=new Ze,x=new J;let A=0;const U=R===!0?e:t,D=R===!0?1:-1;for(let V=1;V<=o;V++)m.push(0,M*D,0),v.push(0,D,0),_.push(.5,.5),w++;const G=w;for(let V=0;V<=o;V++){const H=V/o*h+u,ee=Math.cos(H),he=Math.sin(H);x.x=U*he,x.y=M*D,x.z=U*ee,m.push(x.x,x.y,x.z),v.push(0,D,0),b.x=ee*.5+.5,b.y=he*.5*D+.5,_.push(b.x,b.y),w++}for(let V=0;V<o;V++){const k=N+V,H=G+V;R===!0?p.push(H,H+1,k):p.push(H+1,H,k),A+=3}d.addGroup(y,A,R===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ol extends Fn{constructor(e=1,t=1,i=32,o=1,a=!1,l=0,u=Math.PI*2){super(0,e,t,i,o,a,l,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:u}}static fromJSON(e){return new ol(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bp extends gn{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const a=[],l=[];u(o),d(i),p(),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(a.slice(),3)),this.setAttribute("uv",new At(l,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function u(T){const L=new J,R=new J,N=new J;for(let b=0;b<t.length;b+=3)_(t[b+0],L),_(t[b+1],R),_(t[b+2],N),h(L,R,N,T)}function h(T,L,R,N){const b=N+1,x=[];for(let A=0;A<=b;A++){x[A]=[];const U=T.clone().lerp(R,A/b),D=L.clone().lerp(R,A/b),G=b-A;for(let V=0;V<=G;V++)V===0&&A===b?x[A][V]=U:x[A][V]=U.clone().lerp(D,V/G)}for(let A=0;A<b;A++)for(let U=0;U<2*(b-A)-1;U++){const D=Math.floor(U/2);U%2===0?(v(x[A][D+1]),v(x[A+1][D]),v(x[A][D])):(v(x[A][D+1]),v(x[A+1][D+1]),v(x[A+1][D]))}}function d(T){const L=new J;for(let R=0;R<a.length;R+=3)L.x=a[R+0],L.y=a[R+1],L.z=a[R+2],L.normalize().multiplyScalar(T),a[R+0]=L.x,a[R+1]=L.y,a[R+2]=L.z}function p(){const T=new J;for(let L=0;L<a.length;L+=3){T.x=a[L+0],T.y=a[L+1],T.z=a[L+2];const R=M(T)/2/Math.PI+.5,N=y(T)/Math.PI+.5;l.push(R,1-N)}w(),m()}function m(){for(let T=0;T<l.length;T+=6){const L=l[T+0],R=l[T+2],N=l[T+4],b=Math.max(L,R,N),x=Math.min(L,R,N);b>.9&&x<.1&&(L<.2&&(l[T+0]+=1),R<.2&&(l[T+2]+=1),N<.2&&(l[T+4]+=1))}}function v(T){a.push(T.x,T.y,T.z)}function _(T,L){const R=T*3;L.x=e[R+0],L.y=e[R+1],L.z=e[R+2]}function w(){const T=new J,L=new J,R=new J,N=new J,b=new Ze,x=new Ze,A=new Ze;for(let U=0,D=0;U<a.length;U+=9,D+=6){T.set(a[U+0],a[U+1],a[U+2]),L.set(a[U+3],a[U+4],a[U+5]),R.set(a[U+6],a[U+7],a[U+8]),b.set(l[D+0],l[D+1]),x.set(l[D+2],l[D+3]),A.set(l[D+4],l[D+5]),N.copy(T).add(L).add(R).divideScalar(3);const G=M(N);E(b,D+0,T,G),E(x,D+2,L,G),E(A,D+4,R,G)}}function E(T,L,R,N){N<0&&T.x===1&&(l[L]=T.x-1),R.x===0&&R.z===0&&(l[L]=N/2/Math.PI+.5)}function M(T){return Math.atan2(T.z,-T.x)}function y(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bp(e.vertices,e.indices,e.radius,e.detail)}}class aM{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,o=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)i=this.getPoint(l/e),a+=i.distanceTo(o),t.push(a),o=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let o=0;const a=i.length;let l;t?l=t:l=e*i[a-1];let u=0,h=a-1,d;for(;u<=h;)if(o=Math.floor(u+(h-u)/2),d=i[o]-l,d<0)u=o+1;else if(d>0)h=o-1;else{h=o;break}if(o=h,i[o]===l)return o/(a-1);const p=i[o],v=i[o+1]-p,_=(l-p)/v;return(o+_)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);const l=this.getPoint(o),u=this.getPoint(a),h=t||(l.isVector2?new Ze:new J);return h.copy(u).sub(l).normalize(),h}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new J,o=[],a=[],l=[],u=new J,h=new Lt;for(let _=0;_<=e;_++){const w=_/e;o[_]=this.getTangentAt(w,new J)}a[0]=new J,l[0]=new J;let d=Number.MAX_VALUE;const p=Math.abs(o[0].x),m=Math.abs(o[0].y),v=Math.abs(o[0].z);p<=d&&(d=p,i.set(1,0,0)),m<=d&&(d=m,i.set(0,1,0)),v<=d&&i.set(0,0,1),u.crossVectors(o[0],i).normalize(),a[0].crossVectors(o[0],u),l[0].crossVectors(o[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),l[_]=l[_-1].clone(),u.crossVectors(o[_-1],o[_]),u.length()>Number.EPSILON){u.normalize();const w=Math.acos(St(o[_-1].dot(o[_]),-1,1));a[_].applyMatrix4(h.makeRotationAxis(u,w))}l[_].crossVectors(o[_],a[_])}if(t===!0){let _=Math.acos(St(a[0].dot(a[e]),-1,1));_/=e,o[0].dot(u.crossVectors(a[0],a[e]))>0&&(_=-_);for(let w=1;w<=e;w++)a[w].applyMatrix4(h.makeRotationAxis(o[w],_*w)),l[w].crossVectors(o[w],a[w])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Zg(s,e,t,i,o){const a=(i-e)*.5,l=(o-t)*.5,u=s*s,h=s*u;return(2*t-2*i+a+l)*h+(-3*t+3*i-2*a-l)*u+a*s+t}class lM extends aM{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){const i=t,o=this.points,a=(o.length-1)*e,l=Math.floor(a),u=a-l,h=o[l===0?l:l-1],d=o[l],p=o[l>o.length-2?o.length-1:l+1],m=o[l>o.length-3?o.length-1:l+2];return i.set(Zg(u,h.x,d.x,p.x,m.x),Zg(u,h.y,d.y,p.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new Ze().fromArray(o))}return this}}class Su extends gn{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:o},t=Math.floor(t),o=St(o,0,Math.PI*2);const a=[],l=[],u=[],h=[],d=[],p=1/t,m=new J,v=new Ze,_=new J,w=new J,E=new J;let M=0,y=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:M=e[T+1].x-e[T].x,y=e[T+1].y-e[T].y,_.x=y*1,_.y=-M,_.z=y*0,E.copy(_),_.normalize(),h.push(_.x,_.y,_.z);break;case e.length-1:E.normalize(),h.push(E.x,E.y,E.z);break;default:M=e[T+1].x-e[T].x,y=e[T+1].y-e[T].y,_.x=y*1,_.y=-M,_.z=y*0,w.copy(_),_.x+=E.x,_.y+=E.y,_.z+=E.z,_.normalize(),h.push(_.x,_.y,_.z),E.copy(w)}for(let T=0;T<=t;T++){const L=i+T*p*o,R=Math.sin(L),N=Math.cos(L);for(let b=0;b<=e.length-1;b++){m.x=e[b].x*R,m.y=e[b].y,m.z=e[b].x*N,l.push(m.x,m.y,m.z),v.x=T/t,v.y=b/(e.length-1),u.push(v.x,v.y);const x=h[3*b+0]*R,A=h[3*b+1],U=h[3*b+0]*N;d.push(x,A,U)}}for(let T=0;T<t;T++)for(let L=0;L<e.length-1;L++){const R=L+T*e.length,N=R,b=R+e.length,x=R+e.length+1,A=R+1;a.push(N,b,A),a.push(x,A,b)}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("uv",new At(u,2)),this.setAttribute("normal",new At(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.points,e.segments,e.phiStart,e.phiLength)}}class Ap extends bp{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ap(e.radius,e.detail)}}class yn extends gn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const a=e/2,l=t/2,u=Math.floor(i),h=Math.floor(o),d=u+1,p=h+1,m=e/u,v=t/h,_=[],w=[],E=[],M=[];for(let y=0;y<p;y++){const T=y*v-l;for(let L=0;L<d;L++){const R=L*m-a;w.push(R,-T,0),E.push(0,0,1),M.push(L/u),M.push(1-y/h)}}for(let y=0;y<h;y++)for(let T=0;T<u;T++){const L=T+d*y,R=T+d*(y+1),N=T+1+d*(y+1),b=T+1+d*y;_.push(L,R,b),_.push(R,N,b)}this.setIndex(_),this.setAttribute("position",new At(w,3)),this.setAttribute("normal",new At(E,3)),this.setAttribute("uv",new At(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rp extends gn{constructor(e=.5,t=1,i=32,o=1,a=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:a,thetaLength:l},i=Math.max(3,i),o=Math.max(1,o);const u=[],h=[],d=[],p=[];let m=e;const v=(t-e)/o,_=new J,w=new Ze;for(let E=0;E<=o;E++){for(let M=0;M<=i;M++){const y=a+M/i*l;_.x=m*Math.cos(y),_.y=m*Math.sin(y),h.push(_.x,_.y,_.z),d.push(0,0,1),w.x=(_.x/t+1)/2,w.y=(_.y/t+1)/2,p.push(w.x,w.y)}m+=v}for(let E=0;E<o;E++){const M=E*(i+1);for(let y=0;y<i;y++){const T=y+M,L=T,R=T+i+1,N=T+i+2,b=T+1;u.push(L,R,b),u.push(R,N,b)}}this.setIndex(u),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jn extends gn{constructor(e=1,t=32,i=16,o=0,a=Math.PI*2,l=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:a,thetaStart:l,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(l+u,Math.PI);let d=0;const p=[],m=new J,v=new J,_=[],w=[],E=[],M=[];for(let y=0;y<=i;y++){const T=[],L=y/i,R=l+L*u,N=e*Math.cos(R),b=Math.sqrt(e*e-N*N);let x=0;y===0&&l===0?x=.5/t:y===i&&h===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const U=A/t,D=o+U*a;m.x=-b*Math.cos(D),m.y=N,m.z=b*Math.sin(D),w.push(m.x,m.y,m.z),v.copy(m).normalize(),E.push(v.x,v.y,v.z),M.push(U+x,1-L),T.push(d++)}p.push(T)}for(let y=0;y<i;y++)for(let T=0;T<t;T++){const L=p[y][T+1],R=p[y][T],N=p[y+1][T],b=p[y+1][T+1];(y!==0||l>0)&&_.push(L,R,b),(y!==i-1||h<Math.PI)&&_.push(R,N,b)}this.setIndex(_),this.setAttribute("position",new At(w,3)),this.setAttribute("normal",new At(E,3)),this.setAttribute("uv",new At(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ps extends gn{constructor(e=1,t=.4,i=12,o=48,a=Math.PI*2,l=0,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:a,thetaStart:l,thetaLength:u},i=Math.floor(i),o=Math.floor(o);const h=[],d=[],p=[],m=[],v=new J,_=new J,w=new J;for(let E=0;E<=i;E++){const M=l+E/i*u;for(let y=0;y<=o;y++){const T=y/o*a;_.x=(e+t*Math.cos(M))*Math.cos(T),_.y=(e+t*Math.cos(M))*Math.sin(T),_.z=t*Math.sin(M),d.push(_.x,_.y,_.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),w.subVectors(_,v).normalize(),p.push(w.x,w.y,w.z),m.push(y/o),m.push(E/i)}}for(let E=1;E<=i;E++)for(let M=1;M<=o;M++){const y=(o+1)*E+M-1,T=(o+1)*(E-1)+M-1,L=(o+1)*(E-1)+M,R=(o+1)*E+M;h.push(y,T,R),h.push(T,L,R)}this.setIndex(h),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Wo(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const o=s[t][i];if(Jg(o))o.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone();else if(Array.isArray(o))if(Jg(o[0])){const a=[];for(let l=0,u=o.length;l<u;l++)a[l]=o[l].clone();e[t][i]=a}else e[t][i]=o.slice();else e[t][i]=o}}return e}function ri(s){const e={};for(let t=0;t<s.length;t++){const i=Wo(s[t]);for(const o in i)e[o]=i[o]}return e}function Jg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cM(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ix(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const nl={clone:Wo,merge:ri};var uM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uM,this.fragmentShader=fM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wo(e.uniforms),this.uniformsGroups=cM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const l=this.uniforms[o].value;l&&l.isTexture?t.uniforms[o]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[o]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[o]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[o]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[o]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[o]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[o]={type:"m4",value:l.toArray()}:t.uniforms[o]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const o=e.uniforms[i];switch(this.uniforms[i]={},o.type){case"t":this.uniforms[i].value=t[o.value]||null;break;case"c":this.uniforms[i].value=new pt().setHex(o.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(o.value);break;case"v3":this.uniforms[i].value=new J().fromArray(o.value);break;case"v4":this.uniforms[i].value=new en().fromArray(o.value);break;case"m3":this.uniforms[i].value=new gt().fromArray(o.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(o.value);break;default:this.uniforms[i].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rx extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vt extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hM extends ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=sp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dM extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pM extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mu extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mM extends Mu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fh=new Lt,ev=new J,tv=new J;class Cp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ev.setFromMatrixPosition(e.matrixWorld),t.position.copy(ev),tv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,o){Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,l=o?o.z/a.x:1,u=o?o.w/a.y:1,h=o?o.x/a.x:0,d=o?o.y/a.y:0;e.coordinateSystem===el||e.reversedDepth?t.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+d,0,0,.5,.5,0,0,0,1),t.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bc=new J,zc=new Ur,cr=new J;class sx extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,zc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const o=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bc,zc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,cr.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const as=new J,nv=new Ze,iv=new Ze;class Ei extends sx{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,nv,iv),t.subVectors(iv,nv)}setViewOffset(e,t,i,o,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qa*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,a=-.5*o;const l=this.view;if(this.view!==null&&this.view.enabled){const h=l.fullWidth,d=l.fullHeight;a+=l.offsetX*o/h,t-=l.offsetY*i/d,o*=l.width/h,i*=l.height/d}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gM extends Cp{constructor(){super(new Ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Vo*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rv extends Mu{constructor(e,t,i=0,o=Math.PI/3,a=0,l=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=i,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new gM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class vM extends Cp{constructor(){super(new Ei(90,1,.5,500)),this.isPointLightShadow=!0}}class Qd extends Mu{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new vM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pp extends sx{constructor(e=-1,t=1,i=1,o=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=i-e,l=i+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,u,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _M extends Cp{constructor(){super(new Pp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xM extends Mu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new _M}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Io=-90,No=1;class Lp extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ei(Io,No,e,t);o.layers=this.layers,this.add(o);const a=new Ei(Io,No,e,t);a.layers=this.layers,this.add(a);const l=new Ei(Io,No,e,t);l.layers=this.layers,this.add(l);const u=new Ei(Io,No,e,t);u.layers=this.layers,this.add(u);const h=new Ei(Io,No,e,t);h.layers=this.layers,this.add(h);const d=new Ei(Io,No,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,a,l,u,h]=t;for(const d of t)this.remove(d);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,u,h,d,p]=this.children,m=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(i,0,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,2,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,3,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(i,4,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,o),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(m,v,_),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}}class yM extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class SM{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=MM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function MM(){this._document.hidden===!1&&this.reset()}const sv=new Lt;class wM{constructor(e,t,i=0,o=1/0){this.ray=new xu(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Mp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sv),this}intersectObject(e,t=!0,i=[]){return Zd(e,this,i,t),i.sort(ov),i}intersectObjects(e,t=!0,i=[]){for(let o=0,a=e.length;o<a;o++)Zd(e[o],this,i,t);return i.sort(ov),i}}function ov(s,e){return s.distance-e.distance}function Zd(s,e,t,i){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const a=s.children;for(let l=0,u=a.length;l<u;l++)Zd(a[l],e,t,!0)}}function av(s,e,t,i){const o=EM(i);switch(t){case O_:return s*e;case mp:return s*e/o.components*o.byteLength;case gp:return s*e/o.components*o.byteLength;case Gs:return s*e*2/o.components*o.byteLength;case vp:return s*e*2/o.components*o.byteLength;case B_:return s*e*3/o.components*o.byteLength;case pr:return s*e*4/o.components*o.byteLength;case _p:return s*e*4/o.components*o.byteLength;case jc:case Kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sd:case wd:return Math.max(s,16)*Math.max(e,8)/4;case yd:case Md:return Math.max(s,8)*Math.max(e,8)/2;case Ed:case Td:case Ad:case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bd:case ru:case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wd:case Xd:case qd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Yd:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*8;case su:case jd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EM(s){switch(s){case Ti:case D_:return{byteLength:1,components:1};case Ja:case U_:case ai:return{byteLength:2,components:1};case dp:case pp:return{byteLength:2,components:4};case mr:case hp:case ki:return{byteLength:4,components:1};case F_:case k_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rp}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ox(){let s=null,e=!1,t=null,i=null;function o(a,l){i=s.requestAnimationFrame(o),t(a,l)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function TM(s){const e=new WeakMap;function t(h,d){const p=h.array,m=h.usage,v=p.byteLength,_=s.createBuffer();s.bindBuffer(d,_),s.bufferData(d,p,m),h.onUploadCallback();let w;if(p instanceof Float32Array)w=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)w=s.HALF_FLOAT;else if(p instanceof Uint16Array)w=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)w=s.SHORT;else if(p instanceof Uint32Array)w=s.UNSIGNED_INT;else if(p instanceof Int32Array)w=s.INT;else if(p instanceof Int8Array)w=s.BYTE;else if(p instanceof Uint8Array)w=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)w=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:w,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function i(h,d,p){const m=d.array,v=d.updateRanges;if(s.bindBuffer(p,h),v.length===0)s.bufferSubData(p,0,m);else{v.sort(o);let _=0;for(let w=1;w<v.length;w++){const E=v[_],M=v[w];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++_,v[_]=M)}v.length=_+1;for(let w=0,E=v.length;w<E;w++){const M=v[w];s.bufferSubData(p,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(h,d){return h.start-d.start}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=e.get(h);d&&(s.deleteBuffer(d.buffer),e.delete(h))}function u(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,t(h,d));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,h,d),p.version=h.version}}return{get:a,remove:l,update:u}}var bM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AM=`#ifdef USE_ALPHAHASH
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
#endif`,RM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IM=`#ifdef USE_AOMAP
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
#endif`,NM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,DM=`#ifdef USE_BATCHING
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
#endif`,UM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,BM=`#ifdef USE_IRIDESCENCE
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
#endif`,zM=`#ifdef USE_BUMPMAP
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
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jM=`#define PI 3.141592653589793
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
} // validated`,KM=`vec3 transformedNormal = objectNormal;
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
#endif`,QM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",nw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iw=`#ifdef USE_ENVMAP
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
#endif`,rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sw=`#ifdef USE_ENVMAP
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
#endif`,ow=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aw=`#ifdef USE_ENVMAP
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
#endif`,lw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hw=`#ifdef USE_GRADIENTMAP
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
}`,dw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vw=`#ifdef USE_ANISOTROPY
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
#endif`,_w=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mw=`PhysicalMaterial material;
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
#endif`,ww=`uniform sampler2D dfgLUT;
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
}`,Ew=`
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
#endif`,Tw=`#if defined( RE_IndirectDiffuse )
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
#endif`,bw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Aw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uw=`#if defined( USE_POINTS_UV )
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
#endif`,Fw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ow=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bw=`#if defined( USE_MORPHCOLORS )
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
#endif`,zw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vw=`#ifdef USE_MORPHTARGETS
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
#endif`,Gw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ww=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$w=`#ifdef USE_NORMALMAP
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
#endif`,jw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uE=`float getShadowMask() {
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
}`,fE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hE=`#ifdef USE_SKINNING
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
#endif`,dE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pE=`#ifdef USE_SKINNING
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
#endif`,mE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_E=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xE=`#ifdef USE_TRANSMISSION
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
#endif`,yE=`#ifdef USE_TRANSMISSION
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
#endif`,SE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bE=`uniform sampler2D t2D;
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
}`,AE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`uniform float backgroundBlurriness;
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
}`,CE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LE=`#include <common>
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
}`,IE=`#if DEPTH_PACKING == 3200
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
}`,NE=`#define DISTANCE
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
}`,DE=`#define DISTANCE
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`uniform float scale;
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
}`,OE=`uniform vec3 diffuse;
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
}`,BE=`#include <common>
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
}`,zE=`uniform vec3 diffuse;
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
}`,VE=`#define LAMBERT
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
}`,GE=`#define LAMBERT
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
}`,HE=`#define MATCAP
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
}`,WE=`#define MATCAP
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
}`,XE=`#define NORMAL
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
}`,qE=`#define NORMAL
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
}`,YE=`#define PHONG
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
}`,$E=`#define PHONG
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
}`,jE=`#define STANDARD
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
}`,KE=`#define STANDARD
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
}`,QE=`#define TOON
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
}`,ZE=`#define TOON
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
}`,JE=`uniform float size;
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
}`,eT=`uniform vec3 diffuse;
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
}`,tT=`#include <common>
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
}`,nT=`uniform vec3 color;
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
}`,iT=`uniform float rotation;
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
}`,rT=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:bM,alphahash_pars_fragment:AM,alphamap_fragment:RM,alphamap_pars_fragment:CM,alphatest_fragment:PM,alphatest_pars_fragment:LM,aomap_fragment:IM,aomap_pars_fragment:NM,batching_pars_vertex:DM,batching_vertex:UM,begin_vertex:FM,beginnormal_vertex:kM,bsdfs:OM,iridescence_fragment:BM,bumpmap_pars_fragment:zM,clipping_planes_fragment:VM,clipping_planes_pars_fragment:GM,clipping_planes_pars_vertex:HM,clipping_planes_vertex:WM,color_fragment:XM,color_pars_fragment:qM,color_pars_vertex:YM,color_vertex:$M,common:jM,defaultnormal_vertex:KM,displacementmap_pars_vertex:QM,displacementmap_vertex:ZM,emissivemap_fragment:JM,emissivemap_pars_fragment:ew,colorspace_fragment:tw,colorspace_pars_fragment:nw,envmap_fragment:iw,envmap_common_pars_fragment:rw,envmap_pars_fragment:sw,envmap_pars_vertex:ow,envmap_physical_pars_fragment:vw,envmap_vertex:aw,fog_vertex:lw,fog_pars_vertex:cw,fog_fragment:uw,fog_pars_fragment:fw,gradientmap_pars_fragment:hw,lightmap_pars_fragment:dw,lights_lambert_fragment:pw,lights_lambert_pars_fragment:mw,lights_pars_begin:gw,lights_toon_fragment:_w,lights_toon_pars_fragment:xw,lights_phong_fragment:yw,lights_phong_pars_fragment:Sw,lights_physical_fragment:Mw,lights_physical_pars_fragment:ww,lights_fragment_begin:Ew,lights_fragment_maps:Tw,lights_fragment_end:bw,lightprobes_pars_fragment:Aw,logdepthbuf_fragment:Rw,logdepthbuf_pars_fragment:Cw,logdepthbuf_pars_vertex:Pw,logdepthbuf_vertex:Lw,map_fragment:Iw,map_pars_fragment:Nw,map_particle_fragment:Dw,map_particle_pars_fragment:Uw,metalnessmap_fragment:Fw,metalnessmap_pars_fragment:kw,morphinstance_vertex:Ow,morphcolor_vertex:Bw,morphnormal_vertex:zw,morphtarget_pars_vertex:Vw,morphtarget_vertex:Gw,normal_fragment_begin:Hw,normal_fragment_maps:Ww,normal_pars_fragment:Xw,normal_pars_vertex:qw,normal_vertex:Yw,normalmap_pars_fragment:$w,clearcoat_normal_fragment_begin:jw,clearcoat_normal_fragment_maps:Kw,clearcoat_pars_fragment:Qw,iridescence_pars_fragment:Zw,opaque_fragment:Jw,packing:eE,premultiplied_alpha_fragment:tE,project_vertex:nE,dithering_fragment:iE,dithering_pars_fragment:rE,roughnessmap_fragment:sE,roughnessmap_pars_fragment:oE,shadowmap_pars_fragment:aE,shadowmap_pars_vertex:lE,shadowmap_vertex:cE,shadowmask_pars_fragment:uE,skinbase_vertex:fE,skinning_pars_vertex:hE,skinning_vertex:dE,skinnormal_vertex:pE,specularmap_fragment:mE,specularmap_pars_fragment:gE,tonemapping_fragment:vE,tonemapping_pars_fragment:_E,transmission_fragment:xE,transmission_pars_fragment:yE,uv_pars_fragment:SE,uv_pars_vertex:ME,uv_vertex:wE,worldpos_vertex:EE,background_vert:TE,background_frag:bE,backgroundCube_vert:AE,backgroundCube_frag:RE,cube_vert:CE,cube_frag:PE,depth_vert:LE,depth_frag:IE,distance_vert:NE,distance_frag:DE,equirect_vert:UE,equirect_frag:FE,linedashed_vert:kE,linedashed_frag:OE,meshbasic_vert:BE,meshbasic_frag:zE,meshlambert_vert:VE,meshlambert_frag:GE,meshmatcap_vert:HE,meshmatcap_frag:WE,meshnormal_vert:XE,meshnormal_frag:qE,meshphong_vert:YE,meshphong_frag:$E,meshphysical_vert:jE,meshphysical_frag:KE,meshtoon_vert:QE,meshtoon_frag:ZE,points_vert:JE,points_frag:eT,shadow_vert:tT,shadow_frag:nT,sprite_vert:iT,sprite_frag:rT};class Ip extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new ex(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new si(5,5,5),a=new bi({name:"CubemapFromEquirect",uniforms:Wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:Os});a.uniforms.tEquirect.value=t;const l=new ke(o,a),u=t.minFilter;return t.minFilter===Bo&&(t.minFilter=mi),new Lp(1,10,this).update(e,l),t.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,i,o);e.setRenderTarget(a)}}class ax{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lp(1,10,null),this._boxMesh=new ke(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hs||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const o=this._boxMesh,a=this._cubeCamera;o.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function du(s,e,t){return new Ip(s,{minFilter:Bo,generateMipmaps:e,type:ai,colorSpace:au,depthBuffer:t})}function $o(s,e,t){return new bi({name:s,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:oi,blending:Os,depthTest:!1,depthWrite:!1})}function lv(s){return $o(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cv(s){return $o(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const sT=256,uv=256,oT=512;class aT{constructor(e){this._cubeMapGenerator=new ax(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const o=t*9-1,a=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,l=Math.min(Math.max(uu(6/a),16),sT),u=Math.min(2*l,uv),h=2/u,d=2/l,p=Math.max(Math.sqrt(Math.max(a*a-d*d/3-h*h/6,0)),.25*d);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=du(l,!1,!1),i.texture.minFilter=mi);const m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lT());const v=this._blurMaterial.uniforms;return v.envMap.value=m.texture,v.falloff.value=-.5/(p*p),v.level.value=Math.log2(m.width/u),v.sourceSize.value=u,v.radius.value=l>16?Math.ceil(4*p/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===hs||e.mapping===Vs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(uu(o),uv),oT);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=du(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function lT(){return $o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const $e={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},hr={basic:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ri([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ri([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new pt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ri([$e.points,$e.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ri([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ri([$e.common,$e.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ri([$e.sprite,$e.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ri([$e.common,$e.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ri([$e.lights,$e.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};hr.physical={uniforms:ri([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Vc={r:0,b:0,g:0},cT=new Lt,lx=new gt;lx.set(-1,0,0,0,1,0,0,0,1);function uT(s,e,t,i,o,a){const l=new pt(0);let u=o===!0?0:1,h,d,p=null,m=0,v=null,_=new WeakMap,w=null;function E(N){let b=N.isScene===!0?N.background:null;if(b&&b.isTexture){const x=b.mapping;(x===hs||x===Vs||x===Yc||x===$c)&&N.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=M(N):b=e.get(b)}return b}function M(N){const b=N.background;let x=_.get(N);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},_.set(N,x));const A=N.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==A){const U=b.image;if(!(U&&(b.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;w===null&&(w=new aT(s)),x.renderTarget=w.fromTexture(b,A,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function y(N){let b=!1;const x=E(N);x===null?L(l,u):x&&x.isColor&&(L(x,1),b=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function T(N,b){const x=E(b);x&&x.isCubeTexture?(d===void 0&&(d=new ke(new si(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Wo(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cT.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(lx),d.material.toneMapped=Tt.getTransfer(x.colorSpace)!==zt,(p!==x||m!==x.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,p=x,m=x.version,v=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new ke(new yn(2,2),new bi({name:"BackgroundMaterial",uniforms:Wo(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||m!==x.version||v!==s.toneMapping)&&(h.material.needsUpdate=!0,p=x,m=x.version,v=s.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null))}function L(N,b){N.getRGB(Vc,ix(s)),t.buffers.color.setClear(Vc.r,Vc.g,Vc.b,b,a)}function R(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),_=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return l},setClearColor:function(N,b=1){l.set(N),u=b,L(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(N){u=N,L(l,u)},render:y,addToRenderList:T,dispose:R}}function fT(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=v(null);let a=o,l=!1;function u(G,V,k,H,ee){let he=!1;const q=m(G,H,k,V);a!==q&&(a=q,d(a.object)),he=_(G,H,k,ee),he&&w(G,H,k,ee),ee!==null&&e.update(ee,s.ELEMENT_ARRAY_BUFFER),(he||l)&&(l=!1,R(G,V,k,H),ee!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function h(){return s.createVertexArray()}function d(G){return s.bindVertexArray(G)}function p(G){return s.deleteVertexArray(G)}function m(G,V,k,H){const ee=H.wireframe===!0;let he=i[V.id];he===void 0&&(he={},i[V.id]=he);const q=G.isInstancedMesh===!0?G.id:0;let O=he[q];O===void 0&&(O={},he[q]=O);let Q=O[k.id];Q===void 0&&(Q={},O[k.id]=Q);let j=Q[ee];return j===void 0&&(j=v(h()),Q[ee]=j),j}function v(G){const V=[],k=[],H=[];for(let ee=0;ee<t;ee++)V[ee]=0,k[ee]=0,H[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:H,object:G,attributes:{},index:null}}function _(G,V,k,H){const ee=a.attributes,he=V.attributes;let q=0;const O=k.getAttributes();for(const Q in O)if(O[Q].location>=0){const B=ee[Q];let ne=he[Q];if(ne===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(ne=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(ne=G.instanceColor)),B===void 0||B.attribute!==ne||ne&&B.data!==ne.data)return!0;q++}return a.attributesNum!==q||a.index!==H}function w(G,V,k,H){const ee={},he=V.attributes;let q=0;const O=k.getAttributes();for(const Q in O)if(O[Q].location>=0){let B=he[Q];B===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(B=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(B=G.instanceColor));const ne={};ne.attribute=B,B&&B.data&&(ne.data=B.data),ee[Q]=ne,q++}a.attributes=ee,a.attributesNum=q,a.index=H}function E(){const G=a.newAttributes;for(let V=0,k=G.length;V<k;V++)G[V]=0}function M(G){y(G,0)}function y(G,V){const k=a.newAttributes,H=a.enabledAttributes,ee=a.attributeDivisors;k[G]=1,H[G]===0&&(s.enableVertexAttribArray(G),H[G]=1),ee[G]!==V&&(s.vertexAttribDivisor(G,V),ee[G]=V)}function T(){const G=a.newAttributes,V=a.enabledAttributes;for(let k=0,H=V.length;k<H;k++)V[k]!==G[k]&&(s.disableVertexAttribArray(k),V[k]=0)}function L(G,V,k,H,ee,he,q){q===!0?s.vertexAttribIPointer(G,V,k,ee,he):s.vertexAttribPointer(G,V,k,H,ee,he)}function R(G,V,k,H){E();const ee=H.attributes,he=k.getAttributes(),q=V.defaultAttributeValues;for(const O in he){const Q=he[O];if(Q.location>=0){let j=ee[O];if(j===void 0&&(O==="instanceMatrix"&&G.instanceMatrix&&(j=G.instanceMatrix),O==="instanceColor"&&G.instanceColor&&(j=G.instanceColor)),j!==void 0){const B=j.normalized,ne=j.itemSize,Pe=e.get(j);if(Pe===void 0)continue;const oe=Pe.buffer,ye=Pe.type,be=Pe.bytesPerElement,Ue=ye===s.INT||ye===s.UNSIGNED_INT||j.gpuType===hp;if(j.isInterleavedBufferAttribute){const Se=j.data,Xe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Ke=j.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let nt=0;nt<Q.locationSize;nt++)y(Q.location+nt,Se.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let nt=0;nt<Q.locationSize;nt++)M(Q.location+nt);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let nt=0;nt<Q.locationSize;nt++)L(Q.location+nt,ne/Q.locationSize,ye,B,Xe*be,(Ke+ne/Q.locationSize*nt)*be,Ue)}else{if(j.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)y(Q.location+Se,j.meshPerAttribute);G.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<Q.locationSize;Se++)M(Q.location+Se);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Se=0;Se<Q.locationSize;Se++)L(Q.location+Se,ne/Q.locationSize,ye,B,ne*be,ne/Q.locationSize*Se*be,Ue)}}else if(q!==void 0){const B=q[O];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(Q.location,B);break;case 3:s.vertexAttrib3fv(Q.location,B);break;case 4:s.vertexAttrib4fv(Q.location,B);break;default:s.vertexAttrib1fv(Q.location,B)}}}}T()}function N(){U();for(const G in i){const V=i[G];for(const k in V){const H=V[k];for(const ee in H){const he=H[ee];for(const q in he)p(he[q].object),delete he[q];delete H[ee]}}delete i[G]}}function b(G){if(i[G.id]===void 0)return;const V=i[G.id];for(const k in V){const H=V[k];for(const ee in H){const he=H[ee];for(const q in he)p(he[q].object),delete he[q];delete H[ee]}}delete i[G.id]}function x(G){for(const V in i){const k=i[V];for(const H in k){const ee=k[H];if(ee[G.id]===void 0)continue;const he=ee[G.id];for(const q in he)p(he[q].object),delete he[q];delete ee[G.id]}}}function A(G){for(const V in i){const k=i[V],H=G.isInstancedMesh===!0?G.id:0,ee=k[H];if(ee!==void 0){for(const he in ee){const q=ee[he];for(const O in q)p(q[O].object),delete q[O];delete ee[he]}delete k[H],Object.keys(k).length===0&&delete i[V]}}}function U(){D(),l=!0,a!==o&&(a=o,d(a.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:U,resetDefaultState:D,dispose:N,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:E,enableAttribute:M,disableUnusedAttributes:T}}function hT(s,e,t){let i;function o(h){i=h}function a(h,d){s.drawArrays(i,h,d),t.update(d,i,1)}function l(h,d,p){p!==0&&(s.drawArraysInstanced(i,h,d,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,p);let v=0;for(let _=0;_<p;_++)v+=d[_];t.update(v,i,1)}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function dT(s,e,t,i){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function l(x){return!(x!==pr&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(x){const A=x===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ti&&x!==ki&&!A&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const p=h(d);p!==d&&(dt("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:u,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:m,maxTextures:_,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:T,maxVaryings:L,maxFragmentUniforms:R,maxSamples:N,samples:b}}function pT(s){const e=this;let t=null,i=0,o=!1,a=!1;const l=new Ui,u=new gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const _=m.length!==0||v||i!==0||o;return o=v,i=m.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,v){t=p(m,v,0)},this.setState=function(m,v,_){const w=m.clippingPlanes,E=m.clipIntersection,M=m.clipShadows,y=s.get(m);if(!o||w===null||w.length===0||a&&!M)a?p(null):d();else{const T=a?0:i,L=T*4;let R=y.clippingState||null;h.value=R,R=p(w,v,L,_);for(let N=0;N!==L;++N)R[N]=t[N];y.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(m,v,_,w){const E=m!==null?m.length:0;let M=null;if(E!==0){if(M=h.value,w!==!0||M===null){const y=_+E*4,T=v.matrixWorldInverse;u.getNormalMatrix(T),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,R=_;L!==E;++L,R+=4)l.copy(m[L]).applyMatrix4(T,u),l.normal.toArray(M,R),M[R+3]=l.constant}h.value=M,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}const fv=256,mT=3,gT=20,cx=256,ux=16,vT=3,_T=new J,xT=new pt;class il{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ax(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,o=100,a={}){const{size:l=256,position:u=_T}=a,h=this._renderer;this._setSize(l);const d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const m=h.autoClear,v=h.autoClearColor,_=h.autoClearDepth,w=h.autoClearStencil,E=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,E===null&&(e.background=h.getClearColor(xT));const M=new Lp(i,o,p);return M.position.copy(u),M.update(h,e),h.autoClear=m,h.autoClearColor=v,h.autoClearDepth=_,h.autoClearStencil=w,e.background=E,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fv,uu(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===Vs?this._setSize(e.image.length===0?fv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=du(e,!1,!1),i=Math.log2(e)-mT;for(let o=0;o<=i;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=du(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yT(),this._integrationMaterial=ST());const t=this._cubeSize,i=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ux);for(let l=0;l<=i;l++){const u=il.lodToRoughness(l,i);if(l>i-vT)a.roughness.value=u,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{const h=u>0?Math.log2(t)+.5*Math.log2(6/(cx*Math.pow(u,4)))+.5:0;o.roughness.value=u,o.lodBias.value=h,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MT());const i=this._blurMaterial,o=i.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),o.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function yT(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cx}u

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
	`)}function ST(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ux}},`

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
	`)}function MT(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gT}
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
	`)}function wT(s){let e=new WeakMap,t=new WeakMap,i=null;function o(v,_=!1){return v==null?null:_?l(v):a(v)}function a(v){if(v&&v.isTexture){const _=v.mapping;if(_===Yc||_===$c)if(e.has(v)){const w=e.get(v).texture;return u(w,v.mapping)}else{const w=v.image;if(w&&w.height>0){const E=new Ip(w.height);return E.fromEquirectangularTexture(s,v),e.set(v,E),v.addEventListener("dispose",d),u(E.texture,v.mapping)}else return null}}return v}function l(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const _=v.mapping,w=_===Yc||_===$c,E=_===hs||_===Vs;if(w||E){let M=t.get(v);const y=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return i===null&&(i=new il(s)),M=w?i.fromEquirectangular(v,M):i.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,t.set(v,M),M.texture;if(M!==void 0)return M.texture;{const T=v.image;return w&&T&&T.height>0||E&&T&&h(T)?(i===null&&(i=new il(s)),M=w?i.fromEquirectangular(v):i.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,t.set(v,M),v.addEventListener("dispose",p),M.texture):null}}}return v}function u(v,_){return _===Yc?v.mapping=hs:_===$c&&(v.mapping=Vs),v}function h(v){let _=0;const w=6;for(let E=0;E<w;E++)v[E]!==void 0&&_++;return _===w}function d(v){const _=v.target;_.removeEventListener("dispose",d);const w=e.get(_);w!==void 0&&(e.delete(_),w.dispose())}function p(v){const _=v.target;_.removeEventListener("dispose",p);const w=t.get(_);w!==void 0&&(t.delete(_),w.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:m}}function ET(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const o=s.getExtension(i);return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Nr("WebGLRenderer: "+i+" extension not supported."),o}}}function TT(s,e,t,i){const o={},a=new WeakMap,l=new FinalizationRegistry(w=>delete o[w]);function u(w){h(w.target)}function h(w){w.index!==null&&e.remove(w.index);for(const M in w.attributes)e.remove(w.attributes[M]);w.removeEventListener("dispose",u),delete o[w.id],l.unregister(w);const E=a.get(w);E&&(e.remove(E),a.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function d(w,E){return o[E.id]!==void 0||(E.addEventListener("dispose",u),o[E.id]=new WeakRef(E),l.register(E,E.id,E),t.memory.geometries++),E}function p(w){const E=w.attributes;for(const M in E)e.update(E[M],s.ARRAY_BUFFER)}function m(w){const E=w.index,M=w.attributes.position;let y=0;if(M===void 0)return;const T=E!==null?E.count:M.count-1,L=M.count>=65535?K_:j_,R=new L(Math.ceil(T/3)*6,1),N=R.array;if(E!==null){const x=E.array;y=E.version;for(let A=0,U=0;A<T;A+=3){const D=x[A+0],G=x[A+1],V=x[A+2];N[U++]=D,N[U++]=G,N[U++]=G,N[U++]=V,N[U++]=V,N[U++]=D}}else{y=M.version;for(let x=0,A=0;x<T;x+=3){const U=x+0,D=x+1,G=x+2;N[A++]=U,N[A++]=D,N[A++]=D,N[A++]=G,N[A++]=G,N[A++]=U}}R.version=y;const b=a.get(w);b&&e.remove(b),a.set(w,R)}function v(w){const E=a.get(w);if(E){const M=w.index;M!==null&&E.version<M.version&&m(w)}else m(w);return a.get(w)}function _(){for(const w in o){const E=o[w].deref();E!==void 0&&h(E)}}return{get:d,update:p,getWireframeAttribute:v,dispose:_}}function bT(s,e,t){let i;function o(m){i=m}let a,l;function u(m){a=m.type,l=m.bytesPerElement}function h(m,v){s.drawElements(i,v,a,m*l),t.update(v,i,1)}function d(m,v,_){_!==0&&(s.drawElementsInstanced(i,v,a,m*l,_),t.update(v,i,_))}function p(m,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,m,0,_);let E=0;for(let M=0;M<_;M++)E+=v[M];t.update(E,i,1)}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function AT(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,u){switch(t.calls++,l){case s.TRIANGLES:t.triangles+=u*(a/3);break;case s.LINES:t.lines+=u*(a/2);break;case s.LINE_STRIP:t.lines+=u*(a-1);break;case s.LINE_LOOP:t.lines+=u*a;break;case s.POINTS:t.points+=u*a;break;default:Ut("WebGLInfo: Unknown draw mode:",l);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function RT(s,e,t){const i=new WeakMap,o=new en;function a(l,u,h){const d=l.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0;let v=i.get(u);if(v===void 0||v.count!==m){let D=function(){A.dispose(),i.delete(u),u.removeEventListener("dispose",D)};var _=D;v!==void 0&&v.texture.dispose();const w=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],L=u.morphAttributes.color||[];let R=0;w===!0&&(R=1),E===!0&&(R=2),M===!0&&(R=3);let N=u.attributes.position.count*R,b=1;N>e.maxTextureSize&&(b=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const x=new Float32Array(N*b*4*m),A=new q_(x,N,b,m);A.type=ki,A.needsUpdate=!0;const U=R*4;for(let G=0;G<m;G++){const V=y[G],k=T[G],H=L[G],ee=N*b*4*G;for(let he=0;he<V.count;he++){const q=he*U;w===!0&&(o.fromBufferAttribute(V,he),x[ee+q+0]=o.x,x[ee+q+1]=o.y,x[ee+q+2]=o.z,x[ee+q+3]=0),E===!0&&(o.fromBufferAttribute(k,he),x[ee+q+4]=o.x,x[ee+q+5]=o.y,x[ee+q+6]=o.z,x[ee+q+7]=0),M===!0&&(o.fromBufferAttribute(H,he),x[ee+q+8]=o.x,x[ee+q+9]=o.y,x[ee+q+10]=o.z,x[ee+q+11]=H.itemSize===4?o.w:1)}}v={count:m,texture:A,size:new Ze(N,b)},i.set(u,v),u.addEventListener("dispose",D)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",l.morphTexture,t);else{let w=0;for(let M=0;M<d.length;M++)w+=d[M];const E=u.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",E),h.getUniforms().setValue(s,"morphTargetInfluences",d)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:a}}function CT(s,e,t,i,o){let a=new WeakMap;function l(d){const p=o.render.frame,m=d.geometry,v=e.get(d,m);if(a.get(v)!==p&&(e.update(v),a.set(v,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),a.get(d)!==p&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){const _=d.skeleton;a.get(_)!==p&&(_.update(),a.set(_,p))}return v}function u(){a=new WeakMap}function h(d){const p=d.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}const PT={[op]:"LINEAR_TONE_MAPPING",[ap]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[fp]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[up]:"CUSTOM_TONE_MAPPING"};function LT(s,e,t,i,o,a){const l=new li(e,t,{type:s,depthBuffer:o,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,h=null,d=null;const p=new gn;p.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new At([0,2,0,0,2,0],2));const m=new rx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new ke(p,m),_=new Pp(-1,1,1,-1,0,1);let w=null,E=null,M=!1,y,T=null,L=[],R=!1,N=performance.now();this.setSize=function(b,x){l.setSize(b,x),u!==null&&u.setSize(b,x),h!==null&&h.setSize(b,x);for(let A=0;A<L.length;A++){const U=L[A];U.setSize&&U.setSize(b,x)}},this.setEffects=function(b){L=b,R=L.length>0&&L[0].isRenderPass===!0;const x=l.width,A=l.height;L.length>0&&u===null&&(u=new li(x,A,{type:ai,depthBuffer:!1,stencilBuffer:!1}),h=new li(x,A,{type:ai,depthBuffer:!1,stencilBuffer:!1}));const U=o===!0&&L.some(D=>D.needsDepthTexture===!0);U!==(l.depthTexture!==null)&&(U===!0&&d===null&&(d=new Go(x,A),a===!0&&(d.format=Lr,d.type=zo)),l.dispose(),l.depthTexture=U?d:null,l.resolveDepthBuffer=U,l.storeMultisampledDepthBuffer=U);for(let D=0;D<L.length;D++){const G=L[D];G.setSize&&G.setSize(x,A),U&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(d)}},this.begin=function(b,x){if(M||b.toneMapping===Dr&&L.length===0)return!1;if(T=x,x!==null){const A=x.width,U=x.height;(l.width!==A||l.height!==U)&&this.setSize(A,U)}return R===!1&&b.setRenderTarget(l),y=b.toneMapping,b.toneMapping=Dr,!0},this.hasRenderPass=function(){return R},this.end=function(b){b.toneMapping=y,M=!0;const x=performance.now(),A=(x-N)/1e3;N=x;let U=l,D=u;for(let G=0;G<L.length;G++){const V=L[G];V.enabled!==!1&&(V.render(b,D,U,A),V.needsSwap!==!1&&(U=D,D=D===u?h:u))}if(w!==b.outputColorSpace||E!==b.toneMapping){w=b.outputColorSpace,E=b.toneMapping,m.defines={},Tt.getTransfer(w)===zt&&(m.defines.SRGB_TRANSFER="");const G=PT[E];G&&(m.defines[G]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=U.texture,b.setRenderTarget(T),b.render(v,_),T=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),p.dispose(),m.dispose()}}const fx=new ei,hx=new Go(1,1),dx=new tx(1),px=new q_,mx=new G1,gx=new ex,hv=[],dv=[],pv=new Float32Array(16),mv=new Float32Array(9),gv=new Float32Array(4);function jo(s,e,t){const i=s[0];if(i<=0||i>0)return s;const o=e*t;let a=hv[o];if(a===void 0&&(a=new Float32Array(o),hv[o]=a),e!==0){i.toArray(a,0);for(let l=1,u=0;l!==e;++l)u+=t,s[l].toArray(a,u)}return a}function Rn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Cn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function wu(s,e){let t=dv[e];t===void 0&&(t=new Int32Array(e),dv[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function IT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function NT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2fv(this.addr,e),Cn(t,e)}}function DT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;s.uniform3fv(this.addr,e),Cn(t,e)}}function UT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4fv(this.addr,e),Cn(t,e)}}function FT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;gv.set(i),s.uniformMatrix2fv(this.addr,!1,gv),Cn(t,i)}}function kT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;mv.set(i),s.uniformMatrix3fv(this.addr,!1,mv),Cn(t,i)}}function OT(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;pv.set(i),s.uniformMatrix4fv(this.addr,!1,pv),Cn(t,i)}}function BT(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2iv(this.addr,e),Cn(t,e)}}function VT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;s.uniform3iv(this.addr,e),Cn(t,e)}}function GT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4iv(this.addr,e),Cn(t,e)}}function HT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function WT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;s.uniform2uiv(this.addr,e),Cn(t,e)}}function XT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;s.uniform3uiv(this.addr,e),Cn(t,e)}}function qT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;s.uniform4uiv(this.addr,e),Cn(t,e)}}function Eu(s){return s.version===0&&(s.compareFunction=G_,s.needsUpdate=!0),s}function YT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_2D_SHADOW?a=Eu(hx):a=fx,t.setTexture2D(e||a,o)}function $T(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||mx,o)}function jT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Eu(dx):a=gx,t.setTextureCube(e||a,o)}function KT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||px,o)}function QT(s){switch(s){case 5126:return IT;case 35664:return NT;case 35665:return DT;case 35666:return UT;case 35674:return FT;case 35675:return kT;case 35676:return OT;case 5124:case 35670:return BT;case 35667:case 35671:return zT;case 35668:case 35672:return VT;case 35669:case 35673:return GT;case 5125:return HT;case 36294:return WT;case 36295:return XT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return KT}}function ZT(s,e){s.uniform1fv(this.addr,e)}function JT(s,e){const t=jo(e,this.size,2);s.uniform2fv(this.addr,t)}function e2(s,e){const t=jo(e,this.size,3);s.uniform3fv(this.addr,t)}function t2(s,e){const t=jo(e,this.size,4);s.uniform4fv(this.addr,t)}function n2(s,e){const t=jo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function i2(s,e){const t=jo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function r2(s,e){const t=jo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s2(s,e){s.uniform1iv(this.addr,e)}function o2(s,e){s.uniform2iv(this.addr,e)}function a2(s,e){s.uniform3iv(this.addr,e)}function l2(s,e){s.uniform4iv(this.addr,e)}function c2(s,e){s.uniform1uiv(this.addr,e)}function u2(s,e){s.uniform2uiv(this.addr,e)}function f2(s,e){s.uniform3uiv(this.addr,e)}function h2(s,e){s.uniform4uiv(this.addr,e)}function d2(s,e,t){const i=this.cache,o=e.length,a=wu(t,o);Rn(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));let l;this.type===s.SAMPLER_2D_SHADOW?l=Eu(hx):l=fx;for(let u=0;u!==o;++u)t.setTexture2D(e[u]||l,a[u])}function p2(s,e,t){const i=this.cache,o=e.length,a=wu(t,o);Rn(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));for(let l=0;l!==o;++l)t.setTexture3D(e[l]||mx,a[l])}function m2(s,e,t){const i=this.cache,o=e.length,a=wu(t,o);Rn(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=Eu(dx):l=gx;for(let u=0;u!==o;++u)t.setTextureCube(e[u]||l,a[u])}function g2(s,e,t){const i=this.cache,o=e.length,a=wu(t,o);Rn(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));for(let l=0;l!==o;++l)t.setTexture2DArray(e[l]||px,a[l])}function v2(s){switch(s){case 5126:return ZT;case 35664:return JT;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return r2;case 5124:case 35670:return s2;case 35667:case 35671:return o2;case 35668:case 35672:return a2;case 35669:case 35673:return l2;case 5125:return c2;case 36294:return u2;case 36295:return f2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}class _2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=QT(t.type)}}class x2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v2(t.type)}}class y2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let a=0,l=o.length;a!==l;++a){const u=o[a];u.setValue(e,t[u.id],i)}}}const kh=/(\w+)(\])?(\[|\.)?/g;function vv(s,e){s.seq.push(e),s.map[e.id]=e}function S2(s,e,t){const i=s.name,o=i.length;for(kh.lastIndex=0;;){const a=kh.exec(i),l=kh.lastIndex;let u=a[1];const h=a[2]==="]",d=a[3];if(h&&(u=u|0),d===void 0||d==="["&&l+2===o){vv(t,d===void 0?new _2(u,s,e):new x2(u,s,e));break}else{let m=t.map[u];m===void 0&&(m=new y2(u),vv(t,m)),t=m}}}class Jc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){const u=e.getActiveUniform(t,l),h=e.getUniformLocation(t,u.name);S2(u,h,this)}const o=[],a=[];for(const l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(l):a.push(l);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let a=0,l=t.length;a!==l;++a){const u=t[a],h=i[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,a=e.length;o!==a;++o){const l=e[o];l.id in t&&i.push(l)}return i}}function _v(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const M2=37297;let w2=0;function E2(s,e){const t=s.split(`
`),i=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=o;l<a;l++){const u=l+1;i.push(`${u===e?">":" "} ${u}: ${t[l]}`)}return i.join(`
`)}const xv=new gt;function T2(s){Tt._getMatrix(xv,Tt.workingColorSpace,s);const e=`mat3( ${xv.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case lu:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yv(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+E2(s.getShaderSource(e),u)}else return a}function b2(s,e){const t=T2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const A2={[op]:"Linear",[ap]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[fp]:"AgX",[_u]:"Neutral",[up]:"Custom"};function R2(s,e){const t=A2[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gc=new J;function C2(){Tt.getLuminanceCoefficients(Gc);const s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function L2(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I2(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=s.getActiveAttrib(e,o),l=a.name;let u=1;a.type===s.FLOAT_MAT2&&(u=2),a.type===s.FLOAT_MAT3&&(u=3),a.type===s.FLOAT_MAT4&&(u=4),t[l]={type:a.type,location:s.getAttribLocation(e,l),locationSize:u}}return t}function Ha(s){return s!==""}function Sv(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(s){return s.replace(N2,D2)}function D2(s,e){const t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jd(t)}const U2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wv(s){return s.replace(U2,F2)}function F2(s,e,t,i){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Ev(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const k2={[Wa]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};function O2(s){return k2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const B2={[Vs]:"ENVMAP_MODE_REFRACTION"};function z2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":B2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const V2={[sp]:"ENVMAP_BLENDING_MULTIPLY",[o1]:"ENVMAP_BLENDING_MIX",[a1]:"ENVMAP_BLENDING_ADD"};function G2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":V2[s.combine]||"ENVMAP_BLENDING_NONE"}function H2(s,e,t,i){const o=s.getContext(),a=t.defines;let l=t.vertexShader,u=t.fragmentShader;const h=O2(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=z2(t),m=G2(t),v=P2(t),_=L2(a),w=o.createProgram();let E,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ha).join(`
`),E.length>0&&(E+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ha).join(`
`),M.length>0&&(M+=`
`)):(E=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),M=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?yt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?R2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,b2("linearToOutputTexel",t.outputColorSpace),C2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),l=Jd(l),l=Sv(l,t),l=Mv(l,t),u=Jd(u),u=Sv(u,t),u=Mv(u,t),l=wv(l),u=wv(u),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,E=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,M=["#define varying in",t.glslVersion===wg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const T=y+E+l,L=y+M+u,R=_v(o,o.VERTEX_SHADER,T),N=_v(o,o.FRAGMENT_SHADER,L);o.attachShader(w,R),o.attachShader(w,N),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function b(D){if(s.debug.checkShaderErrors){const G=o.getProgramInfoLog(w)||"",V=o.getShaderInfoLog(R)||"",k=o.getShaderInfoLog(N)||"",H=G.trim(),ee=V.trim(),he=k.trim();let q=!0,O=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,R,N);else{const Q=yv(o,R,"vertex"),j=yv(o,N,"fragment");Ut("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+Q+`
`+j)}else H!==""?dt("WebGLProgram: Program Info Log:",H):(ee===""||he==="")&&(O=!1);O&&(D.diagnostics={runnable:q,programLog:H,vertexShader:{log:ee,prefix:E},fragmentShader:{log:he,prefix:M}})}o.deleteShader(R),o.deleteShader(N),x=new Jc(o,w),A=I2(o,w)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=o.getProgramParameter(w,M2)),U},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=R,this.fragmentShader=N,this}let W2=0;class X2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(i)===!1&&(o.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new q2(e),t.set(e,i)),i}}class q2{constructor(e){this.id=W2++,this.code=e,this.usedTimes=0}}function Y2(s){return s===Gs||s===ru||s===su}function $2(s,e,t,i,o,a){const l=new Mp,u=new X2,h=new Set,d=[],p=new Map,m=i.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return h.add(x),x===0?"uv":`uv${x}`}function w(x,A,U,D,G,V){const k=D.fog,H=G.geometry,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,he=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||ee,he),O=v[x.type];let Q=i.precision;x.precision!==null&&(Q=i.getMaxPrecision(x.precision),Q!==x.precision&&dt("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,B=j!==void 0?j.length:0;let ne=0;H.morphAttributes.position!==void 0&&(ne=1),H.morphAttributes.normal!==void 0&&(ne=2),H.morphAttributes.color!==void 0&&(ne=3);let Pe,oe,ye,be;if(O){const Ge=hr[O];Pe=Ge.vertexShader,oe=Ge.fragmentShader}else{Pe=x.vertexShader,oe=x.fragmentShader;const Ge=u.getVertexShaderStage(x),ut=u.getFragmentShaderStage(x);u.update(x,Ge,ut),ye=Ge.id,be=ut.id}const Ue=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Xe=G.isInstancedMesh===!0,Ke=G.isBatchedMesh===!0,nt=!!x.map,Rt=!!x.matcap,Ct=!!q,vt=Ct&&q.isPMREMTexture===!0,ln=!!x.aoMap,Xt=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,Ln=!!x.displacementMap,Kt=!!x.emissiveMap,rn=!!x.metalnessMap,In=!!x.roughnessMap,Bn=x.anisotropy>0,te=x.clearcoat>0,zn=x.diffuseRoughness>0,Ot=x.dispersion>0,Ft=x.retroreflectivity>0,z=x.iridescence>0,$=x.sheen>0,Te=x.transmission>0,Ee=Bn&&!!x.anisotropyMap,F=te&&!!x.clearcoatMap,C=te&&!!x.clearcoatNormalMap,se=te&&!!x.clearcoatRoughnessMap,we=zn&&!!x.diffuseRoughnessMap,ve=z&&!!x.iridescenceMap,De=z&&!!x.iridescenceThicknessMap,Fe=$&&!!x.sheenColorMap,pe=$&&!!x.sheenRoughnessMap,me=!!x.specularMap,Le=!!x.specularColorMap,Ye=!!x.specularIntensityMap,Y=Te&&!!x.transmissionMap,ge=Te&&!!x.thicknessMap,Ae=!!x.gradientMap,Ne=!!x.alphaMap,Be=x.alphaTest>0,_e=!!x.alphaHash,Me=!!x.extensions;let W=Dr;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(W=s.toneMapping);const ot=vt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:oe,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Ke,batchingColor:Ke&&G._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&G.instanceColor!==null,instancingMorph:Xe&&G.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:nt,matcap:Rt,envMap:Ct,envMapMode:Ct&&q.mapping,envMapPMREM:vt,envMapMaxLod:vt?ot.length-1:null,envMapSize:vt?ot[0].width:null,aoMap:ln,lightMap:Xt,bumpMap:Pn,normalMap:Nt,displacementMap:Ln,emissiveMap:Kt,normalMapObjectSpace:Nt&&x.normalMapType===u1,normalMapTangentSpace:Nt&&x.normalMapType===ou,packedNormalMap:Nt&&x.normalMapType===ou&&Y2(x.normalMap.format),metalnessMap:rn,roughnessMap:In,anisotropy:Bn,anisotropyMap:Ee,clearcoat:te,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:se,diffuseRoughness:zn,diffuseRoughnessMap:we,dispersion:Ot,retroreflection:Ft,iridescence:z,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:$,sheenColorMap:Fe,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Le,specularIntensityMap:Ye,transmission:Te,transmissionMap:Y,thicknessMap:ge,gradientMap:Ae,opaque:x.transparent===!1&&x.blending===Xa&&x.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Be,alphaHash:_e,combine:x.combine,mapUv:nt&&_(x.map.channel),aoMapUv:ln&&_(x.aoMap.channel),lightMapUv:Xt&&_(x.lightMap.channel),bumpMapUv:Pn&&_(x.bumpMap.channel),normalMapUv:Nt&&_(x.normalMap.channel),displacementMapUv:Ln&&_(x.displacementMap.channel),emissiveMapUv:Kt&&_(x.emissiveMap.channel),metalnessMapUv:rn&&_(x.metalnessMap.channel),roughnessMapUv:In&&_(x.roughnessMap.channel),anisotropyMapUv:Ee&&_(x.anisotropyMap.channel),clearcoatMapUv:F&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&_(x.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(x.sheenRoughnessMap.channel),specularMapUv:me&&_(x.specularMap.channel),specularColorMapUv:Le&&_(x.specularColorMap.channel),specularIntensityMapUv:Ye&&_(x.specularIntensityMap.channel),transmissionMapUv:Y&&_(x.transmissionMap.channel),thicknessMapUv:ge&&_(x.thicknessMap.channel),alphaMapUv:Ne&&_(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Nt||Bn),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!H.attributes.uv&&(nt||Ne),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:W,decodeVideoTexture:nt&&x.map.isVideoTexture===!0&&Tt.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qi,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&x.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=h.has(1),Ve.vertexUv2s=h.has(2),Ve.vertexUv3s=h.has(3),h.clear(),Ve}function E(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)A.push(U),A.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(M(A,x),y(A,x)),A.push(x.customProgramCacheKey),A.join()}function M(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function y(x,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),x.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),x.push(l.mask)}function T(x){const A=v[x.type];let U;if(A){const D=hr[A];U=nl.clone(D.uniforms)}else U=x.uniforms;return U}function L(x,A){let U=p.get(A);return U!==void 0?++U.usedTimes:(U=new H2(s,A,x,o),d.push(U),p.set(A,U)),U}function R(x){if(--x.usedTimes===0){const A=d.indexOf(x);d[A]=d[d.length-1],d.pop(),p.delete(x.cacheKey),x.destroy()}}function N(x){u.remove(x)}function b(){u.dispose()}return{getParameters:w,getProgramCacheKey:E,getUniforms:T,acquireProgram:L,releaseProgram:R,releaseShaderCache:N,programs:d,dispose:b}}function j2(){let s=new WeakMap;function e(l){return s.has(l)}function t(l){let u=s.get(l);return u===void 0&&(u={},s.set(l,u)),u}function i(l){s.delete(l)}function o(l,u,h){s.get(l)[u]=h}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:a}}function K2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Tv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bv(){const s=[];let e=0;const t=[],i=[],o=[];function a(){e=0,t.length=0,i.length=0,o.length=0}function l(v){let _=0;return v.isInstancedMesh&&(_+=2),v.isSkinnedMesh&&(_+=1),_}function u(v,_,w,E,M,y){let T=s[e];return T===void 0?(T={id:v.id,object:v,geometry:_,material:w,materialVariant:l(v),groupOrder:E,renderOrder:v.renderOrder,z:M,group:y},s[e]=T):(T.id=v.id,T.object=v,T.geometry=_,T.material=w,T.materialVariant=l(v),T.groupOrder=E,T.renderOrder=v.renderOrder,T.z=M,T.group=y),e++,T}function h(v,_,w,E,M,y,T){T.reversedDepth===!0&&(M=-M);const L=u(v,_,w,E,M,y);w.transmission>0?i.push(L):w.transparent===!0?o.push(L):t.push(L)}function d(v,_,w,E,M,y){const T=u(v,_,w,E,M,y);w.transmission>0?i.unshift(T):w.transparent===!0?o.unshift(T):t.unshift(T)}function p(v,_){t.length>1&&t.sort(v||K2),i.length>1&&i.sort(_||Tv),o.length>1&&o.sort(_||Tv)}function m(){for(let v=e,_=s.length;v<_;v++){const w=s[v];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:h,unshift:d,finish:m,sort:p}}function Q2(){let s=new WeakMap;function e(i,o){const a=s.get(i);let l;return a===void 0?(l=new bv,s.set(i,[l])):o>=a.length?(l=new bv,a.push(l)):l=a[o],l}function t(){s=new WeakMap}return{get:e,dispose:t}}function Z2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new pt};break;case"SpotLight":t={position:new J,direction:new J,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function J2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let eb=0;function tb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nb(s){const e=new Z2,t=J2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new J,a=new Lt,l=new Lt;function u(d){let p=0,m=0,v=0,_=0,w=0,E=0,M=0,y=0,T=0,L=0,R=0,N=0,b=0,x=0,A=0,U=0;d.sort(tb);for(let G=0,V=d.length;G<V;G++){const k=d[G],H=k.color,ee=k.intensity,he=k.distance;let q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Gs?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)p+=H.r*ee,m+=H.g*ee,v+=H.b*ee;else if(k.isSunLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Q=k.shadow,j=t.get(k);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[w]=j,i.sunShadowMap[w]=q;const B=Q.getViewportCount();for(let ne=0;ne<B;ne++)i.sunShadowMatrix[E+ne]=Q.getMatrix(ne),i.sunShadowCascade[E+ne]=Q._cascadeData[ne];E+=B,w++}i.sun[_]=O,_++}else if(k.isDirectionalLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Q=k.shadow,j=t.get(k);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[M]=j,i.directionalShadowMap[M]=q,i.directionalShadowMatrix[M]=k.shadow.matrix,N++}i.directional[M]=O,M++}else if(k.isSpotLight){const O=e.get(k);O.position.setFromMatrixPosition(k.matrixWorld),O.color.copy(H).multiplyScalar(ee),O.distance=he,O.coneCos=Math.cos(k.angle),O.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),O.decay=k.decay,i.spot[T]=O;const Q=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,Q.updateMatrices(k),k.castShadow&&U++),i.spotLightMatrix[T]=Q.matrix,k.castShadow){const j=t.get(k);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[T]=j,i.spotShadowMap[T]=q,x++}T++}else if(k.isRectAreaLight){const O=e.get(k);O.color.copy(H).multiplyScalar(ee),O.halfWidth.set(k.width*.5,0,0),O.halfHeight.set(0,k.height*.5,0),i.rectArea[L]=O,L++}else if(k.isPointLight){const O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),O.distance=k.distance,O.decay=k.decay,k.castShadow){const Q=k.shadow,j=t.get(k);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[y]=j,i.pointShadowMap[y]=q,i.pointShadowMatrix[y]=k.shadow.matrix,b++}i.point[y]=O,y++}else if(k.isHemisphereLight){const O=e.get(k);O.skyColor.copy(k.color).multiplyScalar(ee),O.groundColor.copy(k.groundColor).multiplyScalar(ee),i.hemi[R]=O,R++}}L>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=v;const D=i.hash;(D.sunLength!==_||D.directionalLength!==M||D.pointLength!==y||D.spotLength!==T||D.rectAreaLength!==L||D.hemiLength!==R||D.numSunShadows!==w||D.numDirectionalShadows!==N||D.numPointShadows!==b||D.numSpotShadows!==x||D.numSpotMaps!==A)&&(i.sun.length=_,i.directional.length=M,i.spot.length=T,i.rectArea.length=L,i.point.length=y,i.hemi.length=R,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-U,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=U,D.sunLength=_,D.directionalLength=M,D.pointLength=y,D.spotLength=T,D.rectAreaLength=L,D.hemiLength=R,D.numSunShadows=w,D.numDirectionalShadows=N,D.numPointShadows=b,D.numSpotShadows=x,D.numSpotMaps=A,i.version=eb++)}function h(d,p){let m=0,v=0,_=0,w=0,E=0,M=0;const y=p.matrixWorldInverse;for(let T=0,L=d.length;T<L;T++){const R=d[T];if(R.isSunLight){const N=i.sun[m];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(y),m++}else if(R.isDirectionalLight){const N=i.directional[v];N.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),v++}else if(R.isSpotLight){const N=i.spot[w];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),w++}else if(R.isRectAreaLight){const N=i.rectArea[E];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(y),l.identity(),a.copy(R.matrixWorld),a.premultiply(y),l.extractRotation(a),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),E++}else if(R.isPointLight){const N=i.point[_];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(y),_++}else if(R.isHemisphereLight){const N=i.hemi[M];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(y),M++}}}return{setup:u,setupView:h,state:i}}function Av(s){const e=new nb(s),t=[],i=[],o=[];function a(m){p.camera=m,t.length=0,i.length=0,o.length=0}function l(m){m.isLightProbeGrid?o.push(m):t.push(m)}function u(m){i.push(m)}function h(){e.setup(t),o.sort((m,v)=>m.priority-v.priority||m.id-v.id)}function d(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:i,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:h,setupLightsView:d,pushLight:l,pushShadow:u}}function ib(s){let e=new WeakMap;function t(o,a=0){const l=e.get(o);let u;return l===void 0?(u=new Av(s),e.set(o,[u])):a>=l.length?(u=new Av(s),l.push(u)):u=l[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}const rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sb=`uniform sampler2D shadow_pass;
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
}`,ob=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],ab=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Rv=new Lt,Ba=new J,Oh=new J;function lb(s,e,t){let i=new tl;const o=new Ze,a=new Ze,l=new en,u=new dM,h=new pM,d={},p=t.maxTextureSize,m={[zs]:oi,[oi]:zs,[Qi]:Qi},v=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:rb,fragmentShader:sb}),_=v.clone();_.defines.HORIZONTAL_PASS=1;const w=new gn;w.setAttribute("position",new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ke(w,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let y=this.type;this.render=function(b,x,A){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||b.length===0)return;this.type===VS&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);const U=s.getRenderTarget(),D=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Os),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=y!==this.type;k&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(ee=>ee.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,ee=b.length;H<ee;H++){const he=b[H],q=he.shadow;if(q===void 0){dt("WebGLShadowMap:",he,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);const O=q.getFrameExtents();o.multiply(O),a.copy(q.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/O.x),o.x=a.x*O.x,q.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/O.y),o.y=a.y*O.y,q.mapSize.y=a.y));const Q=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ga){if(he.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new li(o.x,o.y,{format:Gs,type:ai,minFilter:mi,magFilter:mi,generateMipmaps:!1}),q.map.texture.name=he.name+".shadowMap",q.map.depthTexture=new Go(o.x,o.y,ki),q.map.depthTexture.name=he.name+".shadowMapDepth",q.map.depthTexture.format=Or,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn}else he.isPointLight?(q.map=new Ip(o.x),q.map.depthTexture=new tx(o.x,mr)):(q.map=new li(o.x,o.y),q.map.depthTexture=new Go(o.x,o.y,mr)),q.map.depthTexture.name=he.name+".shadowMap",q.map.depthTexture.format=Or,this.type===Wa?(q.map.depthTexture.compareFunction=Q?V_:z_,q.map.depthTexture.minFilter=mi,q.map.depthTexture.magFilter=mi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==o.x||q.map.height!==o.y)&&q.map.setSize(o.x,o.y);const j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();he.isPointLight!==!0&&q.updateMatrices(he,A);const B=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:A.layers;for(let ne=0;ne<j;ne++){const Pe=q.getCamera(ne);if(he.isPointLight){const oe=q.camera,ye=q.matrix,be=he.distance||oe.far;be!==oe.far&&(oe.far=be,oe.updateProjectionMatrix()),Ba.setFromMatrixPosition(he.matrixWorld),oe.position.copy(Ba),Oh.copy(oe.position),Oh.add(ob[ne]),oe.up.copy(ab[ne]),oe.lookAt(Oh),oe.updateMatrixWorld(),ye.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Rv.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Rv,oe.coordinateSystem,oe.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,ne),s.clear();else{ne===0&&(s.setRenderTarget(q.map),s.clear());const oe=q.getViewport(ne);l.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),V.viewport(l)}i=q.getFrustum(ne),R(x,A,Pe,he,B,this.type)}q.isPointLightShadow!==!0&&this.type===Ga&&T(q,A),q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,s.setRenderTarget(U,D,G)};function T(b,x){const A=e.update(E);v.defines.VSM_SAMPLES!==b.blurSamples&&(v.defines.VSM_SAMPLES=b.blurSamples,_.defines.VSM_SAMPLES=b.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),b.mapPass===null?b.mapPass=new li(o.x,o.y,{format:Gs,type:ai}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),v.uniforms.shadow_pass.value=b.map.depthTexture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,A,v,E,null),_.uniforms.shadow_pass.value=b.mapPass.texture,_.uniforms.resolution.value.set(b.map.width,b.map.height),_.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,A,_,E,null)}function L(b,x,A,U){let D=null;const G=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(G!==void 0)D=G;else if(D=A.isPointLight===!0?h:u,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const V=D.uuid,k=x.uuid;let H=d[V];H===void 0&&(H={},d[V]=H);let ee=H[k];ee===void 0&&(ee=D.clone(),H[k]=ee,x.addEventListener("dispose",N)),D=ee}if(D.visible=x.visible,D.wireframe=x.wireframe,U===Ga?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:m[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const V=s.properties.get(D);V.light=A}return D}function R(b,x,A,U,D,G){if(b.visible===!1)return;if(b.layers.test(D)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&G===Ga)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const H=e.update(b),ee=b.material;if(Array.isArray(ee)){const he=H.groups;for(let q=0,O=he.length;q<O;q++){const Q=he[q],j=ee[Q.materialIndex];if(j&&j.visible){const B=L(b,j,U,G);b.onBeforeShadow(s,b,x,A,H,B,Q),s.renderBufferDirect(A,null,H,B,b,Q),b.onAfterShadow(s,b,x,A,H,B,Q)}}}else if(ee.visible){const he=L(b,ee,U,G);b.onBeforeShadow(s,b,x,A,H,he,null),s.renderBufferDirect(A,null,H,he,b,null),b.onAfterShadow(s,b,x,A,H,he,null)}}const k=b.children;for(let H=0,ee=k.length;H<ee;H++)R(k[H],x,A,U,D,G)}function N(b){b.target.removeEventListener("dispose",N);for(const A in d){const U=d[A],D=b.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function cb(s,e){function t(){let Y=!1;const ge=new en;let Ae=null;const Ne=new en(0,0,0,0);return{setMask:function(Be){Ae!==Be&&!Y&&(s.colorMask(Be,Be,Be,Be),Ae=Be)},setLocked:function(Be){Y=Be},setClear:function(Be,_e,Me,W,ot){ot===!0&&(Be*=W,_e*=W,Me*=W),ge.set(Be,_e,Me,W),Ne.equals(ge)===!1&&(s.clearColor(Be,_e,Me,W),Ne.copy(ge))},reset:function(){Y=!1,Ae=null,Ne.set(-1,0,0,0)}}}function i(){let Y=!1,ge=!1,Ae=null,Ne=null,Be=null;return{setReversed:function(_e){if(ge!==_e){const Me=e.get("EXT_clip_control");_e?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ge=_e;const W=Be;Be=null,this.setClear(W)}},getReversed:function(){return ge},setTest:function(_e){_e?Se(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(_e){Ae!==_e&&!Y&&(s.depthMask(_e),Ae=_e)},setFunc:function(_e){if(ge&&(_e=S1[_e]),Ne!==_e){switch(_e){case hd:s.depthFunc(s.NEVER);break;case dd:s.depthFunc(s.ALWAYS);break;case pd:s.depthFunc(s.LESS);break;case Za:s.depthFunc(s.LEQUAL);break;case md:s.depthFunc(s.EQUAL);break;case gd:s.depthFunc(s.GEQUAL);break;case vd:s.depthFunc(s.GREATER);break;case _d:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=_e}},setLocked:function(_e){Y=_e},setClear:function(_e){Be!==_e&&(Be=_e,ge&&(_e=1-_e),s.clearDepth(_e))},reset:function(){Y=!1,Ae=null,Ne=null,Be=null,ge=!1}}}function o(){let Y=!1,ge=null,Ae=null,Ne=null,Be=null,_e=null,Me=null,W=null,ot=null;return{setTest:function(Ve){Y||(Ve?Se(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(Ve){ge!==Ve&&!Y&&(s.stencilMask(Ve),ge=Ve)},setFunc:function(Ve,Ge,ut){(Ae!==Ve||Ne!==Ge||Be!==ut)&&(s.stencilFunc(Ve,Ge,ut),Ae=Ve,Ne=Ge,Be=ut)},setOp:function(Ve,Ge,ut){(_e!==Ve||Me!==Ge||W!==ut)&&(s.stencilOp(Ve,Ge,ut),_e=Ve,Me=Ge,W=ut)},setLocked:function(Ve){Y=Ve},setClear:function(Ve){ot!==Ve&&(s.clearStencil(Ve),ot=Ve)},reset:function(){Y=!1,ge=null,Ae=null,Ne=null,Be=null,_e=null,Me=null,W=null,ot=null}}}const a=new t,l=new i,u=new o;let h={};const d=new WeakMap;let p={},m={},v={},_=new WeakMap,w=[],E=null,M=!1,y=null,T=null,L=null,R=null,N=null,b=null,x=null,A=new pt(0,0,0),U=0,D=!1,G=null,V=null,k=null,H=null,ee=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,O=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=O>=1):Q.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=O>=2);let j=null,B={};const ne=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),oe=new en().fromArray(ne),ye=new en().fromArray(Pe);function be(Y,ge,Ae,Ne){const Be=new Uint8Array(4),_e=s.createTexture();s.bindTexture(Y,_e),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<Ae;Me++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(ge+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return _e}const Ue={};Ue[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),u.setClear(0),Se(s.DEPTH_TEST),l.setFunc(Za),Nt(!1),Ln(xg),Se(s.CULL_FACE),Xt(Os);function Se(Y){p[Y]!==!0&&(s.enable(Y),p[Y]=!0)}function Xe(Y){p[Y]!==!1&&(s.disable(Y),p[Y]=!1)}function Ke(Y,ge){return Y===s.FRAMEBUFFER?v[s.DRAW_FRAMEBUFFER]===ge&&v[s.READ_FRAMEBUFFER]===ge?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ge),v[s.DRAW_FRAMEBUFFER]=ge,v[s.READ_FRAMEBUFFER]=ge,!0):v[Y]===ge?!1:(s.bindFramebuffer(Y,ge),v[Y]=ge,!0)}function nt(Y){return Y===s.FRAMEBUFFER&&(Y=s.DRAW_FRAMEBUFFER),v[Y]||null}function Rt(Y,ge){let Ae=w,Ne=!1;if(Y){Ae=_.get(ge),Ae===void 0&&(Ae=[],_.set(ge,Ae));const Be=Y.textures;if(Ae.length!==Be.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Me=Be.length;_e<Me;_e++)Ae[_e]=s.COLOR_ATTACHMENT0+_e;Ae.length=Be.length,Ne=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(Ae)}function Ct(Y){return E!==Y?(s.useProgram(Y),E=Y,!0):!1}const vt={[Fo]:s.FUNC_ADD,[HS]:s.FUNC_SUBTRACT,[WS]:s.FUNC_REVERSE_SUBTRACT};vt[XS]=s.MIN,vt[qS]=s.MAX;const ln={[YS]:s.ZERO,[$S]:s.ONE,[jS]:s.SRC_COLOR,[L_]:s.SRC_ALPHA,[t1]:s.SRC_ALPHA_SATURATE,[JS]:s.DST_COLOR,[QS]:s.DST_ALPHA,[KS]:s.ONE_MINUS_SRC_COLOR,[I_]:s.ONE_MINUS_SRC_ALPHA,[e1]:s.ONE_MINUS_DST_COLOR,[ZS]:s.ONE_MINUS_DST_ALPHA,[n1]:s.CONSTANT_COLOR,[i1]:s.ONE_MINUS_CONSTANT_COLOR,[r1]:s.CONSTANT_ALPHA,[s1]:s.ONE_MINUS_CONSTANT_ALPHA};function Xt(Y,ge,Ae,Ne,Be,_e,Me,W,ot,Ve){if(Y===Os){M===!0&&(Xe(s.BLEND),M=!1);return}if(M===!1&&(Se(s.BLEND),M=!0),Y!==GS){if(Y!==y||Ve!==D){if((T!==Fo||N!==Fo)&&(s.blendEquation(s.FUNC_ADD),T=Fo,N=Fo),Ve)switch(Y){case Xa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case iu:s.blendFunc(s.ONE,s.ONE);break;case yg:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case iu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yg:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sg:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",Y);break}L=null,R=null,b=null,x=null,A.set(0,0,0),U=0,y=Y,D=Ve}return}Be=Be||ge,_e=_e||Ae,Me=Me||Ne,(ge!==T||Be!==N)&&(s.blendEquationSeparate(vt[ge],vt[Be]),T=ge,N=Be),(Ae!==L||Ne!==R||_e!==b||Me!==x)&&(s.blendFuncSeparate(ln[Ae],ln[Ne],ln[_e],ln[Me]),L=Ae,R=Ne,b=_e,x=Me),(W.equals(A)===!1||ot!==U)&&(s.blendColor(W.r,W.g,W.b,ot),A.copy(W),U=ot),y=Y,D=!1}function Pn(Y,ge){Y.side===Qi?Xe(s.CULL_FACE):Se(s.CULL_FACE);let Ae=Y.side===oi;ge&&(Ae=!Ae),Nt(Ae),Y.blending===Xa&&Y.transparent===!1?Xt(Os):Xt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),l.setFunc(Y.depthFunc),l.setTest(Y.depthTest),l.setMask(Y.depthWrite),a.setMask(Y.colorWrite);const Ne=Y.stencilWrite;u.setTest(Ne),Ne&&(u.setMask(Y.stencilWriteMask),u.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),u.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),rn(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(Y){G!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),G=Y)}function Ln(Y){Y!==BS?(Se(s.CULL_FACE),Y!==V&&(Y===xg?s.cullFace(s.BACK):Y===zS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),V=Y}function Kt(Y){Y!==k&&(q&&s.lineWidth(Y),k=Y)}function rn(Y,ge,Ae){Y?(Se(s.POLYGON_OFFSET_FILL),(H!==ge||ee!==Ae)&&(H=ge,ee=Ae,l.getReversed()&&(ge=-ge,Ae=-Ae),s.polygonOffset(ge,Ae))):Xe(s.POLYGON_OFFSET_FILL)}function In(Y){Y?Se(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function Bn(Y){Y===void 0&&(Y=s.TEXTURE0+he-1),j!==Y&&(s.activeTexture(Y),j=Y)}function te(Y,ge,Ae){Ae===void 0&&(j===null?Ae=s.TEXTURE0+he-1:Ae=j);let Ne=B[Ae];Ne===void 0&&(Ne={type:void 0,texture:void 0},B[Ae]=Ne),(Ne.type!==Y||Ne.texture!==ge)&&(j!==Ae&&(s.activeTexture(Ae),j=Ae),s.bindTexture(Y,ge||Ue[Y]),Ne.type=Y,Ne.texture=ge)}function zn(){const Y=B[j];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Ot(){try{s.compressedTexImage2D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function Ft(){try{s.compressedTexImage3D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function z(){try{s.texSubImage2D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function $(){try{s.texSubImage3D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function Te(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function F(){try{s.texStorage2D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function C(){try{s.texStorage3D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function se(){try{s.texImage2D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function we(){try{s.texImage3D(...arguments)}catch(Y){Ut("WebGLState:",Y)}}function ve(Y){return m[Y]!==void 0?m[Y]:s.getParameter(Y)}function De(Y,ge){m[Y]!==ge&&(s.pixelStorei(Y,ge),m[Y]=ge)}function Fe(Y){oe.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),oe.copy(Y))}function pe(Y){ye.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ye.copy(Y))}function me(Y,ge){let Ae=d.get(ge);Ae===void 0&&(Ae=new WeakMap,d.set(ge,Ae));let Ne=Ae.get(Y);Ne===void 0&&(Ne=s.getUniformBlockIndex(ge,Y.name),s.uniformBlockBinding(ge,Ne,Ne),Ae.set(Y,Ne))}function Le(Y,ge,Ae){const Be=d.get(ge).get(Y);h[Be]!==Ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Be,Ae),h[Be]=Ae)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),p={},m={},j=null,B={},v={},h={},_=new WeakMap,w=[],E=null,M=!1,y=null,T=null,L=null,R=null,N=null,b=null,x=null,A=new pt(0,0,0),U=0,D=!1,G=null,V=null,k=null,H=null,ee=null,oe.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),u.reset()}return{buffers:{color:a,depth:l,stencil:u},enable:Se,disable:Xe,bindFramebuffer:Ke,getBoundFramebuffer:nt,drawBuffers:Rt,useProgram:Ct,setBlending:Xt,setMaterial:Pn,setFlipSided:Nt,setCullFace:Ln,setLineWidth:Kt,setPolygonOffset:rn,setScissorTest:In,activeTexture:Bn,bindTexture:te,unbindTexture:zn,compressedTexImage2D:Ot,compressedTexImage3D:Ft,texImage2D:se,texImage3D:we,pixelStorei:De,getParameter:ve,updateUBOMapping:me,uniformBlockBinding:Le,texStorage2D:F,texStorage3D:C,texSubImage2D:z,texSubImage3D:$,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Fe,viewport:pe,reset:Ye}}function ub(s,e,t,i,o,a,l){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ze,p=new WeakMap,m=new Set;let v;const _=new WeakMap,w=new Set,E=new FinalizationRegistry(F=>w.delete(F));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,C){return M?new OffscreenCanvas(F,C):cu("canvas")}function T(F,C,se){let we=1;const ve=Ee(F);if((ve.width>se||ve.height>se)&&(we=se/Math.max(ve.width,ve.height)),we<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const De=Math.floor(we*ve.width),Fe=Math.floor(we*ve.height);v===void 0&&(v=y(De,Fe));const pe=C?y(De,Fe):v;return pe.width=De,pe.height=Fe,pe.getContext("2d").drawImage(F,0,0,De,Fe),dt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+De+"x"+Fe+")."),pe}else return"data"in F&&dt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),F;return F}function L(F){return F.type===ki&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function R(F){s.generateMipmap(F)}function N(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(F,C,se,we,ve,De=!1){if(F!==null){if(s[F]!==void 0)return s[F];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Fe;we&&(Fe=e.get("EXT_texture_norm16"),Fe||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=C;if(C===s.RED&&(se===s.FLOAT&&(pe=s.R32F),se===s.HALF_FLOAT&&(pe=s.R16F),se===s.UNSIGNED_BYTE&&(pe=s.R8),se===s.UNSIGNED_SHORT&&Fe&&(pe=Fe.R16_EXT),se===s.SHORT&&Fe&&(pe=Fe.R16_SNORM_EXT)),C===s.RED_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.R8UI),se===s.UNSIGNED_SHORT&&(pe=s.R16UI),se===s.UNSIGNED_INT&&(pe=s.R32UI),se===s.BYTE&&(pe=s.R8I),se===s.SHORT&&(pe=s.R16I),se===s.INT&&(pe=s.R32I)),C===s.RG&&(se===s.FLOAT&&(pe=s.RG32F),se===s.HALF_FLOAT&&(pe=s.RG16F),se===s.UNSIGNED_BYTE&&(pe=s.RG8),se===s.UNSIGNED_SHORT&&Fe&&(pe=Fe.RG16_EXT),se===s.SHORT&&Fe&&(pe=Fe.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RG8UI),se===s.UNSIGNED_SHORT&&(pe=s.RG16UI),se===s.UNSIGNED_INT&&(pe=s.RG32UI),se===s.BYTE&&(pe=s.RG8I),se===s.SHORT&&(pe=s.RG16I),se===s.INT&&(pe=s.RG32I)),C===s.RGB_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),se===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),se===s.UNSIGNED_INT&&(pe=s.RGB32UI),se===s.BYTE&&(pe=s.RGB8I),se===s.SHORT&&(pe=s.RGB16I),se===s.INT&&(pe=s.RGB32I)),C===s.RGBA_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),se===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),se===s.UNSIGNED_INT&&(pe=s.RGBA32UI),se===s.BYTE&&(pe=s.RGBA8I),se===s.SHORT&&(pe=s.RGBA16I),se===s.INT&&(pe=s.RGBA32I)),C===s.RGB&&(se===s.UNSIGNED_SHORT&&Fe&&(pe=Fe.RGB16_EXT),se===s.SHORT&&Fe&&(pe=Fe.RGB16_SNORM_EXT),se===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),se===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),C===s.RGBA){const me=De?lu:Tt.getTransfer(ve);se===s.FLOAT&&(pe=s.RGBA32F),se===s.HALF_FLOAT&&(pe=s.RGBA16F),se===s.UNSIGNED_BYTE&&(pe=me===zt?s.SRGB8_ALPHA8:s.RGBA8),se===s.UNSIGNED_SHORT&&Fe&&(pe=Fe.RGBA16_EXT),se===s.SHORT&&Fe&&(pe=Fe.RGBA16_SNORM_EXT),se===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),se===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function x(F,C){let se;return F?C===null||C===mr||C===zo?se=s.DEPTH24_STENCIL8:C===ki?se=s.DEPTH32F_STENCIL8:C===Ja&&(se=s.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===mr||C===zo?se=s.DEPTH_COMPONENT24:C===ki?se=s.DEPTH_COMPONENT32F:C===Ja&&(se=s.DEPTH_COMPONENT16),se}function A(F,C){return L(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==mi?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function U(F){const C=new WeakRef(F);i.get(F).__ref=C,w.add(C),E.register(F,C,C)}function D(F){const C=i.get(F).__ref;C!==void 0&&(w.delete(C),E.unregister(C))}function G(F){k(F.target)}function V(F){H(F.target)}function k(F){F.removeEventListener("dispose",G),D(F),he(F),F.isVideoTexture&&p.delete(F),F.isHTMLTexture&&m.delete(F)}function H(F){F.removeEventListener("dispose",V),D(F),O(F)}function ee(){for(const F of w){const C=F.deref();C!==void 0&&(C.isRenderTarget===!0?H(C):k(C))}w.clear(),m.clear()}function he(F){const C=i.get(F);if(C.__webglInit===void 0)return;const se=F.source,we=_.get(se);if(we){const ve=we[C.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&q(F),Object.keys(we).length===0&&_.delete(se)}i.remove(F)}function q(F){const C=i.get(F);s.deleteTexture(C.__webglTexture);const se=F.source,we=_.get(se);delete we[C.__cacheKey],l.memory.textures--}function O(F){const C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();const se=F.depthTexture;if(se&&se.renderTarget===F&&k(se),F.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(C.__webglFramebuffer[ve]))for(let De=0;De<C.__webglFramebuffer[ve].length;De++)s.deleteFramebuffer(C.__webglFramebuffer[ve][De]);else s.deleteFramebuffer(C.__webglFramebuffer[ve]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ve])}else{if(Array.isArray(C.__webglFramebuffer))for(let ve=0;ve<C.__webglFramebuffer.length;ve++)s.deleteFramebuffer(C.__webglFramebuffer[ve]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ve=0;ve<C.__webglColorRenderbuffer.length;ve++)C.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ve]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const we=F.textures;for(let ve=0,De=we.length;ve<De;ve++){const Fe=i.get(we[ve]);Fe.__webglTexture&&(s.deleteTexture(Fe.__webglTexture),l.memory.textures--),i.remove(we[ve])}i.remove(F)}let Q=0;function j(){Q=0}function B(){return Q}function ne(F){Q=F}function Pe(){const F=Q;return F>=o.maxTextures&&dt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+o.maxTextures),Q+=1,F}function oe(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function ye(F,C){const se=i.get(F);if(F.isVideoTexture&&$(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&se.__version!==F.version){const we=F.image;if(we===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(se,F,C);return}}else F.isExternalTexture&&(se.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,se.__webglTexture,s.TEXTURE0+C)}function be(F,C){const se=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&se.__version!==F.version){Xt(se,F,C);return}else F.isExternalTexture&&(se.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,se.__webglTexture,s.TEXTURE0+C)}function Ue(F,C){const se=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&se.__version!==F.version){Xt(se,F,C);return}t.bindTexture(s.TEXTURE_3D,se.__webglTexture,s.TEXTURE0+C)}function Se(F,C){const se=i.get(F);if(F.version>0&&se.__version!==F.version){Pn(se,F,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture,s.TEXTURE0+C)}const Xe={[ds]:s.REPEAT,[Ir]:s.CLAMP_TO_EDGE,[xd]:s.MIRRORED_REPEAT},Ke={[hn]:s.NEAREST,[uh]:s.NEAREST_MIPMAP_NEAREST,[Mg]:s.NEAREST_MIPMAP_LINEAR,[mi]:s.LINEAR,[l1]:s.LINEAR_MIPMAP_NEAREST,[Bo]:s.LINEAR_MIPMAP_LINEAR},nt={[h1]:s.NEVER,[G_]:s.ALWAYS,[d1]:s.LESS,[z_]:s.LEQUAL,[p1]:s.EQUAL,[V_]:s.GEQUAL,[m1]:s.GREATER,[g1]:s.NOTEQUAL};function Rt(F,C){let se=C.magFilter,we=C.minFilter;if(C.type===ki&&C.format!==Or&&C.format!==Lr&&e.has("OES_texture_float_linear")===!1&&((se!==hn||we!==hn&&we!==uh)&&Nr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=hn,we=we!==hn&&we!==mi&&C.mipmaps.length>0?uh:hn),s.texParameteri(F,s.TEXTURE_WRAP_S,Xe[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Xe[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Xe[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Ke[se]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Ke[we]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,nt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===hn||C.minFilter!==Mg&&C.minFilter!==Bo||C.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const ve=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ct(F,C){let se=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",G),U(C));const we=C.source;let ve=_.get(we);ve===void 0&&(ve={},_.set(we,ve));const De=oe(C);if(De!==F.__cacheKey){ve[De]===void 0&&(ve[De]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,se=!0),ve[De].usedTimes++;const Fe=ve[F.__cacheKey];Fe!==void 0&&(ve[F.__cacheKey].usedTimes--,Fe.usedTimes===0&&q(C)),F.__cacheKey=De,F.__webglTexture=ve[De].texture}return se}function vt(F,C,se){return Math.floor(Math.floor(F/se)/C)}function ln(F,C,se,we){const De=F.updateRanges;if(De.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,se,we,C.data);else{De.sort((Ye,Y)=>Ye.start-Y.start);let Fe=0;for(let Ye=1;Ye<De.length;Ye++){const Y=De[Fe],ge=De[Ye],Ae=Y.start+Y.count,Ne=vt(ge.start,C.width,4),Be=vt(Y.start,C.width,4);ge.start<=Ae+1&&Ne===Be&&vt(ge.start+ge.count-1,C.width,4)===Ne?Y.count=Math.max(Y.count,ge.start+ge.count-Y.start):(++Fe,De[Fe]=ge)}De.length=Fe+1;const pe=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Ye=0,Y=De.length;Ye<Y;Ye++){const ge=De[Ye],Ae=Math.floor(ge.start/4),Ne=Math.ceil(ge.count/4),Be=Ae%C.width,_e=Math.floor(Ae/C.width),Me=Ne,W=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(s.TEXTURE_2D,0,Be,_e,Me,W,se,we,C.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,pe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function Xt(F,C,se){let we=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(we=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(we=s.TEXTURE_3D);const ve=Ct(F,C),De=C.source;t.bindTexture(we,F.__webglTexture,s.TEXTURE0+se);const Fe=i.get(De);if(De.version!==Fe.__version||ve===!0){if(t.activeTexture(s.TEXTURE0+se),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const W=Tt.getPrimaries(Tt.workingColorSpace),ot=C.colorSpace===cs?null:Tt.getPrimaries(C.colorSpace),Ve=C.colorSpace===cs||W===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let me=T(C.image,!1,o.maxTextureSize);me=Te(C,me);const Le=a.convert(C.format,C.colorSpace),Ye=a.convert(C.type);let Y=b(C.internalFormat,Le,Ye,C.normalized,C.colorSpace,C.isVideoTexture);Rt(we,C);let ge;const Ae=C.mipmaps,Ne=C.isVideoTexture!==!0,Be=Fe.__version===void 0||ve===!0,_e=De.dataReady,Me=A(C,me);if(C.isDepthTexture)Y=x(C.format===Lr,C.type),Be&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Y,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,Y,me.width,me.height,0,Le,Ye,null));else if(C.isDataTexture)if(Ae.length>0){Ne&&Be&&t.texStorage2D(s.TEXTURE_2D,Me,Y,Ae[0].width,Ae[0].height);for(let W=0,ot=Ae.length;W<ot;W++)ge=Ae[W],Ne?_e&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,Le,Ye,ge.data):t.texImage2D(s.TEXTURE_2D,W,Y,ge.width,ge.height,0,Le,Ye,ge.data);C.generateMipmaps=!1}else Ne?(Be&&t.texStorage2D(s.TEXTURE_2D,Me,Y,me.width,me.height),_e&&ln(C,me,Le,Ye)):t.texImage2D(s.TEXTURE_2D,0,Y,me.width,me.height,0,Le,Ye,me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ne&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Y,Ae[0].width,Ae[0].height,me.depth);for(let W=0,ot=Ae.length;W<ot;W++)if(ge=Ae[W],C.format!==pr)if(Le!==null)if(Ne){if(_e)if(C.layerUpdates.size>0){const Ve=av(ge.width,ge.height,C.format,C.type);for(const Ge of C.layerUpdates){const ut=ge.data.subarray(Ge*Ve/ge.data.BYTES_PER_ELEMENT,(Ge+1)*Ve/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,Ge,ge.width,ge.height,1,Le,ut)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,me.depth,Le,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Y,ge.width,ge.height,me.depth,0,ge.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,me.depth,Le,Ye,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,Y,ge.width,ge.height,me.depth,0,Le,Ye,ge.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ne&&Be&&t.texStorage2D(s.TEXTURE_2D,Me,Y,Ae[0].width,Ae[0].height);for(let W=0,ot=Ae.length;W<ot;W++)ge=Ae[W],C.format!==pr?Le!==null?Ne?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,Le,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,W,Y,ge.width,ge.height,0,ge.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?_e&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,Le,Ye,ge.data):t.texImage2D(s.TEXTURE_2D,W,Y,ge.width,ge.height,0,Le,Ye,ge.data)}else if(C.isDataArrayTexture)if(Ne){if(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Y,me.width,me.height,me.depth),_e)if(C.layerUpdates.size>0){const W=av(me.width,me.height,C.format,C.type);for(const ot of C.layerUpdates){const Ve=me.data.subarray(ot*W/me.data.BYTES_PER_ELEMENT,(ot+1)*W/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,me.width,me.height,1,Le,Ye,Ve)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Le,Ye,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Y,me.width,me.height,me.depth,0,Le,Ye,me.data);else if(C.isData3DTexture)Ne?(Be&&t.texStorage3D(s.TEXTURE_3D,Me,Y,me.width,me.height,me.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Le,Ye,me.data)):t.texImage3D(s.TEXTURE_3D,0,Y,me.width,me.height,me.depth,0,Le,Ye,me.data);else if(C.isFramebufferTexture){if(Be)if(Ne)t.texStorage2D(s.TEXTURE_2D,Me,Y,me.width,me.height);else{let W=me.width,ot=me.height;for(let Ve=0;Ve<Me;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,Y,W,ot,0,Le,Ye,null),W>>=1,ot>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const W=s.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==W){W.appendChild(me),m.add(C),W.onpaint=ut=>{const qt=ut.changedElements;for(const Sn of m)qt.includes(Sn.image)&&(Sn.needsUpdate=!0)},W.requestPaint();return}let ot;try{ot=W.getElementImageDefaultSize(me)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;W.requestPaint();return}const Ve=Math.ceil(ot.width),Ge=Math.ceil(ot.height);if(Ve===0||Ge===0)return;(Be||F.__width!==Ve||F.__height!==Ge)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Ge,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ve,F.__height=Ge),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,me,{width:Ve,height:Ge}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ne&&Be){const W=Ee(Ae[0]);t.texStorage2D(s.TEXTURE_2D,Me,Y,W.width,W.height)}for(let W=0,ot=Ae.length;W<ot;W++)ge=Ae[W],Ne?_e&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,Le,Ye,ge):t.texImage2D(s.TEXTURE_2D,W,Y,Le,Ye,ge);C.generateMipmaps=!1}else if(Ne){if(Be){const W=Ee(me);t.texStorage2D(s.TEXTURE_2D,Me,Y,W.width,W.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,Ye,me)}else t.texImage2D(s.TEXTURE_2D,0,Y,Le,Ye,me);L(C)&&C.mipmapsAutoUpdate===!0&&R(we),Fe.__version=De.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Pn(F,C,se){if(C.image.length!==6)return;const we=Ct(F,C),ve=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+se);const De=i.get(ve);if(ve.version!==De.__version||we===!0){t.activeTexture(s.TEXTURE0+se);const Fe=Tt.getPrimaries(Tt.workingColorSpace),pe=C.colorSpace===cs?null:Tt.getPrimaries(C.colorSpace),me=C.colorSpace===cs||Fe===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Le=C.isCompressedTexture||C.image[0].isCompressedTexture,Ye=C.image[0]&&C.image[0].isDataTexture,Y=[];for(let Ge=0;Ge<6;Ge++)!Le&&!Ye?Y[Ge]=T(C.image[Ge],!0,o.maxCubemapSize):Y[Ge]=Ye?C.image[Ge].image:C.image[Ge],Y[Ge]=Te(C,Y[Ge]);const ge=Y[0],Ae=a.convert(C.format,C.colorSpace),Ne=a.convert(C.type);let Be=b(C.internalFormat,Ae,Ne,C.normalized,C.colorSpace);const _e=C.isVideoTexture!==!0,Me=De.__version===void 0||we===!0,W=ve.dataReady;let ot=A(C,ge);Rt(s.TEXTURE_CUBE_MAP,C);let Ve;if(C.isDepthTexture){if(Be=x(C.format===Lr,C.type),Me)if(_e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Be,ge.width,ge.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,ge.width,ge.height,0,Ae,Ne,null)}else if(Le){_e&&Me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Be,ge.width,ge.height);for(let Ge=0;Ge<6;Ge++){Ve=Y[Ge].mipmaps;for(let ut=0;ut<Ve.length;ut++){const qt=Ve[ut];C.format!==pr?Ae!==null?_e?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut,0,0,qt.width,qt.height,Ae,qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut,Be,qt.width,qt.height,0,qt.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut,0,0,qt.width,qt.height,Ae,Ne,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut,Be,qt.width,qt.height,0,Ae,Ne,qt.data)}}}else{if(Ve=C.mipmaps,_e&&Me){Ve.length>0&&ot++;const Ge=Ee(Y[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Be,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Ye){_e?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Y[Ge].width,Y[Ge].height,Ae,Ne,Y[Ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,Y[Ge].width,Y[Ge].height,0,Ae,Ne,Y[Ge].data);for(let ut=0;ut<Ve.length;ut++){const Sn=Ve[ut].image[Ge].image;_e?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut+1,0,0,Sn.width,Sn.height,Ae,Ne,Sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut+1,Be,Sn.width,Sn.height,0,Ae,Ne,Sn.data)}}else{_e?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ae,Ne,Y[Ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,Ae,Ne,Y[Ge]);for(let ut=0;ut<Ve.length;ut++){const qt=Ve[ut];_e?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut+1,0,0,Ae,Ne,qt.image[Ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ut+1,Be,Ae,Ne,qt.image[Ge])}}}L(C)&&C.mipmapsAutoUpdate===!0&&R(s.TEXTURE_CUBE_MAP),De.__version=ve.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Nt(F,C,se,we,ve,De){const Fe=a.convert(se.format,se.colorSpace),pe=a.convert(se.type),me=b(se.internalFormat,Fe,pe,se.normalized,se.colorSpace),Le=i.get(C),Ye=i.get(se);if(Ye.__renderTarget=C,!Le.__hasExternalTextures){const Y=Math.max(1,C.width>>De),ge=Math.max(1,C.height>>De);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,De,me,Y,ge,C.depth,0,Fe,pe,null):t.texImage2D(ve,De,me,Y,ge,0,Fe,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),z(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ve,Ye.__webglTexture,0,Ft(C)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,we,ve,Ye.__webglTexture,De),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ln(F,C,se){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){const we=C.depthTexture,ve=we&&we.isDepthTexture?we.type:null,De=x(C.stencilBuffer,ve),Fe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;z(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(C),De,C.width,C.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(C),De,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,De,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,F)}else{const we=C.textures;for(let ve=0;ve<we.length;ve++){const De=we[ve],Fe=a.convert(De.format,De.colorSpace),pe=a.convert(De.type),me=b(De.internalFormat,Fe,pe,De.normalized,De.colorSpace);z(C)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(C),me,C.width,C.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(C),me,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,me,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Kt(F,C,se){const we=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ve=i.get(C.depthTexture);ve.__renderTarget=C;const De=we?C.depthTexture.image[0]:C.depthTexture.image;(!ve.__webglTexture||De.width!==C.width||De.height!==C.height)&&(De.width=C.width,De.height=C.height,C.depthTexture.needsUpdate=!0),we?Se(C.depthTexture,0):ye(C.depthTexture,0);const Fe=ve.__webglTexture,pe=Ft(C),me=we?s.TEXTURE_CUBE_MAP_POSITIVE_X+se:s.TEXTURE_2D,Le=C.depthTexture.format===Lr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Or)z(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Le,me,Fe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,Le,me,Fe,0);else if(C.depthTexture.format===Lr)z(C)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Le,me,Fe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,Le,me,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(F){const C=i.get(F),se=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const we=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),we){const ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,we.removeEventListener("dispose",ve)};we.addEventListener("dispose",ve),C.__depthDisposeCallback=ve}C.__boundDepthTexture=we}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(se)for(let we=0;we<6;we++)Kt(C.__webglFramebuffer[we],F,we);else F.texture.mipmaps.length>0?Kt(C.__webglFramebuffer[0],F,0):Kt(C.__webglFramebuffer,F,0);else if(se){C.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[we]),C.__webglDepthbuffer[we]===void 0)C.__webglDepthbuffer[we]=s.createRenderbuffer(),Ln(C.__webglDepthbuffer[we],F,!1);else{const ve=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=C.__webglDepthbuffer[we];s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,De)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Ln(C.__webglDepthbuffer,F,!1);else{const ve=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,De)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function In(F,C,se){const we=i.get(F);C!==void 0&&Nt(we.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),se!==void 0&&rn(F)}function Bn(F){const C=F.texture,se=i.get(F),we=i.get(C);F.addEventListener("dispose",V),U(F);const ve=F.textures,De=F.isWebGLCubeRenderTarget===!0,Fe=ve.length>1;if(Fe||(we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture()),we.__version=C.version,l.memory.textures++),De){se.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(C.mipmaps.length>0){se.__webglFramebuffer[pe]=[];for(let me=0;me<C.mipmaps.length;me++)se.__webglFramebuffer[pe][me]=s.createFramebuffer()}else se.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(C.mipmaps.length>0){se.__webglFramebuffer=[];for(let pe=0;pe<C.mipmaps.length;pe++)se.__webglFramebuffer[pe]=s.createFramebuffer()}else se.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let pe=0,me=ve.length;pe<me;pe++){const Le=i.get(ve[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),l.memory.textures++)}if(F.samples>0&&z(F)===!1){se.__webglMultisampledFramebuffer=s.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let pe=0;pe<ve.length;pe++){const me=ve[pe];se.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,se.__webglColorRenderbuffer[pe]);const Le=a.convert(me.format,me.colorSpace),Ye=a.convert(me.type),Y=b(me.internalFormat,Le,Ye,me.normalized,me.colorSpace,F.isXRRenderTarget===!0),ge=Ft(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,Y,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,se.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(se.__webglDepthRenderbuffer=s.createRenderbuffer(),Ln(se.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(De){t.bindTexture(s.TEXTURE_CUBE_MAP,we.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,C);for(let pe=0;pe<6;pe++)if(C.mipmaps.length>0)for(let me=0;me<C.mipmaps.length;me++)Nt(se.__webglFramebuffer[pe][me],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Nt(se.__webglFramebuffer[pe],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);L(C)?R(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let pe=0,me=ve.length;pe<me;pe++){const Le=ve[pe],Ye=i.get(Le);let Y=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Y=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,Ye.__webglTexture),Rt(Y,Le),Nt(se.__webglFramebuffer,F,Le,s.COLOR_ATTACHMENT0+pe,Y,0),L(Le)&&R(Y)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pe=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),Rt(pe,C),C.mipmaps.length>0)for(let me=0;me<C.mipmaps.length;me++)Nt(se.__webglFramebuffer[me],F,C,s.COLOR_ATTACHMENT0,pe,me);else Nt(se.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,pe,0);L(C)?R(pe):C.mipmaps.length>0&&s.texParameteri(pe,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&rn(F)}function te(F){const C=F.textures;for(let se=0,we=C.length;se<we;se++){const ve=C[se];if(L(ve)&&ve.mipmapsAutoUpdate===!0){const De=N(F),Fe=i.get(ve).__webglTexture;t.bindTexture(De,Fe),R(De),t.unbindTexture()}}}const zn=[];function Ot(F){if(F.samples>0){if(z(F)===!1){const C=F.textures,se=F.width,we=F.height;let ve=s.COLOR_BUFFER_BIT;const De=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=i.get(F),pe=C.length>1;if(pe)for(let Le=0;Le<C.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);const Ye=i.get(C[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,se,we,0,0,se,we,ve,s.NEAREST),h===!0&&(zn.length=0,zn.push(s.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&zn.push(De),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<C.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);const Ye=i.get(C[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&h){const C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ft(F){return Math.min(o.maxSamples,F.samples)}function z(F){const C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $(F){const C=l.render.frame;p.get(F)!==C&&(p.set(F,C),F.update())}function Te(F,C){const se=F.colorSpace,we=F.format,ve=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||se!==au&&se!==cs&&(Tt.getTransfer(se)===zt?(we!==pr||ve!==Ti)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",se)),C}function Ee(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=Pe,this.resetTextureUnits=j,this.getTextureUnits=B,this.setTextureUnits=ne,this.setTexture2D=ye,this.setTexture2DArray=be,this.setTexture3D=Ue,this.setTextureCube=Se,this.rebindTextures=In,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=z,this.dispose=ee}function fb(s,e){function t(i,o=cs){let a;const l=Tt.getTransfer(o);if(i===Ti)return s.UNSIGNED_BYTE;if(i===dp)return s.UNSIGNED_SHORT_4_4_4_4;if(i===pp)return s.UNSIGNED_SHORT_5_5_5_1;if(i===F_)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===k_)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===D_)return s.BYTE;if(i===U_)return s.SHORT;if(i===Ja)return s.UNSIGNED_SHORT;if(i===hp)return s.INT;if(i===mr)return s.UNSIGNED_INT;if(i===ki)return s.FLOAT;if(i===ai)return s.HALF_FLOAT;if(i===O_)return s.ALPHA;if(i===B_)return s.RGB;if(i===pr)return s.RGBA;if(i===Or)return s.DEPTH_COMPONENT;if(i===Lr)return s.DEPTH_STENCIL;if(i===mp)return s.RED;if(i===gp)return s.RED_INTEGER;if(i===Gs)return s.RG;if(i===vp)return s.RG_INTEGER;if(i===_p)return s.RGBA_INTEGER;if(i===jc||i===Kc||i===Qc||i===Zc)if(l===zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yd||i===Sd||i===Md||i===wd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===yd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ed||i===Td||i===bd||i===Ad||i===Rd||i===ru||i===Cd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ed||i===Td)return l===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ad)return a.COMPRESSED_R11_EAC;if(i===Rd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ru)return a.COMPRESSED_RG11_EAC;if(i===Cd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===Fd||i===kd||i===Od||i===Bd||i===zd||i===Vd||i===Gd||i===Hd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Pd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ld)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Id)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Od)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hd)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wd||i===Xd||i===qd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Wd)return l===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yd||i===$d||i===su||i===jd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Yd)return a.COMPRESSED_RED_RGTC1_EXT;if(i===$d)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===su)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`;class pb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new nx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bi({vertexShader:hb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mb extends Hs{constructor(e,t){super();const i=this;let o=null,a=1,l=null,u="local-floor",h=1,d=null,p=null,m=null,v=null,_=null,w=null;const E=typeof XRWebGLBinding<"u",M=new pb,y={},T=t.getContextAttributes();let L=null,R=null;const N=[],b=[],x=new Ze;let A=null,U=null;const D=new Ei;D.viewport=new en;const G=new Ei;G.viewport=new en;const V=[D,G],k=new yM;let H=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ye=N[oe];return ye===void 0&&(ye=new yh,N[oe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(oe){let ye=N[oe];return ye===void 0&&(ye=new yh,N[oe]=ye),ye.getGripSpace()},this.getHand=function(oe){let ye=N[oe];return ye===void 0&&(ye=new yh,N[oe]=ye),ye.getHandSpace()};function he(oe){const ye=b.indexOf(oe.inputSource);if(ye===-1)return;const be=N[ye];be!==void 0&&(be.update(oe.inputSource,oe.frame,d||l),be.dispatchEvent({type:oe.type,data:oe.inputSource}))}function q(){o.removeEventListener("select",he),o.removeEventListener("selectstart",he),o.removeEventListener("selectend",he),o.removeEventListener("squeeze",he),o.removeEventListener("squeezestart",he),o.removeEventListener("squeezeend",he),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",O);for(let oe=0;oe<N.length;oe++){const ye=b[oe];ye!==null&&(b[oe]=null,N[oe].disconnect(ye))}H=null,ee=null,M.reset();for(const oe in y)delete y[oe];if(e.setRenderTarget(L),_=null,v=null,m=null,o=null,R=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),U!==null){const oe=U.camera;oe.fov=U.fov,oe.zoom=U.zoom,oe.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){a=oe,i.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){u=oe,i.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(oe){d=oe},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(o,t)),m},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(L=e.getRenderTarget(),o.addEventListener("select",he),o.addEventListener("selectstart",he),o.addEventListener("selectend",he),o.addEventListener("squeeze",he),o.addEventListener("squeezestart",he),o.addEventListener("squeezeend",he),o.addEventListener("end",q),o.addEventListener("inputsourceschange",O),T.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ue=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=T.stencil?Lr:Or,Ue=T.stencil?zo:mr);const Xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};m=this.getBinding(),v=m.createProjectionLayer(Xe),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),R=new li(v.textureWidth,v.textureHeight,{format:pr,type:Ti,depthTexture:new Go(v.textureWidth,v.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const be={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(o,t,be),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new li(_.framebufferWidth,_.framebufferHeight,{format:pr,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),d=null,l=await o.requestReferenceSpace(u),Pe.setContext(o),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function O(oe){for(let ye=0;ye<oe.removed.length;ye++){const be=oe.removed[ye],Ue=b.indexOf(be);Ue>=0&&(b[Ue]=null,N[Ue].disconnect(be))}for(let ye=0;ye<oe.added.length;ye++){const be=oe.added[ye];let Ue=b.indexOf(be);if(Ue===-1){for(let Xe=0;Xe<N.length;Xe++)if(Xe>=b.length){b.push(be),Ue=Xe;break}else if(b[Xe]===null){b[Xe]=be,Ue=Xe;break}if(Ue===-1)break}const Se=N[Ue];Se&&Se.connect(be)}}function Q(oe,ye){ye===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ye.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let ye=oe.near,be=oe.far;M.texture!==null&&(M.depthNear>0&&(ye=M.depthNear),M.depthFar>0&&(be=M.depthFar)),k.near=G.near=D.near=ye,k.far=G.far=D.far=be,(H!==k.near||ee!==k.far)&&(o.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,ee=k.far),k.layers.mask=oe.layers.mask|6,D.layers.mask=k.layers.mask&-5,G.layers.mask=k.layers.mask&-3;const Ue=oe.parent,Se=k.cameras;Q(k,Ue);for(let Xe=0;Xe<Se.length;Xe++)Q(Se[Xe],Ue);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&oe.isPerspectiveCamera&&(U={camera:oe,fov:oe.fov,zoom:oe.zoom}),j(oe,k,Ue)};function j(oe,ye,be){be===null?oe.matrix.copy(ye.matrixWorld):(oe.matrix.copy(be.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ye.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ye.projectionMatrix),oe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Vo*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(v===null&&_===null))return h},this.setFoveation=function(oe){h=oe,v!==null&&(v.fixedFoveation=oe),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=oe)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(k)},this.getCameraTexture=function(oe){return y[oe]};let B=null;function ne(oe,ye){if(p=ye.getViewerPose(d||l),w=ye,p!==null){const be=p.views;_!==null&&(e.setRenderTargetFramebuffer(R,_.framebuffer),e.setRenderTarget(R));let Ue=!1;be.length!==k.cameras.length&&(k.cameras.length=0,Ue=!0);for(let nt=0;nt<be.length;nt++){const Rt=be[nt];let Ct=null;if(_!==null)Ct=_.getViewport(Rt);else{const ln=m.getViewSubImage(v,Rt);Ct=ln.viewport,nt===0&&(e.setRenderTargetTextures(R,ln.colorTexture,ln.depthStencilTexture),e.setRenderTarget(R))}let vt=V[nt];vt===void 0&&(vt=new Ei,vt.layers.enable(nt),vt.viewport=new en,V[nt]=vt),vt.matrix.fromArray(Rt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Rt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),nt===0&&(k.matrix.copy(vt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ue===!0&&k.cameras.push(vt)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){m=i.getBinding();const nt=m.getDepthInformation(be[0]);nt&&nt.isValid&&nt.texture&&M.init(nt,o.renderState)}if(Se&&Se.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let nt=0;nt<be.length;nt++){const Rt=be[nt].camera;if(Rt){let Ct=y[Rt];Ct||(Ct=new nx,y[Rt]=Ct);const vt=m.getCameraImage(Rt);Ct.sourceTexture=vt}}}}for(let be=0;be<N.length;be++){const Ue=b[be],Se=N[be];Ue!==null&&Se!==void 0&&Se.update(Ue,ye,d||l)}B&&B(oe,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),w=null}const Pe=new ox;Pe.setAnimationLoop(ne),this.setAnimationLoop=function(oe){B=oe},this.dispose=function(){}}}const gb=new Lt,vx=new gt;vx.set(-1,0,0,0,1,0,0,0,1);function vb(s,e){function t(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function i(M,y){y.color.getRGB(M.fogColor.value,ix(s)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function o(M,y,T,L,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(M,y):y.isMeshLambertMaterial?(a(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(M,y),m(M,y)):y.isMeshPhongMaterial?(a(M,y),p(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(M,y),v(M,y),y.isMeshPhysicalMaterial&&_(M,y,R)):y.isMeshMatcapMaterial?(a(M,y),w(M,y)):y.isMeshDepthMaterial?a(M,y):y.isMeshDistanceMaterial?(a(M,y),E(M,y)):y.isMeshNormalMaterial?a(M,y):y.isLineBasicMaterial?(l(M,y),y.isLineDashedMaterial&&u(M,y)):y.isPointsMaterial?h(M,y,T,L):y.isSpriteMaterial?d(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,t(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===oi&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,t(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===oi&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,t(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,t(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const T=e.get(y),L=T.envMap,R=T.envMapRotation;L&&(M.envMap.value=L,M.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(R)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(vx),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,M.aoMapTransform))}function l(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform))}function u(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function h(M,y,T,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*T,M.scale.value=L*.5,y.map&&(M.map.value=y.map,t(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function m(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function _(M,y,T){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===oi&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=T.texture,M.transmissionSamplerSize.value.set(T.width,T.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,M.specularIntensityMapTransform))}function w(M,y){y.matcap&&(M.matcap.value=y.matcap)}function E(M,y){const T=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(T.matrixWorld),M.nearDistance.value=T.shadow.camera.near,M.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function _b(s,e,t,i){let o={},a={};function l(T,L){const R=L.program;i.uniformBlockBinding(T,R,o[T.id])}function u(T,L){let R=o[T.id];R===void 0&&(w(T),R=h(T),o[T.id]=R,T.addEventListener("dispose",M));const N=L.program;i.updateUBOMapping(T,N);const b=e.render.frame;a[T.id]!==b&&(d(T),a[T.id]=b)}function h(T){const L=s.createBuffer(),R=T.__size,N=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,R,N),s.bindBuffer(s.UNIFORM_BUFFER,null),L}function d(T){const L=o[T.id],R=T.uniforms,N=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let b=0,x=R.length;b<x;b++){const A=R[b];if(Array.isArray(A))for(let U=0,D=A.length;U<D;U++)p(A[U],b,U,N);else p(A,b,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,L,R,N){if(v(T,L,R,N)===!0){const b=T.__offset,x=T.value;if(Array.isArray(x)){let A=0;for(let U=0;U<x.length;U++){const D=x[U],G=E(D,!0);m(D,T.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,T.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,T.__data)}}function m(T,L,R){typeof T=="number"||typeof T=="boolean"?L[R]=T:T.isMatrix3?(L[R]=T.elements[0],L[R+1]=T.elements[1],L[R+2]=T.elements[2],L[R+3]=0,L[R+4]=T.elements[3],L[R+5]=T.elements[4],L[R+6]=T.elements[5],L[R+7]=0,L[R+8]=T.elements[6],L[R+9]=T.elements[7],L[R+10]=T.elements[8],L[R+11]=0):ArrayBuffer.isView(T)?L.set(T.subarray(0,L.length-R),R):T.toArray(L,R)}function v(T,L,R,N){const b=T.value,x=L+"_"+R;if(Array.isArray(b)){N[x]===void 0&&(N[x]=[]);const A=N[x];let U=!1;for(let D=0;D<b.length;D++)_(b[D],A,D)===!0&&(U=!0);return U}return _(b,N,x)}function _(T,L,R){if(L[R]===void 0)return typeof T=="number"||typeof T=="boolean"?L[R]=T:ArrayBuffer.isView(T)?L[R]=T.slice():L[R]=T.clone(),!0;{const N=L[R];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return L[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function w(T){const L=T.uniforms;let R=0;const N=16;for(let x=0,A=L.length;x<A;x++){const U=Array.isArray(L[x])?L[x]:[L[x]];for(let D=0,G=U.length;D<G;D++){const V=U[D],k=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(L[x])||Array.isArray(V.value);let ee=R;for(let q=0,O=k.length;q<O;q++){const Q=k[q],j=E(Q,H),B=R%N,ne=B%j.boundary,Pe=B+ne;R+=ne,Pe!==0&&N-Pe<j.storage&&(R+=N-Pe),q===0&&(ee=R),R+=j.storage}const he=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new he((R-ee)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ee}}const b=R%N;return b>0&&(R+=N-b),T.__size=R,T.__cache={},this}function E(T,L){const R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=16,R.storage=48):T.isMatrix4?(R.boundary=16,R.storage=64):T.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(R.boundary=16,R.storage=T.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",T),L===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function M(T){const L=T.target;L.removeEventListener("dispose",M),s.deleteBuffer(o[L.id]),delete o[L.id],delete a[L.id]}function y(){for(const T in o)s.deleteBuffer(o[T]);o={},a={}}return{bind:l,update:u,dispose:y}}const xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ur=null;function yb(){return ur===null&&(ur=new Q_(xb,16,16,Gs,ai),ur.name="DFG_LUT",ur.minFilter=mi,ur.magFilter=mi,ur.wrapS=Ir,ur.wrapT=Ir,ur.generateMipmaps=!1,ur.needsUpdate=!0),ur}class Sb{constructor(e={}){const{canvas:t=x1(),context:i=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:v=!1,outputBufferType:_=Ti}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=l;const E=_,M=new Set([_p,vp,gp]),y=new Set([Ti,mr,Ja,zo,dp,pp]),T=new Uint32Array(4),L=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,b=null;const x=[],A=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let G=!1,V=null,k=null,H=null,ee=null;this._outputColorSpace=An;let he=0,q=0,O=null,Q=-1,j=null;const B=new en,ne=new en;let Pe=null;const oe=new pt(0);let ye=0,be=t.width,Ue=t.height,Se=1,Xe=null,Ke=null;const nt=new en(0,0,be,Ue),Rt=new en(0,0,be,Ue);let Ct=!1;const vt=new tl,ln=new Ep;let Xt=!1,Pn=!1;const Nt=new Lt,Ln=new J,Kt=new en,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let In=!1;function Bn(){return O===null?Se:1}let te=i;function zn(I,K){return t.getContext(I,K)}let Ot,Ft,z,$,Te,Ee,F,C,se,we,ve,De,Fe,pe,me,Le,Ye,Y,ge,Ae,Ne,Be,_e;try{const I={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rp}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),te===null){const K="webgl2";if(te=zn(K,I),te===null)throw zn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(I){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ut("WebGLRenderer: "+I.message),I}function Me(){Ot=new ET(te),Ot.init(),Ne=new fb(te,Ot),Ft=new dT(te,Ot,e,Ne),z=new cb(te,Ot),Ft.reversedDepthBuffer&&v&&z.buffers.depth.setReversed(!0),k=te.createFramebuffer(),H=te.createFramebuffer(),ee=te.createFramebuffer(),$=new AT(te),Te=new j2,Ee=new ub(te,Ot,z,Te,Ft,Ne,$),F=new wT(D),C=new TM(te),Be=new fT(te,C),se=new TT(te,C,$,Be),we=new CT(te,se,C,Be,$),Y=new RT(te,Ft,Ee),me=new pT(Te),ve=new $2(D,F,Ot,Ft,Be,me),De=new vb(D,Te),Fe=new Q2,pe=new ib(Ot),Ye=new uT(D,F,z,we,w,h),Le=new lb(D,we,Ft),_e=new _b(te,$,Ft,z),ge=new hT(te,Ot,$),Ae=new bT(te,Ot,$),$.programs=ve.programs,D.capabilities=Ft,D.extensions=Ot,D.properties=Te,D.renderLists=Fe,D.shadowMap=Le,D.state=z,D.info=$}E!==Ti&&(U=new LT(E,t.width,t.height,u,o,a));const W=new mb(D,te);this.xr=W,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){const I=Ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(I){I===void 0||I===Se||(Se=I,this.setSize(be,Ue,!1))},this.getSize=function(I){return I.set(be,Ue)},this.setSize=function(I,K,ue=!0){if(W.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=I,Ue=K,t.width=Math.floor(I*Se),t.height=Math.floor(K*Se),ue===!0&&(t.style.width=I+"px",t.style.height=K+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(be*Se,Ue*Se).floor()},this.setDrawingBufferSize=function(I,K,ue){be=I,Ue=K,Se=ue,t.width=Math.floor(I*ue),t.height=Math.floor(K*ue),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(E===Ti){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,K,ue,le){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,K,ue,le),z.viewport(B.copy(nt).multiplyScalar(Bn()).round())},this.getScissor=function(I){return I.copy(Rt)},this.setScissor=function(I,K,ue,le){I.isVector4?Rt.set(I.x,I.y,I.z,I.w):Rt.set(I,K,ue,le),z.scissor(ne.copy(Rt).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(I){z.setScissorTest(Ct=I)},this.setOpaqueSort=function(I){Xe=I},this.setTransparentSort=function(I){Ke=I},this.getClearColor=function(I){return I.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ue=!0){let le=0;if(I){let ae=!1;if(O!==null){const He=O.texture.format;ae=M.has(He)}if(ae){const He=O.texture.type,Je=y.has(He),We=Ye.getClearColor(),qe=Ye.getClearAlpha(),lt=We.r,ct=We.g,_t=We.b;Je?(T[0]=lt,T[1]=ct,T[2]=_t,T[3]=qe,te.clearBufferuiv(te.COLOR,0,T)):(L[0]=lt,L[1]=ct,L[2]=_t,L[3]=qe,te.clearBufferiv(te.COLOR,0,L))}else le|=te.COLOR_BUFFER_BIT}K&&(le|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(le|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&te.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),V=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),U!==null&&U.dispose(),Ye.dispose(),Fe.dispose(),pe.dispose(),Ee.dispose(),Te.dispose(),F.dispose(),we.dispose(),se.dispose(),Be.dispose(),_e.dispose(),ve.dispose(),W.dispose(),W.removeEventListener("sessionstart",ti),W.removeEventListener("sessionend",Gt),tr.stop()};function ot(I){I.preventDefault(),Tg("WebGLRenderer: Context Lost."),G=!0}function Ve(){Tg("WebGLRenderer: Context Restored."),G=!1;const I=$.autoReset,K=Le.enabled,ue=Le.autoUpdate,le=Le.needsUpdate,ae=Le.type;Me(),$.autoReset=I,Le.enabled=K,Le.autoUpdate=ue,Le.needsUpdate=le,Le.type=ae}function Ge(I){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ut(I){const K=I.target;K.removeEventListener("dispose",ut),qt(K)}function qt(I){Sn(I),Te.remove(I)}function Sn(I){const K=Te.get(I).programs;K!==void 0&&(K.forEach(function(ue){ve.releaseProgram(ue)}),(I.isShaderMaterial||I.isNodeMaterial)&&ve.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ue,le,ae,He){K===null&&(K=rn);const Je=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,We=ea(I,K,ue,le,ae);z.setMaterial(le,Je);let qe=ue.index,lt=1;if(le.wireframe===!0){if(qe=se.getWireframeAttribute(ue),qe===void 0)return;lt=2}const ct=ue.drawRange,_t=ue.attributes.position;let it=ct.start*lt,xt=(ct.start+ct.count)*lt;He!==null&&(it=Math.max(it,He.start*lt),xt=Math.min(xt,(He.start+He.count)*lt)),qe!==null?(it=Math.max(it,0),xt=Math.min(xt,qe.count)):_t!=null&&(it=Math.max(it,0),xt=Math.min(xt,_t.count));const $t=xt-it;if($t<0||$t===1/0)return;Be.setup(ae,le,We,ue,qe);let Ht,kt=ge;if(qe!==null&&(Ht=C.get(qe),kt=Ae,kt.setIndex(Ht)),ae.isMesh)le.wireframe===!0?(z.setLineWidth(le.wireframeLinewidth*Bn()),kt.setMode(te.LINES)):kt.setMode(te.TRIANGLES);else if(ae.isLine){let cn=le.linewidth;cn===void 0&&(cn=1),z.setLineWidth(cn*Bn()),ae.isLineSegments?kt.setMode(te.LINES):ae.isLineLoop?kt.setMode(te.LINE_LOOP):kt.setMode(te.LINE_STRIP)}else ae.isPoints?kt.setMode(te.POINTS):ae.isSprite&&kt.setMode(te.TRIANGLES);if(ae.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))kt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const cn=ae._multiDrawStarts,et=ae._multiDrawCounts,Mn=ae._multiDrawCount,st=qe?C.get(qe).bytesPerElement:1,nr=Te.get(le).currentProgram.getUniforms();for(let wn=0;wn<Mn;wn++)nr.setValue(te,"_gl_DrawID",wn),kt.render(cn[wn]/st,et[wn])}else if(ae.isInstancedMesh)kt.renderInstances(it,$t,ae.count);else if(ue.isInstancedBufferGeometry){const cn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,et=Math.min(ue.instanceCount,cn);kt.renderInstances(it,$t,et)}else kt.render(it,$t)};function Bt(I,K,ue,le){V!==null&&I.isNodeMaterial&&V.setObject(le,I),Xt===!0&&me.setState(I,ue,!1),I.transparent===!0&&I.side===Qi&&I.forceSinglePass===!1?(I.side=oi,I.needsUpdate=!0,_s(I,K,le),I.side=zs,I.needsUpdate=!0,_s(I,K,le),I.side=Qi):_s(I,K,le)}this.compile=function(I,K,ue=null){ue===null&&(ue=I),V!==null&&V.renderStart(I,K,ue),b=pe.get(ue),b.init(K),A.push(b),ue.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),I!==ue&&I.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Pn=this.localClippingEnabled,Xt=me.init(this.clippingPlanes,Pn),Xt===!0&&me.setGlobalState(this.clippingPlanes,K),V!==null&&Le.render(b.state.shadowsArray,ue,K);const le=new Set;return I.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const He=ae.material;if(He)if(Array.isArray(He))for(let Je=0;Je<He.length;Je++){const We=He[Je];Bt(We,ue,K,ae),le.add(We)}else Bt(He,ue,K,ae),le.add(He)}),b=A.pop(),V!==null&&V.renderEnd(),le},this.compileAsync=function(I,K,ue=null){const le=this.compile(I,K,ue);return new Promise(ae=>{function He(){if(le.forEach(function(Je){const qe=Te.get(Je).currentProgram;(qe===void 0||qe.isReady())&&le.delete(Je)}),le.size===0){ae(I);return}setTimeout(He,10)}Ot.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Wn=null;function gi(I){Wn&&Wn(I)}function ti(){tr.stop()}function Gt(){tr.start()}const tr=new ox;tr.setAnimationLoop(gi),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(I){Wn=I,W.setAnimationLoop(I),I===null?tr.stop():tr.start()},W.addEventListener("sessionstart",ti),W.addEventListener("sessionend",Gt),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(I,K);const ue=W.enabled===!0&&W.isPresenting===!0,le=U!==null&&(O===null||ue)&&U.begin(D,O);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(K),K=W.getCamera()),I.isScene===!0&&I.onBeforeRender(D,I,K,O),b=pe.get(I,A.length),b.init(K),b.state.textureUnits=Ee.getTextureUnits(),A.push(b),Nt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ln.setFromArrayCamera(K):vt.setFromProjectionMatrix(Nt,Zi,K.reversedDepth),Pn=this.localClippingEnabled,Xt=me.init(this.clippingPlanes,Pn),N=Fe.get(I,x.length),N.init(),x.push(N),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){const Je=D.xr.getDepthSensingMesh();Je!==null&&$s(Je,K,-1/0,D.sortObjects)}$s(I,K,0,D.sortObjects),N.finish(),V!==null&&V.updateLights(b.state.lightsArray),D.sortObjects===!0&&N.sort(Xe,Ke),In=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,In&&Ye.addToRenderList(N,I),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&me.beginShadows();const ae=b.state.shadowsArray;if(Le.render(ae,I,K),Xt===!0&&me.endShadows(),(le&&U.hasRenderPass())===!1){const Je=N.opaque,We=N.transmissive;if(b.setupLights(),K.isArrayCamera){const qe=K.cameras;if(We.length>0)for(let lt=0,ct=qe.length;lt<ct;lt++){const _t=qe[lt];Qo(Je,We,I,_t)}In&&Ye.render(I);for(let lt=0,ct=qe.length;lt<ct;lt++){const _t=qe[lt];ll(N,I,_t,_t.viewport)}}else We.length>0&&Qo(Je,We,I,K),In&&Ye.render(I),ll(N,I,K)}O!==null&&q===0&&(Ee.updateMultisampleRenderTarget(O),Ee.updateRenderTargetMipmap(O)),le&&U.end(D),I.isScene===!0&&I.onAfterRender(D,I,K),Be.resetDefaultState(),Q=-1,j=null,A.pop(),A.length>0?(b=A[A.length-1],Ee.setTextureUnits(b.state.textureUnits),Xt===!0&&me.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,V!==null&&V.renderEnd()};function $s(I,K,ue,le){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){const Je=K.isArrayCamera?ln:vt;if(!I.frustumCulled||I.intersectsFrustum(Je)){le&&Kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Nt);const We=we.update(I),qe=I.material;qe.visible&&N.push(I,We,qe,ue,Kt.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){const Je=K.isArrayCamera?ln:vt;if(!I.frustumCulled||I.intersectsFrustum(Je)){const We=we.update(I),qe=I.material;if(le&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Kt.copy(I.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Kt.copy(We.boundingSphere.center)),Kt.applyMatrix4(I.matrixWorld).applyMatrix4(Nt)),Array.isArray(qe)){const lt=We.groups;for(let ct=0,_t=lt.length;ct<_t;ct++){const it=lt[ct],xt=qe[it.materialIndex];xt&&xt.visible&&N.push(I,We,xt,ue,Kt.z,it,K)}}else qe.visible&&N.push(I,We,qe,ue,Kt.z,null,K)}}}const He=I.children;for(let Je=0,We=He.length;Je<We;Je++)$s(He[Je],K,ue,le)}function ll(I,K,ue,le){const{opaque:ae,transmissive:He,transparent:Je}=I;b.setupLightsView(ue),Xt===!0&&me.setGlobalState(D.clippingPlanes,ue),le&&z.viewport(B.copy(le)),ae.length>0&&vs(ae,K,ue),He.length>0&&vs(He,K,ue),Je.length>0&&vs(Je,K,ue),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Qo(I,K,ue,le){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[le.id]===void 0){const it=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[le.id]=new li(1,1,{generateMipmaps:!0,type:it?ai:Ti,minFilter:Bo,samples:Math.max(4,Ft.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}const He=b.state.transmissionRenderTarget[le.id],Je=le.viewport||B;He.setSize(Je.z*D.transmissionResolutionScale,Je.w*D.transmissionResolutionScale);const We=D.getRenderTarget(),qe=D.getActiveCubeFace(),lt=D.getActiveMipmapLevel();D.setRenderTarget(He),D.getClearColor(oe),ye=D.getClearAlpha(),ye<1&&D.setClearColor(16777215,.5),D.clear(),In&&Ye.render(ue);const ct=D.toneMapping;D.toneMapping=Dr;const _t=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),b.setupLightsView(le),Xt===!0&&me.setGlobalState(D.clippingPlanes,le),vs(I,ue,le),Ee.updateMultisampleRenderTarget(He),Ee.updateRenderTargetMipmap(He),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let xt=0,$t=K.length;xt<$t;xt++){const Ht=K[xt],{object:kt,geometry:cn,material:et,group:Mn}=Ht;if(et.side===Qi&&kt.layers.test(le.layers)){const st=et.side;et.side=oi,et.needsUpdate=!0,Zo(kt,ue,le,cn,et,Mn),et.side=st,et.needsUpdate=!0,it=!0}}it===!0&&(Ee.updateMultisampleRenderTarget(He),Ee.updateRenderTargetMipmap(He))}D.setRenderTarget(We,qe,lt),D.setClearColor(oe,ye),_t!==void 0&&(le.viewport=_t),D.toneMapping=ct}function vs(I,K,ue){const le=K.isScene===!0?K.overrideMaterial:null;for(let ae=0,He=I.length;ae<He;ae++){const Je=I[ae],{object:We,geometry:qe,group:lt}=Je;let ct=Je.material;ct.allowOverride===!0&&le!==null&&(ct=le),We.layers.test(ue.layers)&&Zo(We,K,ue,qe,ct,lt)}}function Zo(I,K,ue,le,ae,He){V!==null&&ae.isNodeMaterial&&V.setObject(I,ae),I.onBeforeRender(D,K,ue,le,ae,He),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ae.onBeforeRender(D,K,ue,le,I,He),ae.transparent===!0&&ae.side===Qi&&ae.forceSinglePass===!1?(ae.side=oi,ae.needsUpdate=!0,D.renderBufferDirect(ue,K,le,ae,I,He),ae.side=zs,ae.needsUpdate=!0,D.renderBufferDirect(ue,K,le,ae,I,He),ae.side=Qi):D.renderBufferDirect(ue,K,le,ae,I,He),I.onAfterRender(D,K,ue,le,ae,He)}function Jo(I){let K=0;for(const ue of I)ue.texture!==null&&K++;return K}function _s(I,K,ue){K.isScene!==!0&&(K=rn);const le=Te.get(I),ae=b.state.lights,He=b.state.shadowsArray,Je=ae.state.version,We=ve.getParameters(I,ae.state,He,K,ue,b.state.lightProbeGridArray),qe=ve.getProgramCacheKey(We);let lt=le.programs;le.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,le.fog=K.fog;const ct=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;le.envMap=F.get(I.envMap||le.environment,ct),le.envMapRotation=le.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,lt===void 0&&(I.addEventListener("dispose",ut),lt=new Map,le.programs=lt,le.programVariants=new Map);let _t=lt.get(qe);if(_t!==void 0){if(le.currentProgram===_t&&le.lightsStateVersion===Je)return cl(I,We),_t}else We.uniforms=ve.getUniforms(I),V!==null&&I.isNodeMaterial&&V.build(I,ue,We),I.onBeforeCompile(We,D),_t=ve.acquireProgram(We,qe),lt.set(qe,_t),le.uniforms=We.uniforms;const it=le.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=me.uniform),cl(I,We),le.needsLights=js(I),le.lightsStateVersion=Je,le.needsLights&&(it.ambientLightColor.value=ae.state.ambient,it.sunLights.value=ae.state.sun,it.sunLightShadows.value=ae.state.sunShadow,it.directionalLights.value=ae.state.directional,it.directionalLightShadows.value=ae.state.directionalShadow,it.spotLights.value=ae.state.spot,it.spotLightShadows.value=ae.state.spotShadow,it.rectAreaLights.value=ae.state.rectArea,it.ltc_1.value=ae.state.rectAreaLTC1,it.ltc_2.value=ae.state.rectAreaLTC2,it.pointLights.value=ae.state.point,it.pointLightShadows.value=ae.state.pointShadow,it.hemisphereLights.value=ae.state.hemi,it.sunShadowMatrix.value=ae.state.sunShadowMatrix,it.sunShadowCascade.value=ae.state.sunShadowCascade,it.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,it.spotLightMatrix.value=ae.state.spotLightMatrix,it.spotLightMap.value=ae.state.spotLightMap,it.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.numLightProbeGrids=Jo(b.state.lightProbeGridArray),le.currentProgram=_t,le.uniformsList=null,_t}function Tu(I,K,ue,le,ae){const He=Te.get(I),Je=He.currentProgram.id+","+le+","+ae;let We=He.programVariants.get(Je);return We===void 0?(We=_s(I,K,ue),He.programVariants.set(Je,We)):(He.currentProgram=We,He.uniformsList=null,He.outputColorSpace=le,He.toneMapping=ae),We}function tn(I){if(I.uniformsList===null){const K=I.currentProgram.getUniforms();I.uniformsList=Jc.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function cl(I,K){const ue=Te.get(I);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function ea(I,K,ue,le,ae){K.isScene!==!0&&(K=rn),Ee.resetTextureUnits();const He=K.fog,Je=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?K.environment:null,We=O===null?D.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Tt.workingColorSpace,qe=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,lt=F.get(le.envMap||Je,qe),ct=le.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,_t=!!ue.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),it=!!ue.morphAttributes.position,xt=!!ue.morphAttributes.normal,$t=!!ue.morphAttributes.color;let Ht=Dr;le.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ht=D.toneMapping);const kt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,cn=kt!==void 0?kt.length:0,et=Te.get(le),Mn=b.state.lights;if(Xt===!0&&(Pn===!0||I!==j)){const Pt=I===j&&le.id===Q;me.setState(le,I,Pt)}let st=!1,nr=!1;le.version===et.__version?et.needsLights&&et.lightsStateVersion!==Mn.state.version||ae.isBatchedMesh&&et.batching===!1||!ae.isBatchedMesh&&et.batching===!0||ae.isBatchedMesh&&et.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&et.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&et.instancing===!1||!ae.isInstancedMesh&&et.instancing===!0||ae.isSkinnedMesh&&et.skinning===!1||!ae.isSkinnedMesh&&et.skinning===!0||ae.isInstancedMesh&&et.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&et.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&et.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&et.instancingMorph===!1&&ae.morphTexture!==null||et.envMap!==lt||le.fog===!0&&et.fog!==He||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==me.numPlanes||et.numIntersection!==me.numIntersection)||et.vertexAlphas!==ct||et.vertexTangents!==_t||et.morphTargets!==it||et.morphNormals!==xt||et.morphColors!==$t||et.morphTargetsCount!==cn||et.numLightProbeGrids!==Jo(b.state.lightProbeGridArray)?st=!0:(et.outputColorSpace!==We||et.toneMapping!==Ht)&&(nr=!0):(st=!0,et.__version=le.version);let wn=et.currentProgram;(st===!0||nr===!0)&&(wn=nr===!0?Tu(le,K,ae,We,Ht):_s(le,K,ae),V&&le.isNodeMaterial&&V.onUpdateProgram(le,wn,et));let Br=!1,Oi=!1,ir=!1;const wt=wn.getUniforms(),un=et.uniforms;if(z.useProgram(wn.program)&&(Br=!0,Oi=!0,ir=!0),le.id!==Q&&(Q=le.id,Oi=!0),Br||j!==I){z.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),wt.setValue(te,"projectionMatrix",I.projectionMatrix),wt.setValue(te,"viewMatrix",I.matrixWorldInverse);const Yt=wt.map.cameraPosition;Yt!==void 0&&Yt.setValue(te,Ln.setFromMatrixPosition(I.matrixWorld)),Ft.logarithmicDepthBuffer&&wt.setValue(te,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&wt.setValue(te,"isOrthographic",I.isOrthographicCamera===!0),j!==I&&(j=I,Oi=!0,ir=!0)}if(et.needsLights&&(Mn.state.sunShadowMap.length>0&&wt.setValue(te,"sunShadowMap",Mn.state.sunShadowMap,Ee),Mn.state.directionalShadowMap.length>0&&wt.setValue(te,"directionalShadowMap",Mn.state.directionalShadowMap,Ee),Mn.state.spotShadowMap.length>0&&wt.setValue(te,"spotShadowMap",Mn.state.spotShadowMap,Ee),Mn.state.pointShadowMap.length>0&&wt.setValue(te,"pointShadowMap",Mn.state.pointShadowMap,Ee)),ae.isSkinnedMesh){wt.setOptional(te,ae,"bindMatrix"),wt.setOptional(te,ae,"bindMatrixInverse");const Pt=ae.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),wt.setValue(te,"boneTexture",Pt.boneTexture,Ee))}ae.isBatchedMesh&&(wt.setOptional(te,ae,"batchingTexture"),wt.setValue(te,"batchingTexture",ae._matricesTexture,Ee),wt.setOptional(te,ae,"batchingIdTexture"),wt.setValue(te,"batchingIdTexture",ae._indirectTexture,Ee),wt.setOptional(te,ae,"batchingColorTexture"),ae._colorsTexture!==null&&wt.setValue(te,"batchingColorTexture",ae._colorsTexture,Ee));const Xn=ue.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Y.update(ae,ue,wn),(Oi||et.receiveShadow!==ae.receiveShadow)&&(et.receiveShadow=ae.receiveShadow,wt.setValue(te,"receiveShadow",ae.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=yb()),Oi){if(wt.setValue(te,"toneMappingExposure",D.toneMappingExposure),et.needsLights&&ul(un,ir),He&&le.fog===!0&&De.refreshFogUniforms(un,He),De.refreshMaterialUniforms(un,le,Se,Ue,b.state.transmissionRenderTarget[I.id]),et.needsLights&&et.numLightProbeGrids>0){const Pt=R;let Yt=0;for(const En of b.state.lightProbeGridArray)En.texture!==null&&(Pt.textures[Yt]=En.texture,Pt.min[Yt]=En.boundingBox.min,Pt.max[Yt]=En.boundingBox.max,Pt.resolution[Yt]=En.resolution,Pt.intensity[Yt]=En.intensity,Yt++);for(const En in Pt)Pt[En].length=Yt;un.probesSH.value=Pt.textures,un.probesMin.value=Pt.min,un.probesMax.value=Pt.max,un.probesResolution.value=Pt.resolution,un.probesIntensity.value=Pt.intensity}Jc.upload(te,tn(et),un,Ee)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Jc.upload(te,tn(et),un,Ee),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&wt.setValue(te,"center",ae.center),wt.setValue(te,"modelViewMatrix",ae.modelViewMatrix),wt.setValue(te,"normalMatrix",ae.normalMatrix),wt.setValue(te,"modelMatrix",ae.matrixWorld),le.uniformsGroups!==void 0){const Pt=le.uniformsGroups;for(let Yt=0,En=Pt.length;Yt<En;Yt++){const zr=Pt[Yt];_e.update(zr,wn),_e.bind(zr,wn)}}return wn}function ul(I,K){I.ambientLightColor.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function js(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(I,K,ue){const le=Te.get(I);le.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Te.get(I.texture).__webglTexture=K,Te.get(I.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ue,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){const ue=Te.get(I);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ue=0){O=I,he=K,q=ue;let le=null,ae=!1,He=!1;if(I){const We=Te.get(I);if(We.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(te.FRAMEBUFFER,We.__webglFramebuffer),B.copy(I.viewport),ne.copy(I.scissor),Pe=I.scissorTest,z.viewport(B),z.scissor(ne),z.setScissorTest(Pe),Q=-1;return}else if(We.__webglFramebuffer===void 0)Ee.setupRenderTarget(I);else if(We.__hasExternalTextures)Ee.rebindTextures(I,Te.get(I.texture).__webglTexture,Te.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const ct=I.depthTexture;if(We.__boundDepthTexture!==ct){if(ct!==null&&Te.has(ct)&&(I.width!==ct.image.width||I.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(I)}}const qe=I.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(He=!0);const lt=Te.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(lt[K])?le=lt[K][ue]:le=lt[K],ae=!0):I.samples>0&&Ee.useMultisampledRTT(I)===!1?le=Te.get(I).__webglMultisampledFramebuffer:Array.isArray(lt)?le=lt[ue]:le=lt,B.copy(I.viewport),ne.copy(I.scissor),Pe=I.scissorTest}else B.copy(nt).multiplyScalar(Se).round(),ne.copy(Rt).multiplyScalar(Se).round(),Pe=Ct;if(ue!==0&&(le=k),z.bindFramebuffer(te.FRAMEBUFFER,le)&&z.drawBuffers(I,le),z.viewport(B),z.scissor(ne),z.setScissorTest(Pe),ae){const We=Te.get(I.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+K,We.__webglTexture,ue)}else if(He){const We=K;for(let qe=0;qe<I.textures.length;qe++){const lt=Te.get(I.textures[qe]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+qe,lt.__webglTexture,ue,We)}}else if(I!==null&&ue!==0){const We=Te.get(I.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,We.__webglTexture,ue)}Q=-1};function fl(I){const K=Te.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=Ft.textureFormatReadable(I.format),K.__typeReadable=Ft.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,ue,le,ae,He,Je,We=0){if(!(I&&I.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Je!==void 0&&(qe=qe[Je]),Array.isArray(qe)&&(qe=qe[0]),qe){const lt=z.getBoundFramebuffer(te.READ_FRAMEBUFFER);z.bindFramebuffer(te.READ_FRAMEBUFFER,qe);try{const ct=I.textures[We],_t=ct.format,it=ct.type;I.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+We);const xt=fl(ct);if(xt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-le&&ue>=0&&ue<=I.height-ae&&te.readPixels(K,ue,le,ae,Ne.convert(_t),Ne.convert(it),He)}finally{z.bindFramebuffer(te.READ_FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(I,K,ue,le,ae,He,Je,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Je!==void 0&&(qe=qe[Je]),Array.isArray(qe)&&(qe=qe[0]),qe)if(K>=0&&K<=I.width-le&&ue>=0&&ue<=I.height-ae){const lt=z.getBoundFramebuffer(te.READ_FRAMEBUFFER);z.bindFramebuffer(te.READ_FRAMEBUFFER,qe);const ct=I.textures[We],_t=ct.format,it=ct.type;I.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+We);const xt=fl(ct);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,$t),te.bufferData(te.PIXEL_PACK_BUFFER,He.byteLength,te.STREAM_READ),te.readPixels(K,ue,le,ae,Ne.convert(_t),Ne.convert(it),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(te.READ_FRAMEBUFFER,lt);const Ht=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await y1(te,Ht,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,$t),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,He),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer($t),te.deleteSync(Ht),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ue=0){const le=Math.pow(2,-ue),ae=Math.floor(I.image.width*le),He=Math.floor(I.image.height*le),Je=K!==null?K.x:0,We=K!==null?K.y:0;Ee.setTexture2D(I,0),z.activeTexture(te.TEXTURE0),te.copyTexSubImage2D(te.TEXTURE_2D,ue,0,0,Je,We,ae,He),z.unbindTexture()},this.copyTextureToTexture=function(I,K,ue=null,le=null,ae=0,He=0){let Je,We,qe,lt,ct,_t,it,xt,$t;const Ht=I.isCompressedTexture?I.mipmaps[He]:I.image;if(ue!==null)Je=ue.max.x-ue.min.x,We=ue.max.y-ue.min.y,qe=ue.isBox3?ue.max.z-ue.min.z:1,lt=ue.min.x,ct=ue.min.y,_t=ue.isBox3?ue.min.z:0;else{const wt=Math.pow(2,-ae);Je=Math.floor(I.width*wt),We=Math.floor(I.height*wt),I.isDataArrayTexture?qe=Ht.depth:I.isData3DTexture?qe=Math.floor(Ht.depth*wt):qe=1,lt=0,ct=0,_t=0}le!==null?(it=le.x,xt=le.y,$t=le.z):(it=0,xt=0,$t=0);const kt=Ne.convert(K.format),cn=Ne.convert(K.type);let et;K.isData3DTexture?(Ee.setTexture3D(K,0),et=te.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ee.setTexture2DArray(K,0),et=te.TEXTURE_2D_ARRAY):(Ee.setTexture2D(K,0),et=te.TEXTURE_2D),z.activeTexture(te.TEXTURE0),z.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(te.UNPACK_ALIGNMENT,K.unpackAlignment);const Mn=z.getParameter(te.UNPACK_ROW_LENGTH),st=z.getParameter(te.UNPACK_IMAGE_HEIGHT),nr=z.getParameter(te.UNPACK_SKIP_PIXELS),wn=z.getParameter(te.UNPACK_SKIP_ROWS),Br=z.getParameter(te.UNPACK_SKIP_IMAGES);z.pixelStorei(te.UNPACK_ROW_LENGTH,Ht.width),z.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ht.height),z.pixelStorei(te.UNPACK_SKIP_PIXELS,lt),z.pixelStorei(te.UNPACK_SKIP_ROWS,ct),z.pixelStorei(te.UNPACK_SKIP_IMAGES,_t);const Oi=I.isDataArrayTexture||I.isData3DTexture,ir=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){const wt=Te.get(I),un=Te.get(K),Xn=Te.get(wt.__renderTarget),Pt=Te.get(un.__renderTarget);z.bindFramebuffer(te.READ_FRAMEBUFFER,Xn.__webglFramebuffer),z.bindFramebuffer(te.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Yt=0;Yt<qe;Yt++)Oi&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,ae,_t+Yt),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Te.get(K).__webglTexture,He,$t+Yt)),te.blitFramebuffer(lt,ct,lt+Je,ct+We,it,xt,it+Je,xt+We,te.DEPTH_BUFFER_BIT,te.NEAREST);z.bindFramebuffer(te.READ_FRAMEBUFFER,null),z.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(ae!==0||I.isRenderTargetTexture||Te.has(I)){const wt=Te.get(I),un=Te.get(K);z.bindFramebuffer(te.READ_FRAMEBUFFER,H),z.bindFramebuffer(te.DRAW_FRAMEBUFFER,ee);for(let Xn=0;Xn<qe;Xn++)Oi?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,wt.__webglTexture,ae,_t+Xn):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,wt.__webglTexture,ae),ir?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,un.__webglTexture,He,$t+Xn):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,un.__webglTexture,He),ae!==0?te.blitFramebuffer(lt,ct,lt+Je,ct+We,it,xt,it+Je,xt+We,te.COLOR_BUFFER_BIT,te.NEAREST):ir?te.copyTexSubImage3D(et,He,it,xt,$t+Xn,lt,ct,Je,We):te.copyTexSubImage2D(et,He,it,xt,lt,ct,Je,We);z.bindFramebuffer(te.READ_FRAMEBUFFER,null),z.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else ir?I.isDataTexture||I.isData3DTexture?te.texSubImage3D(et,He,it,xt,$t,Je,We,qe,kt,cn,Ht.data):K.isCompressedArrayTexture?te.compressedTexSubImage3D(et,He,it,xt,$t,Ht.width,Ht.height,qe,kt,Ht.data):te.texSubImage3D(et,He,it,xt,$t,Je,We,qe,kt,cn,Ht):I.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,He,it,xt,Je,We,kt,cn,Ht.data):I.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,He,it,xt,Ht.width,Ht.height,kt,Ht.data):te.texSubImage2D(te.TEXTURE_2D,He,it,xt,Je,We,kt,cn,Ht);z.pixelStorei(te.UNPACK_ROW_LENGTH,Mn),z.pixelStorei(te.UNPACK_IMAGE_HEIGHT,st),z.pixelStorei(te.UNPACK_SKIP_PIXELS,nr),z.pixelStorei(te.UNPACK_SKIP_ROWS,wn),z.pixelStorei(te.UNPACK_SKIP_IMAGES,Br),He===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&te.generateMipmap(et),z.unbindTexture()},this.initRenderTarget=function(I){Te.get(I).__webglFramebuffer===void 0&&Ee.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ee.setTextureCube(I,0):I.isData3DTexture?Ee.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ee.setTexture2DArray(I,0):Ee.setTexture2D(I,0),z.unbindTexture()},this.resetState=function(){he=0,q=0,O=null,z.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}const _x=-4.6,Cv=Hn-_x;function Ji(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function er(s,e=1,t=!0){const i=new gs(s);return t&&(i.colorSpace=An),i.anisotropy=e,i}function al(s){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Mb(s){const[i,o]=Ji(1024,4096),[a,l]=Ji(256,1024),u=1024/(Zn*2),h=4096/Cv,d=T=>1024/2+T*u,p=T=>(Hn-T)*h,m=al(7),v=39,_=1024/v;for(let T=0;T<v;T++){let L=-m()*900;for(;L<4096;){const R=620+m()*760,N=50+(m()-.5)*10,b=31+(m()-.5)*5,x=44+(m()-.5)*12;o.fillStyle=`hsl(${b},${x}%,${N}%)`,o.fillRect(T*_,L,_+1,R);for(let A=0;A<9;A++){const U=T*_+m()*_;o.fillStyle=`hsla(${b-6},${x}%,${N-16}%,${.1+m()*.16})`,o.fillRect(U,L+m()*R*.4,.8+m()*1.4,R*(.3+m()*.6))}o.fillStyle="rgba(48,22,6,0.5)",o.fillRect(T*_,L,_,1.6),L+=R}o.fillStyle="rgba(44,20,6,0.38)",o.fillRect(T*_,0,1.2,4096)}o.fillStyle="rgba(58,24,6,0.34)",o.fillRect(0,p(0),1024,4096-p(0));const w=o.createLinearGradient(0,p(kn-1.1),0,p(kn-.5));w.addColorStop(0,"rgba(255,236,200,0)"),w.addColorStop(1,"rgba(255,236,200,0.2)"),o.fillStyle=w,o.fillRect(0,0,1024,p(kn-1.1));const E=(T,L,R,N)=>{o.fillStyle=N,o.beginPath(),o.ellipse(d(T),p(L),R*u,R*h,0,0,Math.PI*2),o.fill()};for(const T of[-.45,-2.6])for(let L=-3;L<=3;L++)E(L*.165,T,L===0?.024:.017,"#2a1206");for(const[T,L]of[[-.42,2.1],[-.28,2.1],[.28,2.1],[.42,2.1]])E(T,L,.014,"#3a1a08");for(let T=-3;T<=3;T++){const L=T*.165,R=4.7-Math.abs(T)*.3;o.fillStyle=T===0?"#ffc21a":"#b8142c",o.strokeStyle="rgba(255,240,210,0.85)",o.lineWidth=3,o.beginPath(),o.moveTo(d(L),p(R+.42)),o.lineTo(d(L+.04),p(R)),o.lineTo(d(L),p(R+.08)),o.lineTo(d(L-.04),p(R)),o.closePath(),o.fill(),o.stroke()}for(const T of Qa)E(T.x,T.z,.05,"rgba(60,28,8,0.55)");o.fillStyle="#16080a",o.fillRect(0,p(.035),1024,.07*h),o.fillStyle="#e3182f",o.fillRect(0,p(.024),1024,.048*h);const M=T=>(Hn-T)/Cv*1024;for(let T=0;T<v;T++){const L=Math.round(48+m()*26);l.fillStyle=`rgb(${L},${L},${L})`,l.fillRect(T*256/v,0,256/v+1,1024)}const y=l.createLinearGradient(0,M(qc-.8),0,M(qc+1.8));return y.addColorStop(0,"rgba(120,120,120,0)"),y.addColorStop(1,"rgba(120,120,120,0.6)"),l.fillStyle=y,l.fillRect(0,0,256,M(qc-.8)),{map:er(i,s),roughnessMap:er(a,s,!1)}}function $a(s,e=22,t=17){const[i,o]=Ji(512,1024),a=al(31);for(let u=0;u<8;u++){let h=-a()*300;for(;h<1024;){const d=240+a()*260,p=t+(a()-.5)*7;o.fillStyle=`hsl(${e+a()*6},42%,${p}%)`,o.fillRect(u*64,h,65,d);for(let m=0;m<14;m++)o.fillStyle=`hsla(${e},40%,${p*.45}%,0.35)`,o.fillRect(u*64+a()*62,h+a()*d*.5,1.2,d*a()*.7);o.fillStyle="rgba(0,0,0,0.6)",o.fillRect(u*64,h,64,2.5),h+=d}o.fillStyle="rgba(0,0,0,0.6)",o.fillRect(u*64,0,2.5,1024)}const l=er(i,s);return l.wrapS=l.wrapT=ds,l}function Pv(s,e=15){const[t,i]=Ji(1024,1024),[o,a]=Ji(1024,1024),l=al(99);i.fillStyle="#1a100c",i.fillRect(0,0,1024,1024),a.fillStyle="#202020",a.fillRect(0,0,1024,1024);const u=20,h=7,d=1024/u,p=1024/h;for(let _=0;_<u;_++)for(let w=-1;w<=h;w++){const E=w*p+_%2*(p/2)+3+l()*2,M=_*d+3+l()*2,y=p-7-l()*3,T=d-7-l()*2,L=17+l()*11+(l()<.08?-7:0);i.fillStyle=`hsl(${e+(l()-.5)*9},${36+l()*16}%,${L}%)`,fs(i,E,M,y,T,4),i.fill(),a.fillStyle=`rgb(${170+l()*50},${170+l()*50},${170+l()*50})`,fs(a,E,M,y,T,7),a.fill();for(let R=0;R<16;R++)i.fillStyle=l()<.5?"rgba(0,0,0,0.16)":"rgba(255,210,170,0.06)",i.fillRect(E+l()*y,M+l()*T,2+l()*7,1+l()*3)}const m=er(t,s),v=er(o,s,!1);for(const _ of[m,v])_.wrapS=_.wrapT=ds;return{map:m,bumpMap:v}}function Lv(){const[s,e]=Ji(1024,1024),t=al(5),i=e.createLinearGradient(0,0,0,1024);i.addColorStop(0,"#0a0626"),i.addColorStop(1,"#1a0838"),e.fillStyle=i,e.fillRect(0,0,1024,1024);for(let a=0;a<16;a++){const l=t()*1024,u=t()*1024,h=120+t()*220,d=e.createRadialGradient(l,u,0,l,u,h),p=["120,40,255","255,40,170","30,130,255"][a%3];d.addColorStop(0,`rgba(${p},0.28)`),d.addColorStop(1,`rgba(${p},0)`),e.fillStyle=d,e.fillRect(0,0,1024,1024)}for(let a=0;a<520;a++){e.fillStyle=`rgba(255,255,255,${.25+t()*.75})`;const l=t()<.06?3:.8+t()*1.1;e.beginPath(),e.arc(t()*1024,t()*1024,l,0,7),e.fill()}const o=er(s);return o.wrapS=o.wrapT=ds,o}function xx(s){const[e,t]=Ji(64,512),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#fffdf8"),i.addColorStop(.8,"#fbf6ec"),i.addColorStop(1,"#e4d8c4"),t.fillStyle=i,t.fillRect(0,0,64,512);const o=(a,l,u)=>{t.fillStyle=u,t.fillRect(0,(1-l)*512,64,(l-a)*512)};return o(.67,.712,"#d01226"),o(.742,.784,"#d01226"),o(0,.022,"#4a3320"),er(e,s)}function yx(){const s=[[0,0],[.05,0],[.057,.02],[.072,.085],[.087,.165],[.094,.25],[.091,.34],[.079,.43],[.06,.51],[.0455,.57],[.0395,.62],[.0405,.665],[.0465,.705],[.0545,.75],[.057,.788],[.0505,.824],[.034,.849],[0,.86]],t=new lM(s.map(([l,u])=>new Ze(l,u))).getPoints(46).map(l=>new Ze(Math.max(0,l.x),Math.max(0,l.y))),i=new Su(t,28),o=i.attributes.position,a=i.attributes.uv;for(let l=0;l<o.count;l++)a.setY(l,o.getY(l)/.86);return i}function wb(s,e,t){for(const[i,o,a]of[[.232,.27,15],[.272,.27,15],[.252,.385,18]])s.fillStyle="rgba(255,255,255,0.22)",s.beginPath(),s.ellipse(i*e,o*t,a+3,a+3,0,0,7),s.fill(),s.fillStyle="#020203",s.beginPath(),s.ellipse(i*e,o*t,a,a,0,0,7),s.fill()}function Eb(s,e){const[o,a]=Ji(1024,512),l=al(s.length*71+s.charCodeAt(0));let u=.12,h=.1;if(s==="flamme"){a.fillStyle="#07070b",a.fillRect(0,0,1024,512);const d=(p,m,v,_,w,E)=>{const y=a.createLinearGradient(0,501.76,0,501.76-m);y.addColorStop(0,w),y.addColorStop(.7,E),y.addColorStop(1,"#fff0a0"),a.fillStyle=y,a.beginPath(),a.moveTo(p-v,501.76),a.bezierCurveTo(p-v*1.1,501.76-m*.45,p+_*.2,501.76-m*.5,p+_,501.76-m),a.bezierCurveTo(p+_*.75,501.76-m*.55,p+v*1.4,501.76-m*.42,p+v,501.76),a.closePath(),a.fill()};for(let p=0;p<20;p++){const m=p/20*1024+l()*14,v=512*(.42+p%3*.13+l()*.1),_=46+l()*30;for(const w of[-1024,0,1024])d(m+w,v,27,_,"#d8380a","#ff9a14"),d(m+w+3,v*.72,14,_*.8,"#ffae1c","#ffe25c")}}else if(s==="galakse"){a.fillStyle="#0b0524",a.fillRect(0,0,1024,512);for(let d=0;d<26;d++){const p=l()*1024,m=512*(.18+l()*.64),v=60+l()*130,_=["150,60,255","255,60,190","40,150,255","90,30,200"][d%4];for(const w of[-1024,0,1024]){const E=a.createRadialGradient(p+w,m,0,p+w,m,v);E.addColorStop(0,`rgba(${_},0.62)`),E.addColorStop(1,`rgba(${_},0)`),a.fillStyle=E,a.fillRect(0,0,1024,512)}}for(let d=0;d<420;d++)a.fillStyle=`rgba(255,255,255,${.4+l()*.6})`,a.beginPath(),a.arc(l()*1024,l()*512,l()<.08?3.2:.9+l(),0,7),a.fill()}else if(s==="kanon"){u=.34,h=.72,a.fillStyle="#454a54",a.fillRect(0,0,1024,512);for(let d=0;d<900;d++)a.fillStyle=l()<.5?"rgba(0,0,0,0.1)":"rgba(255,255,255,0.07)",a.fillRect(l()*1024,l()*512,10+l()*50,1.4);a.fillStyle="#c01022",a.fillRect(0,512*.4,1024,512*.2),a.fillStyle="#ffd23f",a.fillRect(0,512*.385,1024,8),a.fillRect(0,512*.6,1024,8);for(let d=0;d<16;d++)for(const p of[.33,.67])a.fillStyle="#20232a",a.beginPath(),a.arc((d+.5)*(1024/16),512*p+2,10,0,7),a.fill(),a.fillStyle="#aab2c0",a.beginPath(),a.arc((d+.5)*(1024/16)-1,512*p-1,8,0,7),a.fill()}else if(s==="ko"){u=.2,h=0,a.fillStyle="#fdfaf5",a.fillRect(0,0,1024,512),a.fillStyle="#15110f";for(let d=0;d<15;d++){const p=l()*1024,m=512*(.12+l()*.76),v=34+l()*46;for(const _ of[-1024,0,1024]){a.beginPath();for(let w=0;w<=14;w++){const E=w/14*Math.PI*2,M=v*(.78+.26*Math.sin(E*2+d)+.16*Math.sin(E*3+d*2));a.lineTo(p+_+Math.cos(E)*M*1.25,m+Math.sin(E)*M)}a.closePath(),a.fill()}}a.fillStyle="#ff9fbf",a.beginPath(),a.ellipse(1024*.252,512*.6,74,40,0,0,7),a.fill(),a.fillStyle="#c8557c";for(const d of[-26,26])a.beginPath(),a.ellipse(1024*.252+d,512*.6,9,13,0,0,7),a.fill()}else{u=.16,h=.92,a.fillStyle="#23262e",a.fillRect(0,0,1024,512);const d=18;for(let p=0;p<d;p++){const m=((p+.5)/d-.5)*Math.PI,v=Math.max(5,Math.round(40*Math.cos(m)));for(let _=0;_<v;_++){const w=52+l()*46,E=l()<.24?`hsl(${[190,300,45,210][l()*4|0]},85%,${w*.85}%)`:`hsl(215,14%,${w}%)`;a.fillStyle=E,a.fillRect(_*1024/v+1.5,p*512/d+1.5,1024/v-3,512/d-3)}}}return s!=="disko"&&wb(a,1024,512),new Vt({map:er(o,e),roughness:u,metalness:h})}function Sx(){const[s,e]=Ji(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,0.42)"),t.addColorStop(.65,"rgba(255,255,255,0.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),er(s)}function Tb(s,e,t){const[i,o]=Ji(384,512),a=er(i,4),l=()=>{o.fillStyle="#120a08",o.fillRect(0,0,384,512),s.complete&&s.naturalWidth>0&&o.drawImage(s,26,26,332,332);const u=o.createLinearGradient(0,270,0,360);u.addColorStop(0,"rgba(18,10,8,0)"),u.addColorStop(1,"rgba(18,10,8,1)"),o.fillStyle=u,o.fillRect(26,270,332,90),o.textAlign="center",o.textBaseline="middle",o.font=`900 ${e.length>5?66:96}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`,o.shadowColor=t,o.shadowBlur=26,o.fillStyle=t,o.fillText(e,192,424),o.shadowBlur=6,o.fillStyle="#fff8ea",o.fillText(e,192,424),o.shadowBlur=0,o.strokeStyle=t,o.lineWidth=9,fs(o,12,12,360,488,22),o.stroke(),a.needsUpdate=!0};return l(),s.complete||s.addEventListener("load",l,{once:!0}),a}function bb(){const[s,e]=Ji(256,256);e.translate(128,128),e.fillStyle="#0c0a09",e.beginPath(),e.arc(0,0,126,0,7),e.fill();const t=(i,o,a,l)=>{for(let u=0;u<20;u++)e.fillStyle=u%2?a:l,e.beginPath(),e.arc(0,0,o,(u-.5)*(Math.PI/10),(u+.5)*(Math.PI/10)),e.arc(0,0,i,(u+.5)*(Math.PI/10),(u-.5)*(Math.PI/10),!0),e.fill()};return t(14,60,"#e8d9b4","#17120f"),t(60,68,"#1d7a3c","#c01828"),t(68,98,"#e8d9b4","#17120f"),t(98,106,"#1d7a3c","#c01828"),e.fillStyle="#1d7a3c",e.beginPath(),e.arc(0,0,14,0,7),e.fill(),e.fillStyle="#d01c2c",e.beginPath(),e.arc(0,0,6,0,7),e.fill(),er(s)}function Ab(){const s=new dn,e=new Vt({color:"#d3142a",roughness:.75}),t=new Vt({color:"#ffffff",roughness:.9}),i=new ke(new ol(.062,.16,14),e);i.position.set(.006,.915,0),i.rotation.z=-.12;const o=new ke(new ps(.054,.018,8,18),t);o.rotation.x=Math.PI/2,o.position.y=.835;const a=new ke(new Jn(.024,10,8),t);return a.position.set(.017,.998,0),s.add(i,o,a),s}function Rb(s,e,t){const i=document.createElement("canvas");i.width=1024,i.height=192;const o=i.getContext("2d");o.fillStyle="#0d0706",o.fillRect(0,0,i.width,i.height),o.strokeStyle=e,o.lineWidth=8,o.shadowColor=t,o.shadowBlur=24,fs(o,18,18,i.width-36,i.height-36,28),o.stroke(),o.font='900 84px ui-rounded, "SF Pro Rounded", system-ui, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle=e,o.shadowBlur=32,o.fillText(s,i.width/2,i.height/2+4),o.shadowBlur=8,o.fillStyle="#fff7df",o.fillText(s,i.width/2,i.height/2+2);const a=new gs(i);return a.colorSpace=An,a}function Cb(s){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),s==="heart"?(t.strokeStyle="#ff4aa8",t.shadowColor="#ff2b8f",t.shadowBlur=24,t.lineWidth=12,t.beginPath(),t.moveTo(128,200),t.bezierCurveTo(30,130,36,52,96,62),t.bezierCurveTo(116,65,128,86,128,92),t.bezierCurveTo(128,86,140,65,160,62),t.bezierCurveTo(220,52,226,130,128,200),t.stroke()):(t.strokeStyle="#ffc43d",t.shadowColor="#ff9618",t.shadowBlur=24,t.lineWidth=11,fs(t,68,84,96,118,16),t.stroke(),t.beginPath(),t.arc(164,142,30,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.arc(92,72,22,Math.PI,0),t.arc(124,66,24,Math.PI,0),t.arc(150,74,18,Math.PI,0),t.stroke());const i=new gs(e);return i.colorSpace=An,i}function Pb(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,30);return t.addColorStop(0,"rgba(18,7,2,0.52)"),t.addColorStop(.55,"rgba(18,7,2,0.22)"),t.addColorStop(1,"rgba(18,7,2,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new gs(s)}function Lb(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],i=32;for(let a=0;a<s.width;a+=i)e.fillStyle=t[a/i%t.length],e.fillRect(a,0,i,s.height);const o=new gs(s);return o.colorSpace=An,o.wrapS=ds,o.wrapT=ds,o.repeat.set(6,1),o}function Ib(s,e){const t=new dn,i=new Vt({color:s,roughness:.46,metalness:.04}),o=new Vt({color:e,roughness:.55}),a=new Vt({color:"#151114",roughness:.1,metalness:.2}),l=new Vt({color:"#fffdf9",roughness:.7}),u=new ke(new Jn(.145,12,10),i);u.scale.set(.95,1.12,.92),u.position.set(0,.155,0),t.add(u);const h=new ke(new Jn(.055,8,8),l);h.position.set(0,.11,-.135),t.add(h);for(const w of[-1,1]){const E=new ke(new Jn(.048,8,8),l);E.scale.set(.9,.65,1.35),E.position.set(w*.072,.03,.08),t.add(E)}const d=new ke(new Jn(.118,12,10),i);d.position.set(0,.34,.02),t.add(d);for(const w of[-1,1]){const E=new ke(new Jn(.017,6,6),a);E.position.set(w*.044,.355,.125),t.add(E)}const p=new ke(new Jn(.016,6,6),o);p.scale.set(1.2,.85,.9),p.position.set(0,.325,.136),t.add(p);const m=w=>{const E=new dn;E.position.set(w*.052,.43,.01);const M=new ke(new Ho(.029,.155,4,8),i);M.position.set(0,.095,0),E.add(M);const y=new ke(new Ho(.016,.115,3,6),o);return y.position.set(0,.095,.017),E.add(y),E.rotation.z=-w*.16,E.rotation.x=.06,t.add(E),E},v=m(-1),_=m(1);return{group:t,earL:v,earR:_}}function Nb(s,e){const t=new dn,i=new Vt({color:s,roughness:.32,metalness:.05}),o=new Vt({color:e,roughness:.45});for(const a of[-1,1]){const l=new ke(new Ho(.02,.13,4,6),i);l.position.set(a*.03,.9,0),l.rotation.z=-a*.24,t.add(l);const u=new ke(new Ho(.011,.09,3,5),o);u.position.set(a*.03,.9,.014),u.rotation.z=-a*.24,t.add(u)}return t}function fs(s,e,t,i,o,a){const l=Math.min(a??o/2,i/2,o/2);s.beginPath(),s.moveTo(e+l,t),s.arcTo(e+i,t,e+i,t+o,l),s.arcTo(e+i,t+o,e,t+o,l),s.arcTo(e,t+o,e,t,l),s.arcTo(e,t,e+i,t,l),s.closePath()}function Db(s,e){s.beginPath();for(let t=0;t<10;t++){const i=t%2===0?e:e*.45,o=t*Math.PI/5-Math.PI/2;t===0?s.moveTo(Math.cos(o)*i,Math.sin(o)*i):s.lineTo(Math.cos(o)*i,Math.sin(o)*i)}s.closePath(),s.fill()}const Np=[{id:"pub",label:"Pubben",emoji:"🍺",background:"#0c0604",sky:"#ffcf9a",ground:"#2a1208",hemi:.5,key:"#ffe6c4",keyPower:1.15,deck:"#fff4e0",deckPower:11,left:"#ff4a78",right:"#ffa32e",sidePower:5,lane:"#ffffff",sideLane:"#ffffff",marquee:"#ffb627",marqueeGlow:"#ff5a1a",machine:"#2a1a14",accent:"#ffb627",pinGlow:0},{id:"neon",label:"Neon",emoji:"🪩",background:"#06031a",sky:"#8a7bff",ground:"#1a0838",hemi:.6,key:"#a99cff",keyPower:.9,deck:"#d6ccff",deckPower:9,left:"#ff2bb0",right:"#21b8ff",sidePower:11,lane:"#a79cf0",sideLane:"#5d4fc0",marquee:"#ff4fd0",marqueeGlow:"#b01cff",machine:"#1a1238",accent:"#2fd8ff",pinGlow:.16},{id:"jul",label:"Julehygge",emoji:"🎄",background:"#080f1a",sky:"#ffe0b8",ground:"#1a1410",hemi:.6,key:"#ffe8c8",keyPower:1.15,deck:"#fff6e8",deckPower:11,left:"#ff5a3a",right:"#4ae07a",sidePower:4,lane:"#fff6ea",sideLane:"#ffffff",marquee:"#ff4a3a",marqueeGlow:"#d01818",machine:"#4a1218",accent:"#ffd34d",pinGlow:0}],Iv=Object.fromEntries(Np.map(s=>[s.id,s])),pu=-7.25/2,mu=Hn+9,Bs=2.9,ep=wi+.12;function an(s,e=.6,t=0,i={}){return new Vt({color:s,roughness:e,metalness:t,...i})}function ja(s,e=1.6){const t=new Jt({color:s});return t.color.multiplyScalar(e),t}let gu=null;function Di(s,e,t,i){gu??(gu=Sx());const o=new ke(new yn(s,e),new Jt({map:gu,color:t,opacity:i,transparent:!0,depthWrite:!1,blending:iu,fog:!1}));return o.userData.keepTexture=!0,o}function mn(s,e,t,i,o,a,l,u){const h=new ke(new si(e,t,i),u);return h.position.set(o,a,l),s.add(h),h}function Mx(s,e,t="#ffffff",i=.55){e.repeat.set(1,6);const o=new Vt({map:e,color:t,roughness:i}),a=Bs-ep+.1;for(const l of[-1,1]){const u=new ke(new yn(a,mu),o);u.rotation.x=-Math.PI/2,u.position.set(l*(ep+a/2),-.02,pu),u.receiveShadow=!0,s.add(u)}}function Dp(s,e,t,i){for(const l of[-1,1]){const u=new ke(new yn(mu,3.6),e);u.rotation.y=-l*(Math.PI/2),u.position.set(l*Bs,1.6,pu),s.add(u)}const o=new ke(new yn(6,3.6),t);o.position.set(0,1.6,-13.85),s.add(o);const a=new ke(new yn(6,mu),an(i,1));a.rotation.x=Math.PI/2,a.position.set(0,3.3,pu),s.add(a)}function wx(s,e,t=2.72,i=1.42){const a=new Jn(.03,8,8),l=new Jt({color:"#ffffff"}),u=new sl(a,l,68),h=[],d=new Lt,p=new Tp({color:"#15100c"});let m=0;for(const w of[-1,1]){const E=[];for(let M=0;M<34;M++){const y=M/33,T=Math.abs(Math.sin(y*Math.PI*5))*.24,L=new J(w*(i+.05*Math.sin(M)),t-T,1.2-y*(Hn+.6));E.push(L),d.setPosition(L.x,L.y-.045,L.z),u.setMatrixAt(m,d);const R=new pt(e[M%e.length]).multiplyScalar(2.1);h.push(R),u.setColorAt(m,R),m++}s.add(new Z_(new gn().setFromPoints(E),p))}s.add(u);const v=new pt;let _=0;return(w,E)=>{if(!(w<_)){_=w+(E?.07:.16);for(let M=0;M<h.length;M++){const y=E?.35+1.1*(Math.sin(w*16-M*.7)>0?1:0):.82+.18*Math.sin(w*1.7+M*2.4);u.setColorAt(M,v.copy(h[M]).multiplyScalar(y))}u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}function Nv(s,e,t,i,o,a,l,u){const h=new Jt({map:Cb(e),transparent:!0});h.color.setScalar(1.9);const d=new ke(new yn(a,a),h);d.position.set(t,i,o),d.rotation.y=l,s.add(d);const p=Di(a*2.1,a*2.1,u,.3);p.position.copy(d.position),p.position.z-=Math.cos(l)*.02,p.position.x-=Math.sin(l)*.02,p.rotation.y=l,s.add(p)}function Ex(s,e,t){const i=an(t,.35,.7,{side:Qi}),o=an("#0d0907",.9),a=ja(e,2.4);for(const l of[-2.2,-5.4,-8.6])for(const u of[-1,1]){const h=new dn;h.position.set(u*2.05,2.42,l);const d=new ke(new Fn(.01,.01,.9,5),o);d.position.y=.55;const p=new ke(new ol(.2,.17,20,1,!0),i);p.position.y=.06;const m=new ke(new Jn(.055,10,10),a);m.position.y=-.02;const v=Di(.9,.9,e,.32);v.position.y=-.03,h.add(d,p,m,v),s.add(h)}}function Ub(s){const e=new dn;Mx(e,$a(s));const t=Pv(s),i=new Vt({...t,bumpScale:2.2,roughness:.92});t.map.repeat.set(5,1),t.bumpMap.repeat.set(5,1);const o=Pv(s);o.map.repeat.set(1.5,1),o.bumpMap.repeat.set(1.5,1),Dp(e,i,new Vt({...o,bumpScale:2.2,roughness:.92}),"#140a06");const a=an("#4a2513",.42,.05),l=an("#26120a",.6,.05),u=an("#7a4220",.22,.08),h=an("#d9a441",.25,.95),d=-6.6,p=6.4;mn(e,.5,.92,p,-2.22,.44,d,a);for(let V=0;V<8;V++)mn(e,.02,.62,.6,-1.965,.46,d-p/2+.45+V*.786,l);mn(e,.66,.06,p+.16,-2.2,.93,d,u);const m=new ke(new Fn(.02,.02,p,8),h);m.rotation.x=Math.PI/2,m.position.set(-1.88,.2,d),e.add(m);for(const V of[1.28,1.68,2.08])mn(e,.2,.035,p,-2.78,V,d,l),mn(e,.012,.03,p,-2.885,V+.05,d,ja("#ff9a3a",1.5));const v=[[0,0],[.036,0],[.038,.02],[.038,.16],[.03,.19],[.013,.215],[.012,.28],[.015,.285],[0,.29]],_=new sl(new Su(v.map(([V,k])=>new Ze(V,k)),10),new Vt({roughness:.12,metalness:.15,emissive:"#3a1c08",emissiveIntensity:.9}),150),w=["#c46a12","#2f8a3a","#7a1420","#d8a02a","#e8e2d0","#2a5fa8","#8a4a10"],E=new Lt,M=new pt;let y=0;for(let V=0;V<3;V++)for(let k=0;k<50;k++){const H=.82+(k*37+V*11)%10/10*.3;E.makeScale(H,H,H).setPosition(-2.76+k*7%3*.02,1.3+V*.4,d-p/2+.12+k*.125),_.setMatrixAt(y,E),_.setColorAt(y,M.set(w[(k*5+V*3)%w.length])),y++}e.add(_);for(let V=0;V<4;V++){const k=new ke(new Fn(.022,.03,.34,10),h);k.position.set(-2.22,1.12,-5.1-V*.24),e.add(k),mn(e,.045,.13,.03,-2.16,1.32,-5.1-V*.24,an(["#c01828","#1d6a3a","#e2b13a","#1f4f9a"][V],.4))}for(const V of[-4.3,-7.3,-8.4]){const k=new ke(new Fn(.045,.04,.15,12),an("#f0a31c",.15,0,{emissive:"#a85a08",emissiveIntensity:.7}));k.position.set(-2.02,1.035,V);const H=new ke(new Fn(.047,.046,.035,12),an("#fff8ea",.9));H.position.set(-2.02,1.125,V),e.add(k,H)}const T=an("#7a1822",.5),L=an("#1a1614",.4,.8);for(let V=0;V<5;V++){const k=-4.2-V*1.18,H=new ke(new Fn(.155,.15,.07,18),T);H.position.set(-1.6,.66,k);const ee=new ke(new ps(.155,.012,6,20),h);ee.rotation.x=Math.PI/2,ee.position.set(-1.6,.635,k);const he=new ke(new Fn(.022,.022,.62,8),L);he.position.set(-1.6,.32,k);const q=new ke(new Fn(.15,.17,.025,18),L);q.position.set(-1.6,0,k);for(const O of[H,he])O.castShadow=!0;e.add(H,ee,he,q)}const R=new dn;R.position.set(1.86,0,-9.7),R.rotation.y=-.34,mn(R,.8,.95,.5,0,.46,0,an("#5a1f14",.35,.1));const N=new ke(new Fn(.4,.4,.5,28,1,!1,0,Math.PI),an("#5a1f14",.35,.1));N.rotation.set(Math.PI/2,Math.PI/2,0,"ZXY"),N.rotation.set(0,0,0),N.rotation.x=Math.PI/2,N.rotation.y=Math.PI/2,N.position.y=.93,R.add(N);const b=[];["#ff3f7a","#ffb02e","#37d6ff"].forEach((V,k)=>{const H=.36-k*.055,ee=ja(V,1.9);b.push(ee);const he=new ke(new ps(H,.018,8,30,Math.PI),ee);he.position.set(0,.93,.262),R.add(he);for(const q of[-1,1]){const O=new ke(new Fn(.018,.018,.78,8),ee);O.position.set(q*H,.54,.262),R.add(O)}}),mn(R,.4,.3,.02,0,.92,.255,ja("#ffdf9a",1.05)),mn(R,.4,.34,.02,0,.42,.255,an("#c9973a",.35,.85));const x=Di(1.9,2.1,"#ff7a4a",.26);x.position.set(0,.8,.3),R.add(x),e.add(R);const A=["#1d6a3a","#c0392b","#c79a2a"],U=(V,k,H,ee,he)=>{const q=new dn;q.position.set(V,k,H),q.rotation.y=ee;const O=an(he,.55);mn(q,.44,.05,.32,0,.025,0,O);for(const Q of[.08,.17,.26])mn(q,.44,.05,.02,0,Q,.15,O),mn(q,.44,.05,.02,0,Q,-.15,O),mn(q,.02,.05,.32,.21,Q,0,O),mn(q,.02,.05,.32,-.21,Q,0,O);mn(q,.4,.2,.27,0,.13,0,an("#1a0e08",.8)),e.add(q)};[[1.62,0,-7.9],[1.64,.29,-7.9],[2.12,0,-7.75],[2.1,.29,-7.8],[1.6,0,-5.4],[1.63,.29,-5.4],[2.1,0,-5.3],[2.1,0,-3.1]].forEach(([V,k,H],ee)=>U(V,k,H,ee*1.7%1*.3-.12,A[(ee*2+(ee>>1))%3]));const D=new ke(new yu(.34,40),new Vt({map:bb(),roughness:.8}));D.rotation.y=-Math.PI/2,D.position.set(Bs-.03,1.65,-4.2),e.add(D),Nv(e,"beer",Bs-.05,1.75,-6.7,1.05,-Math.PI/2,"#ff9618"),Nv(e,"heart",-Bs+.05,1.75,-2.2,1,Math.PI/2,"#ff2b8f"),Ex(e,"#ffd08a","#3a2416");const G=wx(e,["#ffc46a"]);return{group:e,update:(V,k,H)=>{G(V,H);const ee=["#ff3f7a","#ffb02e","#37d6ff"];b.forEach((he,q)=>he.color.set(ee[q]).multiplyScalar(1.5+.7*Math.sin(V*(H?9:2)+q*2)))}}}function Fb(s,e){const t=new dn,i=Lv();i.repeat.set(3,1);const o=Lv(),a=new Jt({map:i}),l=new Jt({map:o});Dp(t,a,l,"#070318");const u=1.36,h=new Vt({map:e,color:"#5b4cc4",roughness:.28}),d=new sl(yx(),new Vt({map:xx(2),roughness:.25,emissive:"#8a7cff",emissiveIntensity:.25}),20),p=new Lt;let m=0;for(const N of[-1,1]){const b=N*(ep+.1+u/2),x=new ke(new yn(u,Hn+4.6),h);x.rotation.x=-Math.PI/2,x.position.set(b,-.015,-7.65/2),t.add(x);for(let A=0;A<4;A++)for(let U=0;U<=A;U++)p.makeTranslation(b+(U-A/2)*.325,0,-11-A*.268),d.setMatrixAt(m++,p)}t.add(d);const v=[],_=N=>{const b=new Jt;return v.push({m:b,h:N}),b};for(const N of[-1,1])[.12,1.05,2.5].forEach((b,x)=>{mn(t,.035,.035,mu,N*(Bs-.05),b,pu,_(N<0?.88+x*.03:.52+x*.05))});for(let N=0;N<5;N++){const b=-1.2-N*2.35,x=_(.55+N*.09);mn(t,5.6,.035,.035,0,3.12,b,x);for(const A of[-1,1])mn(t,.035,3.1,.035,A*2.8,1.56,b,x)}const w=document.createElement("canvas");w.width=256,w.height=128;const E=w.getContext("2d");for(let N=0;N<14;N++)for(let b=0;b<28;b++)E.fillStyle=`hsl(${220+b*N*13%90},30%,${45+(b*31+N*17)%50}%)`,E.fillRect(b*9.14+.6,N*9.14+.6,8,8);const M=new gs(w);M.colorSpace=An;const y=new ke(new Jn(.3,28,14),new Vt({map:M,metalness:.9,roughness:.12,flatShading:!0}));y.position.set(0,2.72,-7.6),t.add(y);const T=34,L=[],R=new dn;for(let N=0;N<T;N++){const b=Di(.34,.34,`hsl(${N*47%360},100%,70%)`,.34);b.rotation.x=-Math.PI/2,L.push({m:b,a:N*2.4,r:.5+N*29%40/8,sp:.22+N%5*.03}),R.add(b)}return t.add(R),{group:t,update:(N,b,x)=>{const A=x?5:1;for(const U of v)U.m.color.setHSL((U.h+.04*Math.sin(N*.6*A+U.h*20)+(x?N*.7:0))%1,1,.58).multiplyScalar(1.7);y.rotation.y=N*.5*A;for(const U of L){const D=U.a+N*U.sp*A,G=Math.cos(D)*U.r*.62;U.m.position.set(G,.012,-6.6+Math.sin(D)*U.r),U.m.visible=Math.abs(G)<2.7}}}}function kb(s){const e=new dn;Mx(e,$a(s,26,22));const t=$a(s,24,24);t.rotation=Math.PI/2,t.repeat.set(1,5);const i=$a(s,24,24);i.rotation=Math.PI/2,i.repeat.set(1,1.6),Dp(e,new Vt({map:t,roughness:.8}),new Vt({map:i,roughness:.8}),"#160c07");const o=an("#1c6a36",.85),a=an("#238044",.85),l=an("#f4f9ff",.9),u=an("#4a2a14",.9),h=[],d=(R,N,b,x)=>{const A=new dn;A.position.set(R,0,N);const U=new ke(new Fn(.06,.08,.25,8),u);U.position.y=.12,A.add(U);for(let V=0;V<4;V++){const k=(.56-V*.115)*(b/1.7),H=.42*(b/1.7)+V*.33*(b/1.7),ee=new ke(new ol(k,.56*(b/1.7),18),V%2?a:o);ee.position.y=H,ee.castShadow=!0,A.add(ee);const he=new ke(new ps(k*.93,.016,6,20),l);he.rotation.x=Math.PI/2,he.position.y=H-.255*(b/1.7),A.add(he);for(let q=0;q<7;q++){const O=q/7*Math.PI*2+V*.8+x,Q=k*.74;h.push({x:R+Math.cos(O)*Q,y:H-.12*(b/1.7),z:N+Math.sin(O)*Q,c:["#ff3a3a","#ffd34d","#4fc3ff","#ff7ad0","#ffffff"][(q+V)%5]})}}const D=new ke(new Ap(.085),ja("#ffd34d",2.4));D.position.y=b+.05;const G=Di(.8,.8,"#ffc93d",.45);G.position.y=b+.05,A.add(D,G),e.add(A)};d(-1.95,-9.6,1.2,0),d(1.95,-9.4,1.25,1.2),d(-2.05,-5.6,1.6,2.1),d(2.05,-5.9,1.6,.4),d(-2.1,-2.4,1.5,1.7),d(2.1,-2.6,1.5,2.9);const p=new sl(new Jn(.034,10,8),new Jt,h.length),m=new Lt,v=new pt;h.forEach((R,N)=>{p.setMatrixAt(N,m.makeTranslation(R.x,R.y,R.z)),p.setColorAt(N,v.set(R.c).multiplyScalar(1.5))}),e.add(p);const _=[[-1.42,-8.7,.3,"#c81e30","#ffd34d"],[-1.75,-8.45,.22,"#1d7a4a","#ffffff"],[1.4,-8.5,.32,"#2a62c8","#ffffff"],[1.78,-8.3,.22,"#ffd34d","#c81e30"],[-1.5,-5,.26,"#8a3ac8","#ffd34d"],[1.5,-5.2,.28,"#c81e30","#ffffff"],[1.85,-4.9,.2,"#1d7a4a","#ffd34d"]];for(const[R,N,b,x,A]of _){const U=new dn;U.position.set(R,0,N),U.rotation.y=R*3+N,mn(U,b,b*.8,b,0,b*.4,0,an(x,.35)).castShadow=!0;const D=an(A,.3);mn(U,b*1.02,b*.82,b*.16,0,b*.4,0,D),mn(U,b*.16,b*.82,b*1.02,0,b*.4,0,D);for(const G of[-1,1]){const V=new ke(new ps(b*.14,b*.035,6,14),D);V.position.set(G*b*.12,b*.92,0),V.rotation.z=G*.5,U.add(V)}e.add(U)}for(const R of[-1,1])for(const N of[-3.9,-7.6]){const b=document.createElement("canvas");b.width=b.height=256;const x=b.getContext("2d"),A=x.createLinearGradient(0,0,0,256);A.addColorStop(0,"#16305c"),A.addColorStop(1,"#5b83b8"),x.fillStyle=A,x.fillRect(0,0,256,256),x.fillStyle="#f4f9ff";for(let G=0;G<60;G++)x.fillRect(G*71%256,G*113%220,3,3);x.fillRect(0,214,256,42),x.fillStyle="#3a1e0e",x.fillRect(120,0,16,256),x.fillRect(0,118,256,16),x.strokeStyle="#3a1e0e",x.lineWidth=24,x.strokeRect(0,0,256,256);const U=new gs(b);U.colorSpace=An;const D=new ke(new yn(1.1,1.1),new Jt({map:U}));D.rotation.y=-R*(Math.PI/2),D.position.set(R*(Bs-.02),1.7,N),e.add(D)}const w=260,E=new Float32Array(w*3);for(let R=0;R<w;R++)E[R*3]=(Math.random()-.5)*5.4,E[R*3+1]=Math.random()*3.1,E[R*3+2]=1.5-Math.random()*13;const M=new gn;M.setAttribute("position",new kr(E,3)),gu??(gu=Sx());const y=new J_({map:gu,color:"#ffffff",size:.075,transparent:!0,opacity:.85,depthWrite:!1}),T=new oM(M,y);T.userData.keepTexture=!0,T.frustumCulled=!1,e.add(T),Ex(e,"#ffd08a","#7a1622");const L=wx(e,["#ff4a4a","#ffd34d","#4ae07a","#4fc3ff","#ff7ad0"]);return{group:e,update:(R,N,b)=>{L(R,b);for(let x=0;x<w;x++)E[x*3+1]-=N*(.24+x%7*.035),E[x*3]+=Math.sin(R*.8+x)*N*.09,E[x*3+1]<0&&(E[x*3+1]=3.1);M.attributes.position.needsUpdate=!0}}}function Ob(s,e,t){return s==="neon"?Fb(e,t):s==="jul"?kb(e):Ub(e)}function Dv(s,e){s.group.traverse(t=>{var a;const i=t;(a=i.geometry)==null||a.dispose();const o=Array.isArray(i.material)?i.material:i.material?[i.material]:[];for(const l of o){if(!t.userData.keepTexture){const u=l;for(const h of[u.map,u.bumpMap])h&&!e.has(h)&&h.dispose()}l.dispose()}})}const Bb=[{id:"vanessa",label:"👧 Vanessa"},{id:"bo",label:"👨 Bo"},{id:"fart",label:"💨 Prut"},{id:"burp",label:"🤢 Bøvs"},{id:"duck",label:"🦆 Rap-rap"},{id:"moo",label:"🐮 Muh"},{id:"trombone",label:"🎺 Wah-wah"},{id:"squeak",label:"🧸 Piv"},{id:"horn",label:"📯 Trut"},{id:"honk",label:"🤡 Dyt"},{id:"boing",label:"🐰 Boing"},{id:"giggle",label:"😂 Grin"}];function ko({label:s,on:e,onClick:t}){return re.jsxs("button",{type:"button",role:"switch","aria-checked":e,className:`switch-row ${e?"on":""}`,onClick:t,children:[re.jsx("span",{children:s}),re.jsx("i",{"aria-hidden":"true"})]})}function zb({off:s}){return re.jsxs("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[re.jsx("path",{d:"M9 18V5l11-2v13"}),re.jsx("circle",{cx:"6.2",cy:"18",r:"2.8",fill:"currentColor"}),re.jsx("circle",{cx:"17.2",cy:"16",r:"2.8",fill:"currentColor"}),s&&re.jsx("path",{d:"M3 3l18 18",stroke:"#ff4058",strokeWidth:"3"})]})}function Vb(){return re.jsxs("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round","aria-hidden":"true",children:[re.jsx("path",{d:"M4 7h9M19 7h1M4 17h1M11 17h9"}),re.jsx("circle",{cx:"16",cy:"7",r:"2.6"}),re.jsx("circle",{cx:"8",cy:"17",r:"2.6"})]})}function Gb(s){const[e,t]=Wt.useState("none"),i=o=>t(a=>a===o?"none":o);return re.jsxs("div",{className:"corner-controls",children:[re.jsx("button",{type:"button",className:`round-btn ${e==="sounds"?"active":""}`,onClick:()=>i("sounds"),"aria-label":"Sjove lyde",children:re.jsx("span",{style:{fontSize:21},children:"🤪"})}),re.jsx("button",{type:"button",className:`round-btn ${s.musicOn?"":"off"}`,onClick:s.onToggleMusic,"aria-pressed":s.musicOn,"aria-label":s.musicOn?"Sluk musikken":"Tænd musikken",title:s.musicOn?"Sluk musikken":"Tænd musikken",children:re.jsx(zb,{off:!s.musicOn})}),re.jsx("button",{type:"button",className:`round-btn ${e==="settings"?"active":""}`,onClick:()=>i("settings"),"aria-label":"Indstillinger",children:re.jsx(Vb,{})}),e!=="none"&&re.jsx("div",{className:"popover-catcher",onClick:()=>t("none")}),e==="sounds"&&re.jsx("div",{className:"popover",children:re.jsx("div",{className:"soundboard-grid",children:Bb.map(o=>re.jsx("button",{type:"button",className:"funny-btn",onClick:()=>s.onPlayFunny(o.id),children:o.label},o.id))})}),e==="settings"&&re.jsxs("div",{className:"popover",children:[re.jsx(ko,{label:"Musik",on:s.musicOn,onClick:s.onToggleMusic}),re.jsxs("label",{className:"slider-row",children:[re.jsx("span",{children:"Musikstyrke"}),re.jsx("input",{type:"range",min:0,max:100,value:Math.round(s.musicVol*100),onChange:o=>s.onMusicVolume(Number(o.target.value)/100)})]}),re.jsx(ko,{label:"Lydeffekter",on:s.sfxOn,onClick:s.onToggleSfx}),re.jsx(ko,{label:"Børne-sjov med bander",on:s.settings.kids,onClick:s.onToggleKids}),re.jsx(ko,{label:"Gentagelse ved strike",on:s.settings.replays,onClick:s.onToggleReplays}),re.jsx("div",{className:"field-label",children:"Bane"}),re.jsx("div",{className:"segments",children:Np.map(o=>re.jsx("button",{type:"button",className:s.settings.theme===o.id?"on":"",onClick:()=>s.onTheme(o.id),children:o.label},o.id))}),re.jsx("div",{className:"field-label",children:"Grafik"}),re.jsx("div",{className:"segments",children:[["auto","Auto"],["high","Flot"],["low","Let"]].map(([o,a])=>re.jsx("button",{type:"button",className:s.settings.gfx===o?"on":"",onClick:()=>s.onGfx(o),children:a},o))}),re.jsx("button",{type:"button",className:"btn-ghost",onClick:()=>{t("none"),s.onMenu()},children:"Til forsiden"})]})]})}function Xo({avatar:s,size:e,active:t,color:i}){const o=Ka[s]??Ka.bo,a=t?i||o.color:"rgba(255,255,255,0.35)";return re.jsx("div",{className:"avatar-circle",style:{width:e,height:e,border:`${e>=50?3:2.5}px solid ${a}`,boxShadow:t?`0 0 12px ${a}`:"none",fontSize:Math.round(e*.56)},children:o.image?re.jsx("img",{src:o.image,alt:o.label}):re.jsx("span",{"aria-hidden":"true",children:o.emoji||"🎳"})})}function Hb({players:s,isOnline:e,isHost:t,newRecord:i,onRematch:o,onMenu:a}){var p;const l=s.map(m=>({p:m,score:tu(m.frames)})).sort((m,v)=>v.score-m.score),u=((p=l[0])==null?void 0:p.score)??0,h=l.filter(m=>m.score===u),d=h.length>1?"Uafgjort! 🤝":`${h[0].p.name} vinder! 🏆`;return re.jsx("div",{className:"overlay-backdrop",children:re.jsxs("div",{className:"pub-card",children:[i&&re.jsx("div",{style:{display:"inline-block",background:"#c8102e",color:"#fff",fontWeight:900,fontSize:12.5,padding:"3px 11px",borderRadius:999,marginBottom:6},children:"Ny highscore!"}),re.jsx("h2",{style:{fontSize:30},children:d}),re.jsx("div",{className:"stack",style:{marginTop:10,marginBottom:14},children:l.map(({p:m,score:v},_)=>{const w=v===u;return re.jsxs("div",{className:"roster-item",style:{borderColor:w?"var(--amber)":"var(--line)",borderWidth:w?2:1,background:w?"rgba(255,194,74,0.16)":"var(--panel)"},children:[re.jsx("div",{style:{fontWeight:900,fontSize:18,width:28,textAlign:"center"},children:_===0?"🥇":_===1?"🥈":_===2?"🥉":`#${_+1}`}),re.jsx(Xo,{avatar:m.avatar,size:w?48:38,active:w,color:m.color}),re.jsxs("div",{style:{flex:1,minWidth:0},children:[re.jsxs("div",{style:{fontWeight:900,fontSize:16},children:[m.name,m.isAi?" (AI)":""]}),re.jsxs("div",{style:{fontSize:12,opacity:.78},children:[m.stats.strikes," strikes · ",m.stats.spares," spares · ",m.stats.gutters," render"]})]}),re.jsx("div",{style:{fontWeight:900,fontSize:26,color:"var(--amber)"},children:v})]},m.id)})}),!e||t?re.jsx("button",{type:"button",className:"btn-primary",onClick:o,children:"En omgang til"}):re.jsx("div",{style:{fontWeight:800,fontSize:14,color:"var(--muted)",marginBottom:6},children:"Venter på at værten starter en omgang til..."}),re.jsx("button",{type:"button",className:"btn-ghost",style:{marginTop:10,width:"100%"},onClick:a,children:"Til forsiden"})]})})}const Wb=[{id:"p1",name:"Bo",avatar:"bo",isAi:!1,aiLevel:"normal"},{id:"p2",name:"Vanessa",avatar:"vanessa",isAi:!1,aiLevel:"normal"}],Uv=["lion","fox","crown","fire"];function Xb({onStart:s,onCancel:e}){const[t,i]=Wt.useState(Wb),[o,a]=Wt.useState(null),l=(p,m)=>{i(v=>v.map((_,w)=>w===p?{..._,...m}:_))},u=()=>{if(t.length>=4)return;const p=t.length;i(m=>[...m,{id:`p${Date.now()}-${p}`,name:`Spiller ${p+1}`,avatar:Uv[(p-2)%Uv.length]||"lion",isAi:!1,aiLevel:"normal"}])},h=p=>{t.length<=2||(i(m=>m.filter((v,_)=>_!==p)),a(null))},d=()=>{const p=t.map((m,v)=>({id:m.id,name:m.name.trim()||`Spiller ${v+1}`,avatar:m.avatar,color:Ka[m.avatar].color,isAi:m.isAi,aiLevel:m.aiLevel}));s(p)};return re.jsx("div",{className:"overlay-backdrop",children:re.jsxs("div",{className:"pub-card",children:[re.jsx("h2",{children:"Flere spillere"}),re.jsx("div",{style:{fontSize:13.5,marginBottom:10},children:"2–4 spillere skiftes på samme iPhone/iPad (eller spil mod AI)"}),re.jsx("div",{className:"stack",children:t.map((p,m)=>re.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:16,padding:9,display:"flex",flexDirection:"column",gap:7},children:[re.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[re.jsx("button",{type:"button",onClick:()=>a(o===m?null:m),style:{background:"none",border:"none",padding:0,cursor:"pointer"},"aria-label":"Vælg billede",children:re.jsx(Xo,{avatar:p.avatar,size:40,active:!0})}),re.jsx("input",{className:"text-input",value:p.name,maxLength:18,onChange:v=>l(m,{name:v.target.value}),placeholder:`Spiller ${m+1}`,style:{flex:1,padding:"7px 10px"}}),t.length>2&&re.jsx("button",{type:"button",className:"btn-chip",onClick:()=>h(m),"aria-label":"Fjern spiller",children:"✕"})]}),o===m&&re.jsx("div",{className:"avatar-picker",children:y_.map(v=>re.jsx("button",{type:"button",className:`avatar-opt ${p.avatar===v.id?"selected":""}`,style:{borderColor:v.color},onClick:()=>{l(m,{avatar:v.id}),a(null)},children:v.image?re.jsx("img",{src:v.image,alt:v.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):v.emoji},v.id))}),re.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,justifyContent:"space-between"},children:[re.jsx("button",{type:"button",className:"btn-chip",style:{background:p.isAi?"#2f7fe0":"transparent",color:"#fff",borderColor:p.isAi?"#2f7fe0":"var(--line)"},onClick:()=>l(m,{isAi:!p.isAi}),children:p.isAi?"🤖 AI-spiller":"🧑 Menneske"}),p.isAi&&re.jsx("div",{style:{display:"flex",gap:4},children:["easy","normal","pro"].map(v=>re.jsx("button",{type:"button",className:"btn-chip",style:{padding:"5px 9px",background:p.aiLevel===v?"var(--red)":"transparent",color:"#fff",borderColor:p.aiLevel===v?"var(--red)":"var(--line)"},onClick:()=>l(m,{aiLevel:v}),children:v==="easy"?"Let":v==="normal"?"Normal":"Pro"},v))})]})]},p.id))}),t.length<4&&re.jsxs("button",{type:"button",className:"btn-chip",style:{marginTop:9,width:"100%"},onClick:u,children:["+ Tilføj spiller (",t.length,"/4)"]}),re.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[re.jsx("button",{type:"button",className:"btn-ghost",onClick:e,children:"Tilbage"}),re.jsx("button",{type:"button",className:"btn-primary",onClick:d,children:"Start kamp"})]})]})})}const Tx="skidespraeller_settings_v3";function qb(){const s={theme:"pub",gfx:"auto",kids:!1,replays:!0};try{const e=JSON.parse(localStorage.getItem(Tx)||"{}");(e.theme==="pub"||e.theme==="neon"||e.theme==="jul")&&(s.theme=e.theme),(e.gfx==="auto"||e.gfx==="high"||e.gfx==="low")&&(s.gfx=e.gfx),typeof e.kids=="boolean"&&(s.kids=e.kids),typeof e.replays=="boolean"&&(s.replays=e.replays)}catch{}return s}function Yb(s){try{localStorage.setItem(Tx,JSON.stringify(s))}catch{}}const bx="skidespraeller_highscores_v2";function Ax(){try{const s=localStorage.getItem(bx);if(s){const e=JSON.parse(s);return{boWins:e.boWins??0,vanessaWins:e.vanessaWins??0,draws:e.draws??0,gamesPlayed:e.gamesPlayed??0,topScores:Array.isArray(e.topScores)?e.topScores.slice(0,8):[]}}}catch{}return{boWins:0,vanessaWins:0,draws:0,gamesPlayed:0,topScores:[]}}function Fv(s){var h;const e=Ax(),t=((h=e.topScores[0])==null?void 0:h.score)??0;let i=!1;e.gamesPlayed+=1;const o=s.map(d=>({p:d,score:tu(d.frames)})).sort((d,p)=>p.score-d.score),a=o.find(d=>d.p.avatar==="bo"||d.p.name.toLowerCase()==="bo"),l=o.find(d=>d.p.avatar==="vanessa"||d.p.name.toLowerCase()==="vanessa");a&&l&&(a.score>l.score?e.boWins+=1:l.score>a.score?e.vanessaWins+=1:e.draws+=1);const u=new Date().toLocaleDateString("da-DK",{day:"numeric",month:"short"});for(const d of o)d.p.isAi||(d.score>t&&d.score>0&&(i=!0),d.score>0&&e.topScores.push({name:d.p.name,avatar:d.p.avatar,score:d.score,strikes:d.p.stats.strikes,date:u}));e.topScores.sort((d,p)=>p.score-d.score),e.topScores=e.topScores.slice(0,8);try{localStorage.setItem(bx,JSON.stringify(e))}catch{}return i}const Rx=!1;function $b(s){const[e,t]=Wt.useState("none"),i=Ax(),o=a=>t(l=>l===a?"none":a);return re.jsx("div",{className:"overlay-backdrop menu",children:re.jsxs("div",{className:"pub-card menu-card",children:[re.jsxs("div",{className:"hero",children:[re.jsx("img",{src:"./assets/duo.jpg",alt:"Bo og Vanessa"}),re.jsxs("h1",{className:"game-title",children:["Skidespræller",re.jsx("span",{children:"Bowling"})]})]}),re.jsxs("div",{className:"stack",children:[re.jsx("button",{type:"button",className:"btn-primary",onClick:s.onQuickPlay,children:"Spil Bo mod Vanessa"}),re.jsxs("div",{className:"two-up",children:[Rx,re.jsx("button",{type:"button",className:"btn-amber",onClick:s.onOpenLocalSetup,children:"Flere spillere"})]}),re.jsx("div",{className:"theme-row",role:"group","aria-label":"Vælg bane",children:Np.map(a=>re.jsxs("button",{type:"button",className:`theme-chip t-${a.id} ${s.theme===a.id?"on":""}`,"aria-pressed":s.theme===a.id,onClick:()=>s.onTheme(a.id),children:[re.jsx("span",{className:"theme-emoji",children:a.emoji}),a.label]},a.id))}),re.jsx(ko,{label:"Børne-sjov med kaniner",on:s.kidsMode,onClick:s.onToggleKidsMode}),re.jsx(ko,{label:"Musik",on:s.musicOn,onClick:s.onToggleMusic})]}),re.jsxs("div",{className:"menu-links",children:[re.jsx("button",{type:"button",onClick:()=>o("scores"),children:"Highscore"}),re.jsx("button",{type:"button",onClick:s.onTestSound,children:"Test lyd"}),re.jsx("button",{type:"button",onClick:()=>o("tip"),children:"Gem som app"})]}),e==="scores"&&re.jsxs("div",{className:"info-box",children:[re.jsxs("div",{className:"duel",children:[re.jsx("span",{children:"Bo"}),re.jsxs("b",{children:[i.boWins," – ",i.vanessaWins]}),re.jsx("span",{children:"Vanessa"})]}),i.topScores.length===0?re.jsx("div",{children:"Spil en kamp, så kommer resultatet her."}):i.topScores.slice(0,5).map((a,l)=>re.jsxs("div",{className:"score-line",children:[re.jsx("span",{className:"rank",children:l+1}),re.jsx(Xo,{avatar:a.avatar,size:26}),re.jsx("span",{className:"grow",children:a.name}),re.jsxs("small",{children:[a.strikes," strikes"]}),re.jsx("b",{children:a.score})]},`${a.name}-${l}-${a.score}`))]}),e==="tip"&&re.jsxs("div",{className:"info-box",children:["Åbn siden i ",re.jsx("b",{children:"Safari"}),", tryk på ",re.jsx("b",{children:"Del"})," og vælg ",re.jsx("b",{children:"Føj til hjemmeskærm"}),". Så åbner spillet i fuld skærm som en app."]})]})})}var Do={},Bh,kv;function jb(){return kv||(kv=1,Bh=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Bh}var zh={},ls={},Ov;function qs(){if(Ov)return ls;Ov=1;let s;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return ls.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},ls.getSymbolTotalCodewords=function(i){return e[i]},ls.getBCHDigit=function(t){let i=0;for(;t!==0;)i++,t>>>=1;return i},ls.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');s=i},ls.isKanjiModeEnabled=function(){return typeof s<"u"},ls.toSJIS=function(i){return s(i)},ls}var Vh={},Bv;function Up(){return Bv||(Bv=1,(function(s){s.L={bit:1},s.M={bit:0},s.Q={bit:3},s.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return s.L;case"m":case"medium":return s.M;case"q":case"quartile":return s.Q;case"h":case"high":return s.H;default:throw new Error("Unknown EC Level: "+t)}}s.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},s.from=function(i,o){if(s.isValid(i))return i;try{return e(i)}catch{return o}}})(Vh)),Vh}var Gh,zv;function Kb(){if(zv)return Gh;zv=1;function s(){this.buffer=[],this.length=0}return s.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let i=0;i<t;i++)this.putBit((e>>>t-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},Gh=s,Gh}var Hh,Vv;function Qb(){if(Vv)return Hh;Vv=1;function s(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return s.prototype.set=function(e,t,i,o){const a=e*this.size+t;this.data[a]=i,o&&(this.reservedBit[a]=!0)},s.prototype.get=function(e,t){return this.data[e*this.size+t]},s.prototype.xor=function(e,t,i){this.data[e*this.size+t]^=i},s.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},Hh=s,Hh}var Wh={},Gv;function Zb(){return Gv||(Gv=1,(function(s){const e=qs().getSymbolSize;s.getRowColCoords=function(i){if(i===1)return[];const o=Math.floor(i/7)+2,a=e(i),l=a===145?26:Math.ceil((a-13)/(2*o-2))*2,u=[a-7];for(let h=1;h<o-1;h++)u[h]=u[h-1]-l;return u.push(6),u.reverse()},s.getPositions=function(i){const o=[],a=s.getRowColCoords(i),l=a.length;for(let u=0;u<l;u++)for(let h=0;h<l;h++)u===0&&h===0||u===0&&h===l-1||u===l-1&&h===0||o.push([a[u],a[h]]);return o}})(Wh)),Wh}var Xh={},Hv;function Jb(){if(Hv)return Xh;Hv=1;const s=qs().getSymbolSize,e=7;return Xh.getPositions=function(i){const o=s(i);return[[0,0],[o-e,0],[0,o-e]]},Xh}var qh={},Wv;function eA(){return Wv||(Wv=1,(function(s){s.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};s.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},s.from=function(o){return s.isValid(o)?parseInt(o,10):void 0},s.getPenaltyN1=function(o){const a=o.size;let l=0,u=0,h=0,d=null,p=null;for(let m=0;m<a;m++){u=h=0,d=p=null;for(let v=0;v<a;v++){let _=o.get(m,v);_===d?u++:(u>=5&&(l+=e.N1+(u-5)),d=_,u=1),_=o.get(v,m),_===p?h++:(h>=5&&(l+=e.N1+(h-5)),p=_,h=1)}u>=5&&(l+=e.N1+(u-5)),h>=5&&(l+=e.N1+(h-5))}return l},s.getPenaltyN2=function(o){const a=o.size;let l=0;for(let u=0;u<a-1;u++)for(let h=0;h<a-1;h++){const d=o.get(u,h)+o.get(u,h+1)+o.get(u+1,h)+o.get(u+1,h+1);(d===4||d===0)&&l++}return l*e.N2},s.getPenaltyN3=function(o){const a=o.size;let l=0,u=0,h=0;for(let d=0;d<a;d++){u=h=0;for(let p=0;p<a;p++)u=u<<1&2047|o.get(d,p),p>=10&&(u===1488||u===93)&&l++,h=h<<1&2047|o.get(p,d),p>=10&&(h===1488||h===93)&&l++}return l*e.N3},s.getPenaltyN4=function(o){let a=0;const l=o.data.length;for(let h=0;h<l;h++)a+=o.data[h];return Math.abs(Math.ceil(a*100/l/5)-10)*e.N4};function t(i,o,a){switch(i){case s.Patterns.PATTERN000:return(o+a)%2===0;case s.Patterns.PATTERN001:return o%2===0;case s.Patterns.PATTERN010:return a%3===0;case s.Patterns.PATTERN011:return(o+a)%3===0;case s.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case s.Patterns.PATTERN101:return o*a%2+o*a%3===0;case s.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case s.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}s.applyMask=function(o,a){const l=a.size;for(let u=0;u<l;u++)for(let h=0;h<l;h++)a.isReserved(h,u)||a.xor(h,u,t(o,h,u))},s.getBestMask=function(o,a){const l=Object.keys(s.Patterns).length;let u=0,h=1/0;for(let d=0;d<l;d++){a(d),s.applyMask(d,o);const p=s.getPenaltyN1(o)+s.getPenaltyN2(o)+s.getPenaltyN3(o)+s.getPenaltyN4(o);s.applyMask(d,o),p<h&&(h=p,u=d)}return u}})(qh)),qh}var Hc={},Xv;function Cx(){if(Xv)return Hc;Xv=1;const s=Up(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Hc.getBlocksCount=function(o,a){switch(a){case s.L:return e[(o-1)*4+0];case s.M:return e[(o-1)*4+1];case s.Q:return e[(o-1)*4+2];case s.H:return e[(o-1)*4+3];default:return}},Hc.getTotalCodewordsCount=function(o,a){switch(a){case s.L:return t[(o-1)*4+0];case s.M:return t[(o-1)*4+1];case s.Q:return t[(o-1)*4+2];case s.H:return t[(o-1)*4+3];default:return}},Hc}var Yh={},za={},qv;function tA(){if(qv)return za;qv=1;const s=new Uint8Array(512),e=new Uint8Array(256);return(function(){let i=1;for(let o=0;o<255;o++)s[o]=i,e[i]=o,i<<=1,i&256&&(i^=285);for(let o=255;o<512;o++)s[o]=s[o-255]})(),za.log=function(i){if(i<1)throw new Error("log("+i+")");return e[i]},za.exp=function(i){return s[i]},za.mul=function(i,o){return i===0||o===0?0:s[e[i]+e[o]]},za}var Yv;function nA(){return Yv||(Yv=1,(function(s){const e=tA();s.mul=function(i,o){const a=new Uint8Array(i.length+o.length-1);for(let l=0;l<i.length;l++)for(let u=0;u<o.length;u++)a[l+u]^=e.mul(i[l],o[u]);return a},s.mod=function(i,o){let a=new Uint8Array(i);for(;a.length-o.length>=0;){const l=a[0];for(let h=0;h<o.length;h++)a[h]^=e.mul(o[h],l);let u=0;for(;u<a.length&&a[u]===0;)u++;a=a.slice(u)}return a},s.generateECPolynomial=function(i){let o=new Uint8Array([1]);for(let a=0;a<i;a++)o=s.mul(o,new Uint8Array([1,e.exp(a)]));return o}})(Yh)),Yh}var $h,$v;function iA(){if($v)return $h;$v=1;const s=nA();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(i){this.degree=i,this.genPoly=s.generateECPolynomial(this.degree)},e.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const o=new Uint8Array(i.length+this.degree);o.set(i);const a=s.mod(o,this.genPoly),l=this.degree-a.length;if(l>0){const u=new Uint8Array(this.degree);return u.set(a,l),u}return a},$h=e,$h}var jh={},Kh={},Qh={},jv;function Px(){return jv||(jv=1,Qh.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),Qh}var fr={},Kv;function Lx(){if(Kv)return fr;Kv=1;const s="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;fr.KANJI=new RegExp(t,"g"),fr.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),fr.BYTE=new RegExp(i,"g"),fr.NUMERIC=new RegExp(s,"g"),fr.ALPHANUMERIC=new RegExp(e,"g");const o=new RegExp("^"+t+"$"),a=new RegExp("^"+s+"$"),l=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return fr.testKanji=function(h){return o.test(h)},fr.testNumeric=function(h){return a.test(h)},fr.testAlphanumeric=function(h){return l.test(h)},fr}var Qv;function Ys(){return Qv||(Qv=1,(function(s){const e=Px(),t=Lx();s.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},s.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},s.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},s.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},s.MIXED={bit:-1},s.getCharCountIndicator=function(a,l){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!e.isValid(l))throw new Error("Invalid version: "+l);return l>=1&&l<10?a.ccBits[0]:l<27?a.ccBits[1]:a.ccBits[2]},s.getBestModeForData=function(a){return t.testNumeric(a)?s.NUMERIC:t.testAlphanumeric(a)?s.ALPHANUMERIC:t.testKanji(a)?s.KANJI:s.BYTE},s.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},s.isValid=function(a){return a&&a.bit&&a.ccBits};function i(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return s.NUMERIC;case"alphanumeric":return s.ALPHANUMERIC;case"kanji":return s.KANJI;case"byte":return s.BYTE;default:throw new Error("Unknown mode: "+o)}}s.from=function(a,l){if(s.isValid(a))return a;try{return i(a)}catch{return l}}})(Kh)),Kh}var Zv;function rA(){return Zv||(Zv=1,(function(s){const e=qs(),t=Cx(),i=Up(),o=Ys(),a=Px(),l=7973,u=e.getBCHDigit(l);function h(v,_,w){for(let E=1;E<=40;E++)if(_<=s.getCapacity(E,w,v))return E}function d(v,_){return o.getCharCountIndicator(v,_)+4}function p(v,_){let w=0;return v.forEach(function(E){const M=d(E.mode,_);w+=M+E.getBitsLength()}),w}function m(v,_){for(let w=1;w<=40;w++)if(p(v,w)<=s.getCapacity(w,_,o.MIXED))return w}s.from=function(_,w){return a.isValid(_)?parseInt(_,10):w},s.getCapacity=function(_,w,E){if(!a.isValid(_))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=o.BYTE);const M=e.getSymbolTotalCodewords(_),y=t.getTotalCodewordsCount(_,w),T=(M-y)*8;if(E===o.MIXED)return T;const L=T-d(E,_);switch(E){case o.NUMERIC:return Math.floor(L/10*3);case o.ALPHANUMERIC:return Math.floor(L/11*2);case o.KANJI:return Math.floor(L/13);case o.BYTE:default:return Math.floor(L/8)}},s.getBestVersionForData=function(_,w){let E;const M=i.from(w,i.M);if(Array.isArray(_)){if(_.length>1)return m(_,M);if(_.length===0)return 1;E=_[0]}else E=_;return h(E.mode,E.getLength(),M)},s.getEncodedBits=function(_){if(!a.isValid(_)||_<7)throw new Error("Invalid QR Code version");let w=_<<12;for(;e.getBCHDigit(w)-u>=0;)w^=l<<e.getBCHDigit(w)-u;return _<<12|w}})(jh)),jh}var Zh={},Jv;function sA(){if(Jv)return Zh;Jv=1;const s=qs(),e=1335,t=21522,i=s.getBCHDigit(e);return Zh.getEncodedBits=function(a,l){const u=a.bit<<3|l;let h=u<<10;for(;s.getBCHDigit(h)-i>=0;)h^=e<<s.getBCHDigit(h)-i;return(u<<10|h)^t},Zh}var Jh={},ed,e_;function oA(){if(e_)return ed;e_=1;const s=Ys();function e(t){this.mode=s.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let o,a,l;for(o=0;o+3<=this.data.length;o+=3)a=this.data.substr(o,3),l=parseInt(a,10),i.put(l,10);const u=this.data.length-o;u>0&&(a=this.data.substr(o),l=parseInt(a,10),i.put(l,u*3+1))},ed=e,ed}var td,t_;function aA(){if(t_)return td;t_=1;const s=Ys(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(i){this.mode=s.ALPHANUMERIC,this.data=i}return t.getBitsLength=function(o){return 11*Math.floor(o/2)+6*(o%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(o){let a;for(a=0;a+2<=this.data.length;a+=2){let l=e.indexOf(this.data[a])*45;l+=e.indexOf(this.data[a+1]),o.put(l,11)}this.data.length%2&&o.put(e.indexOf(this.data[a]),6)},td=t,td}var nd,n_;function lA(){if(n_)return nd;n_=1;const s=Ys();function e(t){this.mode=s.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(i){return i*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let i=0,o=this.data.length;i<o;i++)t.put(this.data[i],8)},nd=e,nd}var id,i_;function cA(){if(i_)return id;i_=1;const s=Ys(),e=qs();function t(i){this.mode=s.KANJI,this.data=i}return t.getBitsLength=function(o){return o*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let o;for(o=0;o<this.data.length;o++){let a=e.toSJIS(this.data[o]);if(a>=33088&&a<=40956)a-=33088;else if(a>=57408&&a<=60351)a-=49472;else throw new Error("Invalid SJIS character: "+this.data[o]+`
Make sure your charset is UTF-8`);a=(a>>>8&255)*192+(a&255),i.put(a,13)}},id=t,id}var rd={exports:{}},r_;function uA(){return r_||(r_=1,(function(s){var e={single_source_shortest_paths:function(t,i,o){var a={},l={};l[i]=0;var u=e.PriorityQueue.make();u.push(i,0);for(var h,d,p,m,v,_,w,E,M;!u.empty();){h=u.pop(),d=h.value,m=h.cost,v=t[d]||{};for(p in v)v.hasOwnProperty(p)&&(_=v[p],w=m+_,E=l[p],M=typeof l[p]>"u",(M||E>w)&&(l[p]=w,u.push(p,w),a[p]=d))}if(typeof o<"u"&&typeof l[o]>"u"){var y=["Could not find a path from ",i," to ",o,"."].join("");throw new Error(y)}return a},extract_shortest_path_from_predecessor_list:function(t,i){for(var o=[],a=i;a;)o.push(a),t[a],a=t[a];return o.reverse(),o},find_path:function(t,i,o){var a=e.single_source_shortest_paths(t,i,o);return e.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(t){var i=e.PriorityQueue,o={},a;t=t||{};for(a in i)i.hasOwnProperty(a)&&(o[a]=i[a]);return o.queue=[],o.sorter=t.sorter||i.default_sorter,o},default_sorter:function(t,i){return t.cost-i.cost},push:function(t,i){var o={value:t,cost:i};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};s.exports=e})(rd)),rd.exports}var s_;function fA(){return s_||(s_=1,(function(s){const e=Ys(),t=oA(),i=aA(),o=lA(),a=cA(),l=Lx(),u=qs(),h=uA();function d(y){return unescape(encodeURIComponent(y)).length}function p(y,T,L){const R=[];let N;for(;(N=y.exec(L))!==null;)R.push({data:N[0],index:N.index,mode:T,length:N[0].length});return R}function m(y){const T=p(l.NUMERIC,e.NUMERIC,y),L=p(l.ALPHANUMERIC,e.ALPHANUMERIC,y);let R,N;return u.isKanjiModeEnabled()?(R=p(l.BYTE,e.BYTE,y),N=p(l.KANJI,e.KANJI,y)):(R=p(l.BYTE_KANJI,e.BYTE,y),N=[]),T.concat(L,R,N).sort(function(x,A){return x.index-A.index}).map(function(x){return{data:x.data,mode:x.mode,length:x.length}})}function v(y,T){switch(T){case e.NUMERIC:return t.getBitsLength(y);case e.ALPHANUMERIC:return i.getBitsLength(y);case e.KANJI:return a.getBitsLength(y);case e.BYTE:return o.getBitsLength(y)}}function _(y){return y.reduce(function(T,L){const R=T.length-1>=0?T[T.length-1]:null;return R&&R.mode===L.mode?(T[T.length-1].data+=L.data,T):(T.push(L),T)},[])}function w(y){const T=[];for(let L=0;L<y.length;L++){const R=y[L];switch(R.mode){case e.NUMERIC:T.push([R,{data:R.data,mode:e.ALPHANUMERIC,length:R.length},{data:R.data,mode:e.BYTE,length:R.length}]);break;case e.ALPHANUMERIC:T.push([R,{data:R.data,mode:e.BYTE,length:R.length}]);break;case e.KANJI:T.push([R,{data:R.data,mode:e.BYTE,length:d(R.data)}]);break;case e.BYTE:T.push([{data:R.data,mode:e.BYTE,length:d(R.data)}])}}return T}function E(y,T){const L={},R={start:{}};let N=["start"];for(let b=0;b<y.length;b++){const x=y[b],A=[];for(let U=0;U<x.length;U++){const D=x[U],G=""+b+U;A.push(G),L[G]={node:D,lastCount:0},R[G]={};for(let V=0;V<N.length;V++){const k=N[V];L[k]&&L[k].node.mode===D.mode?(R[k][G]=v(L[k].lastCount+D.length,D.mode)-v(L[k].lastCount,D.mode),L[k].lastCount+=D.length):(L[k]&&(L[k].lastCount=D.length),R[k][G]=v(D.length,D.mode)+4+e.getCharCountIndicator(D.mode,T))}}N=A}for(let b=0;b<N.length;b++)R[N[b]].end=0;return{map:R,table:L}}function M(y,T){let L;const R=e.getBestModeForData(y);if(L=e.from(T,R),L!==e.BYTE&&L.bit<R.bit)throw new Error('"'+y+'" cannot be encoded with mode '+e.toString(L)+`.
 Suggested mode is: `+e.toString(R));switch(L===e.KANJI&&!u.isKanjiModeEnabled()&&(L=e.BYTE),L){case e.NUMERIC:return new t(y);case e.ALPHANUMERIC:return new i(y);case e.KANJI:return new a(y);case e.BYTE:return new o(y)}}s.fromArray=function(T){return T.reduce(function(L,R){return typeof R=="string"?L.push(M(R,null)):R.data&&L.push(M(R.data,R.mode)),L},[])},s.fromString=function(T,L){const R=m(T,u.isKanjiModeEnabled()),N=w(R),b=E(N,L),x=h.find_path(b.map,"start","end"),A=[];for(let U=1;U<x.length-1;U++)A.push(b.table[x[U]].node);return s.fromArray(_(A))},s.rawSplit=function(T){return s.fromArray(m(T,u.isKanjiModeEnabled()))}})(Jh)),Jh}var o_;function hA(){if(o_)return zh;o_=1;const s=qs(),e=Up(),t=Kb(),i=Qb(),o=Zb(),a=Jb(),l=eA(),u=Cx(),h=iA(),d=rA(),p=sA(),m=Ys(),v=fA();function _(b,x){const A=b.size,U=a.getPositions(x);for(let D=0;D<U.length;D++){const G=U[D][0],V=U[D][1];for(let k=-1;k<=7;k++)if(!(G+k<=-1||A<=G+k))for(let H=-1;H<=7;H++)V+H<=-1||A<=V+H||(k>=0&&k<=6&&(H===0||H===6)||H>=0&&H<=6&&(k===0||k===6)||k>=2&&k<=4&&H>=2&&H<=4?b.set(G+k,V+H,!0,!0):b.set(G+k,V+H,!1,!0))}}function w(b){const x=b.size;for(let A=8;A<x-8;A++){const U=A%2===0;b.set(A,6,U,!0),b.set(6,A,U,!0)}}function E(b,x){const A=o.getPositions(x);for(let U=0;U<A.length;U++){const D=A[U][0],G=A[U][1];for(let V=-2;V<=2;V++)for(let k=-2;k<=2;k++)V===-2||V===2||k===-2||k===2||V===0&&k===0?b.set(D+V,G+k,!0,!0):b.set(D+V,G+k,!1,!0)}}function M(b,x){const A=b.size,U=d.getEncodedBits(x);let D,G,V;for(let k=0;k<18;k++)D=Math.floor(k/3),G=k%3+A-8-3,V=(U>>k&1)===1,b.set(D,G,V,!0),b.set(G,D,V,!0)}function y(b,x,A){const U=b.size,D=p.getEncodedBits(x,A);let G,V;for(G=0;G<15;G++)V=(D>>G&1)===1,G<6?b.set(G,8,V,!0):G<8?b.set(G+1,8,V,!0):b.set(U-15+G,8,V,!0),G<8?b.set(8,U-G-1,V,!0):G<9?b.set(8,15-G-1+1,V,!0):b.set(8,15-G-1,V,!0);b.set(U-8,8,1,!0)}function T(b,x){const A=b.size;let U=-1,D=A-1,G=7,V=0;for(let k=A-1;k>0;k-=2)for(k===6&&k--;;){for(let H=0;H<2;H++)if(!b.isReserved(D,k-H)){let ee=!1;V<x.length&&(ee=(x[V]>>>G&1)===1),b.set(D,k-H,ee),G--,G===-1&&(V++,G=7)}if(D+=U,D<0||A<=D){D-=U,U=-U;break}}}function L(b,x,A){const U=new t;A.forEach(function(H){U.put(H.mode.bit,4),U.put(H.getLength(),m.getCharCountIndicator(H.mode,b)),H.write(U)});const D=s.getSymbolTotalCodewords(b),G=u.getTotalCodewordsCount(b,x),V=(D-G)*8;for(U.getLengthInBits()+4<=V&&U.put(0,4);U.getLengthInBits()%8!==0;)U.putBit(0);const k=(V-U.getLengthInBits())/8;for(let H=0;H<k;H++)U.put(H%2?17:236,8);return R(U,b,x)}function R(b,x,A){const U=s.getSymbolTotalCodewords(x),D=u.getTotalCodewordsCount(x,A),G=U-D,V=u.getBlocksCount(x,A),k=U%V,H=V-k,ee=Math.floor(U/V),he=Math.floor(G/V),q=he+1,O=ee-he,Q=new h(O);let j=0;const B=new Array(V),ne=new Array(V);let Pe=0;const oe=new Uint8Array(b.buffer);for(let Xe=0;Xe<V;Xe++){const Ke=Xe<H?he:q;B[Xe]=oe.slice(j,j+Ke),ne[Xe]=Q.encode(B[Xe]),j+=Ke,Pe=Math.max(Pe,Ke)}const ye=new Uint8Array(U);let be=0,Ue,Se;for(Ue=0;Ue<Pe;Ue++)for(Se=0;Se<V;Se++)Ue<B[Se].length&&(ye[be++]=B[Se][Ue]);for(Ue=0;Ue<O;Ue++)for(Se=0;Se<V;Se++)ye[be++]=ne[Se][Ue];return ye}function N(b,x,A,U){let D;if(Array.isArray(b))D=v.fromArray(b);else if(typeof b=="string"){let ee=x;if(!ee){const he=v.rawSplit(b);ee=d.getBestVersionForData(he,A)}D=v.fromString(b,ee||40)}else throw new Error("Invalid data");const G=d.getBestVersionForData(D,A);if(!G)throw new Error("The amount of data is too big to be stored in a QR Code");if(!x)x=G;else if(x<G)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+G+`.
`);const V=L(x,A,D),k=s.getSymbolSize(x),H=new i(k);return _(H,x),w(H),E(H,x),y(H,A,0),x>=7&&M(H,x),T(H,V),isNaN(U)&&(U=l.getBestMask(H,y.bind(null,H,A))),l.applyMask(U,H),y(H,A,U),{modules:H,version:x,errorCorrectionLevel:A,maskPattern:U,segments:D}}return zh.create=function(x,A){if(typeof x>"u"||x==="")throw new Error("No input text");let U=e.M,D,G;return typeof A<"u"&&(U=e.from(A.errorCorrectionLevel,e.M),D=d.from(A.version),G=l.from(A.maskPattern),A.toSJISFunc&&s.setToSJISFunction(A.toSJISFunc)),N(x,D,U,G)},zh}var sd={},od={},a_;function Ix(){return a_||(a_=1,(function(s){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let i=t.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+t);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(a){return[a,a]}))),i.length===6&&i.push("F","F");const o=parseInt(i.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+i.slice(0,6).join("")}}s.getOptions=function(i){i||(i={}),i.color||(i.color={});const o=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,a=i.width&&i.width>=21?i.width:void 0,l=i.scale||4;return{width:a,scale:a?4:l,margin:o,color:{dark:e(i.color.dark||"#000000ff"),light:e(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},s.getScale=function(i,o){return o.width&&o.width>=i+o.margin*2?o.width/(i+o.margin*2):o.scale},s.getImageWidth=function(i,o){const a=s.getScale(i,o);return Math.floor((i+o.margin*2)*a)},s.qrToImageData=function(i,o,a){const l=o.modules.size,u=o.modules.data,h=s.getScale(l,a),d=Math.floor((l+a.margin*2)*h),p=a.margin*h,m=[a.color.light,a.color.dark];for(let v=0;v<d;v++)for(let _=0;_<d;_++){let w=(v*d+_)*4,E=a.color.light;if(v>=p&&_>=p&&v<d-p&&_<d-p){const M=Math.floor((v-p)/h),y=Math.floor((_-p)/h);E=m[u[M*l+y]?1:0]}i[w++]=E.r,i[w++]=E.g,i[w++]=E.b,i[w]=E.a}}})(od)),od}var l_;function dA(){return l_||(l_=1,(function(s){const e=Ix();function t(o,a,l){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=l,a.width=l,a.style.height=l+"px",a.style.width=l+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}s.render=function(a,l,u){let h=u,d=l;typeof h>"u"&&(!l||!l.getContext)&&(h=l,l=void 0),l||(d=i()),h=e.getOptions(h);const p=e.getImageWidth(a.modules.size,h),m=d.getContext("2d"),v=m.createImageData(p,p);return e.qrToImageData(v.data,a,h),t(m,d,p),m.putImageData(v,0,0),d},s.renderToDataURL=function(a,l,u){let h=u;typeof h>"u"&&(!l||!l.getContext)&&(h=l,l=void 0),h||(h={});const d=s.render(a,l,h),p=h.type||"image/png",m=h.rendererOpts||{};return d.toDataURL(p,m.quality)}})(sd)),sd}var ad={},c_;function pA(){if(c_)return ad;c_=1;const s=Ix();function e(o,a){const l=o.a/255,u=a+'="'+o.hex+'"';return l<1?u+" "+a+'-opacity="'+l.toFixed(2).slice(1)+'"':u}function t(o,a,l){let u=o+a;return typeof l<"u"&&(u+=" "+l),u}function i(o,a,l){let u="",h=0,d=!1,p=0;for(let m=0;m<o.length;m++){const v=Math.floor(m%a),_=Math.floor(m/a);!v&&!d&&(d=!0),o[m]?(p++,m>0&&v>0&&o[m-1]||(u+=d?t("M",v+l,.5+_+l):t("m",h,0),h=0,d=!1),v+1<a&&o[m+1]||(u+=t("h",p),p=0)):h++}return u}return ad.render=function(a,l,u){const h=s.getOptions(l),d=a.modules.size,p=a.modules.data,m=d+h.margin*2,v=h.color.light.a?"<path "+e(h.color.light,"fill")+' d="M0 0h'+m+"v"+m+'H0z"/>':"",_="<path "+e(h.color.dark,"stroke")+' d="'+i(p,d,h.margin)+'"/>',w='viewBox="0 0 '+m+" "+m+'"',M='<svg xmlns="http://www.w3.org/2000/svg" '+(h.width?'width="'+h.width+'" height="'+h.width+'" ':"")+w+' shape-rendering="crispEdges">'+v+_+`</svg>
`;return typeof u=="function"&&u(null,M),M},ad}var u_;function mA(){if(u_)return Do;u_=1;const s=jb(),e=hA(),t=dA(),i=pA();function o(a,l,u,h,d){const p=[].slice.call(arguments,1),m=p.length,v=typeof p[m-1]=="function";if(!v&&!s())throw new Error("Callback required as last argument");if(v){if(m<2)throw new Error("Too few arguments provided");m===2?(d=u,u=l,l=h=void 0):m===3&&(l.getContext&&typeof d>"u"?(d=h,h=void 0):(d=h,h=u,u=l,l=void 0))}else{if(m<1)throw new Error("Too few arguments provided");return m===1?(u=l,l=h=void 0):m===2&&!l.getContext&&(h=u,u=l,l=void 0),new Promise(function(_,w){try{const E=e.create(u,h);_(a(E,l,h))}catch(E){w(E)}})}try{const _=e.create(u,h);d(null,a(_,l,h))}catch(_){d(_)}}return Do.create=e.create,Do.toCanvas=o.bind(null,t.render),Do.toDataURL=o.bind(null,t.renderToDataURL),Do.toString=o.bind(null,function(a,l,u){return i.render(a,u)}),Do}mA();function gA({player:s,active:e}){const t=w_(s.frames);return re.jsx("div",{className:"frame-grid",style:{border:`2.5px solid ${e?s.color:"rgba(255,255,255,0.18)"}`},children:s.frames.map((i,o)=>{const a=o===9,l=TS(i,a),u=a?3:2,h=e&&s.frame===o;return re.jsxs("div",{className:`frame-cell ${h?"current":""}`,children:[re.jsx("div",{className:"frame-cell-head",children:o+1}),re.jsx("div",{className:"frame-cell-marks",children:Array.from({length:u},(d,p)=>re.jsx("span",{style:{flex:`0 0 ${a?33.33:50}%`},children:l[p]||""},p))}),re.jsx("div",{className:"frame-cell-total",children:t[o]!=null?t[o]:""})]},o)})})}function vA({players:s,cur:e,roomCode:t,isMyTurn:i,isOver:o,shown:a}){const[l,u]=Wt.useState(!1),h=s[e]??s[0],d=(a==null?void 0:a.roll)??(h?Math.max(1,Math.min(3,(h.frames[h.frame]||[]).length+1)):1),p=((a==null?void 0:a.frame)??(h==null?void 0:h.frame)??0)+1;return re.jsxs(re.Fragment,{children:[re.jsxs("div",{className:"hud-top",children:[re.jsx("div",{className:"hud-pills",onClick:()=>u(!0),role:"button","aria-label":"Åbn fuld pointtavle",children:s.map((m,v)=>{const _=v===e&&!o;return re.jsxs("div",{className:`player-pill ${_?"active":""}`,style:{borderColor:_?m.color:"rgba(255,255,255,0.16)",boxShadow:_?`0 0 14px ${m.color}`:void 0},children:[re.jsx(Xo,{avatar:m.avatar,size:28,active:_,color:m.color}),re.jsx("span",{className:"p-name",children:m.name}),!m.isAi&&m.connected===!1&&re.jsx("span",{title:"Uden forbindelse",children:m.standIn?"🤖":"📴"}),re.jsx("span",{className:"p-score",children:tu(m.frames)})]},m.id)})}),!o&&h&&re.jsxs("div",{className:"turn-badge",onClick:()=>u(!0),children:[i?re.jsx("span",{style:{color:"#7cff6b"},children:"Din tur · "}):re.jsxs("span",{children:[h.name,h.isAi?" (AI)":""," ·"," "]}),"Runde ",re.jsx("b",{style:{color:"#ffb627"},children:p})," · Kast"," ",re.jsx("b",{style:{color:"#ffb627"},children:d}),t?` · #${t}`:"",re.jsx("span",{className:"more",children:"Se tavle"})]})]}),l&&re.jsx("div",{className:"overlay-backdrop",onClick:()=>u(!1),children:re.jsxs("div",{className:"pub-card",style:{maxWidth:640},onClick:m=>m.stopPropagation(),children:[re.jsx("h2",{children:"Pointtavle"}),re.jsx("div",{className:"stack",children:s.map((m,v)=>re.jsxs("div",{style:{textAlign:"left"},children:[re.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,marginBottom:3,fontWeight:900},children:[re.jsx(Xo,{avatar:m.avatar,size:28,active:v===e,color:m.color}),re.jsxs("span",{style:{flex:1},children:[m.name,m.isAi?" (AI)":""]}),re.jsxs("span",{style:{fontSize:12.5,opacity:.75},children:[m.stats.strikes," X · ",m.stats.spares," /"]}),re.jsxs("span",{style:{color:"var(--amber)",fontSize:17},children:[tu(m.frames)," p"]})]}),re.jsx(gA,{player:m,active:v===e&&!o})]},m.id))}),re.jsx("button",{type:"button",className:"btn-primary",style:{marginTop:14},onClick:()=>u(!1),children:"Luk pointtavle"})]})})]})}function ji(s){return s[Math.floor(Math.random()*s.length)]}function _A(s,e,t,i,o){var h;const a=s[e],l=s.length>1?(e+1)%s.length:e,u=((h=s[l])==null?void 0:h.avatar)==="vanessa";return t==="strike"?o>=3?{who:l,text:ji(["TURKEY!! Er du blevet pro?!","STOP DIG SELV! 🦃"])}:o===2?{who:l,text:ji(["DOUBLE?! Nu må det stoppe!","To i træk! Vildt! 🔥"])}:u?{who:l,text:ji(["HVAD?! Så du det?!","Nej nej nej!",`Det er snyd, ${a.name}!`])}:{who:l,text:ji([`Hold da op, ${a.name}!`,"Okay, den sad lige i skabet!","STEEERKE saker!"])}:t==="split_spare"?{who:l,text:ji(["DU KLAREDE SPLITTET?! 🤯","Helt umuligt!!"])}:t==="spare"?u?{who:l,text:ji(["Spare?! Seriøst?","Hmm, ikke dårligt..."])}:{who:l,text:ji([`Flot spare, ${a.name}!`,"Stærkt samlet op!"])}:t==="gutter"?a.avatar==="vanessa"?{who:e,text:ji(["Hvad skete der lige?! 😳","Kuglen ville ikke!","Ups..."])}:{who:l,text:ji([`Haha, renden kalder, ${a.name}! 😳`,`Så du det?! ${a.name} i renden!`,`Åh nej, ${a.name}...`])}:t==="miss"?{who:e,text:ji(["Øv, lige ved siden af!","Den gled forbi!"])}:i>=8?{who:e,text:ji(["Tæt på!","Næsten strike!"])}:null}function xA(s,e,t,i,o){return s==="strike"?i>=3?{title:"TURKEY! 🦃",subtitle:`${i} strikes i træk af ${e}!`}:i===2?{title:"DOUBLE! 🔥",subtitle:`To strikes i træk af ${e}!`}:{title:"STRIKE!",subtitle:`${e} væltede alle keglerne!`}:s==="split_spare"?{title:"SPLIT KLARET! 🤯",subtitle:`Vanvittigt kast, ${e}!`}:s==="spare"?{title:"SPARE!",subtitle:`Flot klaret, ${e}!`}:s==="gutter"?{title:"RENDE! 😬",subtitle:"Kuglen tog en svømmetur"}:s==="miss"?{title:"ØV! 🙈",subtitle:"Ingen kegler væltet"}:o?{title:`${t} kegler · SPLIT!`,subtitle:"Held og lykke med næste kast!"}:{title:`${t} ${t===1?"kegle":"kegler"}`,subtitle:`${e} er på vej`}}class yA extends $_{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new si;e.deleteAttribute("uv");const t=new Vt({side:oi}),i=new Vt,o=new Qd(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new ke(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const l=new sl(e,i,6),u=new On;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),l.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),l.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),l.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),l.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),l.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),l.setMatrixAt(5,u.matrix),this.add(l);const h=new ke(e,Uo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const d=new ke(e,Uo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const p=new ke(e,Uo(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const m=new ke(e,Uo(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const v=new ke(e,Uo(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const _=new ke(e,Uo(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Uo(s){return new hM({color:0,emissive:16777215,emissiveIntensity:s})}const eu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SA=new Pp(-1,1,1,-1,0,1);class MA extends gn{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}}const wA=new MA;class Fp{constructor(e){this._mesh=new ke(wA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class EA extends Ko{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nl.clone(e.uniforms),this.material=new bi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fp(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class f_ extends Ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const o=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let l,u;this.inverse?(l=0,u=1):(l=1,u=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),a.buffers.stencil.setFunc(o.ALWAYS,l,4294967295),a.buffers.stencil.setClear(u),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(o.EQUAL,1,4294967295),a.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),a.buffers.stencil.setLocked(!0)}}class TA extends Ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class bA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ze);this._width=i.width,this._height=i.height,t=new li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new EA(eu),this.copyPass.material.blending=Os,this.timer=new SM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let o=0,a=this.passes.length;o<a;o++){const l=this.passes[o];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),l.needsSwap){if(i){const u=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}f_!==void 0&&(l instanceof f_?i=!0:l instanceof TA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Wc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class AA extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=nl.clone(Wc.uniforms),this.material=new rx({name:Wc.name,uniforms:this.uniforms,vertexShader:Wc.vertexShader,fragmentShader:Wc.fragmentShader}),this._fsQuad=new Fp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===op?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===up&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class RA extends Ko{constructor(e,t,i=null,o=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pt}render(e,t,i){const o=e.autoClear;e.autoClear=!1;let a,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),e.autoClear=o}}const CA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class qo extends Ko{constructor(e,t=1,i,o){super(),this.strength=t,this.radius=i,this.threshold=o,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new li(a,l,{type:ai,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const m=new li(a,l,{type:ai,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+p,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const v=new li(a,l,{type:ai,depthBuffer:!1});v.texture.name="UnrealBloomPass.v"+p,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),a=Math.round(a/2),l=Math.round(l/2)}const u=CA;this.highPassUniforms=nl.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bi({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ze(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nl.clone(eu.uniforms),this.blendMaterial=new bi({uniforms:this.copyUniforms,vertexShader:eu.vertexShader,fragmentShader:eu.fragmentShader,premultipliedAlpha:!0,blending:iu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new Jt,this._fsQuad=new Fp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(i,o);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,o),this.renderTargetsVertical[a].setSize(i,o),this.separableBlurMaterials[a].uniforms.invSize.value=new Ze(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(e,t,i,o,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const l=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let u=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[h].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),u=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=l}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let l=0;l<e;l++)t.push(.39894*Math.exp(-.5*l*l/(i*i))/i);const o=[],a=[];for(let l=1;l<e;l+=2){const u=t[l],h=l+1<e?t[l+1]:0,d=u+h;o.push((l*u+(l+1)*h)/d),a.push(d)}return new bi({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:o},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new bi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}qo.BlurDirectionX=new Ze(1,0);qo.BlurDirectionY=new Ze(0,1);function Nx(s,e){if(s.mode!=="aim")return null;const t=s.pts,i=t[t.length-1];let o=t.length-1;for(;o>0&&i.t-t[o-1].t<150;)o--;const a=t[Math.max(0,Math.min(o,t.length-2))],l=i.x-a.x,u=i.y-a.y,h=Math.max(16,i.t-a.t)/1e3,d=i.x-s.sx,p=i.y-s.sy,m=Math.hypot(d,p);if(p>-28||m<34)return null;const v=Math.hypot(l,u)/h,_=bt(4.6+v*.0044+Math.min(m,300)*.0042,4.6,11.4),w=bt(Math.atan2(d,-p)*.22,-.15,.15),E=t[Math.floor(t.length/2)],M=Math.atan2(E.x-s.sx,-(E.y-s.sy)||1),y=Math.atan2(i.x-E.x,-(i.y-E.y)||1),T=t.length>5?bt((y-M)*.9,-1,1):0;return{x:bt(e,-.4,.4),ang:w,power:_,spin:T}}function ld(s,e){const t=Math.max(0,s.ballFrames.length-1),i=bt(e/s.dt,0,t),o=Math.floor(i),a=Math.min(t,o+1),l=i-o,u=s.ballFrames[o],h=s.ballFrames[a],d={x:u.x+(h.x-u.x)*l,z:u.z+(h.z-u.z)*l,rot:u.rot+(h.rot-u.rot)*l,gut:u.gut||h.gut,gone:l>.5?h.gone:u.gone},p=s.pinFrames[o],m=s.pinFrames[a],v=p.map((_,w)=>{const E=m[w]??_,M=_.y??0,y=E.y??0,T=_.yaw??0,L=E.yaw??0;return{i:_.i,x:_.x+(E.x-_.x)*l,z:_.z+(E.z-_.z)*l,y:M+(y-M)*l,yaw:T+(L-T)*l,st:l>.5?E.st:_.st,tilt:_.tilt+(E.tilt-_.tilt)*l,fx:_.fx+(E.fx-_.fx)*l,fz:_.fz+(E.fz-_.fz)*l,out:_.out||E.out,wob:_.wob+(E.wob-_.wob)*l}});return{ball:d,pins:v}}const Xc=["#ff4f7a","#ffd23f","#4fc3ff","#7cff6b","#ff9a3f","#c27bff","#ffffff"],h_=["#ff3f7f","#ffd43b","#39b8ff","#52f088","#c26eff","#ff8e30","#ff6ac1"],d_=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],Ki='ui-rounded, "SF Pro Rounded", system-ui, sans-serif',p_="skidespraeller_gfx_tier_v3",cd=Hn-_x,Va=-7.65/2,ud=-12.15;class PA{constructor(e,t,i,o){xe(this,"renderer");xe(this,"scene",new $_);xe(this,"camera",new Ei(50,9/16,.1,60));xe(this,"pmrem");xe(this,"composer",null);xe(this,"bloom",null);xe(this,"hudCtx");xe(this,"aniso");xe(this,"W",390);xe(this,"H",844);xe(this,"DPR",1);xe(this,"hudDPR",1);xe(this,"t",0);xe(this,"shake",0);xe(this,"pref","auto");xe(this,"tier",2);xe(this,"slowFrames",0);xe(this,"frameCount",0);xe(this,"lastFrameAt",0);xe(this,"warmup",60);xe(this,"baseCamPos",new J);xe(this,"baseLook",new J);xe(this,"curCamPos",new J(0,2.1,3.4));xe(this,"curLook",new J(0,-1.35,-9.5));xe(this,"targetPos",new J);xe(this,"targetLook",new J);xe(this,"lastMode","");xe(this,"fovBase",50);xe(this,"ballY",0);xe(this,"themeId","pub");xe(this,"room",null);xe(this,"hemi",new mM);xe(this,"keyLight",new xM);xe(this,"deckSpot",new rv);xe(this,"leftLight",new Qd);xe(this,"rightLight",new Qd);xe(this,"laneMat");xe(this,"laneMap");xe(this,"machineMats",[]);xe(this,"accentMats",[]);xe(this,"marqueeMat");xe(this,"marqueeGlow");xe(this,"screenGlow");xe(this,"laneGlow");xe(this,"pinMat");xe(this,"pinMeshes",[]);xe(this,"pinShadows",[]);xe(this,"pinEars",[]);xe(this,"pinHats",[]);xe(this,"mirror",new dn);xe(this,"mirrorPairs",[]);xe(this,"clip",[new Ui(new J(1,0,0),Zn),new Ui(new J(-1,0,0),Zn),new Ui(new J(0,0,1),Hn)]);xe(this,"ballMesh");xe(this,"ballMirror");xe(this,"ballMats",new Map);xe(this,"ballId",null);xe(this,"ballShadow");xe(this,"ballGlowRing");xe(this,"ballGlowMat");xe(this,"ballHalo");xe(this,"trail",[]);xe(this,"trailPos",[]);xe(this,"flash",[]);xe(this,"railLedMats",[]);xe(this,"aimMarkers",[]);xe(this,"aimX",[]);xe(this,"gaugePow",0);xe(this,"sweeperGroup",new dn);xe(this,"sparks",[]);xe(this,"sparkMats",[]);xe(this,"sparkCursor",0);xe(this,"emberTimer",0);xe(this,"kidsGroup",new dn);xe(this,"bunnies",[]);xe(this,"balloons",[]);xe(this,"bumperMeshes",[]);xe(this,"bunnyCelebrateTimer",0);xe(this,"strikePartyTimer",0);xe(this,"screenCanvas",document.createElement("canvas"));xe(this,"screenCtx");xe(this,"screenTex");xe(this,"lastScreenKey","");xe(this,"boImg",new Image);xe(this,"vanessaImg",new Image);xe(this,"confetti",[]);xe(this,"risingBalloons",[]);xe(this,"hudWasActive",!0);xe(this,"raycaster",new wM);xe(this,"floorPlane",new Ui(new J(0,1,0),0));xe(this,"pinLookup",new Array(10));xe(this,"tmpAxis",new J);xe(this,"tmpV",new J);xe(this,"tmpQ1",new Ur);xe(this,"tmpQ2",new Ur);xe(this,"ballBaseQ",new Ur().setFromEuler(new gr(.5,0,0)));xe(this,"UP",new J(0,1,0));xe(this,"RIGHT",new J(1,0,0));xe(this,"FWD",new J(0,0,1));this.webglCanvas=e,this.hudCanvas=t;const a=t.getContext("2d");if(!a)throw new Error("HUD 2D context unavailable");this.hudCtx=a,this.boImg.src="./assets/bo.jpg",this.vanessaImg.src="./assets/vanessa.jpg";const l=()=>this.lastScreenKey="";this.boImg.onload=l,this.vanessaImg.onload=l,this.renderer=new Sb({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=_u,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wa,this.renderer.localClippingEnabled=!0,this.aniso=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.pmrem=new il(this.renderer);const u=new yA;this.scene.environment=this.pmrem.fromScene(u,.04).texture,u.dispose(),this.scene.environmentIntensity=.32,this.scene.fog=new wp("#000",13,30),this.setupLights();const{map:h,roughnessMap:d}=Mb(this.aniso);this.laneMap=h,this.laneMat=new Vt({map:h,roughnessMap:d,roughness:1,metalness:0,transparent:!0}),this.laneMat.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`float fr = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
         diffuseColor.a = mix(0.985, 0.55, fr);
         #include <opaque_fragment>`)};const p=new ke(new yn(Zn*2,cd),this.laneMat);p.rotation.x=-Math.PI/2,p.position.z=Va,p.receiveShadow=!0,p.renderOrder=-1,this.scene.add(p),this.mirror.scale.y=-1,this.scene.add(this.mirror),this.buildLaneEdges();const{marqueeMat:m,marqueeGlow:v,screenGlow:_,screenTex:w,screenCtx:E}=this.buildMachine();this.marqueeMat=m,this.marqueeGlow=v,this.screenGlow=_,this.screenTex=w,this.screenCtx=E,this.laneGlow=Di(1.5,5,"#ffffff",.16),this.laneGlow.rotation.x=-Math.PI/2,this.laneGlow.position.set(0,.003,-8.4),this.scene.add(this.laneGlow);const M=new Jt({map:Pb(),transparent:!0,depthWrite:!1}),y=new yn(1,1),T=yx();this.pinMat=new Vt({color:"#efede8",map:xx(this.aniso),roughness:.2,metalness:0,emissive:"#8f86ff",emissiveIntensity:0});const L=this.pinMat.clone();L.clippingPlanes=this.clip;const R=[["#fff7fc","#ff8fcf"],["#fff2d6","#ff9bb5"],["#e6f6ff","#ff8fc6"],["#f3e8ff","#ff8fcf"]];for(let x=0;x<10;x++){const A=new ke(T,this.pinMat);A.castShadow=!0,A.receiveShadow=!0;const U=Nb(...R[x%4]),D=Ab();U.visible=D.visible=!1,A.add(U,D),this.pinEars.push(U),this.pinHats.push(D),this.scene.add(A),this.pinMeshes.push(A),this.addMirror(A,L);const G=new ke(y,M);G.rotation.x=-Math.PI/2,this.scene.add(G),this.pinShadows.push(G)}this.ballMesh=new ke(new Jn(dr,40,28)),this.ballMesh.castShadow=!0,this.scene.add(this.ballMesh),this.ballMirror=this.addMirror(this.ballMesh,L),this.ballShadow=new ke(y,M),this.ballShadow.rotation.x=-Math.PI/2,this.ballShadow.scale.set(.38,.38,1),this.scene.add(this.ballShadow),this.ballGlowMat=new Jt({transparent:!0,opacity:.8,depthWrite:!1}),this.ballGlowRing=new ke(new Rp(dr*1.22,dr*1.42,48),this.ballGlowMat),this.ballGlowRing.rotation.x=-Math.PI/2,this.scene.add(this.ballGlowRing),this.ballHalo=Di(.8,.8,"#ffffff",.5),this.scene.add(this.ballHalo);for(let x=0;x<14;x++){const A=Di(1,1,"#ffffff",.4);A.visible=!1,this.scene.add(A),this.trail.push(A),this.trailPos.push(new J)}for(let x=0;x<6;x++){const A=Di(1,1,"#fff0c8",0);A.visible=!1,this.scene.add(A),this.flash.push({m:A,t:1})}this.buildKids(y,M),this.buildSweeper();const N=new yu(.036,18);for(let x=0;x<21;x++){const A=new ke(N,new Jt({transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.scale.y=1.7,A.visible=!1,this.scene.add(A),this.aimMarkers.push(A),this.aimX.push(0)}const b=new Jn(.018,6,5);this.sparkMats=["#ffd85c","#ff8c3a","#ff4b6e","#4ce88a","#44b8ff","#b66bff"].map(x=>{const A=new Jt({color:x});return A.color.multiplyScalar(2.2),A});for(let x=0;x<90;x++){const A=new ke(b,this.sparkMats[0]);A.visible=!1,this.scene.add(A),this.sparks.push({active:!1,mesh:A,vx:0,vy:0,vz:0,life:.4,t:0})}this.setTheme(i),this.setBall("flamme"),this.setGfx(o),this.resize(window.innerWidth,window.innerHeight),this.resetCamera()}setupLights(){const e=this.keyLight;e.position.set(2.4,5.4,-3.2),e.target.position.set(0,0,-5.8),e.shadow.mapSize.set(1024,2048);const t=e.shadow.camera;t.left=-2.9,t.right=2.9,t.top=8,t.bottom=-8,t.near=.5,t.far=14,e.shadow.bias=-4e-4,e.shadow.normalBias=.02,e.shadow.radius=3;const i=this.deckSpot;i.position.set(-1.15,2.85,-8.1),i.target.position.set(.1,.1,-11.4),i.angle=.52,i.penumbra=.6,i.decay=1.3,i.distance=12,i.shadow.mapSize.set(1024,1024),i.shadow.camera.near=1,i.shadow.camera.far=8,i.shadow.bias=-8e-4,i.shadow.normalBias=.015,i.shadow.radius=4;for(const[a,l]of[[this.leftLight,-1],[this.rightLight,1]])a.position.set(l*2.1,1.9,-7),a.distance=11,a.decay=1.5;const o=new rv("#fff0d8",9,7,.9,.8,1.3);o.position.set(-.8,2.7,1.6),o.target.position.set(0,0,-.4),this.scene.add(this.hemi,e,e.target,i,i.target,this.leftLight,this.rightLight,o,o.target)}addMirror(e,t){const i=new ke(e.geometry,t);return this.mirror.add(i),this.mirrorPairs.push([e,i]),i}machineMat(e=.4,t=.4){const i=new Vt({roughness:e,metalness:t});return this.machineMats.push(i),i}buildLaneEdges(){const e=cd-.4,t=new Fn(mg,mg,e,16,1,!0,-Math.PI/2,Math.PI),i=new Vt({color:"#4a4348",roughness:.36,metalness:.75,side:Qi}),o=this.machineMat(.35,.2),a=this.machineMat(.5,.2);for(const p of[-1,1]){const m=new ke(t,i);m.rotation.x=Math.PI/2,m.position.set(p*nu,0,Va),m.receiveShadow=!0,this.scene.add(m);const v=new ke(new si(.13,.09,e),o);v.position.set(p*(wi+.065),.012,Va),this.scene.add(v);const _=new Jt;this.railLedMats.push(_);const w=new ke(new si(.022,.016,e),_);w.position.set(p*(wi+.03),.062,Va),this.scene.add(w);const E=new ke(new si(.09,1.05,2.5),a);E.position.set(p*(wi+.06),.42,-11.95),E.receiveShadow=!0,this.scene.add(E);const M=new Jt;this.accentMats.push(M);const y=new ke(new si(.03,1.02,.02),M);y.position.set(p*(wi+.06),.45,-10.69),this.scene.add(y)}const l=new ke(new yn(6,cd),new Jt({color:"#0a0503"}));l.rotation.x=-Math.PI/2,l.position.set(0,-2.6,Va),this.scene.add(l);const u=new ke(new yn(2.1,2.6,60,1),new Vt({color:"#1b1519",roughness:.95})),h=u.geometry.attributes.position;for(let p=0;p<h.count;p++)h.setZ(p,Math.sin(h.getX(p)*38)*.03);u.geometry.computeVertexNormals(),u.position.set(0,.1,-13.1),u.receiveShadow=!0,this.scene.add(u);const d=new ke(new yn(2.2,1.2),new Jt({color:"#050304"}));d.rotation.x=-Math.PI/2,d.position.set(0,-1.15,-12.75),this.scene.add(d)}buildMachine(){const e=new dn;e.position.z=ud;const t=this.machineMat(.38,.35),i=this.machineMat(.7,0);i.map=$a(this.aniso,22,62),i.map.repeat.set(.6,.7);const o=(E,M,y,T,L,R,N)=>{const b=new ke(new si(E,M,y),N);return b.position.set(T,L,R),e.add(b),b};o(2.42,1.66,.62,0,1.84,0,t);for(const E of[-1,1])o(.2,2.7,.6,E*1.16,1.32,.03,t);for(const E of[-1,1])o(1.7,2.35,.2,E*2.07,2.1,-.1,i);for(const E of[1.03,2.655]){const M=new Jt;this.accentMats.push(M),o(2.46,.022,.02,0,E,.33,M)}const a=[[this.boImg,"BO","#3aa0ff",-1],[this.vanessaImg,"VANESSA","#ff5fa8",1]];for(const[E,M,y,T]of a){const L=new Jt({map:Tb(E,M,y)});L.color.setScalar(1.12);const R=new ke(new yn(.93,1.24),L);R.position.set(T*2.02,1.78,.14),R.rotation.y=-T*.14,e.add(R);const N=Di(2,2.4,y,.24);N.position.set(T*2.02,1.78,.03),e.add(N)}const l=new Jt,u=new ke(new yn(2.2,.41),l);u.position.set(0,2.42,.335),e.add(u);const h=Di(3.9,1.5,"#ffffff",.13);h.position.set(0,2.42,.4),e.add(h);const d=this.screenCanvas;d.width=1024,d.height=512;const p=d.getContext("2d"),m=new gs(d);m.colorSpace=An,m.anisotropy=4;const v=new Jt({map:m});v.color.setScalar(1);const _=new ke(new yn(2.1,1.05),v);_.position.set(0,1.62,.335),e.add(_);const w=Di(3.6,2.4,"#ffffff",.05);return w.position.set(0,1.62,.36),e.add(w),this.scene.add(e),{marqueeMat:l,marqueeGlow:h,screenGlow:w,screenTex:m,screenCtx:p}}buildSweeper(){const e=new Vt({color:"#c8d0da",metalness:.95,roughness:.2}),t=this.machineMat(.4,.4),i=new ke(new Fn(.04,.04,Zn*2+.36,16),e);i.rotation.z=Math.PI/2;const o=new ke(new si(Zn*2+.36,.3,.05),t);o.position.y=.17,o.castShadow=!0;const a=new Jt;this.accentMats.push(a);const l=new ke(new si(Zn*2+.36,.025,.055),a);l.position.y=.3,this.sweeperGroup.add(i,o,l);for(const u of[-1,1]){const h=new ke(new si(.04,.04,1.5),e);h.position.set(u*.8,.3,-.75),this.sweeperGroup.add(h)}this.sweeperGroup.visible=!1,this.scene.add(this.sweeperGroup)}buildKids(e,t){const i=this.kidsGroup;i.visible=!1,this.scene.add(i);const o=wi+.34;[[-o,-1.9,"#fff9fc","#ff85c8",.72],[o,-2.4,"#ffe8f3","#ff66b2",-.78],[-o,-5.4,"#e6f5ff","#ff8ec6",.65],[o,-5.9,"#fff5d2","#ff90b8",-.68],[-o,-9.2,"#f2e5ff","#ff85c8",.52],[o,-9.4,"#fff7ee","#ff7bc0",-.52]].forEach(([p,m,v,_,w],E)=>{const M=Ib(v,_);M.group.position.set(p,0,m),M.group.rotation.y=w,M.group.traverse(T=>T.castShadow=!0),i.add(M.group),this.bunnies.push({...M,baseY:0,phase:E*1.15});const y=new ke(e,t);y.rotation.x=-Math.PI/2,y.position.set(p,.004,m),y.scale.set(.42,.38,1),i.add(y)}),d_.forEach((p,m)=>{const v=new Jt({color:p});v.color.multiplyScalar(1.2);const _=1.53-m*.05,w=new ke(new ps(_,.027,10,64,Math.PI),v);w.position.set(0,1.7,ud+.18),i.add(w);for(const E of[-1,1]){const M=new ke(new Fn(.027,.027,1.7,10),v);M.position.set(E*_,.85,ud+.18),i.add(M)}});const l=new Tp({color:"#fff5dd",transparent:!0,opacity:.6});["#ff4f8a","#ffd43b","#4fc3ff","#7cff6b","#c27bff","#ff963f","#ff68b4","#5ef2d6"].forEach((p,m)=>{const v=m%2?1:-1,_=1.42+m%3*.18,w=new dn;w.position.set(v*(wi+.5),_,-3.2-Math.floor(m/2)*2);const E=new ke(new Jn(.17,22,16),new Vt({color:p,roughness:.16,emissive:p,emissiveIntensity:.18}));E.scale.set(.92,1.12,.92);const M=new Z_(new gn().setFromPoints([new J(0,-.18,0),new J(0,-_,0)]),l);w.add(E,M),i.add(w),this.balloons.push({group:w,baseY:_,phase:m*.85})});const h=Lb(),d=kn+.3;for(const p of[-1,1]){const m=new Vt({map:h,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.25,roughness:.3}),v=new ke(new Fn(.062,.062,d,14),m);v.rotation.x=Math.PI/2,v.position.set(p*(Zn+.05),-.2,-5.5),this.scene.add(v),this.bumperMeshes.push({mesh:v,mat:m,flash:0})}}setTheme(e){var i;const t=Iv[e];this.room&&(this.scene.remove(this.room.group),Dv(this.room,new Set([this.laneMap]))),this.themeId=e,this.room=Ob(e,this.aniso,this.laneMap),this.scene.add(this.room.group),this.scene.background=new pt(t.background),this.scene.fog.color.set(t.background),this.hemi.color.set(t.sky),this.hemi.groundColor.set(t.ground),this.hemi.intensity=t.hemi,this.keyLight.color.set(t.key),this.keyLight.intensity=t.keyPower,this.deckSpot.color.set(t.deck),this.leftLight.color.set(t.left),this.rightLight.color.set(t.right),this.leftLight.intensity=this.rightLight.intensity=t.sidePower,this.laneMat.color.set(t.lane),this.pinMat.emissiveIntensity=t.pinGlow;for(const o of this.machineMats)o.color.set(t.machine);for(const o of this.accentMats)o.color.set(t.accent).multiplyScalar(1.5);(i=this.marqueeMat.map)==null||i.dispose(),this.marqueeMat.map=Rb("SKIDESPRÆLLER",t.marquee,t.marqueeGlow),this.marqueeMat.color.setScalar(1.7),this.marqueeMat.needsUpdate=!0,this.marqueeGlow.material.color.set(t.marqueeGlow),this.warmup=60}setBall(e){if(this.ballId===e)return;this.ballId=e;let t=this.ballMats.get(e);if(!t){const o=Eb(e,this.aniso),a=o.clone();a.clippingPlanes=this.clip,t=[o,a],this.ballMats.set(e,t)}this.ballMesh.material=t[0],this.ballMirror.material=t[1];const i=rl[e].glow;for(const o of[this.ballHalo,...this.trail])o.material.color.set(i)}setGfx(e){this.pref=e;let t=e==="low"?0:2;if(e==="auto")try{const i=localStorage.getItem(p_);(i==="1"||i==="0")&&(t=Number(i))}catch{}this.applyTier(t)}applyTier(e){var t;if(this.tier=e,this.warmup=60,this.slowFrames=this.frameCount=0,this.keyLight.castShadow=e>=2,this.deckSpot.castShadow=e>=1,e>=2&&!this.composer){const i=new li(4,4,{type:ai,samples:4});this.composer=new bA(this.renderer,i),this.composer.addPass(new RA(this.scene,this.camera)),this.bloom=new qo(new Ze(256,256),.3,.5,1.08),this.composer.addPass(this.bloom),this.composer.addPass(new AA)}else e<2&&this.composer&&(this.composer.dispose(),(t=this.bloom)==null||t.dispose(),this.composer=null,this.bloom=null);this.resize(this.W,this.H)}watchFrameRate(){const e=performance.now(),t=e-this.lastFrameAt;if(this.lastFrameAt=e,!(this.pref!=="auto"||this.tier===0||t>250||document.hidden)){if(this.warmup>0){this.warmup--;return}if(this.frameCount++,t>24&&this.slowFrames++,this.frameCount>=120){if(this.slowFrames>66){const i=this.tier-1;this.applyTier(i);try{localStorage.setItem(p_,String(i))}catch{}}this.frameCount=this.slowFrames=0}}}get width(){return this.W}get height(){return this.H}resize(e,t){var u,h,d;const i=Math.max(2,Math.round(e)),o=Math.max(2,Math.round(t));this.W=i,this.H=o,this.DPR=Math.min(window.devicePixelRatio||1,[1.25,1.75,2][this.tier]),this.hudDPR=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.DPR),this.renderer.setSize(i,o,!1),(u=this.composer)==null||u.setPixelRatio(this.DPR),(h=this.composer)==null||h.setSize(i,o),(d=this.bloom)==null||d.setSize(i*this.DPR/2,o*this.DPR/2);for(const p of[this.webglCanvas,this.hudCanvas])p.style.width=`${i}px`,p.style.height=`${o}px`;this.hudCanvas.width=Math.round(i*this.hudDPR),this.hudCanvas.height=Math.round(o*this.hudDPR),this.hudWasActive=!0;const a=i/o;this.camera.aspect=a,a<.72?(this.fovBase=55,this.baseCamPos.set(0,2.02,3.3),this.baseLook.set(0,-1.35,-9.5)):a<1.05?(this.fovBase=48,this.baseCamPos.set(0,1.96,3.1),this.baseLook.set(0,-.98,-9.5)):(this.fovBase=44,this.baseCamPos.set(0,1.86,3.45),this.baseLook.set(0,-1.4,-9.5)),this.camera.fov=this.fovBase,this.camera.updateProjectionMatrix();const l=this.camera.clone();l.position.copy(this.baseCamPos),l.lookAt(this.baseLook),l.updateMatrixWorld(),this.tmpV.set(0,0,.1).project(l),this.ballY=(1-this.tmpV.y)/2*o}laneXFromScreen(e){this.tmpV.set(0,0,0).project(this.camera),this.raycaster.setFromCamera(new Ze(e/this.W*2-1,this.tmpV.y),this.camera);const t=new J;return this.raycaster.ray.intersectPlane(this.floorPlane,t)?t.x:(e/this.W*2-1)*.58}ballScreenY(){return this.ballY}isInPositionZone(e){return e>this.ballScreenY()-this.H*.1}triggerThrowLean(){this.shake=Math.max(this.shake,.1);for(const e of this.trailPos)e.set(0,-9,0)}addShake(e){this.shake=Math.min(1,Math.max(this.shake,e))}spawnSpark(e,t,i,o,a,l,u,h){const d=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.sparks.length,d.active=!0,d.vx=o,d.vy=a,d.vz=l,d.life=u,d.t=0,d.mesh.material=this.sparkMats[h%this.sparkMats.length],d.mesh.position.set(e,t,i),d.mesh.visible=!0}spawnImpact(e,t,i=.7){const o=Math.min(9,Math.round(2+i*6));for(let a=0;a<o;a++){const l=Math.random()*Math.PI*2,u=.6+Math.random()*2.2*i;this.spawnSpark(e,.18+Math.random()*.3,-t,Math.cos(l)*u,1.2+Math.random()*2.4*i,Math.sin(l)*u,.3+Math.random()*.3,a%2)}if(i>.55){const a=this.flash.reduce((l,u)=>l.t>u.t?l:u);a.t=0,a.m.position.set(e,.28,-t+.14),a.m.userData.p=i}}spawnSpareBurst(e=0,t=kn+.3){this.spawnImpact(e,t,1.1),this.spawnConfetti(70,!1)}spawnStrikeCelebration(e=1){for(let t=0;t<40;t++){const i=Math.random()*Math.PI*2,o=.9+Math.random()*2.6;this.spawnSpark((Math.random()-.5)*.4,.35+Math.random()*.35,-11.3,Math.cos(i)*o,2+Math.random()*3.2,Math.sin(i)*o,.75+Math.random()*.6,t)}for(let t=0;t<170;t++){const i=t%2===0,o=t%5===0;this.confetti.push({x:i?-10+Math.random()*30:this.W+10-Math.random()*30,y:this.H*.88,vx:(i?1:-1)*(110+Math.random()*Math.min(620,this.W*1.1)),vy:-520-Math.random()*620,r:Math.random()*6,vr:(Math.random()-.5)*13,w:o?9+Math.random()*6:6+Math.random()*7,h:4+Math.random()*5,c:o?"#ffd83d":Xc[Math.random()*Xc.length|0],life:2.6+Math.random()*1.8,shape:o?"star":"rect"})}for(let t=0;t<(e>=2?16:9);t++)this.risingBalloons.push({x:24+Math.random()*Math.max(100,this.W-48),y:this.H+40+Math.random()*260,vx:(Math.random()-.5)*28,vy:-(190+Math.random()*170),r:20+Math.random()*16,color:h_[t%h_.length],swayPhase:Math.random()*6.3,swayAmp:16+Math.random()*20,life:4.5+Math.random()*2});this.strikePartyTimer=2.6,this.triggerBunnyJump(2.4),this.addShake(.5)}spawnRainbowBoing(e,t){for(let i=0;i<12;i++){const o=Math.random()*Math.PI*2,a=.7+Math.random()*1.8;this.spawnSpark(e,.14,-t,Math.cos(o)*a,1.4+Math.random()*2.1,Math.sin(o)*a,.42+Math.random()*.25,i)}}triggerBumperFlash(e){this.bumperMeshes[e<0?0:1].flash=1,this.addShake(.16)}triggerBunnyJump(e=1.6){this.bunnyCelebrateTimer=Math.max(this.bunnyCelebrateTimer,e)}spawnConfetti(e,t){for(let i=0;i<e;i++){const o=i%6===0;this.confetti.push({x:t?Math.random()*this.W:this.W/2+(Math.random()-.5)*90,y:t?-20-Math.random()*this.H*.5:this.H*.42,vx:t?(Math.random()-.5)*60:(Math.random()-.5)*680,vy:t?80+Math.random()*85:-220-Math.random()*480,r:Math.random()*6,vr:(Math.random()-.5)*12,w:o?9+Math.random()*5:6+Math.random()*6,h:4+Math.random()*5,c:o?"#ffd83d":Xc[Math.random()*Xc.length|0],life:2.8+Math.random()*2,shape:o?"star":"rect"})}}clearCelebration(){this.risingBalloons=[],this.confetti=[],this.strikePartyTimer=0}resetCamera(){this.curCamPos.copy(this.baseCamPos),this.curLook.copy(this.baseLook)}updateJumboScreen(e){let t=0;for(const T of e.pins)T.st===0&&!T.out&&(t|=1<<T.i);const i=e.mode!=="menu"&&e.mode!=="over",o=[e.mode==="menu",e.activePlayerName,e.activePlayerAvatar,e.activePlayerColor,e.activeFrame,e.activeRoll,e.kidsMode,e.screenMark,i?t:1023].join("|");if(o===this.lastScreenKey)return;this.lastScreenKey=o;const a=this.screenCtx,l=1024,u=512,h=a.createLinearGradient(0,0,0,u);if(h.addColorStop(0,"#10131f"),h.addColorStop(1,"#05060b"),a.fillStyle=h,a.fillRect(0,0,l,u),e.kidsMode){const T=a.createLinearGradient(0,0,l,0);d_.forEach((L,R)=>T.addColorStop(R/5,L)),a.strokeStyle=T}else a.strokeStyle=e.activePlayerColor;if(a.lineWidth=14,fs(a,12,12,l-24,u-24,36),a.stroke(),a.textBaseline="middle",e.screenMark){a.textAlign="center";const T=e.screenMark.length<=3;a.font=`900 ${T?360:190}px ${Ki}`,a.shadowColor=e.activePlayerColor,a.shadowBlur=50,a.fillStyle="#ffffff",a.fillText(e.screenMark,l/2,u/2+14),a.shadowBlur=0,this.screenTex.needsUpdate=!0;return}const d=Ka[e.activePlayerAvatar]??Ka.bo,p=e.activePlayerAvatar==="bo"?this.boImg:e.activePlayerAvatar==="vanessa"?this.vanessaImg:null,m=186,v=u/2,_=128;a.save(),a.beginPath(),a.arc(m,v,_,0,7),a.fillStyle="#241710",a.fill(),a.clip(),p&&p.complete&&p.naturalWidth>0?a.drawImage(p,m-_,v-_,_*2,_*2):(a.font="150px system-ui, sans-serif",a.textAlign="center",a.fillText(d.emoji||"🎳",m,v+8)),a.restore(),a.strokeStyle=e.activePlayerColor,a.lineWidth=12,a.beginPath(),a.arc(m,v,_,0,7),a.stroke(),a.textAlign="left";const w=e.activePlayerName.slice(0,12);let E=92;a.font=`900 ${E}px ${Ki}`;const M=i?340:600,y=a.measureText(w).width;if(y>M&&(E*=M/y),a.font=`900 ${E}px ${Ki}`,a.fillStyle="#ffffff",a.fillText(w,352,190),a.fillStyle="#ffc24a",a.font=`800 52px ${Ki}`,!i)a.fillText("Klar til kamp",352,300);else{a.fillText(`Runde ${e.activeFrame+1}`,352,286),a.fillStyle="#b9c0d4",a.fillText(`Kast ${e.activeRoll}`,352,352);for(let T=0;T<10;T++){const L=T<1?0:T<3?1:T<6?2:3,R=[0,1,3,6][L],N=838+(T-R-L/2)*62,b=344-L*62,x=(t&1<<T)!==0;a.beginPath(),a.arc(N,b,22,0,7),a.fillStyle=x?"#ffffff":"rgba(255,255,255,0.1)",a.fill()}}this.screenTex.needsUpdate=!0}drawHudOverlay(e,t,i){const o=!!(i!==null||this.confetti.length||this.risingBalloons.length||e.banner||e.slowMoActive||e.mode==="cine");if(!o&&!this.hudWasActive)return;const a=this.hudCtx;if(a.setTransform(this.hudDPR,0,0,this.hudDPR,0,0),a.clearRect(0,0,this.W,this.H),this.hudWasActive=o,!o)return;if(i!==null){const u=Math.min(220,this.H*.27),h=Math.min(this.W-30,this.W/2+330),d=this.H*.7;a.fillStyle="rgba(8,6,12,0.72)",fs(a,h-13,d-u,26,u,13),a.fill();const p=a.createLinearGradient(0,d,0,d-u);p.addColorStop(0,"#4fe08a"),p.addColorStop(.55,"#ffd23f"),p.addColorStop(1,"#ff3d3d"),a.fillStyle=p;const m=Math.max(16,(u-10)*i);fs(a,h-8,d-5-m,16,m,8),a.fill(),a.fillStyle="#fff",a.font=`800 11px ${Ki}`,a.textAlign="center",a.textBaseline="alphabetic",a.fillText("FART",h,d+15)}this.risingBalloons=this.risingBalloons.filter(u=>(u.life-=t)>0&&u.y+u.r*2.2>-80);for(const u of this.risingBalloons){u.swayPhase+=t*2.6,u.x+=(u.vx+Math.sin(u.swayPhase)*u.swayAmp)*t,u.y+=u.vy*t;const h=u.r*.86,d=u.r*1.08;a.strokeStyle="rgba(255,248,225,0.7)",a.lineWidth=1.5,a.beginPath(),a.moveTo(u.x,u.y+d+3),a.quadraticCurveTo(u.x+Math.sin(u.swayPhase*1.4)*12,u.y+d+26,u.x-Math.sin(u.swayPhase)*8,u.y+d+48),a.stroke();const p=a.createRadialGradient(u.x-h*.35,u.y-d*.4,1,u.x,u.y,d*1.15);p.addColorStop(0,"#ffffff"),p.addColorStop(.22,u.color),p.addColorStop(1,u.color),a.fillStyle=p,a.beginPath(),a.ellipse(u.x,u.y,h,d,0,0,7),a.fill(),a.beginPath(),a.moveTo(u.x-4,u.y+d+4),a.lineTo(u.x+4,u.y+d+4),a.lineTo(u.x,u.y+d-2),a.fill()}this.confetti=this.confetti.filter(u=>(u.life-=t)>0&&u.y<this.H+40);for(const u of this.confetti)u.vy+=560*t,u.vx*=.985,u.vy>165&&(u.vy=165+(u.vy-165)*.9),u.x+=u.vx*t+Math.sin(u.life*5)*.6,u.y+=u.vy*t,u.r+=u.vr*t,a.save(),a.globalAlpha=Math.min(1,u.life*2),a.translate(u.x,u.y),a.rotate(u.r),a.fillStyle=u.c,u.shape==="star"?Db(a,u.w*.72):(a.scale(1,Math.cos(u.r*1.3)),a.fillRect(-u.w/2,-u.h/2,u.w,u.h)),a.restore();const l=e.banner;if(l&&e.mode!=="cine"){const u=Math.min(1,l.t/.34),h=1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2),d=l.duration-.3;a.save(),a.globalAlpha=l.t>d?Math.max(0,(l.duration-l.t)/.3):1,a.translate(this.W/2,this.H*.6),a.scale(Math.max(.05,h),Math.max(.05,h)),a.textAlign="center",a.textBaseline="middle";const p=Math.min(this.W*.86,620);let m=Math.min(92,this.W*.175);a.font=`900 ${m}px ${Ki}`;const v=a.measureText(l.title).width;v>p&&(m*=p/v),a.font=`900 ${m}px ${Ki}`,a.lineJoin="round",a.shadowColor="rgba(0,0,0,0.55)",a.shadowBlur=22,a.lineWidth=m*.17,a.strokeStyle="#2a0610",a.strokeText(l.title,0,0),a.shadowBlur=0;const _=a.createLinearGradient(0,-m*.5,0,m*.5);if(_.addColorStop(0,"#fff6c8"),_.addColorStop(.5,"#ffc93d"),_.addColorStop(1,"#ff7a2a"),a.fillStyle=_,a.fillText(l.title,0,0),l.subtitle){let w=bt(this.W*.045,15,25);a.font=`800 ${w}px ${Ki}`;const E=a.measureText(l.subtitle).width;E>p&&(w*=p/E),a.font=`800 ${w}px ${Ki}`,a.lineWidth=5,a.strokeStyle="#2a0610",a.strokeText(l.subtitle,0,m*.55+w),a.fillStyle="#ffffff",a.fillText(l.subtitle,0,m*.55+w)}a.restore()}if(e.slowMoActive||e.mode==="cine"){const u=a.createRadialGradient(this.W/2,this.H/2,Math.min(this.W,this.H)*.35,this.W/2,this.H/2,Math.hypot(this.W,this.H)*.55);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.3)"),a.fillStyle=u,a.fillRect(0,0,this.W,this.H)}if(e.mode==="cine"){const u=this.H*.12*Math.min(1,e.cineProgress*12);a.fillStyle="#000",a.fillRect(0,0,this.W,u),a.fillRect(0,this.H-u,this.W,u),a.textBaseline="middle",a.textAlign="left",Math.sin(this.t*7)>-.3&&(a.fillStyle="#ff3040",a.beginPath(),a.arc(26,u+28,7,0,7),a.fill()),a.fillStyle="#fff",a.font=`900 17px ${Ki}`,a.shadowColor="#000",a.shadowBlur=8,a.fillText("Gentagelse",42,u+29),e.cineSkippable&&(a.textAlign="center",a.font=`700 14px ${Ki}`,a.fillStyle="rgba(255,255,255,0.75)",a.fillText("Tryk for at springe over",this.W/2,this.H-u/2)),a.shadowBlur=0}}render(e,t){var l;this.watchFrameRate(),this.t+=t,this.shake=Math.max(0,this.shake-t*1.8),this.strikePartyTimer=Math.max(0,this.strikePartyTimer-t);const i=this.strikePartyTimer>0;this.setBall(e.ballId),(l=this.room)==null||l.update(this.t,t,i);const o=Iv[this.themeId];this.railLedMats.forEach((u,h)=>{i||e.kidsMode?u.color.setHSL((this.t*(i?2.2:.3)+h*.4)%1,1,.58):u.color.set(e.activePlayerColor),u.color.multiplyScalar(i?2.4:1.35)}),this.deckSpot.intensity=o.deckPower*(i?1.3+Math.sin(this.t*18)*.5:1),this.screenGlow.material.color.set(e.activePlayerColor),this.laneGlow.material.color.set(e.activePlayerColor),this.updateKids(e,t),this.updateBall(e,t),this.updatePins(e);const a=this.updateAim(e,t);if(e.mode==="sweep"&&e.sweepProgress>0){const u=bt(e.sweepProgress,0,1);this.sweeperGroup.visible=!0;const h=bt(u/.18,0,1),d=bt((u-.18)/.62,0,1),p=bt((u-.8)/.2,0,1);this.sweeperGroup.position.set(0,.06+(1-h)*1+p*1,-(kn-.75+d*d*2.1))}else this.sweeperGroup.visible=!1;this.updateJumboScreen(e),this.updateParticles(t),this.updateCamera(e,t);for(const[u,h]of this.mirrorPairs)h.visible=u.visible&&u.position.y>-.06,h.position.copy(u.position),h.quaternion.copy(u.quaternion);this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera),this.drawHudOverlay(e,t,a)}updateKids(e,t){this.kidsGroup.visible=e.kidsMode,this.bunnyCelebrateTimer=Math.max(0,this.bunnyCelebrateTimer-t);const i=e.mode==="replay",o=this.bunnyCelebrateTimer>0;if(e.kidsMode){for(const l of this.bunnies){const u=Math.abs(Math.sin(this.t*(i||o?9.5:2.6)+l.phase));l.group.position.y=l.baseY+u*(o?.34:i?.16:.04);const h=Math.sin(this.t*(i||o?12:4.2)+l.phase)*.14;l.earL.rotation.z=.16+h,l.earR.rotation.z=-.16-h}for(const l of this.balloons)l.group.position.y=l.baseY+Math.sin(this.t*1.9+l.phase)*.1,l.group.rotation.z=Math.sin(this.t*1.3+l.phase)*.08}for(const l of this.bumperMeshes)l.mesh.position.y+=((e.kidsMode?.075:-.22)-l.mesh.position.y)*Math.min(1,t*8),l.mesh.visible=l.mesh.position.y>-.18,l.flash=Math.max(0,l.flash-t*3.5),l.mat.emissiveIntensity=.25+l.flash*2;const a=this.themeId==="jul"&&!e.kidsMode;for(const l of this.pinEars)l.visible=e.kidsMode;for(const l of this.pinHats)l.visible=a}updateBall(e,t){const i=e.ball,o=e.mode==="menu"||e.mode==="over"||i.z>Hn+.42||e.mode==="sweep";this.ballMesh.visible=!o;const a=Zn-.02,l=bt((Math.abs(i.x)-a)/(nu-a),0,1);let u=dr-l*l*.13;i.z>Hn&&(u-=(i.z-Hn)*1.6),this.ballMesh.position.set(i.x,u,-i.z),this.tmpQ1.setFromAxisAngle(this.RIGHT,-i.rot),this.tmpQ2.setFromAxisAngle(this.FWD,-i.x/dr),this.ballMesh.quaternion.copy(this.tmpQ1).multiply(this.tmpQ2).multiply(this.ballBaseQ),this.ballShadow.visible=!o&&l<.3&&i.z<Hn,this.ballShadow.position.set(i.x,.005,-i.z);const h=e.mode==="aim";if(this.ballGlowRing.visible=h,h){const p=1+Math.sin(this.t*4.5)*.06;this.ballGlowRing.position.set(i.x,.007,0),this.ballGlowRing.scale.set(p,p,1),this.ballGlowMat.color.set(e.activePlayerColor).multiplyScalar(1.4)}const d=(e.mode==="replay"||e.mode==="cine")&&!i.gut&&!i.gone&&!o;if(this.ballHalo.visible=d,this.ballHalo.position.set(i.x,.011,-i.z),this.ballHalo.rotation.x=-Math.PI/2,d){const p=this.trailPos[0];if(p.y<-1||p.distanceTo(this.ballMesh.position)>.16||p.z<-i.z-.5){const m=this.trailPos.pop();m.copy(this.ballMesh.position),this.trailPos.unshift(m)}}this.trail.forEach((p,m)=>{const v=this.trailPos[m];if(p.visible=d&&v.y>-1&&v.z>=-i.z-.05,!p.visible)return;const _=1-m/this.trail.length;p.position.set(v.x,.012,v.z),p.rotation.set(-Math.PI/2,0,0),p.scale.set(.34*_+.06,.5,1),p.material.opacity=.42*_*_}),d&&e.mode==="replay"&&(this.emberTimer+=t,this.emberTimer>.05&&(this.emberTimer=0,this.spawnSpark(i.x+(Math.random()-.5)*.12,.05,-(i.z-.08),(Math.random()-.5)*.35,.35+Math.random()*.7,.6,.32,e.ballId==="galakse"?5:e.ballId==="disko"?4:Math.random()<.5?0:1)))}updatePins(e){this.pinLookup.fill(void 0);for(const o of e.pins)this.pinLookup[o.i]=o;const t=e.mode==="sweep"?kn-.75+Math.pow(bt((e.sweepProgress-.18)/.62,0,1),2)*2.1:-1,i=e.mode==="sweep"&&e.sweepProgress>0?Math.min(1,e.sweepProgress/.16):0;for(let o=0;o<10;o++){const a=this.pinMeshes[o],l=this.pinShadows[o],u=this.pinLookup[o],h=!u||u.out||(u.y??0)<-.9;if(a.visible=l.visible=!h,h||!u)continue;const d=u.y??0;if(u.st===0){const p=Math.sin(this.t*14+u.i*2.1)*.12*u.wob;a.position.set(u.x,d+i*1.3,-u.z),a.rotation.set(p*.4,u.yaw??0,p),l.position.set(u.x,.004,-u.z),l.scale.setScalar(.26),l.visible=i<.5}else{const p=Math.max(u.z,t>0?t+.12:u.z);if(p>Hn+.2){a.visible=l.visible=!1;continue}this.tmpAxis.set(-u.fz,0,-u.fx),this.tmpAxis.lengthSq()<1e-4&&this.tmpAxis.set(1,0,0),this.tmpAxis.normalize(),this.tmpQ1.setFromAxisAngle(this.tmpAxis,u.tilt),this.tmpQ2.setFromAxisAngle(this.UP,u.yaw??0),a.quaternion.copy(this.tmpQ1).multiply(this.tmpQ2);const m=Math.sin(u.tilt);a.position.set(u.x,d+m*.088,-p),l.visible=d>-.03&&Math.abs(u.x)<Zn,l.position.set(u.x+u.fx*m*.3,.004,-(p+u.fz*m*.3)),l.scale.setScalar(.26+m*.22)}}}updateAim(e,t){if(!(e.mode==="aim"&&e.canInteract)){for(const p of this.aimMarkers)p.visible=!1;return null}const o=e.drag?Nx(e.drag,e.ball.x):null,a=o??{x:e.ball.x,ang:0,power:8.5,spin:0},l=LS({...a,bumpers:e.kidsMode,ball:e.ballId}),u=bt((a.power-4.6)/6.8,0,1);this.gaugePow+=(u-this.gaugePow)*Math.min(1,t*14);const h=l.length>0&&l[l.length-1].gut,d=Math.min(1,t*18);for(let p=0;p<this.aimMarkers.length;p++){const m=this.aimMarkers[p],v=l[p];if(m.visible=!!v,!v)continue;this.aimX[p]+=(v.x-this.aimX[p])*(o?d:1),m.position.set(this.aimX[p],.012,-v.z);const _=m.material;o?(h?_.color.set("#ff3040"):_.color.setHSL((130-this.gaugePow*125)/360,.95,.58),_.color.multiplyScalar(1.4),_.opacity=.95-p*.02,m.scale.set(1.3,2.2,1)):(_.color.set("#fff0c0"),_.opacity=(.5+.34*Math.sin(this.t*4.5-p*.55))*(1-p*.025),m.scale.set(1,1.7,1))}return o?this.gaugePow:null}updateParticles(e){for(const t of this.sparks)if(t.active){if(t.t+=e,t.t>=t.life){t.active=!1,t.mesh.visible=!1;continue}t.vy-=7.5*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y=Math.max(.02,t.mesh.position.y+t.vy*e),t.mesh.position.z+=t.vz*e,t.mesh.scale.setScalar(1.2*(1-t.t/t.life)+.15)}for(const t of this.flash)t.t=Math.min(1,t.t+e*5),t.m.visible=t.t<1,t.m.visible&&(t.m.quaternion.copy(this.camera.quaternion),t.m.scale.setScalar((.4+t.t*1.1)*(t.m.userData.p??1)),t.m.material.opacity=.75*(1-t.t))}updateCamera(e,t){const i=e.ball;let o=this.fovBase;const a=this.targetPos,l=this.targetLook;a.copy(this.baseCamPos),l.copy(this.baseLook);let u=3.2;const h=e.mode!==this.lastMode&&(e.mode==="cine"||this.lastMode==="cine"),d=this.W<this.H;if(e.mode==="menu"||e.mode==="over")a.set(Math.sin(this.t*.22)*.5,1.5+Math.sin(this.t*.17)*.12,-2.2+Math.sin(this.t*.13)*.9),l.set(0,d?.4:.9,-12),u=1.4;else if(e.mode==="replay"){const v=bt(i.z/kn,0,1);a.set(i.x*.45,hh.lerp(this.baseCamPos.y,e.slowMoActive?.95:1.2,v),hh.lerp(this.baseCamPos.z,e.slowMoActive?-6.2:-5.2,v)),l.set(i.x*.25,hh.lerp(-1.2,d?.62:.72,v),-kn),u=3.8}else if(e.mode==="sweep")a.set(0,1.25,-4.9),l.set(0,d?.6:.7,-kn);else if(e.mode==="cine"){const v=e.cineProgress;a.set(.6-v*.22,.34+v*.3,-8.35-v*.75),l.set(-.02,.42,-11.5),o=d?58:40,u=60}h&&(this.curCamPos.copy(a),this.curLook.copy(l),this.camera.fov=o),this.lastMode=e.mode;const p=1-Math.exp(-t*u);this.curCamPos.lerp(a,p),this.curLook.lerp(l,p),this.camera.fov+=(o-this.camera.fov)*p,this.camera.updateProjectionMatrix();const m=this.shake*.065;this.camera.position.set(this.curCamPos.x+(Math.random()-.5)*m,this.curCamPos.y+(Math.random()-.5)*m,this.curCamPos.z),this.camera.lookAt(this.curLook),this.camera.updateMatrixWorld()}dispose(){var e;this.room&&Dv(this.room,new Set),(e=this.composer)==null||e.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}const fd="skidespraeller_session_v2";class LA{constructor(){xe(this,"ws",null);xe(this,"listeners",{});xe(this,"connState","disconnected");xe(this,"reconnectAttempts",0);xe(this,"reconnectTimer",null);xe(this,"pingTimer",null);xe(this,"manualClose",!1);xe(this,"code",null);xe(this,"playerId",null);const e=this.loadSession();e&&(this.code=e.code,this.playerId=e.playerId)}loadSession(){try{const e=sessionStorage.getItem(fd);if(!e)return null;const t=JSON.parse(e);if(t.code&&t.playerId)return{code:t.code,playerId:t.playerId}}catch{}return null}saveSession(e,t){this.code=e,this.playerId=t;try{sessionStorage.setItem(fd,JSON.stringify({code:e,playerId:t}))}catch{}}clearSession(){this.code=null,this.playerId=null;try{sessionStorage.removeItem(fd)}catch{}}setListeners(e){this.listeners=e}setConn(e){var t,i;this.connState=e,(i=(t=this.listeners).onConnChange)==null||i.call(t,e)}get connectionState(){return this.connState}connect(){}scheduleReconnect(){if(this.reconnectTimer!==null)return;const e=Math.min(8e3,600*Math.pow(1.6,this.reconnectAttempts));this.reconnectAttempts++,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.manualClose||this.connect()},e)}startPing(){this.stopPing(),this.pingTimer=window.setInterval(()=>{var e;((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN&&this.send({type:"ping"})},2e4)}stopPing(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}handleMessage(e){var i,o,a,l,u,h,d,p,m,v,_,w;let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case"room_joined":this.saveSession(t.code,t.playerId),(o=(i=this.listeners).onRoomJoined)==null||o.call(i,t.code,t.playerId,t.state);break;case"room_state":(l=(a=this.listeners).onRoomState)==null||l.call(a,t.state);break;case"aim_update":(h=(u=this.listeners).onAimUpdate)==null||h.call(u,t.playerIndex,t.aimX,t.ball);break;case"throw_broadcast":(p=(d=this.listeners).onThrowBroadcast)==null||p.call(d,t.replay,t.streakCount,t.reaction);break;case"reaction":(v=(m=this.listeners).onReaction)==null||v.call(m,t.reaction);break;case"error":(w=(_=this.listeners).onError)==null||w.call(_,t.message);break}}send(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return!1;try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}}leaveRoom(){this.send({type:"leave_room"}),this.clearSession()}disconnect(){if(this.manualClose=!0,this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.stopPing(),this.ws){try{this.ws.close()}catch{}this.ws=null}this.setConn("disconnected")}}const IA=[{emoji:"🔔",text:"Koklokke!"},{emoji:"💨",text:"Prut!"},{emoji:"🤢",text:"Bøvs!"},{emoji:"🦆",text:"Rap-rap!"},{emoji:"🐮",text:"Muh!"},{emoji:"🎺",text:"Wah-wah!"},{emoji:"🧸",text:"Piv!"},{emoji:"📯",text:"Trut!"},{emoji:"🤡",text:"Dyt!"},{emoji:"🐰",text:"Boing!"},{emoji:"😂",text:"Grin!"},{emoji:"🤪",text:"Skidespræller!"}],m_=[{id:"bo",name:"Bo",avatar:"bo",color:"#3aa0ff",isAi:!1},{id:"vanessa",name:"Vanessa",avatar:"vanessa",color:"#ff5fa8",isAi:!1}];function g_(s){return s==="vanessa"||s==="bunny"||s==="unicorn"?"vanessa":s==="bo"?Math.random()<.4?"vanessa":"bo":"auto"}function v_(s){return s.map(e=>({...e,frames:e.frames.map(t=>[...t]),stats:{...e.stats}}))}function Fs(s,e){return(s==null?void 0:s.ball)??RS((s==null?void 0:s.avatar)??"bo",e)}function __(s){return s?bt((s.frames[s.frame]||[]).length+1,1,3):1}function x_(s){var e;try{(e=navigator.vibrate)==null||e.call(navigator,s)}catch{}}function Pr(s){return{x:s,z:0,rot:0,gut:!1,gone:!1}}function NA(){const s=new URLSearchParams(window.location.search).get("gfx");return s==="high"||s==="low"||s==="auto"?s:null}function DA(){}function UA(){var Ot,Ft;const s=Wt.useRef(null),e=Wt.useRef(null),t=Wt.useRef(null),i=Wt.useRef(null),o=Wt.useRef(null),[a,l]=Wt.useState("menu"),[u,h]=Wt.useState("disconnected"),[d,p]=Wt.useState(null),[m,v]=Wt.useState(null),[_,w]=Wt.useState(null),[E]=Wt.useState(DA),[M,y]=Wt.useState(ze.sfxEnabled),[T,L]=Wt.useState(ze.musicEnabled),[R,N]=Wt.useState(ze.musicVolume),[b,x]=Wt.useState(qb),A=Wt.useRef(b),[U,D]=Wt.useState(0),G=b.kids,[,V]=Wt.useState(0),k=()=>V(z=>z+1),H=Wt.useRef({screen:"menu",mode:"local",phase:"aim",players:m_.map(dg),cur:0,standingMask:Fi,currentIsSplit:!1,aimX:0,ball:Pr(0),pins:xo(Fi),drag:null,replay:null,replayTime:0,replayEventIdx:0,saidSkide:!1,bonusSoundPlayed:!1,sweepTimer:0,sweepDelay:1,banner:null,reaction:null,aiTimer:0,pendingOutcome:null,pendingPlayers:null,netQueue:[],awaitingState:!1,serverBusy:!1,shown:null,screenMark:null,cineTime:0,cineEventIdx:0,cineDone:!1,showHint:!0,kidsMode:b.kids,myPlayerId:null,hostId:null,lastAimSent:0,overRecorded:!1,newRecord:!1,streakBannerShown:!1}),ee=(z,$,Te=1.9)=>{H.current.banner={title:z,subtitle:$,t:0,duration:Te}},he=(z,$,Te,Ee)=>{H.current.reaction={id:`${Date.now()}-${Math.random()}`,avatar:z,color:$,name:Ee,text:Te,remaining:2.9},k()},q=()=>{const z=H.current;z.phase="aim",z.replay=null,z.pendingOutcome=null,z.pendingPlayers=null,z.netQueue=[],z.awaitingState=!1,z.shown=null,z.screenMark=null,z.drag=null},O=z=>{const $=H.current;if($.hostId=z.hostId,p(z),!($.phase!=="aim"&&$.screen==="playing"&&z.phase!=="lobby")){j(z);return}z.throwing||($.netQueue.push({kind:"state",snap:z}),$.awaitingState&&Q())},Q=()=>{const z=H.current;if(z.netQueue.filter($=>$.kind==="throw").length>=2){const $=z.netQueue.map(Te=>Te.kind).lastIndexOf("state");$>=0&&(z.netQueue=z.netQueue.slice($))}for(;z.netQueue.length>0;){const $=z.netQueue.shift();if(z.awaitingState=!1,z.phase="aim",$.kind==="state"){if(j($.snap),$.snap.phase==="finished"){z.netQueue=[];return}}else{B($.replay,$.streak,$.reaction);return}}},j=z=>{var Te,Ee,F;const $=H.current;if($.hostId=z.hostId,$.serverBusy=!!z.throwing,$.shown=null,$.screenMark=null,$.pendingPlayers=null,z.phase==="lobby"){$.screen!=="online_lobby"&&($.screen="online_lobby",l("online_lobby")),$.players=z.players,$.cur=z.cur,$.standingMask=z.standingMask,$.currentIsSplit=z.currentIsSplit,$.pins=xo(z.standingMask),$.ball=Pr(0),q(),$.overRecorded=!1,k();return}if(z.phase==="playing"){$.mode="online",$.screen!=="playing"&&($.screen="playing",l("playing"),$.overRecorded=!1,$.newRecord=!1,$.showHint=!0,(Te=i.current)==null||Te.clearCelebration(),Ue()),$.players=z.players,$.cur=z.cur,$.standingMask=z.standingMask,$.currentIsSplit=z.currentIsSplit,$.aimX=((Ee=z.players[z.cur])==null?void 0:Ee.aimX)??0,$.ball=Pr($.aimX),$.pins=xo(z.standingMask),$.phase="aim",k();return}z.phase==="finished"&&($.mode="online",$.players=z.players,$.cur=z.cur,$.screen="over",l("over"),$.overRecorded||($.overRecorded=!0,$.newRecord=Fv($.players),ze.over(),(F=i.current)==null||F.spawnConfetti(140,!0)),k())},B=(z,$,Te)=>{var we;const Ee=H.current,F=Ee.players[z.playerIndex];Ee.cur=z.playerIndex,Ee.shown={frame:(F==null?void 0:F.frame)??0,roll:__(F)},Ee.screenMark=null,Ee.awaitingState=!1,Ee.cineDone=!1,Ee.mode==="online"&&(Ee.pendingPlayers=v_(Ee.players),Ee.pendingPlayers[z.playerIndex]&&(Ee.pendingPlayers[z.playerIndex].ball=z.input.ball,pg(Ee.pendingPlayers,z.playerIndex,Ee.standingMask,z.knocked,z.standingAfterMask,Ee.currentIsSplit,z.resultKind==="gutter")),F&&(F.ball=z.input.ball)),Ee.replay=z,Ee.replayTime=0,Ee.replayEventIdx=0,Ee.saidSkide=!1,Ee.bonusSoundPlayed=!1,Ee.phase="replay",Ee.drag=null,Ee.showHint=!1,Ee.streakBannerShown=!1,(we=i.current)==null||we.triggerThrowLean(),ze.whoosh(z.input.power/11),ze.playThrowFlair(z.input.power,z.input.spin),ze.rumbleStart();const C=Ee.players[z.playerIndex],se={streakCount:$,serverReaction:Te,playerName:(C==null?void 0:C.name)??"Spiller"};Ee._finishInfo=se,k()},ne=()=>{var ve,De,Fe,pe,me,Le,Ye;const z=H.current,$=z.replay;if(!$)return;ze.rumbleStop(),z.pendingPlayers&&(z.players=z.pendingPlayers,z.pendingPlayers=null);const Te=z._finishInfo;$.knocked>0&&!z.saidSkide&&(z.saidSkide=!0,ze.playSkide(g_((ve=z.players[$.playerIndex])==null?void 0:ve.avatar)));const Ee=(Te==null?void 0:Te.playerName)??((De=z.players[$.playerIndex])==null?void 0:De.name)??"Spiller",F=(Te==null?void 0:Te.streakCount)??((Fe=z.pendingOutcome)==null?void 0:Fe.streakCount)??0,C=xA($.resultKind,Ee,$.knocked,F,$.leftSplit),se=$.resultKind==="strike"||$.resultKind==="spare"||$.resultKind==="split_spare";ee(C.title,C.subtitle,se?2:1.55),z.screenMark=$.resultKind==="strike"?"X".repeat(Math.min(3,Math.max(1,F))):se?"/":$.resultKind==="gutter"?"RENDE":String($.knocked),se&&x_([40,50,90]),$.resultKind==="strike"?(ze.strike(F),z.kidsMode&&window.setTimeout(()=>ze.giggle(),480),(pe=i.current)==null||pe.spawnStrikeCelebration(F)):$.resultKind==="split_spare"||$.resultKind==="spare"?(ze.spare(),z.kidsMode&&window.setTimeout(()=>ze.giggle(),360),(me=i.current)==null||me.spawnSpareBurst(),(Le=i.current)==null||Le.triggerBunnyJump(1.6),(Ye=i.current)==null||Ye.addShake(.3)):$.resultKind==="gutter"||$.resultKind==="miss"?ze.sad():ze.playRollOutcomeFlair($.resultKind,$.knocked,$.leftSplit,z.kidsMode),($.resultKind==="spare"||$.resultKind==="split_spare")&&ze.playRollOutcomeFlair($.resultKind,$.knocked,!1,z.kidsMode);const we=(Te==null?void 0:Te.serverReaction)??_A(z.players,$.playerIndex,$.resultKind,$.knocked,F);if(we&&z.players[we.who]){const Y=z.players[we.who];he(Y.avatar,Y.color,we.text)}z.phase="sweep",z.sweepTimer=0,z.sweepDelay=se?1.75:.9,k()},Pe=()=>{var Te,Ee;const z=H.current;if(z.screenMark=null,z.mode==="online"){z.netQueue.length>0?(z.replay=null,Q()):z.awaitingState=!0,k();return}z.shown=null;const $=z.pendingOutcome;if(z.pendingOutcome=null,z.replay=null,!$){z.phase="aim",k();return}if($.gameOver){z.screen="over",l("over"),z.overRecorded=!0,z.newRecord=Fv(z.players),ze.over(),(Te=i.current)==null||Te.spawnConfetti(140,!0),k();return}z.cur=$.nextCur,z.standingMask=$.nextStandingMask,z.currentIsSplit=$.nextIsSplit,z.aimX=((Ee=z.players[z.cur])==null?void 0:Ee.aimX)??0,z.ball=Pr(z.aimX),z.pins=xo(z.standingMask),z.phase="aim",z.aiTimer=0,k()},oe=z=>{const $=H.current;if($.screen!=="playing"||$.phase!=="aim")return;const Te=Math.floor(Math.random()*2e9)+1,Ee=Fs($.players[$.cur],$.cur),F=C_({...z,ball:Ee},$.standingMask,$.cur,Te,$.currentIsSplit),C=v_($.players),se=pg(C,$.cur,$.standingMask,F.knocked,F.standingAfterMask,$.currentIsSplit,F.resultKind==="gutter");$.pendingOutcome=se,$.players[$.cur].aimX=z.x,C[$.cur].aimX=z.x,$.pendingPlayers=C,B(F,se.streakCount)},ye=z=>{var Te;ze.unlock(),ze.click();const $=H.current;$.mode="local",$.players=z.map(dg),$.cur=0,$.standingMask=Fi,$.currentIsSplit=!1,$.aimX=0,$.ball=Pr(0),$.pins=xo(Fi),q(),$.banner=null,$.reaction=null,$.aiTimer=0,$.showHint=!0,$.overRecorded=!1,$.newRecord=!1,$.screen="playing",l("playing"),(Te=i.current)==null||Te.clearCelebration(),Ue(),k()},be=Wt.useRef(null),Ue=()=>{var $;($=navigator.wakeLock)==null||$.request("screen").then(Te=>be.current=Te,()=>{})},Se=()=>{const z=H.current;if(z.screen!=="playing"||z.phase!=="aim"||z.serverBusy)return!1;const $=z.players[z.cur];return!$||$.isAi?!1:z.mode==="online"?$.id===z.myPlayerId:!0},Xe=()=>{var $,Te;const z=H.current;ze.rumbleStop(),z.mode==="online"&&o.current&&(o.current.leaveRoom(),p(null),v(null),z.myPlayerId=null),z.screen="menu",z.mode="local",z.serverBusy=!1,q(),($=be.current)==null||$.release().catch(()=>{}),be.current=null,z.banner=null,z.reaction=null,z.pins=xo(Fi),z.ball=Pr(0),(Te=i.current)==null||Te.clearCelebration(),l("menu"),k()};Wt.useEffect(()=>{const z=new LA;return o.current=z,z.setListeners({onConnChange:$=>h($),onRoomJoined:($,Te,Ee)=>{H.current.myPlayerId=Te,v(Te),w(null),p(Ee),q(),j(Ee)},onRoomState:$=>{O($)},onAimUpdate:($,Te,Ee)=>{var C;const F=H.current;F.mode!=="online"||F.phase!=="aim"||$===F.cur&&((C=F.players[F.cur])==null?void 0:C.id)!==F.myPlayerId&&(F.aimX=Te,F.ball=Pr(Te),Ee&&(F.players[F.cur].ball=Ee))},onThrowBroadcast:($,Te,Ee)=>{const F=H.current;F.mode==="online"&&(F.netQueue.push({kind:"throw",replay:$,streak:Te,reaction:Ee}),(F.phase==="aim"||F.awaitingState)&&Q())},onReaction:$=>{var Te;$.emoji==="🔔"?ze.playBell(.32):$.emoji==="💨"?ze.fartPffft():$.emoji==="🤢"?ze.burp():$.emoji==="🦆"?ze.duckQuack():$.emoji==="🐮"?ze.mooCow():$.emoji==="🎺"?ze.sadTrombone():$.emoji==="🧸"?ze.squeakyToy():$.emoji==="📯"?ze.partyHorn():$.emoji==="🤡"?ze.honk():$.emoji==="😂"?ze.giggle():$.emoji==="🐰"?(ze.boing(),(Te=i.current)==null||Te.triggerBunnyJump(1.4)):$.emoji==="🤪"&&ze.playSkide("auto"),he($.avatar,$.color,`${$.emoji} ${$.text}`.trim(),$.playerName)},onError:$=>{w($)}}),E&&(z.connect(),H.current.screen="online_lobby",l("online_lobby")),()=>{z.disconnect()}},[E]),Wt.useEffect(()=>{const z=s.current,$=e.current,Te=t.current;if(!z||!$||!Te)return;const Ee=new PA($,Te,A.current.theme,NA()??A.current.gfx);i.current=Ee;let F=!1;const C=()=>{const _e=z.getBoundingClientRect();Ee.resize(_e.width||window.innerWidth,_e.height||window.innerHeight),F=!1};C();let se=0,we=performance.now(),ve=!1;const De=_e=>{var ut,qt,Sn;if(ve)return;const Me=bt((_e-we)/1e3,0,.05);we=_e;const W=H.current;if(W.banner&&(W.banner.t+=Me,W.banner.t>=W.banner.duration&&(W.banner=null)),W.reaction&&(W.reaction.remaining-=Me,W.reaction.remaining<=0&&(W.reaction=null,k())),W.mode==="local"&&W.screen==="playing"&&W.phase==="aim"){const Bt=W.players[W.cur];if(Bt!=null&&Bt.isAi){if(W.aiTimer+=Me,W.aiTimer>.5){const Wn=bt(Math.sin(W.aiTimer*3.1)*.16,-.35,.35);W.aimX+=(Wn-W.aimX)*Math.min(1,4*Me),W.ball=Pr(W.aimX)}if(W.aiTimer>1.75){W.aiTimer=0;const Wn=T_(Math.floor(Math.random()*2e9)+1),gi=NS(W.standingMask,Bt.aiLevel??"normal",Wn,Fs(Bt,W.cur));gi.bumpers=W.kidsMode,W.aimX=gi.x,oe(gi)}}}let ot=!1;if(W.phase==="replay"&&W.replay){const Bt=W.replay,Wn=Bt.strikeImpactTime;let gi=1;for(Bt.resultKind==="strike"&&Wn!==null&&W.replayTime>=Wn-.05&&W.replayTime<=Wn+.42&&(gi=.38,ot=!0),W.replayTime+=Me*gi;W.replayEventIdx<Bt.events.length&&Bt.events[W.replayEventIdx].t<=W.replayTime;){const Gt=Bt.events[W.replayEventIdx++];Gt.kind==="clack"?(ze.clack(Gt.power),Gt.power>.45&&x_(14),Ee.spawnImpact(Gt.x,Gt.z,Gt.power),Ee.addShake(Math.min(.28,Gt.power*.25))):Gt.kind==="topple"?(ze.playBell(.3),W.saidSkide?W.bonusSoundPlayed||(W.bonusSoundPlayed=!0,ze.playPinBonus(W.kidsMode)):(W.saidSkide=!0,ze.playSkide(g_((ut=W.players[Bt.playerIndex])==null?void 0:ut.avatar)))):Gt.kind==="thud"?(ze.thud(),Ee.spawnImpact(Gt.x,Gt.z,.45)):Gt.kind==="gutter"?ze.gutter():Gt.kind==="boing"?(ze.playBumperBounce(),Ee.spawnRainbowBoing(Gt.x,Gt.z),Ee.triggerBumperFlash(Gt.x<0?-1:1),Ee.triggerBunnyJump(.9)):Gt.kind==="clink"&&ze.clink(Gt.power)}const ti=ld(Bt,W.replayTime);W.ball=ti.ball,W.pins=ti.pins,W.ball.gone?ze.rumbleSet(0):W.ball.gut?ze.rumbleSet(.55):ze.rumbleSet(bt(Bt.input.power/10,.35,1)),W.replayTime>=Bt.duration&&ne()}else if(W.phase==="cine"&&W.replay){const Bt=W.replay,Wn=yo(Bt);for(W.cineTime+=Me*DS;W.cineEventIdx<Bt.events.length&&Bt.events[W.cineEventIdx].t<=W.cineTime;){const ti=Bt.events[W.cineEventIdx++];ti.t<Wn.from||(ti.kind==="clack"?(ze.clack(ti.power*.7),Ee.spawnImpact(ti.x,ti.z,ti.power)):ti.kind==="thud"&&ze.thud())}const gi=ld(Bt,W.cineTime);W.ball=gi.ball,W.pins=gi.pins,W.cineTime>=Wn.to&&Fe()}else if(W.phase==="sweep"&&!W.awaitingState){const Bt=W.sweepTimer;W.sweepTimer+=Me,W.replay&&!W.cineDone&&W.sweepTimer>=W.sweepDelay-.05&&A.current.replays&&yo(W.replay)&&(W.phase="cine",W.cineDone=!0,W.cineTime=yo(W.replay).from,W.cineEventIdx=0,W.banner=null,W.reaction=null,Ee.clearCelebration(),ze.whoosh(.4),k()),W.phase==="sweep"&&Bt<W.sweepDelay&&W.sweepTimer>=W.sweepDelay&&ze.sweep(),W.phase==="sweep"&&W.sweepTimer>=W.sweepDelay+1.05&&Pe()}const Ve=W.players[W.cur]??W.players[0],Ge=W.phase==="sweep"&&W.sweepTimer>=W.sweepDelay?bt((W.sweepTimer-W.sweepDelay)/1.05,0,1):0;Ee.render({mode:W.screen==="menu"||W.screen==="local_setup"||W.screen==="online_lobby"?"menu":W.screen==="over"?"over":W.phase==="sweep"?"sweep":W.phase==="aim"?"aim":W.phase,activePlayerName:(Ve==null?void 0:Ve.name)??"Bo",activePlayerAvatar:(Ve==null?void 0:Ve.avatar)??"bo",activePlayerColor:(Ve==null?void 0:Ve.color)??"#3aa0ff",activeFrame:((qt=W.shown)==null?void 0:qt.frame)??(Ve==null?void 0:Ve.frame)??0,activeRoll:((Sn=W.shown)==null?void 0:Sn.roll)??__(Ve),canInteract:Se(),ball:W.ball,ballId:Fs(Ve,W.cur),pins:W.pins,drag:W.drag,sweepProgress:Ge,banner:W.banner,slowMoActive:ot,kidsMode:W.kidsMode,screenMark:W.screenMark,cineProgress:W.phase==="cine"&&W.replay?bt((W.cineTime-yo(W.replay).from)/(yo(W.replay).to-yo(W.replay).from),0,1):0,cineSkippable:W.mode==="local"},Me),!F&&W.screen==="playing"&&W.phase==="aim"&&(F=!0,D(Ee.ballScreenY())),se=requestAnimationFrame(De)};se=requestAnimationFrame(De);const Fe=()=>{const _e=H.current;if(_e.phase!=="cine"||!_e.replay)return;const Me=ld(_e.replay,_e.replay.duration);_e.ball=Me.ball,_e.pins=Me.pins,_e.phase="sweep",_e.sweepTimer=_e.sweepDelay-.02,k()},pe=_e=>{const Me=$.getBoundingClientRect();return{x:_e.clientX-Me.left,y:_e.clientY-Me.top}},me=_e=>{const Me=H.current;if(Me.aimX=_e,Me.ball=Pr(_e),Me.players[Me.cur]&&(Me.players[Me.cur].aimX=_e),Me.mode==="online"&&o.current){const W=performance.now();W-Me.lastAimSent>60&&(Me.lastAimSent=W,o.current.send({type:"aim_update",aimX:_e,ball:Fs(Me.players[Me.cur],Me.cur)}))}},Le=_e=>{if(ze.unlock(),H.current.phase==="cine"&&H.current.mode==="local"){Fe();return}if(!_e.isPrimary||!Se())return;_e.cancelable&&_e.preventDefault();const Me=pe(_e),W=bt(Ee.laneXFromScreen(Me.x),-.54,.54),ot=Ee.isInPositionZone(Me.y)?"position":"aim";H.current.drag={mode:ot,sx:Me.x,sy:Me.y,pts:[{x:Me.x,y:Me.y,t:performance.now()}]},ot==="position"&&me(W);try{$.setPointerCapture(_e.pointerId)}catch{}},Ye=_e=>{const Me=H.current.drag;if(!Me)return;const W=pe(_e),ot=performance.now();Me.pts.push({x:W.x,y:W.y,t:ot}),Me.pts.length>40&&Me.pts.shift(),Me.mode==="position"&&(W.y-Me.sy<-34?(Me.mode="aim",Me.sx=W.x,Me.sy=W.y,Me.pts=[{x:W.x,y:W.y,t:ot}]):me(bt(Ee.laneXFromScreen(W.x),-.54,.54)))},Y=_e=>{var ut;const Me=H.current,W=Me.drag;if(!W||(Me.drag=null,ze.unlock(),!Se()))return;const ot=pe(_e);if(W.pts.push({x:ot.x,y:ot.y,t:performance.now()}),W.mode==="position")return;const Ve=Nx(W,Me.aimX);if(!Ve){ee("👆","Swipe opad for at kaste!",1.1);return}const Ge={...Ve,bumpers:Me.kidsMode,ball:Fs(Me.players[Me.cur],Me.cur)};Me.mode==="online"?((ut=o.current)==null||ut.send({type:"throw_ball",input:Ge}),Me.showHint=!1):oe(Ge)},ge=()=>{H.current.drag=null},Ae=_e=>{var W;if(_e.target instanceof HTMLInputElement)return;if(H.current.phase==="cine"&&H.current.mode==="local"&&_e.code==="Space"){_e.preventDefault(),Fe();return}if(!Se())return;const Me=H.current;if(_e.code==="ArrowLeft")me(bt(Me.aimX-.05,-.54,.54));else if(_e.code==="ArrowRight")me(bt(Me.aimX+.05,-.54,.54));else if(_e.code==="Space"||_e.code==="ArrowUp"){_e.preventDefault();const ot={x:Me.aimX,ang:0,power:8.5,spin:0,bumpers:Me.kidsMode,ball:Fs(Me.players[Me.cur],Me.cur)};Me.mode==="online"?(W=o.current)==null||W.send({type:"throw_ball",input:ot}):oe(ot)}},Ne=()=>ze.unlock(),Be=["touchstart","pointerdown","click"];return Be.forEach(_e=>window.addEventListener(_e,Ne,{passive:!0,capture:!0})),$.addEventListener("pointerdown",Le,{passive:!1}),$.addEventListener("pointermove",Ye,{passive:!1}),$.addEventListener("pointerup",Y),$.addEventListener("pointercancel",ge),window.addEventListener("keydown",Ae),window.addEventListener("resize",C),()=>{ve=!0,cancelAnimationFrame(se),Be.forEach(_e=>window.removeEventListener(_e,Ne,{capture:!0})),$.removeEventListener("pointerdown",Le),$.removeEventListener("pointermove",Ye),$.removeEventListener("pointerup",Y),$.removeEventListener("pointercancel",ge),window.removeEventListener("keydown",Ae),window.removeEventListener("resize",C),Ee.dispose(),ze.rumbleStop()}},[]);const Ke=H.current,nt=Ke.mode==="online",Rt=!!(nt&&m&&Ke.hostId===m),Ct=a==="playing"&&Ke.phase==="aim"&&!((Ot=Ke.players[Ke.cur])!=null&&Ot.isAi)&&(!nt||((Ft=Ke.players[Ke.cur])==null?void 0:Ft.id)===m),vt=()=>{},ln=()=>{const z=!M;ze.unlock(),y(z),ze.setSfxEnabled(z)},Xt=()=>{const z=!T;L(z),ze.setMusicEnabled(z)},Pn=z=>{N(z),ze.setMusicVolume(z),!T&&z>0&&(L(!0),ze.setMusicEnabled(!0))},Nt=z=>{const $={...A.current,...z};A.current=$,x($),Yb($)},Ln=z=>{var $;ze.unlock(),ze.click(),Nt({theme:z}),($=i.current)==null||$.setTheme(z)},Kt=z=>{var $;ze.click(),Nt({gfx:z}),($=i.current)==null||$.setGfx(z)},rn=()=>{var $;ze.unlock();const z=!A.current.kids;Nt({kids:z}),H.current.kidsMode=z,z?(ze.bunnyHop(),($=i.current)==null||$.triggerBunnyJump(1.6),H.current.screen==="playing"&&ee("Børne-sjov!","Kaniner, regnbue og bander er slået til",1.5)):ze.click()},In=z=>{var Te;const $=Ke.players[Ke.cur];$&&($.ball=z,ze.unlock(),z==="ko"?ze.mooCow():ze.click(),Ke.mode==="online"&&((Te=o.current)==null||Te.send({type:"aim_update",aimX:Ke.aimX,ball:z})),k())},Bn=z=>{var $,Te;ze.unlock(),z==="vanessa"?ze.playSkide("vanessa"):z==="bo"?ze.playSkide("bo"):z==="fart"?ze.fartPffft():z==="burp"?ze.burp():z==="duck"?ze.duckQuack():z==="moo"?ze.mooCow():z==="trombone"?ze.sadTrombone():z==="squeak"?ze.squeakyToy():z==="horn"?ze.partyHorn():z==="honk"?ze.honk():z==="giggle"?(ze.giggle(),($=i.current)==null||$.triggerBunnyJump(1.1)):z==="boing"&&(ze.boing(),(Te=i.current)==null||Te.triggerBunnyJump(1.2))},te=()=>{ze.testSound(),y(!0)},zn=()=>{var z;ze.unlock(),ze.click(),nt?(z=o.current)==null||z.send({type:"rematch"}):ye(Ke.players.map($=>({id:$.id,name:$.name,avatar:$.avatar,color:$.color,isAi:$.isAi,aiLevel:$.aiLevel,ball:$.ball})))};return re.jsxs("div",{ref:s,className:"app-root",children:[re.jsx("canvas",{ref:e,className:"game-canvas"}),re.jsx("canvas",{ref:t,className:"game-canvas",style:{pointerEvents:"none"}}),nt&&a==="playing"&&u!=="connected"&&re.jsx("div",{className:"conn-pill",children:u==="connecting"?"Forbinder igen...":"Offline – prøver igen"}),(a==="playing"||a==="over")&&Ke.phase!=="cine"&&re.jsx(vA,{players:Ke.players,cur:Ke.cur,roomCode:nt?d==null?void 0:d.code:null,isMyTurn:nt&&Ct,isOver:a==="over",shown:Ke.shown}),a==="playing"&&Ke.showHint&&Ct&&re.jsx("div",{className:"hint-pill",style:U?{top:`min(${U+44}px, calc(100% - 46px))`}:{visibility:"hidden"},children:"Swipe op for at kaste, træk for at flytte"}),a==="playing"&&Ct&&re.jsx(OS,{value:Fs(Ke.players[Ke.cur],Ke.cur),onPick:In}),a==="playing"&&nt&&!Ct&&re.jsx("div",{className:"spectator-bar","aria-label":"Hurtige reaktioner",children:IA.map(z=>re.jsxs("button",{type:"button",className:"react-btn",onClick:()=>{var $;ze.unlock(),($=o.current)==null||$.send({type:"send_reaction",emoji:z.emoji,text:z.text})},children:[z.emoji," ",z.text]},z.text))}),Ke.reaction&&a!=="menu"&&re.jsxs("div",{className:"reaction-toast",children:[re.jsxs("div",{className:"reaction-bubble",children:[Ke.reaction.name?re.jsx("div",{style:{fontSize:11,color:"#c8102e",fontWeight:900},children:Ke.reaction.name}):null,Ke.reaction.text]}),re.jsx(Xo,{avatar:Ke.reaction.avatar,size:58,active:!0,color:Ke.reaction.color})]}),a!=="menu"&&Ke.phase!=="cine"&&re.jsx(Gb,{sfxOn:M,musicOn:T,musicVol:R,settings:b,onToggleSfx:ln,onToggleMusic:Xt,onMusicVolume:Pn,onToggleKids:rn,onToggleReplays:()=>Nt({replays:!b.replays}),onTheme:Ln,onGfx:Kt,onPlayFunny:Bn,onMenu:Xe}),a==="menu"&&re.jsx($b,{kidsMode:G,theme:b.theme,musicOn:T,onTheme:Ln,onToggleKidsMode:rn,onToggleMusic:()=>{ze.unlock(),Xt()},onQuickPlay:()=>ye(m_),onOpenOnline:vt,onOpenLocalSetup:()=>{ze.unlock(),ze.click(),H.current.screen="local_setup",l("local_setup")},onTestSound:te}),a==="local_setup"&&re.jsx(Xb,{onStart:z=>ye(z),onCancel:()=>{H.current.screen="menu",l("menu")}}),Rx,a==="over"&&re.jsx(Hb,{players:Ke.players,isOnline:nt,isHost:Rt,newRecord:Ke.newRecord,onRematch:zn,onMenu:Xe})]})}MS.createRoot(document.getElementById("root")).render(re.jsx(Wt.StrictMode,{children:re.jsx(UA,{})}));
