var jx=Object.defineProperty;var Kx=(s,e,t)=>e in s?jx(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var $e=(s,e,t)=>Kx(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();function Zx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var yf={exports:{}},pa={},Sf={exports:{}},Pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l0;function Jx(){if(l0)return Pt;l0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function _(B){return B===null||typeof B!="object"?null:(B=g&&B[g]||B["@@iterator"],typeof B=="function"?B:null)}var v={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function y(B,te,Le){this.props=B,this.context=te,this.refs=w,this.updater=Le||v}y.prototype.isReactComponent={},y.prototype.setState=function(B,te){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,te,"setState")},y.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function S(){}S.prototype=y.prototype;function A(B,te,Le){this.props=B,this.context=te,this.refs=w,this.updater=Le||v}var D=A.prototype=new S;D.constructor=A,E(D,y.prototype),D.isPureReactComponent=!0;var P=Array.isArray,N=Object.prototype.hasOwnProperty,T={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function b(B,te,Le){var re,_e={},Ee=null,Re=null;if(te!=null)for(re in te.ref!==void 0&&(Re=te.ref),te.key!==void 0&&(Ee=""+te.key),te)N.call(te,re)&&!M.hasOwnProperty(re)&&(_e[re]=te[re]);var xe=arguments.length-2;if(xe===1)_e.children=Le;else if(1<xe){for(var q=Array(xe),j=0;j<xe;j++)q[j]=arguments[j+2];_e.children=q}if(B&&B.defaultProps)for(re in xe=B.defaultProps,xe)_e[re]===void 0&&(_e[re]=xe[re]);return{$$typeof:s,type:B,key:Ee,ref:Re,props:_e,_owner:T.current}}function U(B,te){return{$$typeof:s,type:B.type,key:te,ref:B.ref,props:B.props,_owner:B._owner}}function I(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function H(B){var te={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Le){return te[Le]})}var V=/\/+/g;function k(B,te){return typeof B=="object"&&B!==null&&B.key!=null?H(""+B.key):te.toString(36)}function $(B,te,Le,re,_e){var Ee=typeof B;(Ee==="undefined"||Ee==="boolean")&&(B=null);var Re=!1;if(B===null)Re=!0;else switch(Ee){case"string":case"number":Re=!0;break;case"object":switch(B.$$typeof){case s:case e:Re=!0}}if(Re)return Re=B,_e=_e(Re),B=re===""?"."+k(Re,0):re,P(_e)?(Le="",B!=null&&(Le=B.replace(V,"$&/")+"/"),$(_e,te,Le,"",function(j){return j})):_e!=null&&(I(_e)&&(_e=U(_e,Le+(!_e.key||Re&&Re.key===_e.key?"":(""+_e.key).replace(V,"$&/")+"/")+B)),te.push(_e)),1;if(Re=0,re=re===""?".":re+":",P(B))for(var xe=0;xe<B.length;xe++){Ee=B[xe];var q=re+k(Ee,xe);Re+=$(Ee,te,Le,q,_e)}else if(q=_(B),typeof q=="function")for(B=q.call(B),xe=0;!(Ee=B.next()).done;)Ee=Ee.value,q=re+k(Ee,xe++),Re+=$(Ee,te,Le,q,_e);else if(Ee==="object")throw te=String(B),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return Re}function ie(B,te,Le){if(B==null)return B;var re=[],_e=0;return $(B,re,"","",function(Ee){return te.call(Le,Ee,_e++)}),re}function se(B){if(B._status===-1){var te=B._result;te=te(),te.then(function(Le){(B._status===0||B._status===-1)&&(B._status=1,B._result=Le)},function(Le){(B._status===0||B._status===-1)&&(B._status=2,B._result=Le)}),B._status===-1&&(B._status=0,B._result=te)}if(B._status===1)return B._result.default;throw B._result}var O={current:null},z={transition:null},Y={ReactCurrentDispatcher:O,ReactCurrentBatchConfig:z,ReactCurrentOwner:T};function W(){throw Error("act(...) is not supported in production builds of React.")}return Pt.Children={map:ie,forEach:function(B,te,Le){ie(B,function(){te.apply(this,arguments)},Le)},count:function(B){var te=0;return ie(B,function(){te++}),te},toArray:function(B){return ie(B,function(te){return te})||[]},only:function(B){if(!I(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Pt.Component=y,Pt.Fragment=t,Pt.Profiler=o,Pt.PureComponent=A,Pt.StrictMode=i,Pt.Suspense=d,Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Pt.act=W,Pt.cloneElement=function(B,te,Le){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var re=E({},B.props),_e=B.key,Ee=B.ref,Re=B._owner;if(te!=null){if(te.ref!==void 0&&(Ee=te.ref,Re=T.current),te.key!==void 0&&(_e=""+te.key),B.type&&B.type.defaultProps)var xe=B.type.defaultProps;for(q in te)N.call(te,q)&&!M.hasOwnProperty(q)&&(re[q]=te[q]===void 0&&xe!==void 0?xe[q]:te[q])}var q=arguments.length-2;if(q===1)re.children=Le;else if(1<q){xe=Array(q);for(var j=0;j<q;j++)xe[j]=arguments[j+2];re.children=xe}return{$$typeof:s,type:B.type,key:_e,ref:Ee,props:re,_owner:Re}},Pt.createContext=function(B){return B={$$typeof:c,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:a,_context:B},B.Consumer=B},Pt.createElement=b,Pt.createFactory=function(B){var te=b.bind(null,B);return te.type=B,te},Pt.createRef=function(){return{current:null}},Pt.forwardRef=function(B){return{$$typeof:f,render:B}},Pt.isValidElement=I,Pt.lazy=function(B){return{$$typeof:m,_payload:{_status:-1,_result:B},_init:se}},Pt.memo=function(B,te){return{$$typeof:h,type:B,compare:te===void 0?null:te}},Pt.startTransition=function(B){var te=z.transition;z.transition={};try{B()}finally{z.transition=te}},Pt.unstable_act=W,Pt.useCallback=function(B,te){return O.current.useCallback(B,te)},Pt.useContext=function(B){return O.current.useContext(B)},Pt.useDebugValue=function(){},Pt.useDeferredValue=function(B){return O.current.useDeferredValue(B)},Pt.useEffect=function(B,te){return O.current.useEffect(B,te)},Pt.useId=function(){return O.current.useId()},Pt.useImperativeHandle=function(B,te,Le){return O.current.useImperativeHandle(B,te,Le)},Pt.useInsertionEffect=function(B,te){return O.current.useInsertionEffect(B,te)},Pt.useLayoutEffect=function(B,te){return O.current.useLayoutEffect(B,te)},Pt.useMemo=function(B,te){return O.current.useMemo(B,te)},Pt.useReducer=function(B,te,Le){return O.current.useReducer(B,te,Le)},Pt.useRef=function(B){return O.current.useRef(B)},Pt.useState=function(B){return O.current.useState(B)},Pt.useSyncExternalStore=function(B,te,Le){return O.current.useSyncExternalStore(B,te,Le)},Pt.useTransition=function(){return O.current.useTransition()},Pt.version="18.3.1",Pt}var c0;function mh(){return c0||(c0=1,Sf.exports=Jx()),Sf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function Qx(){if(u0)return pa;u0=1;var s=mh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(f,d,h){var m,g={},_=null,v=null;h!==void 0&&(_=""+h),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(v=d.ref);for(m in d)i.call(d,m)&&!a.hasOwnProperty(m)&&(g[m]=d[m]);if(f&&f.defaultProps)for(m in d=f.defaultProps,d)g[m]===void 0&&(g[m]=d[m]);return{$$typeof:e,type:f,key:_,ref:v,props:g,_owner:o.current}}return pa.Fragment=t,pa.jsx=c,pa.jsxs=c,pa}var f0;function ey(){return f0||(f0=1,yf.exports=Qx()),yf.exports}var Q=ey(),Ft=mh(),Gl={},Mf={exports:{}},Jn={},Ef={exports:{}},wf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function ty(){return d0||(d0=1,(function(s){function e(z,Y){var W=z.length;z.push(Y);e:for(;0<W;){var B=W-1>>>1,te=z[B];if(0<o(te,Y))z[B]=Y,z[W]=te,W=B;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var Y=z[0],W=z.pop();if(W!==Y){z[0]=W;e:for(var B=0,te=z.length,Le=te>>>1;B<Le;){var re=2*(B+1)-1,_e=z[re],Ee=re+1,Re=z[Ee];if(0>o(_e,W))Ee<te&&0>o(Re,_e)?(z[B]=Re,z[Ee]=W,B=Ee):(z[B]=_e,z[re]=W,B=re);else if(Ee<te&&0>o(Re,W))z[B]=Re,z[Ee]=W,B=Ee;else break e}}return Y}function o(z,Y){var W=z.sortIndex-Y.sortIndex;return W!==0?W:z.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;s.unstable_now=function(){return a.now()}}else{var c=Date,f=c.now();s.unstable_now=function(){return c.now()-f}}var d=[],h=[],m=1,g=null,_=3,v=!1,E=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(z){for(var Y=t(h);Y!==null;){if(Y.callback===null)i(h);else if(Y.startTime<=z)i(h),Y.sortIndex=Y.expirationTime,e(d,Y);else break;Y=t(h)}}function P(z){if(w=!1,D(z),!E)if(t(d)!==null)E=!0,se(N);else{var Y=t(h);Y!==null&&O(P,Y.startTime-z)}}function N(z,Y){E=!1,w&&(w=!1,S(b),b=-1),v=!0;var W=_;try{for(D(Y),g=t(d);g!==null&&(!(g.expirationTime>Y)||z&&!H());){var B=g.callback;if(typeof B=="function"){g.callback=null,_=g.priorityLevel;var te=B(g.expirationTime<=Y);Y=s.unstable_now(),typeof te=="function"?g.callback=te:g===t(d)&&i(d),D(Y)}else i(d);g=t(d)}if(g!==null)var Le=!0;else{var re=t(h);re!==null&&O(P,re.startTime-Y),Le=!1}return Le}finally{g=null,_=W,v=!1}}var T=!1,M=null,b=-1,U=5,I=-1;function H(){return!(s.unstable_now()-I<U)}function V(){if(M!==null){var z=s.unstable_now();I=z;var Y=!0;try{Y=M(!0,z)}finally{Y?k():(T=!1,M=null)}}else T=!1}var k;if(typeof A=="function")k=function(){A(V)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,ie=$.port2;$.port1.onmessage=V,k=function(){ie.postMessage(null)}}else k=function(){y(V,0)};function se(z){M=z,T||(T=!0,k())}function O(z,Y){b=y(function(){z(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_continueExecution=function(){E||v||(E=!0,se(N))},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(z){switch(_){case 1:case 2:case 3:var Y=3;break;default:Y=_}var W=_;_=Y;try{return z()}finally{_=W}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(z,Y){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var W=_;_=z;try{return Y()}finally{_=W}},s.unstable_scheduleCallback=function(z,Y,W){var B=s.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?B+W:B):W=B,z){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=W+te,z={id:m++,callback:Y,priorityLevel:z,startTime:W,expirationTime:te,sortIndex:-1},W>B?(z.sortIndex=W,e(h,z),t(d)===null&&z===t(h)&&(w?(S(b),b=-1):w=!0,O(P,W-B))):(z.sortIndex=te,e(d,z),E||v||(E=!0,se(N))),z},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(z){var Y=_;return function(){var W=_;_=Y;try{return z.apply(this,arguments)}finally{_=W}}}})(wf)),wf}var h0;function ny(){return h0||(h0=1,Ef.exports=ty()),Ef.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function iy(){if(p0)return Jn;p0=1;var s=mh(),e=ny();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)i.add(r[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function _(n){return d.call(g,n)?!0:d.call(m,n)?!1:h.test(n)?g[n]=!0:(m[n]=!0,!1)}function v(n,r,l,u){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return u?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,r,l,u){if(r===null||typeof r>"u"||v(n,r,l,u))return!0;if(u)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function w(n,r,l,u,p,x,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=x,this.removeEmptyString=R}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];y[r]=new w(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function A(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(S,A);y[r]=new w(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(S,A);y[r]=new w(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(S,A);y[r]=new w(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,r,l,u){var p=y.hasOwnProperty(r)?y[r]:null;(p!==null?p.type!==0:u||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,l,p,u)&&(l=null),u||p===null?_(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(r=p.attributeName,u=p.attributeNamespace,l===null?n.removeAttribute(r):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,u?n.setAttributeNS(u,r,l):n.setAttribute(r,l))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),T=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),H=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),O=Symbol.for("react.offscreen"),z=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var W=Object.assign,B;function te(n){if(B===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);B=r&&r[1]||""}return`
`+B+n}var Le=!1;function re(n,r){if(!n||Le)return"";Le=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(de){var u=de}Reflect.construct(n,[],r)}else{try{r.call()}catch(de){u=de}n.call(r.prototype)}else{try{throw Error()}catch(de){u=de}n()}}catch(de){if(de&&u&&typeof de.stack=="string"){for(var p=de.stack.split(`
`),x=u.stack.split(`
`),R=p.length-1,G=x.length-1;1<=R&&0<=G&&p[R]!==x[G];)G--;for(;1<=R&&0<=G;R--,G--)if(p[R]!==x[G]){if(R!==1||G!==1)do if(R--,G--,0>G||p[R]!==x[G]){var Z=`
`+p[R].replace(" at new "," at ");return n.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",n.displayName)),Z}while(1<=R&&0<=G);break}}}finally{Le=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?te(n):""}function _e(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=re(n.type,!1),n;case 11:return n=re(n.type.render,!1),n;case 1:return n=re(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case T:return"Portal";case U:return"Profiler";case b:return"StrictMode";case k:return"Suspense";case $:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case I:return(n._context.displayName||"Context")+".Provider";case V:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ie:return r=n.displayName||null,r!==null?r:Ee(n.type)||"Memo";case se:r=n._payload,n=n._init;try{return Ee(n(r))}catch{}}return null}function Re(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(r);case 8:return r===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function q(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function j(n){var r=q(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),u=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,x=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(R){u=""+R,x.call(this,R)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(R){u=""+R},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function we(n){n._valueTracker||(n._valueTracker=j(n))}function De(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),u="";return n&&(u=q(n)?n.checked?"true":"false":n.value),n=u,n!==l?(r.setValue(n),!0):!1}function gt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function mt(n,r){var l=r.checked;return W({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function zt(n,r){var l=r.defaultValue==null?"":r.defaultValue,u=r.checked!=null?r.checked:r.defaultChecked;l=xe(r.value!=null?r.value:l),n._wrapperState={initialChecked:u,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Ve(n,r){r=r.checked,r!=null&&D(n,"checked",r,!1)}function ct(n,r){Ve(n,r);var l=xe(r.value),u=r.type;if(l!=null)u==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Lt(n,r.type,l):r.hasOwnProperty("defaultValue")&&Lt(n,r.type,xe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function tt(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var u=r.type;if(!(u!=="submit"&&u!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Lt(n,r,l){(r!=="number"||gt(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var wt=Array.isArray;function yt(n,r,l,u){if(n=n.options,r){r={};for(var p=0;p<l.length;p++)r["$"+l[p]]=!0;for(l=0;l<n.length;l++)p=r.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&u&&(n[l].defaultSelected=!0)}else{for(l=""+xe(l),r=null,p=0;p<n.length;p++){if(n[p].value===l){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function Ht(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return W({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function on(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(wt(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:xe(l)}}function J(n,r){var l=xe(r.value),u=xe(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),u!=null&&(n.defaultValue=""+u)}function hn(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function Vt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function rt(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?Vt(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var he,ye=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,u,p){MSApp.execUnsafeLocalFunction(function(){return n(r,l,u,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(he=he||document.createElement("div"),he.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=he.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function je(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Xe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(Xe).forEach(function(n){F.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Xe[r]=Xe[n]})});function C(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Xe.hasOwnProperty(n)&&Xe[n]?(""+r).trim():r+"px"}function ne(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var u=l.indexOf("--")===0,p=C(l,r[l],u);l==="float"&&(l="cssFloat"),u?n.setProperty(l,p):n[l]=p}}var Se=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,r){if(r){if(Se[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Ie(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ae=null;function me(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ve=null,Ue=null,qe=null;function X(n){if(n=Qo(n)){if(typeof ve!="function")throw Error(t(280));var r=n.stateNode;r&&(r=il(r),ve(n.stateNode,n.type,r))}}function pe(n){Ue?qe?qe.push(n):qe=[n]:Ue=n}function Te(){if(Ue){var n=Ue,r=qe;if(qe=Ue=null,X(n),r)for(n=0;n<r.length;n++)X(r[n])}}function Ne(n,r){return n(r)}function Be(){}var ze=!1;function dt(n,r,l){if(ze)return n(r,l);ze=!0;try{return Ne(n,r,l)}finally{ze=!1,(Ue!==null||qe!==null)&&(Be(),Te())}}function Me(n,r){var l=n.stateNode;if(l===null)return null;var u=il(l);if(u===null)return null;l=u[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Mt=!1;if(f)try{var Ze={};Object.defineProperty(Ze,"passive",{get:function(){Mt=!0}}),window.addEventListener("test",Ze,Ze),window.removeEventListener("test",Ze,Ze)}catch{Mt=!1}function He(n,r,l,u,p,x,R,G,Z){var de=Array.prototype.slice.call(arguments,3);try{r.apply(l,de)}catch(Ce){this.onError(Ce)}}var St=!1,Jt=null,Ln=!1,Ns=null,Io={onError:function(n){St=!0,Jt=n}};function Vc(n,r,l,u,p,x,R,G,Z){St=!1,Jt=null,He.apply(Io,arguments)}function ka(n,r,l,u,p,x,R,G,Z){if(Vc.apply(this,arguments),St){if(St){var de=Jt;St=!1,Jt=null}else throw Error(t(198));Ln||(Ln=!0,Ns=de)}}function ki(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Bi(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Is(n){if(ki(n)!==n)throw Error(t(188))}function Ba(n){var r=n.alternate;if(!r){if(r=ki(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,u=r;;){var p=l.return;if(p===null)break;var x=p.alternate;if(x===null){if(u=p.return,u!==null){l=u;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===l)return Is(p),n;if(x===u)return Is(p),r;x=x.sibling}throw Error(t(188))}if(l.return!==u.return)l=p,u=x;else{for(var R=!1,G=p.child;G;){if(G===l){R=!0,l=p,u=x;break}if(G===u){R=!0,u=p,l=x;break}G=G.sibling}if(!R){for(G=x.child;G;){if(G===l){R=!0,l=x,u=p;break}if(G===u){R=!0,u=x,l=p;break}G=G.sibling}if(!R)throw Error(t(189))}}if(l.alternate!==u)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function Do(n){return n=Ba(n),n!==null?es(n):null}function es(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=es(n);if(r!==null)return r;n=n.sibling}return null}var Uo=e.unstable_scheduleCallback,Fo=e.unstable_cancelCallback,ts=e.unstable_shouldYield,Wc=e.unstable_requestPaint,nn=e.unstable_now,za=e.unstable_getCurrentPriorityLevel,Oo=e.unstable_ImmediatePriority,Ha=e.unstable_UserBlockingPriority,Ds=e.unstable_NormalPriority,Ga=e.unstable_LowPriority,L=e.unstable_IdlePriority,K=null,ue=null;function le(n){if(ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(K,n,void 0,(n.current.flags&128)===128)}catch{}}var ae=Math.clz32?Math.clz32:ke,Oe=Math.log,Je=Math.LN2;function ke(n){return n>>>=0,n===0?32:31-(Oe(n)/Je|0)|0}var Ge=64,at=4194304;function ft(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function At(n,r){var l=n.pendingLanes;if(l===0)return 0;var u=0,p=n.suspendedLanes,x=n.pingedLanes,R=l&268435455;if(R!==0){var G=R&~p;G!==0?u=ft(G):(x&=R,x!==0&&(u=ft(x)))}else R=l&~p,R!==0?u=ft(R):x!==0&&(u=ft(x));if(u===0)return 0;if(r!==0&&r!==u&&(r&p)===0&&(p=u&-u,x=r&-r,p>=x||p===16&&(x&4194240)!==0))return r;if((u&4)!==0&&(u|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=u;0<r;)l=31-ae(r),p=1<<l,u|=n[l],r&=~p;return u}function nt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,r){for(var l=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var R=31-ae(x),G=1<<R,Z=p[R];Z===-1?((G&l)===0||(G&u)!==0)&&(p[R]=nt(G,r)):Z<=r&&(n.expiredLanes|=G),x&=~G}}function Kt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Wt(){var n=Ge;return Ge<<=1,(Ge&4194240)===0&&(Ge=64),n}function Gt(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function cn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-ae(r),n[r]=l}function Qe(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<l;){var p=31-ae(l),x=1<<p;r[p]=0,u[p]=-1,n[p]=-1,l&=~x}}function _n(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var u=31-ae(l),p=1<<u;p&r|n[u]&r&&(n[u]|=r),l&=~p}}var st=0;function zi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,wr,Si,Hi,Nt,un=!1,Nn=[],Ut=null,qt=null,yn=null,Tr=new Map,ko=new Map,Ar=[],v_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xh(n,r){switch(n){case"focusin":case"focusout":Ut=null;break;case"dragenter":case"dragleave":qt=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":Tr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(r.pointerId)}}function Bo(n,r,l,u,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:r,domEventName:l,eventSystemFlags:u,nativeEvent:x,targetContainers:[p]},r!==null&&(r=Qo(r),r!==null&&wr(r)),n):(n.eventSystemFlags|=u,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function __(n,r,l,u,p){switch(r){case"focusin":return Ut=Bo(Ut,n,r,l,u,p),!0;case"dragenter":return qt=Bo(qt,n,r,l,u,p),!0;case"mouseover":return yn=Bo(yn,n,r,l,u,p),!0;case"pointerover":var x=p.pointerId;return Tr.set(x,Bo(Tr.get(x)||null,n,r,l,u,p)),!0;case"gotpointercapture":return x=p.pointerId,ko.set(x,Bo(ko.get(x)||null,n,r,l,u,p)),!0}return!1}function qh(n){var r=ns(n.target);if(r!==null){var l=ki(r);if(l!==null){if(r=l.tag,r===13){if(r=Bi(l),r!==null){n.blockedOn=r,Nt(n.priority,function(){Si(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Va(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=qc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var u=new l.constructor(l.type,l);Ae=u,l.target.dispatchEvent(u),Ae=null}else return r=Qo(l),r!==null&&wr(r),n.blockedOn=l,!1;r.shift()}return!0}function Yh(n,r,l){Va(n)&&l.delete(r)}function x_(){un=!1,Ut!==null&&Va(Ut)&&(Ut=null),qt!==null&&Va(qt)&&(qt=null),yn!==null&&Va(yn)&&(yn=null),Tr.forEach(Yh),ko.forEach(Yh)}function zo(n,r){n.blockedOn===r&&(n.blockedOn=null,un||(un=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,x_)))}function Ho(n){function r(p){return zo(p,n)}if(0<Nn.length){zo(Nn[0],n);for(var l=1;l<Nn.length;l++){var u=Nn[l];u.blockedOn===n&&(u.blockedOn=null)}}for(Ut!==null&&zo(Ut,n),qt!==null&&zo(qt,n),yn!==null&&zo(yn,n),Tr.forEach(r),ko.forEach(r),l=0;l<Ar.length;l++)u=Ar[l],u.blockedOn===n&&(u.blockedOn=null);for(;0<Ar.length&&(l=Ar[0],l.blockedOn===null);)qh(l),l.blockedOn===null&&Ar.shift()}var Us=P.ReactCurrentBatchConfig,Wa=!0;function y_(n,r,l,u){var p=st,x=Us.transition;Us.transition=null;try{st=1,Xc(n,r,l,u)}finally{st=p,Us.transition=x}}function S_(n,r,l,u){var p=st,x=Us.transition;Us.transition=null;try{st=4,Xc(n,r,l,u)}finally{st=p,Us.transition=x}}function Xc(n,r,l,u){if(Wa){var p=qc(n,r,l,u);if(p===null)cu(n,r,u,Xa,l),Xh(n,u);else if(__(p,n,r,l,u))u.stopPropagation();else if(Xh(n,u),r&4&&-1<v_.indexOf(n)){for(;p!==null;){var x=Qo(p);if(x!==null&&xn(x),x=qc(n,r,l,u),x===null&&cu(n,r,u,Xa,l),x===p)break;p=x}p!==null&&u.stopPropagation()}else cu(n,r,u,null,l)}}var Xa=null;function qc(n,r,l,u){if(Xa=null,n=me(u),n=ns(n),n!==null)if(r=ki(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Bi(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Xa=n,null}function $h(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(za()){case Oo:return 1;case Ha:return 4;case Ds:case Ga:return 16;case L:return 536870912;default:return 16}default:return 16}}var br=null,Yc=null,qa=null;function jh(){if(qa)return qa;var n,r=Yc,l=r.length,u,p="value"in br?br.value:br.textContent,x=p.length;for(n=0;n<l&&r[n]===p[n];n++);var R=l-n;for(u=1;u<=R&&r[l-u]===p[x-u];u++);return qa=p.slice(n,1<u?1-u:void 0)}function Ya(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function $a(){return!0}function Kh(){return!1}function ti(n){function r(l,u,p,x,R){this._reactName=l,this._targetInst=p,this.type=u,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(l=n[G],this[G]=l?l(x):x[G]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?$a:Kh,this.isPropagationStopped=Kh,this}return W(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=$a)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=$a)},persist:function(){},isPersistent:$a}),r}var Fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$c=ti(Fs),Go=W({},Fs,{view:0,detail:0}),M_=ti(Go),jc,Kc,Vo,ja=W({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Vo&&(Vo&&n.type==="mousemove"?(jc=n.screenX-Vo.screenX,Kc=n.screenY-Vo.screenY):Kc=jc=0,Vo=n),jc)},movementY:function(n){return"movementY"in n?n.movementY:Kc}}),Zh=ti(ja),E_=W({},ja,{dataTransfer:0}),w_=ti(E_),T_=W({},Go,{relatedTarget:0}),Zc=ti(T_),A_=W({},Fs,{animationName:0,elapsedTime:0,pseudoElement:0}),b_=ti(A_),R_=W({},Fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),C_=ti(R_),P_=W({},Fs,{data:0}),Jh=ti(P_),L_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},N_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},I_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function D_(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=I_[n])?!!r[n]:!1}function Jc(){return D_}var U_=W({},Go,{key:function(n){if(n.key){var r=L_[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Ya(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?N_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(n){return n.type==="keypress"?Ya(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ya(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),F_=ti(U_),O_=W({},ja,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qh=ti(O_),k_=W({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),B_=ti(k_),z_=W({},Fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),H_=ti(z_),G_=W({},ja,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),V_=ti(G_),W_=[9,13,27,32],Qc=f&&"CompositionEvent"in window,Wo=null;f&&"documentMode"in document&&(Wo=document.documentMode);var X_=f&&"TextEvent"in window&&!Wo,ep=f&&(!Qc||Wo&&8<Wo&&11>=Wo),tp=" ",np=!1;function ip(n,r){switch(n){case"keyup":return W_.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Os=!1;function q_(n,r){switch(n){case"compositionend":return rp(r);case"keypress":return r.which!==32?null:(np=!0,tp);case"textInput":return n=r.data,n===tp&&np?null:n;default:return null}}function Y_(n,r){if(Os)return n==="compositionend"||!Qc&&ip(n,r)?(n=jh(),qa=Yc=br=null,Os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return ep&&r.locale!=="ko"?null:r.data;default:return null}}var $_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!$_[n.type]:r==="textarea"}function op(n,r,l,u){pe(u),r=el(r,"onChange"),0<r.length&&(l=new $c("onChange","change",null,l,u),n.push({event:l,listeners:r}))}var Xo=null,qo=null;function j_(n){wp(n,0)}function Ka(n){var r=Gs(n);if(De(r))return n}function K_(n,r){if(n==="change")return r}var ap=!1;if(f){var eu;if(f){var tu="oninput"in document;if(!tu){var lp=document.createElement("div");lp.setAttribute("oninput","return;"),tu=typeof lp.oninput=="function"}eu=tu}else eu=!1;ap=eu&&(!document.documentMode||9<document.documentMode)}function cp(){Xo&&(Xo.detachEvent("onpropertychange",up),qo=Xo=null)}function up(n){if(n.propertyName==="value"&&Ka(qo)){var r=[];op(r,qo,n,me(n)),dt(j_,r)}}function Z_(n,r,l){n==="focusin"?(cp(),Xo=r,qo=l,Xo.attachEvent("onpropertychange",up)):n==="focusout"&&cp()}function J_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ka(qo)}function Q_(n,r){if(n==="click")return Ka(r)}function ex(n,r){if(n==="input"||n==="change")return Ka(r)}function tx(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Mi=typeof Object.is=="function"?Object.is:tx;function Yo(n,r){if(Mi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),u=Object.keys(r);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var p=l[u];if(!d.call(r,p)||!Mi(n[p],r[p]))return!1}return!0}function fp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function dp(n,r){var l=fp(n);n=0;for(var u;l;){if(l.nodeType===3){if(u=n+l.textContent.length,n<=r&&u>=r)return{node:l,offset:r-n};n=u}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=fp(l)}}function hp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?hp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function pp(){for(var n=window,r=gt();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=gt(n.document)}return r}function nu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function nx(n){var r=pp(),l=n.focusedElem,u=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&hp(l.ownerDocument.documentElement,l)){if(u!==null&&nu(l)){if(r=u.start,n=u.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=l.textContent.length,x=Math.min(u.start,p);u=u.end===void 0?x:Math.min(u.end,p),!n.extend&&x>u&&(p=u,u=x,x=p),p=dp(l,x);var R=dp(l,u);p&&R&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),x>u?(n.addRange(r),n.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ix=f&&"documentMode"in document&&11>=document.documentMode,ks=null,iu=null,$o=null,ru=!1;function mp(n,r,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;ru||ks==null||ks!==gt(u)||(u=ks,"selectionStart"in u&&nu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),$o&&Yo($o,u)||($o=u,u=el(iu,"onSelect"),0<u.length&&(r=new $c("onSelect","select",null,r,l),n.push({event:r,listeners:u}),r.target=ks)))}function Za(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Bs={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionend:Za("Transition","TransitionEnd")},su={},gp={};f&&(gp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function Ja(n){if(su[n])return su[n];if(!Bs[n])return n;var r=Bs[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in gp)return su[n]=r[l];return n}var vp=Ja("animationend"),_p=Ja("animationiteration"),xp=Ja("animationstart"),yp=Ja("transitionend"),Sp=new Map,Mp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rr(n,r){Sp.set(n,r),a(r,[n])}for(var ou=0;ou<Mp.length;ou++){var au=Mp[ou],rx=au.toLowerCase(),sx=au[0].toUpperCase()+au.slice(1);Rr(rx,"on"+sx)}Rr(vp,"onAnimationEnd"),Rr(_p,"onAnimationIteration"),Rr(xp,"onAnimationStart"),Rr("dblclick","onDoubleClick"),Rr("focusin","onFocus"),Rr("focusout","onBlur"),Rr(yp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ox=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function Ep(n,r,l){var u=n.type||"unknown-event";n.currentTarget=l,ka(u,r,void 0,n),n.currentTarget=null}function wp(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var u=n[l],p=u.event;u=u.listeners;e:{var x=void 0;if(r)for(var R=u.length-1;0<=R;R--){var G=u[R],Z=G.instance,de=G.currentTarget;if(G=G.listener,Z!==x&&p.isPropagationStopped())break e;Ep(p,G,de),x=Z}else for(R=0;R<u.length;R++){if(G=u[R],Z=G.instance,de=G.currentTarget,G=G.listener,Z!==x&&p.isPropagationStopped())break e;Ep(p,G,de),x=Z}}}if(Ln)throw n=Ns,Ln=!1,Ns=null,n}function Qt(n,r){var l=r[mu];l===void 0&&(l=r[mu]=new Set);var u=n+"__bubble";l.has(u)||(Tp(r,n,2,!1),l.add(u))}function lu(n,r,l){var u=0;r&&(u|=4),Tp(l,n,u,r)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function Ko(n){if(!n[Qa]){n[Qa]=!0,i.forEach(function(l){l!=="selectionchange"&&(ox.has(l)||lu(l,!1,n),lu(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Qa]||(r[Qa]=!0,lu("selectionchange",!1,r))}}function Tp(n,r,l,u){switch($h(r)){case 1:var p=y_;break;case 4:p=S_;break;default:p=Xc}l=p.bind(null,r,l,n),p=void 0,!Mt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(r,l,{capture:!0,passive:p}):n.addEventListener(r,l,!0):p!==void 0?n.addEventListener(r,l,{passive:p}):n.addEventListener(r,l,!1)}function cu(n,r,l,u,p){var x=u;if((r&1)===0&&(r&2)===0&&u!==null)e:for(;;){if(u===null)return;var R=u.tag;if(R===3||R===4){var G=u.stateNode.containerInfo;if(G===p||G.nodeType===8&&G.parentNode===p)break;if(R===4)for(R=u.return;R!==null;){var Z=R.tag;if((Z===3||Z===4)&&(Z=R.stateNode.containerInfo,Z===p||Z.nodeType===8&&Z.parentNode===p))return;R=R.return}for(;G!==null;){if(R=ns(G),R===null)return;if(Z=R.tag,Z===5||Z===6){u=x=R;continue e}G=G.parentNode}}u=u.return}dt(function(){var de=x,Ce=me(l),Pe=[];e:{var be=Sp.get(n);if(be!==void 0){var Ye=$c,et=n;switch(n){case"keypress":if(Ya(l)===0)break e;case"keydown":case"keyup":Ye=F_;break;case"focusin":et="focus",Ye=Zc;break;case"focusout":et="blur",Ye=Zc;break;case"beforeblur":case"afterblur":Ye=Zc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ye=Zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ye=w_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ye=B_;break;case vp:case _p:case xp:Ye=b_;break;case yp:Ye=H_;break;case"scroll":Ye=M_;break;case"wheel":Ye=V_;break;case"copy":case"cut":case"paste":Ye=C_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ye=Qh}var it=(r&4)!==0,pn=!it&&n==="scroll",ce=it?be!==null?be+"Capture":null:be;it=[];for(var ee=de,fe;ee!==null;){fe=ee;var Fe=fe.stateNode;if(fe.tag===5&&Fe!==null&&(fe=Fe,ce!==null&&(Fe=Me(ee,ce),Fe!=null&&it.push(Zo(ee,Fe,fe)))),pn)break;ee=ee.return}0<it.length&&(be=new Ye(be,et,null,l,Ce),Pe.push({event:be,listeners:it}))}}if((r&7)===0){e:{if(be=n==="mouseover"||n==="pointerover",Ye=n==="mouseout"||n==="pointerout",be&&l!==Ae&&(et=l.relatedTarget||l.fromElement)&&(ns(et)||et[ir]))break e;if((Ye||be)&&(be=Ce.window===Ce?Ce:(be=Ce.ownerDocument)?be.defaultView||be.parentWindow:window,Ye?(et=l.relatedTarget||l.toElement,Ye=de,et=et?ns(et):null,et!==null&&(pn=ki(et),et!==pn||et.tag!==5&&et.tag!==6)&&(et=null)):(Ye=null,et=de),Ye!==et)){if(it=Zh,Fe="onMouseLeave",ce="onMouseEnter",ee="mouse",(n==="pointerout"||n==="pointerover")&&(it=Qh,Fe="onPointerLeave",ce="onPointerEnter",ee="pointer"),pn=Ye==null?be:Gs(Ye),fe=et==null?be:Gs(et),be=new it(Fe,ee+"leave",Ye,l,Ce),be.target=pn,be.relatedTarget=fe,Fe=null,ns(Ce)===de&&(it=new it(ce,ee+"enter",et,l,Ce),it.target=fe,it.relatedTarget=pn,Fe=it),pn=Fe,Ye&&et)t:{for(it=Ye,ce=et,ee=0,fe=it;fe;fe=zs(fe))ee++;for(fe=0,Fe=ce;Fe;Fe=zs(Fe))fe++;for(;0<ee-fe;)it=zs(it),ee--;for(;0<fe-ee;)ce=zs(ce),fe--;for(;ee--;){if(it===ce||ce!==null&&it===ce.alternate)break t;it=zs(it),ce=zs(ce)}it=null}else it=null;Ye!==null&&Ap(Pe,be,Ye,it,!1),et!==null&&pn!==null&&Ap(Pe,pn,et,it,!0)}}e:{if(be=de?Gs(de):window,Ye=be.nodeName&&be.nodeName.toLowerCase(),Ye==="select"||Ye==="input"&&be.type==="file")var ot=K_;else if(sp(be))if(ap)ot=ex;else{ot=J_;var ht=Z_}else(Ye=be.nodeName)&&Ye.toLowerCase()==="input"&&(be.type==="checkbox"||be.type==="radio")&&(ot=Q_);if(ot&&(ot=ot(n,de))){op(Pe,ot,l,Ce);break e}ht&&ht(n,be,de),n==="focusout"&&(ht=be._wrapperState)&&ht.controlled&&be.type==="number"&&Lt(be,"number",be.value)}switch(ht=de?Gs(de):window,n){case"focusin":(sp(ht)||ht.contentEditable==="true")&&(ks=ht,iu=de,$o=null);break;case"focusout":$o=iu=ks=null;break;case"mousedown":ru=!0;break;case"contextmenu":case"mouseup":case"dragend":ru=!1,mp(Pe,l,Ce);break;case"selectionchange":if(ix)break;case"keydown":case"keyup":mp(Pe,l,Ce)}var pt;if(Qc)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else Os?ip(n,l)&&(vt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(vt="onCompositionStart");vt&&(ep&&l.locale!=="ko"&&(Os||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&Os&&(pt=jh()):(br=Ce,Yc="value"in br?br.value:br.textContent,Os=!0)),ht=el(de,vt),0<ht.length&&(vt=new Jh(vt,n,null,l,Ce),Pe.push({event:vt,listeners:ht}),pt?vt.data=pt:(pt=rp(l),pt!==null&&(vt.data=pt)))),(pt=X_?q_(n,l):Y_(n,l))&&(de=el(de,"onBeforeInput"),0<de.length&&(Ce=new Jh("onBeforeInput","beforeinput",null,l,Ce),Pe.push({event:Ce,listeners:de}),Ce.data=pt))}wp(Pe,r)})}function Zo(n,r,l){return{instance:n,listener:r,currentTarget:l}}function el(n,r){for(var l=r+"Capture",u=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=Me(n,l),x!=null&&u.unshift(Zo(n,x,p)),x=Me(n,r),x!=null&&u.push(Zo(n,x,p))),n=n.return}return u}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ap(n,r,l,u,p){for(var x=r._reactName,R=[];l!==null&&l!==u;){var G=l,Z=G.alternate,de=G.stateNode;if(Z!==null&&Z===u)break;G.tag===5&&de!==null&&(G=de,p?(Z=Me(l,x),Z!=null&&R.unshift(Zo(l,Z,G))):p||(Z=Me(l,x),Z!=null&&R.push(Zo(l,Z,G)))),l=l.return}R.length!==0&&n.push({event:r,listeners:R})}var ax=/\r\n?/g,lx=/\u0000|\uFFFD/g;function bp(n){return(typeof n=="string"?n:""+n).replace(ax,`
`).replace(lx,"")}function tl(n,r,l){if(r=bp(r),bp(n)!==r&&l)throw Error(t(425))}function nl(){}var uu=null,fu=null;function du(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,cx=typeof clearTimeout=="function"?clearTimeout:void 0,Rp=typeof Promise=="function"?Promise:void 0,ux=typeof queueMicrotask=="function"?queueMicrotask:typeof Rp<"u"?function(n){return Rp.resolve(null).then(n).catch(fx)}:hu;function fx(n){setTimeout(function(){throw n})}function pu(n,r){var l=r,u=0;do{var p=l.nextSibling;if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(u===0){n.removeChild(p),Ho(r);return}u--}else l!=="$"&&l!=="$?"&&l!=="$!"||u++;l=p}while(l);Ho(r)}function Cr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Cp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Hs=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Hs,Jo="__reactProps$"+Hs,ir="__reactContainer$"+Hs,mu="__reactEvents$"+Hs,dx="__reactListeners$"+Hs,hx="__reactHandles$"+Hs;function ns(n){var r=n[Gi];if(r)return r;for(var l=n.parentNode;l;){if(r=l[ir]||l[Gi]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Cp(n);n!==null;){if(l=n[Gi])return l;n=Cp(n)}return r}n=l,l=n.parentNode}return null}function Qo(n){return n=n[Gi]||n[ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function il(n){return n[Jo]||null}var gu=[],Vs=-1;function Pr(n){return{current:n}}function en(n){0>Vs||(n.current=gu[Vs],gu[Vs]=null,Vs--)}function Zt(n,r){Vs++,gu[Vs]=n.current,n.current=r}var Lr={},In=Pr(Lr),Yn=Pr(!1),is=Lr;function Ws(n,r){var l=n.type.contextTypes;if(!l)return Lr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===r)return u.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in l)p[x]=r[x];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function $n(n){return n=n.childContextTypes,n!=null}function rl(){en(Yn),en(In)}function Pp(n,r,l){if(In.current!==Lr)throw Error(t(168));Zt(In,r),Zt(Yn,l)}function Lp(n,r,l){var u=n.stateNode;if(r=r.childContextTypes,typeof u.getChildContext!="function")return l;u=u.getChildContext();for(var p in u)if(!(p in r))throw Error(t(108,Re(n)||"Unknown",p));return W({},l,u)}function sl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Lr,is=In.current,Zt(In,n),Zt(Yn,Yn.current),!0}function Np(n,r,l){var u=n.stateNode;if(!u)throw Error(t(169));l?(n=Lp(n,r,is),u.__reactInternalMemoizedMergedChildContext=n,en(Yn),en(In),Zt(In,n)):en(Yn),Zt(Yn,l)}var rr=null,ol=!1,vu=!1;function Ip(n){rr===null?rr=[n]:rr.push(n)}function px(n){ol=!0,Ip(n)}function Nr(){if(!vu&&rr!==null){vu=!0;var n=0,r=st;try{var l=rr;for(st=1;n<l.length;n++){var u=l[n];do u=u(!0);while(u!==null)}rr=null,ol=!1}catch(p){throw rr!==null&&(rr=rr.slice(n+1)),Uo(Oo,Nr),p}finally{st=r,vu=!1}}return null}var Xs=[],qs=0,al=null,ll=0,ui=[],fi=0,rs=null,sr=1,or="";function ss(n,r){Xs[qs++]=ll,Xs[qs++]=al,al=n,ll=r}function Dp(n,r,l){ui[fi++]=sr,ui[fi++]=or,ui[fi++]=rs,rs=n;var u=sr;n=or;var p=32-ae(u)-1;u&=~(1<<p),l+=1;var x=32-ae(r)+p;if(30<x){var R=p-p%5;x=(u&(1<<R)-1).toString(32),u>>=R,p-=R,sr=1<<32-ae(r)+p|l<<p|u,or=x+n}else sr=1<<x|l<<p|u,or=n}function _u(n){n.return!==null&&(ss(n,1),Dp(n,1,0))}function xu(n){for(;n===al;)al=Xs[--qs],Xs[qs]=null,ll=Xs[--qs],Xs[qs]=null;for(;n===rs;)rs=ui[--fi],ui[fi]=null,or=ui[--fi],ui[fi]=null,sr=ui[--fi],ui[fi]=null}var ni=null,ii=null,rn=!1,Ei=null;function Up(n,r){var l=mi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function Fp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ni=n,ii=Cr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ni=n,ii=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=rs!==null?{id:sr,overflow:or}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=mi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ni=n,ii=null,!0):!1;default:return!1}}function yu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Su(n){if(rn){var r=ii;if(r){var l=r;if(!Fp(n,r)){if(yu(n))throw Error(t(418));r=Cr(l.nextSibling);var u=ni;r&&Fp(n,r)?Up(u,l):(n.flags=n.flags&-4097|2,rn=!1,ni=n)}}else{if(yu(n))throw Error(t(418));n.flags=n.flags&-4097|2,rn=!1,ni=n}}}function Op(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ni=n}function cl(n){if(n!==ni)return!1;if(!rn)return Op(n),rn=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!du(n.type,n.memoizedProps)),r&&(r=ii)){if(yu(n))throw kp(),Error(t(418));for(;r;)Up(n,r),r=Cr(r.nextSibling)}if(Op(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){ii=Cr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}ii=null}}else ii=ni?Cr(n.stateNode.nextSibling):null;return!0}function kp(){for(var n=ii;n;)n=Cr(n.nextSibling)}function Ys(){ii=ni=null,rn=!1}function Mu(n){Ei===null?Ei=[n]:Ei.push(n)}var mx=P.ReactCurrentBatchConfig;function ea(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var u=l.stateNode}if(!u)throw Error(t(147,n));var p=u,x=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(R){var G=p.refs;R===null?delete G[x]:G[x]=R},r._stringRef=x,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function ul(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Bp(n){var r=n._init;return r(n._payload)}function zp(n){function r(ce,ee){if(n){var fe=ce.deletions;fe===null?(ce.deletions=[ee],ce.flags|=16):fe.push(ee)}}function l(ce,ee){if(!n)return null;for(;ee!==null;)r(ce,ee),ee=ee.sibling;return null}function u(ce,ee){for(ce=new Map;ee!==null;)ee.key!==null?ce.set(ee.key,ee):ce.set(ee.index,ee),ee=ee.sibling;return ce}function p(ce,ee){return ce=zr(ce,ee),ce.index=0,ce.sibling=null,ce}function x(ce,ee,fe){return ce.index=fe,n?(fe=ce.alternate,fe!==null?(fe=fe.index,fe<ee?(ce.flags|=2,ee):fe):(ce.flags|=2,ee)):(ce.flags|=1048576,ee)}function R(ce){return n&&ce.alternate===null&&(ce.flags|=2),ce}function G(ce,ee,fe,Fe){return ee===null||ee.tag!==6?(ee=pf(fe,ce.mode,Fe),ee.return=ce,ee):(ee=p(ee,fe),ee.return=ce,ee)}function Z(ce,ee,fe,Fe){var ot=fe.type;return ot===M?Ce(ce,ee,fe.props.children,Fe,fe.key):ee!==null&&(ee.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===se&&Bp(ot)===ee.type)?(Fe=p(ee,fe.props),Fe.ref=ea(ce,ee,fe),Fe.return=ce,Fe):(Fe=Dl(fe.type,fe.key,fe.props,null,ce.mode,Fe),Fe.ref=ea(ce,ee,fe),Fe.return=ce,Fe)}function de(ce,ee,fe,Fe){return ee===null||ee.tag!==4||ee.stateNode.containerInfo!==fe.containerInfo||ee.stateNode.implementation!==fe.implementation?(ee=mf(fe,ce.mode,Fe),ee.return=ce,ee):(ee=p(ee,fe.children||[]),ee.return=ce,ee)}function Ce(ce,ee,fe,Fe,ot){return ee===null||ee.tag!==7?(ee=hs(fe,ce.mode,Fe,ot),ee.return=ce,ee):(ee=p(ee,fe),ee.return=ce,ee)}function Pe(ce,ee,fe){if(typeof ee=="string"&&ee!==""||typeof ee=="number")return ee=pf(""+ee,ce.mode,fe),ee.return=ce,ee;if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:return fe=Dl(ee.type,ee.key,ee.props,null,ce.mode,fe),fe.ref=ea(ce,null,ee),fe.return=ce,fe;case T:return ee=mf(ee,ce.mode,fe),ee.return=ce,ee;case se:var Fe=ee._init;return Pe(ce,Fe(ee._payload),fe)}if(wt(ee)||Y(ee))return ee=hs(ee,ce.mode,fe,null),ee.return=ce,ee;ul(ce,ee)}return null}function be(ce,ee,fe,Fe){var ot=ee!==null?ee.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return ot!==null?null:G(ce,ee,""+fe,Fe);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:return fe.key===ot?Z(ce,ee,fe,Fe):null;case T:return fe.key===ot?de(ce,ee,fe,Fe):null;case se:return ot=fe._init,be(ce,ee,ot(fe._payload),Fe)}if(wt(fe)||Y(fe))return ot!==null?null:Ce(ce,ee,fe,Fe,null);ul(ce,fe)}return null}function Ye(ce,ee,fe,Fe,ot){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ce=ce.get(fe)||null,G(ee,ce,""+Fe,ot);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case N:return ce=ce.get(Fe.key===null?fe:Fe.key)||null,Z(ee,ce,Fe,ot);case T:return ce=ce.get(Fe.key===null?fe:Fe.key)||null,de(ee,ce,Fe,ot);case se:var ht=Fe._init;return Ye(ce,ee,fe,ht(Fe._payload),ot)}if(wt(Fe)||Y(Fe))return ce=ce.get(fe)||null,Ce(ee,ce,Fe,ot,null);ul(ee,Fe)}return null}function et(ce,ee,fe,Fe){for(var ot=null,ht=null,pt=ee,vt=ee=0,bn=null;pt!==null&&vt<fe.length;vt++){pt.index>vt?(bn=pt,pt=null):bn=pt.sibling;var kt=be(ce,pt,fe[vt],Fe);if(kt===null){pt===null&&(pt=bn);break}n&&pt&&kt.alternate===null&&r(ce,pt),ee=x(kt,ee,vt),ht===null?ot=kt:ht.sibling=kt,ht=kt,pt=bn}if(vt===fe.length)return l(ce,pt),rn&&ss(ce,vt),ot;if(pt===null){for(;vt<fe.length;vt++)pt=Pe(ce,fe[vt],Fe),pt!==null&&(ee=x(pt,ee,vt),ht===null?ot=pt:ht.sibling=pt,ht=pt);return rn&&ss(ce,vt),ot}for(pt=u(ce,pt);vt<fe.length;vt++)bn=Ye(pt,ce,vt,fe[vt],Fe),bn!==null&&(n&&bn.alternate!==null&&pt.delete(bn.key===null?vt:bn.key),ee=x(bn,ee,vt),ht===null?ot=bn:ht.sibling=bn,ht=bn);return n&&pt.forEach(function(Hr){return r(ce,Hr)}),rn&&ss(ce,vt),ot}function it(ce,ee,fe,Fe){var ot=Y(fe);if(typeof ot!="function")throw Error(t(150));if(fe=ot.call(fe),fe==null)throw Error(t(151));for(var ht=ot=null,pt=ee,vt=ee=0,bn=null,kt=fe.next();pt!==null&&!kt.done;vt++,kt=fe.next()){pt.index>vt?(bn=pt,pt=null):bn=pt.sibling;var Hr=be(ce,pt,kt.value,Fe);if(Hr===null){pt===null&&(pt=bn);break}n&&pt&&Hr.alternate===null&&r(ce,pt),ee=x(Hr,ee,vt),ht===null?ot=Hr:ht.sibling=Hr,ht=Hr,pt=bn}if(kt.done)return l(ce,pt),rn&&ss(ce,vt),ot;if(pt===null){for(;!kt.done;vt++,kt=fe.next())kt=Pe(ce,kt.value,Fe),kt!==null&&(ee=x(kt,ee,vt),ht===null?ot=kt:ht.sibling=kt,ht=kt);return rn&&ss(ce,vt),ot}for(pt=u(ce,pt);!kt.done;vt++,kt=fe.next())kt=Ye(pt,ce,vt,kt.value,Fe),kt!==null&&(n&&kt.alternate!==null&&pt.delete(kt.key===null?vt:kt.key),ee=x(kt,ee,vt),ht===null?ot=kt:ht.sibling=kt,ht=kt);return n&&pt.forEach(function($x){return r(ce,$x)}),rn&&ss(ce,vt),ot}function pn(ce,ee,fe,Fe){if(typeof fe=="object"&&fe!==null&&fe.type===M&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:e:{for(var ot=fe.key,ht=ee;ht!==null;){if(ht.key===ot){if(ot=fe.type,ot===M){if(ht.tag===7){l(ce,ht.sibling),ee=p(ht,fe.props.children),ee.return=ce,ce=ee;break e}}else if(ht.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===se&&Bp(ot)===ht.type){l(ce,ht.sibling),ee=p(ht,fe.props),ee.ref=ea(ce,ht,fe),ee.return=ce,ce=ee;break e}l(ce,ht);break}else r(ce,ht);ht=ht.sibling}fe.type===M?(ee=hs(fe.props.children,ce.mode,Fe,fe.key),ee.return=ce,ce=ee):(Fe=Dl(fe.type,fe.key,fe.props,null,ce.mode,Fe),Fe.ref=ea(ce,ee,fe),Fe.return=ce,ce=Fe)}return R(ce);case T:e:{for(ht=fe.key;ee!==null;){if(ee.key===ht)if(ee.tag===4&&ee.stateNode.containerInfo===fe.containerInfo&&ee.stateNode.implementation===fe.implementation){l(ce,ee.sibling),ee=p(ee,fe.children||[]),ee.return=ce,ce=ee;break e}else{l(ce,ee);break}else r(ce,ee);ee=ee.sibling}ee=mf(fe,ce.mode,Fe),ee.return=ce,ce=ee}return R(ce);case se:return ht=fe._init,pn(ce,ee,ht(fe._payload),Fe)}if(wt(fe))return et(ce,ee,fe,Fe);if(Y(fe))return it(ce,ee,fe,Fe);ul(ce,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,ee!==null&&ee.tag===6?(l(ce,ee.sibling),ee=p(ee,fe),ee.return=ce,ce=ee):(l(ce,ee),ee=pf(fe,ce.mode,Fe),ee.return=ce,ce=ee),R(ce)):l(ce,ee)}return pn}var $s=zp(!0),Hp=zp(!1),fl=Pr(null),dl=null,js=null,Eu=null;function wu(){Eu=js=dl=null}function Tu(n){var r=fl.current;en(fl),n._currentValue=r}function Au(n,r,l){for(;n!==null;){var u=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,u!==null&&(u.childLanes|=r)):u!==null&&(u.childLanes&r)!==r&&(u.childLanes|=r),n===l)break;n=n.return}}function Ks(n,r){dl=n,Eu=js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(jn=!0),n.firstContext=null)}function di(n){var r=n._currentValue;if(Eu!==n)if(n={context:n,memoizedValue:r,next:null},js===null){if(dl===null)throw Error(t(308));js=n,dl.dependencies={lanes:0,firstContext:n}}else js=js.next=n;return r}var os=null;function bu(n){os===null?os=[n]:os.push(n)}function Gp(n,r,l,u){var p=r.interleaved;return p===null?(l.next=l,bu(r)):(l.next=p.next,p.next=l),r.interleaved=l,ar(n,u)}function ar(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Ir=!1;function Ru(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Dr(n,r,l){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Ot&2)!==0){var p=u.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),u.pending=r,ar(n,l)}return p=u.interleaved,p===null?(r.next=r,bu(u)):(r.next=p.next,p.next=r),u.interleaved=r,ar(n,l)}function hl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var u=r.lanes;u&=n.pendingLanes,l|=u,r.lanes=l,_n(n,l)}}function Wp(n,r){var l=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var p=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var R={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?p=x=R:x=x.next=R,l=l.next}while(l!==null);x===null?p=x=r:x=x.next=r}else p=x=r;l={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:u.shared,effects:u.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function pl(n,r,l,u){var p=n.updateQueue;Ir=!1;var x=p.firstBaseUpdate,R=p.lastBaseUpdate,G=p.shared.pending;if(G!==null){p.shared.pending=null;var Z=G,de=Z.next;Z.next=null,R===null?x=de:R.next=de,R=Z;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,G=Ce.lastBaseUpdate,G!==R&&(G===null?Ce.firstBaseUpdate=de:G.next=de,Ce.lastBaseUpdate=Z))}if(x!==null){var Pe=p.baseState;R=0,Ce=de=Z=null,G=x;do{var be=G.lane,Ye=G.eventTime;if((u&be)===be){Ce!==null&&(Ce=Ce.next={eventTime:Ye,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var et=n,it=G;switch(be=r,Ye=l,it.tag){case 1:if(et=it.payload,typeof et=="function"){Pe=et.call(Ye,Pe,be);break e}Pe=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=it.payload,be=typeof et=="function"?et.call(Ye,Pe,be):et,be==null)break e;Pe=W({},Pe,be);break e;case 2:Ir=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,be=p.effects,be===null?p.effects=[G]:be.push(G))}else Ye={eventTime:Ye,lane:be,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Ce===null?(de=Ce=Ye,Z=Pe):Ce=Ce.next=Ye,R|=be;if(G=G.next,G===null){if(G=p.shared.pending,G===null)break;be=G,G=be.next,be.next=null,p.lastBaseUpdate=be,p.shared.pending=null}}while(!0);if(Ce===null&&(Z=Pe),p.baseState=Z,p.firstBaseUpdate=de,p.lastBaseUpdate=Ce,r=p.shared.interleaved,r!==null){p=r;do R|=p.lane,p=p.next;while(p!==r)}else x===null&&(p.shared.lanes=0);cs|=R,n.lanes=R,n.memoizedState=Pe}}function Xp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var u=n[r],p=u.callback;if(p!==null){if(u.callback=null,u=l,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var ta={},Vi=Pr(ta),na=Pr(ta),ia=Pr(ta);function as(n){if(n===ta)throw Error(t(174));return n}function Cu(n,r){switch(Zt(ia,r),Zt(na,n),Zt(Vi,ta),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:rt(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=rt(r,n)}en(Vi),Zt(Vi,r)}function Zs(){en(Vi),en(na),en(ia)}function qp(n){as(ia.current);var r=as(Vi.current),l=rt(r,n.type);r!==l&&(Zt(na,n),Zt(Vi,l))}function Pu(n){na.current===n&&(en(Vi),en(na))}var an=Pr(0);function ml(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Lu=[];function Nu(){for(var n=0;n<Lu.length;n++)Lu[n]._workInProgressVersionPrimary=null;Lu.length=0}var gl=P.ReactCurrentDispatcher,Iu=P.ReactCurrentBatchConfig,ls=0,ln=null,Sn=null,Tn=null,vl=!1,ra=!1,sa=0,gx=0;function Dn(){throw Error(t(321))}function Du(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Mi(n[l],r[l]))return!1;return!0}function Uu(n,r,l,u,p,x){if(ls=x,ln=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,gl.current=n===null||n.memoizedState===null?yx:Sx,n=l(u,p),ra){x=0;do{if(ra=!1,sa=0,25<=x)throw Error(t(301));x+=1,Tn=Sn=null,r.updateQueue=null,gl.current=Mx,n=l(u,p)}while(ra)}if(gl.current=yl,r=Sn!==null&&Sn.next!==null,ls=0,Tn=Sn=ln=null,vl=!1,r)throw Error(t(300));return n}function Fu(){var n=sa!==0;return sa=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?ln.memoizedState=Tn=n:Tn=Tn.next=n,Tn}function hi(){if(Sn===null){var n=ln.alternate;n=n!==null?n.memoizedState:null}else n=Sn.next;var r=Tn===null?ln.memoizedState:Tn.next;if(r!==null)Tn=r,Sn=n;else{if(n===null)throw Error(t(310));Sn=n,n={memoizedState:Sn.memoizedState,baseState:Sn.baseState,baseQueue:Sn.baseQueue,queue:Sn.queue,next:null},Tn===null?ln.memoizedState=Tn=n:Tn=Tn.next=n}return Tn}function oa(n,r){return typeof r=="function"?r(n):r}function Ou(n){var r=hi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=Sn,p=u.baseQueue,x=l.pending;if(x!==null){if(p!==null){var R=p.next;p.next=x.next,x.next=R}u.baseQueue=p=x,l.pending=null}if(p!==null){x=p.next,u=u.baseState;var G=R=null,Z=null,de=x;do{var Ce=de.lane;if((ls&Ce)===Ce)Z!==null&&(Z=Z.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),u=de.hasEagerState?de.eagerState:n(u,de.action);else{var Pe={lane:Ce,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};Z===null?(G=Z=Pe,R=u):Z=Z.next=Pe,ln.lanes|=Ce,cs|=Ce}de=de.next}while(de!==null&&de!==x);Z===null?R=u:Z.next=G,Mi(u,r.memoizedState)||(jn=!0),r.memoizedState=u,r.baseState=R,r.baseQueue=Z,l.lastRenderedState=u}if(n=l.interleaved,n!==null){p=n;do x=p.lane,ln.lanes|=x,cs|=x,p=p.next;while(p!==n)}else p===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function ku(n){var r=hi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=l.dispatch,p=l.pending,x=r.memoizedState;if(p!==null){l.pending=null;var R=p=p.next;do x=n(x,R.action),R=R.next;while(R!==p);Mi(x,r.memoizedState)||(jn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),l.lastRenderedState=x}return[x,u]}function Yp(){}function $p(n,r){var l=ln,u=hi(),p=r(),x=!Mi(u.memoizedState,p);if(x&&(u.memoizedState=p,jn=!0),u=u.queue,Bu(Zp.bind(null,l,u,n),[n]),u.getSnapshot!==r||x||Tn!==null&&Tn.memoizedState.tag&1){if(l.flags|=2048,aa(9,Kp.bind(null,l,u,p,r),void 0,null),An===null)throw Error(t(349));(ls&30)!==0||jp(l,r,p)}return p}function jp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=ln.updateQueue,r===null?(r={lastEffect:null,stores:null},ln.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Kp(n,r,l,u){r.value=l,r.getSnapshot=u,Jp(r)&&Qp(n)}function Zp(n,r,l){return l(function(){Jp(r)&&Qp(n)})}function Jp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Mi(n,l)}catch{return!0}}function Qp(n){var r=ar(n,1);r!==null&&bi(r,n,1,-1)}function em(n){var r=Wi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:n},r.queue=n,n=n.dispatch=xx.bind(null,ln,n),[r.memoizedState,n]}function aa(n,r,l,u){return n={tag:n,create:r,destroy:l,deps:u,next:null},r=ln.updateQueue,r===null?(r={lastEffect:null,stores:null},ln.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(u=l.next,l.next=n,n.next=u,r.lastEffect=n)),n}function tm(){return hi().memoizedState}function _l(n,r,l,u){var p=Wi();ln.flags|=n,p.memoizedState=aa(1|r,l,void 0,u===void 0?null:u)}function xl(n,r,l,u){var p=hi();u=u===void 0?null:u;var x=void 0;if(Sn!==null){var R=Sn.memoizedState;if(x=R.destroy,u!==null&&Du(u,R.deps)){p.memoizedState=aa(r,l,x,u);return}}ln.flags|=n,p.memoizedState=aa(1|r,l,x,u)}function nm(n,r){return _l(8390656,8,n,r)}function Bu(n,r){return xl(2048,8,n,r)}function im(n,r){return xl(4,2,n,r)}function rm(n,r){return xl(4,4,n,r)}function sm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function om(n,r,l){return l=l!=null?l.concat([n]):null,xl(4,4,sm.bind(null,r,n),l)}function zu(){}function am(n,r){var l=hi();r=r===void 0?null:r;var u=l.memoizedState;return u!==null&&r!==null&&Du(r,u[1])?u[0]:(l.memoizedState=[n,r],n)}function lm(n,r){var l=hi();r=r===void 0?null:r;var u=l.memoizedState;return u!==null&&r!==null&&Du(r,u[1])?u[0]:(n=n(),l.memoizedState=[n,r],n)}function cm(n,r,l){return(ls&21)===0?(n.baseState&&(n.baseState=!1,jn=!0),n.memoizedState=l):(Mi(l,r)||(l=Wt(),ln.lanes|=l,cs|=l,n.baseState=!0),r)}function vx(n,r){var l=st;st=l!==0&&4>l?l:4,n(!0);var u=Iu.transition;Iu.transition={};try{n(!1),r()}finally{st=l,Iu.transition=u}}function um(){return hi().memoizedState}function _x(n,r,l){var u=kr(n);if(l={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null},fm(n))dm(r,l);else if(l=Gp(n,r,l,u),l!==null){var p=Gn();bi(l,n,u,p),hm(l,r,u)}}function xx(n,r,l){var u=kr(n),p={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null};if(fm(n))dm(r,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var R=r.lastRenderedState,G=x(R,l);if(p.hasEagerState=!0,p.eagerState=G,Mi(G,R)){var Z=r.interleaved;Z===null?(p.next=p,bu(r)):(p.next=Z.next,Z.next=p),r.interleaved=p;return}}catch{}finally{}l=Gp(n,r,p,u),l!==null&&(p=Gn(),bi(l,n,u,p),hm(l,r,u))}}function fm(n){var r=n.alternate;return n===ln||r!==null&&r===ln}function dm(n,r){ra=vl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function hm(n,r,l){if((l&4194240)!==0){var u=r.lanes;u&=n.pendingLanes,l|=u,r.lanes=l,_n(n,l)}}var yl={readContext:di,useCallback:Dn,useContext:Dn,useEffect:Dn,useImperativeHandle:Dn,useInsertionEffect:Dn,useLayoutEffect:Dn,useMemo:Dn,useReducer:Dn,useRef:Dn,useState:Dn,useDebugValue:Dn,useDeferredValue:Dn,useTransition:Dn,useMutableSource:Dn,useSyncExternalStore:Dn,useId:Dn,unstable_isNewReconciler:!1},yx={readContext:di,useCallback:function(n,r){return Wi().memoizedState=[n,r===void 0?null:r],n},useContext:di,useEffect:nm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,_l(4194308,4,sm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return _l(4194308,4,n,r)},useInsertionEffect:function(n,r){return _l(4,2,n,r)},useMemo:function(n,r){var l=Wi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var u=Wi();return r=l!==void 0?l(r):r,u.memoizedState=u.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},u.queue=n,n=n.dispatch=_x.bind(null,ln,n),[u.memoizedState,n]},useRef:function(n){var r=Wi();return n={current:n},r.memoizedState=n},useState:em,useDebugValue:zu,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=em(!1),r=n[0];return n=vx.bind(null,n[1]),Wi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var u=ln,p=Wi();if(rn){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),An===null)throw Error(t(349));(ls&30)!==0||jp(u,r,l)}p.memoizedState=l;var x={value:l,getSnapshot:r};return p.queue=x,nm(Zp.bind(null,u,x,n),[n]),u.flags|=2048,aa(9,Kp.bind(null,u,x,l,r),void 0,null),l},useId:function(){var n=Wi(),r=An.identifierPrefix;if(rn){var l=or,u=sr;l=(u&~(1<<32-ae(u)-1)).toString(32)+l,r=":"+r+"R"+l,l=sa++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=gx++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Sx={readContext:di,useCallback:am,useContext:di,useEffect:Bu,useImperativeHandle:om,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:Ou,useRef:tm,useState:function(){return Ou(oa)},useDebugValue:zu,useDeferredValue:function(n){var r=hi();return cm(r,Sn.memoizedState,n)},useTransition:function(){var n=Ou(oa)[0],r=hi().memoizedState;return[n,r]},useMutableSource:Yp,useSyncExternalStore:$p,useId:um,unstable_isNewReconciler:!1},Mx={readContext:di,useCallback:am,useContext:di,useEffect:Bu,useImperativeHandle:om,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:ku,useRef:tm,useState:function(){return ku(oa)},useDebugValue:zu,useDeferredValue:function(n){var r=hi();return Sn===null?r.memoizedState=n:cm(r,Sn.memoizedState,n)},useTransition:function(){var n=ku(oa)[0],r=hi().memoizedState;return[n,r]},useMutableSource:Yp,useSyncExternalStore:$p,useId:um,unstable_isNewReconciler:!1};function wi(n,r){if(n&&n.defaultProps){r=W({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Hu(n,r,l,u){r=n.memoizedState,l=l(u,r),l=l==null?r:W({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Sl={isMounted:function(n){return(n=n._reactInternals)?ki(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var u=Gn(),p=kr(n),x=lr(u,p);x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,u),hl(r,n,p))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var u=Gn(),p=kr(n),x=lr(u,p);x.tag=1,x.payload=r,l!=null&&(x.callback=l),r=Dr(n,x,p),r!==null&&(bi(r,n,p,u),hl(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Gn(),u=kr(n),p=lr(l,u);p.tag=2,r!=null&&(p.callback=r),r=Dr(n,p,u),r!==null&&(bi(r,n,u,l),hl(r,n,u))}};function pm(n,r,l,u,p,x,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,x,R):r.prototype&&r.prototype.isPureReactComponent?!Yo(l,u)||!Yo(p,x):!0}function mm(n,r,l){var u=!1,p=Lr,x=r.contextType;return typeof x=="object"&&x!==null?x=di(x):(p=$n(r)?is:In.current,u=r.contextTypes,x=(u=u!=null)?Ws(n,p):Lr),r=new r(l,x),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Sl,n.stateNode=r,r._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),r}function gm(n,r,l,u){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,u),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,u),r.state!==n&&Sl.enqueueReplaceState(r,r.state,null)}function Gu(n,r,l,u){var p=n.stateNode;p.props=l,p.state=n.memoizedState,p.refs={},Ru(n);var x=r.contextType;typeof x=="object"&&x!==null?p.context=di(x):(x=$n(r)?is:In.current,p.context=Ws(n,x)),p.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Hu(n,r,x,l),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&Sl.enqueueReplaceState(p,p.state,null),pl(n,l,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Js(n,r){try{var l="",u=r;do l+=_e(u),u=u.return;while(u);var p=l}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:r,stack:p,digest:null}}function Vu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function Wu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var Ex=typeof WeakMap=="function"?WeakMap:Map;function vm(n,r,l){l=lr(-1,l),l.tag=3,l.payload={element:null};var u=r.value;return l.callback=function(){Rl||(Rl=!0,of=u),Wu(n,r)},l}function _m(n,r,l){l=lr(-1,l),l.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=r.value;l.payload=function(){return u(p)},l.callback=function(){Wu(n,r)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Wu(n,r),typeof u!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),l}function xm(n,r,l){var u=n.pingCache;if(u===null){u=n.pingCache=new Ex;var p=new Set;u.set(r,p)}else p=u.get(r),p===void 0&&(p=new Set,u.set(r,p));p.has(l)||(p.add(l),n=Ox.bind(null,n,r,l),r.then(n,n))}function ym(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Sm(n,r,l,u,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=lr(-1,1),r.tag=2,Dr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var wx=P.ReactCurrentOwner,jn=!1;function Hn(n,r,l,u){r.child=n===null?Hp(r,null,l,u):$s(r,n.child,l,u)}function Mm(n,r,l,u,p){l=l.render;var x=r.ref;return Ks(r,p),u=Uu(n,r,l,u,x,p),l=Fu(),n!==null&&!jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(rn&&l&&_u(r),r.flags|=1,Hn(n,r,u,p),r.child)}function Em(n,r,l,u,p){if(n===null){var x=l.type;return typeof x=="function"&&!hf(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=x,wm(n,r,x,u,p)):(n=Dl(l.type,null,u,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(x=n.child,(n.lanes&p)===0){var R=x.memoizedProps;if(l=l.compare,l=l!==null?l:Yo,l(R,u)&&n.ref===r.ref)return cr(n,r,p)}return r.flags|=1,n=zr(x,u),n.ref=r.ref,n.return=r,r.child=n}function wm(n,r,l,u,p){if(n!==null){var x=n.memoizedProps;if(Yo(x,u)&&n.ref===r.ref)if(jn=!1,r.pendingProps=u=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(jn=!0);else return r.lanes=n.lanes,cr(n,r,p)}return Xu(n,r,l,u,p)}function Tm(n,r,l){var u=r.pendingProps,p=u.children,x=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Zt(eo,ri),ri|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Zt(eo,ri),ri|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=x!==null?x.baseLanes:l,Zt(eo,ri),ri|=u}else x!==null?(u=x.baseLanes|l,r.memoizedState=null):u=l,Zt(eo,ri),ri|=u;return Hn(n,r,p,l),r.child}function Am(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Xu(n,r,l,u,p){var x=$n(l)?is:In.current;return x=Ws(r,x),Ks(r,p),l=Uu(n,r,l,u,x,p),u=Fu(),n!==null&&!jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,cr(n,r,p)):(rn&&u&&_u(r),r.flags|=1,Hn(n,r,l,p),r.child)}function bm(n,r,l,u,p){if($n(l)){var x=!0;sl(r)}else x=!1;if(Ks(r,p),r.stateNode===null)El(n,r),mm(r,l,u),Gu(r,l,u,p),u=!0;else if(n===null){var R=r.stateNode,G=r.memoizedProps;R.props=G;var Z=R.context,de=l.contextType;typeof de=="object"&&de!==null?de=di(de):(de=$n(l)?is:In.current,de=Ws(r,de));var Ce=l.getDerivedStateFromProps,Pe=typeof Ce=="function"||typeof R.getSnapshotBeforeUpdate=="function";Pe||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==u||Z!==de)&&gm(r,R,u,de),Ir=!1;var be=r.memoizedState;R.state=be,pl(r,u,R,p),Z=r.memoizedState,G!==u||be!==Z||Yn.current||Ir?(typeof Ce=="function"&&(Hu(r,l,Ce,u),Z=r.memoizedState),(G=Ir||pm(r,l,G,u,be,Z,de))?(Pe||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=u,r.memoizedState=Z),R.props=u,R.state=Z,R.context=de,u=G):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),u=!1)}else{R=r.stateNode,Vp(n,r),G=r.memoizedProps,de=r.type===r.elementType?G:wi(r.type,G),R.props=de,Pe=r.pendingProps,be=R.context,Z=l.contextType,typeof Z=="object"&&Z!==null?Z=di(Z):(Z=$n(l)?is:In.current,Z=Ws(r,Z));var Ye=l.getDerivedStateFromProps;(Ce=typeof Ye=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==Pe||be!==Z)&&gm(r,R,u,Z),Ir=!1,be=r.memoizedState,R.state=be,pl(r,u,R,p);var et=r.memoizedState;G!==Pe||be!==et||Yn.current||Ir?(typeof Ye=="function"&&(Hu(r,l,Ye,u),et=r.memoizedState),(de=Ir||pm(r,l,de,u,be,et,Z)||!1)?(Ce||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(u,et,Z),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(u,et,Z)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=1024),r.memoizedProps=u,r.memoizedState=et),R.props=u,R.state=et,R.context=Z,u=de):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(r.flags|=1024),u=!1)}return qu(n,r,l,u,x,p)}function qu(n,r,l,u,p,x){Am(n,r);var R=(r.flags&128)!==0;if(!u&&!R)return p&&Np(r,l,!1),cr(n,r,x);u=r.stateNode,wx.current=r;var G=R&&typeof l.getDerivedStateFromError!="function"?null:u.render();return r.flags|=1,n!==null&&R?(r.child=$s(r,n.child,null,x),r.child=$s(r,null,G,x)):Hn(n,r,G,x),r.memoizedState=u.state,p&&Np(r,l,!0),r.child}function Rm(n){var r=n.stateNode;r.pendingContext?Pp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Pp(n,r.context,!1),Cu(n,r.containerInfo)}function Cm(n,r,l,u,p){return Ys(),Mu(p),r.flags|=256,Hn(n,r,l,u),r.child}var Yu={dehydrated:null,treeContext:null,retryLane:0};function $u(n){return{baseLanes:n,cachePool:null,transitions:null}}function Pm(n,r,l){var u=r.pendingProps,p=an.current,x=!1,R=(r.flags&128)!==0,G;if((G=R)||(G=n!==null&&n.memoizedState===null?!1:(p&2)!==0),G?(x=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Zt(an,p&1),n===null)return Su(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=u.children,n=u.fallback,x?(u=r.mode,x=r.child,R={mode:"hidden",children:R},(u&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=Ul(R,u,0,null),n=hs(n,u,l,null),x.return=r,n.return=r,x.sibling=n,r.child=x,r.child.memoizedState=$u(l),r.memoizedState=Yu,n):ju(r,R));if(p=n.memoizedState,p!==null&&(G=p.dehydrated,G!==null))return Tx(n,r,R,u,G,p,l);if(x){x=u.fallback,R=r.mode,p=n.child,G=p.sibling;var Z={mode:"hidden",children:u.children};return(R&1)===0&&r.child!==p?(u=r.child,u.childLanes=0,u.pendingProps=Z,r.deletions=null):(u=zr(p,Z),u.subtreeFlags=p.subtreeFlags&14680064),G!==null?x=zr(G,x):(x=hs(x,R,l,null),x.flags|=2),x.return=r,u.return=r,u.sibling=x,r.child=u,u=x,x=r.child,R=n.child.memoizedState,R=R===null?$u(l):{baseLanes:R.baseLanes|l,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=n.childLanes&~l,r.memoizedState=Yu,u}return x=n.child,n=x.sibling,u=zr(x,{mode:"visible",children:u.children}),(r.mode&1)===0&&(u.lanes=l),u.return=r,u.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=u,r.memoizedState=null,u}function ju(n,r){return r=Ul({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Ml(n,r,l,u){return u!==null&&Mu(u),$s(r,n.child,null,l),n=ju(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Tx(n,r,l,u,p,x,R){if(l)return r.flags&256?(r.flags&=-257,u=Vu(Error(t(422))),Ml(n,r,R,u)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(x=u.fallback,p=r.mode,u=Ul({mode:"visible",children:u.children},p,0,null),x=hs(x,p,R,null),x.flags|=2,u.return=r,x.return=r,u.sibling=x,r.child=u,(r.mode&1)!==0&&$s(r,n.child,null,R),r.child.memoizedState=$u(R),r.memoizedState=Yu,x);if((r.mode&1)===0)return Ml(n,r,R,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var G=u.dgst;return u=G,x=Error(t(419)),u=Vu(x,u,void 0),Ml(n,r,R,u)}if(G=(R&n.childLanes)!==0,jn||G){if(u=An,u!==null){switch(R&-R){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|R))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,ar(n,p),bi(u,n,p,-1))}return df(),u=Vu(Error(t(421))),Ml(n,r,R,u)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=kx.bind(null,n),p._reactRetry=r,null):(n=x.treeContext,ii=Cr(p.nextSibling),ni=r,rn=!0,Ei=null,n!==null&&(ui[fi++]=sr,ui[fi++]=or,ui[fi++]=rs,sr=n.id,or=n.overflow,rs=r),r=ju(r,u.children),r.flags|=4096,r)}function Lm(n,r,l){n.lanes|=r;var u=n.alternate;u!==null&&(u.lanes|=r),Au(n.return,r,l)}function Ku(n,r,l,u,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:p}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=u,x.tail=l,x.tailMode=p)}function Nm(n,r,l){var u=r.pendingProps,p=u.revealOrder,x=u.tail;if(Hn(n,r,u.children,l),u=an.current,(u&2)!==0)u=u&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lm(n,l,r);else if(n.tag===19)Lm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Zt(an,u),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(l=r.child,p=null;l!==null;)n=l.alternate,n!==null&&ml(n)===null&&(p=l),l=l.sibling;l=p,l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),Ku(r,!1,p,l,x);break;case"backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&ml(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}Ku(r,!0,l,null,x);break;case"together":Ku(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function El(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function cr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),cs|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=zr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=zr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function Ax(n,r,l){switch(r.tag){case 3:Rm(r),Ys();break;case 5:qp(r);break;case 1:$n(r.type)&&sl(r);break;case 4:Cu(r,r.stateNode.containerInfo);break;case 10:var u=r.type._context,p=r.memoizedProps.value;Zt(fl,u._currentValue),u._currentValue=p;break;case 13:if(u=r.memoizedState,u!==null)return u.dehydrated!==null?(Zt(an,an.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Pm(n,r,l):(Zt(an,an.current&1),n=cr(n,r,l),n!==null?n.sibling:null);Zt(an,an.current&1);break;case 19:if(u=(l&r.childLanes)!==0,(n.flags&128)!==0){if(u)return Nm(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Zt(an,an.current),u)break;return null;case 22:case 23:return r.lanes=0,Tm(n,r,l)}return cr(n,r,l)}var Im,Zu,Dm,Um;Im=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Zu=function(){},Dm=function(n,r,l,u){var p=n.memoizedProps;if(p!==u){n=r.stateNode,as(Vi.current);var x=null;switch(l){case"input":p=mt(n,p),u=mt(n,u),x=[];break;case"select":p=W({},p,{value:void 0}),u=W({},u,{value:void 0}),x=[];break;case"textarea":p=Ht(n,p),u=Ht(n,u),x=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=nl)}ge(l,u);var R;l=null;for(de in p)if(!u.hasOwnProperty(de)&&p.hasOwnProperty(de)&&p[de]!=null)if(de==="style"){var G=p[de];for(R in G)G.hasOwnProperty(R)&&(l||(l={}),l[R]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?x||(x=[]):(x=x||[]).push(de,null));for(de in u){var Z=u[de];if(G=p!=null?p[de]:void 0,u.hasOwnProperty(de)&&Z!==G&&(Z!=null||G!=null))if(de==="style")if(G){for(R in G)!G.hasOwnProperty(R)||Z&&Z.hasOwnProperty(R)||(l||(l={}),l[R]="");for(R in Z)Z.hasOwnProperty(R)&&G[R]!==Z[R]&&(l||(l={}),l[R]=Z[R])}else l||(x||(x=[]),x.push(de,l)),l=Z;else de==="dangerouslySetInnerHTML"?(Z=Z?Z.__html:void 0,G=G?G.__html:void 0,Z!=null&&G!==Z&&(x=x||[]).push(de,Z)):de==="children"?typeof Z!="string"&&typeof Z!="number"||(x=x||[]).push(de,""+Z):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(Z!=null&&de==="onScroll"&&Qt("scroll",n),x||G===Z||(x=[])):(x=x||[]).push(de,Z))}l&&(x=x||[]).push("style",l);var de=x;(r.updateQueue=de)&&(r.flags|=4)}},Um=function(n,r,l,u){l!==u&&(r.flags|=4)};function la(n,r){if(!rn)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Un(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,u=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=l,r}function bx(n,r,l){var u=r.pendingProps;switch(xu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(r),null;case 1:return $n(r.type)&&rl(),Un(r),null;case 3:return u=r.stateNode,Zs(),en(Yn),en(In),Nu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(cl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Ei!==null&&(cf(Ei),Ei=null))),Zu(n,r),Un(r),null;case 5:Pu(r);var p=as(ia.current);if(l=r.type,n!==null&&r.stateNode!=null)Dm(n,r,l,u,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!u){if(r.stateNode===null)throw Error(t(166));return Un(r),null}if(n=as(Vi.current),cl(r)){u=r.stateNode,l=r.type;var x=r.memoizedProps;switch(u[Gi]=r,u[Jo]=x,n=(r.mode&1)!==0,l){case"dialog":Qt("cancel",u),Qt("close",u);break;case"iframe":case"object":case"embed":Qt("load",u);break;case"video":case"audio":for(p=0;p<jo.length;p++)Qt(jo[p],u);break;case"source":Qt("error",u);break;case"img":case"image":case"link":Qt("error",u),Qt("load",u);break;case"details":Qt("toggle",u);break;case"input":zt(u,x),Qt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!x.multiple},Qt("invalid",u);break;case"textarea":on(u,x),Qt("invalid",u)}ge(l,x),p=null;for(var R in x)if(x.hasOwnProperty(R)){var G=x[R];R==="children"?typeof G=="string"?u.textContent!==G&&(x.suppressHydrationWarning!==!0&&tl(u.textContent,G,n),p=["children",G]):typeof G=="number"&&u.textContent!==""+G&&(x.suppressHydrationWarning!==!0&&tl(u.textContent,G,n),p=["children",""+G]):o.hasOwnProperty(R)&&G!=null&&R==="onScroll"&&Qt("scroll",u)}switch(l){case"input":we(u),tt(u,x,!0);break;case"textarea":we(u),hn(u);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(u.onclick=nl)}u=p,r.updateQueue=u,u!==null&&(r.flags|=4)}else{R=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Vt(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=R.createElement(l,{is:u.is}):(n=R.createElement(l),l==="select"&&(R=n,u.multiple?R.multiple=!0:u.size&&(R.size=u.size))):n=R.createElementNS(n,l),n[Gi]=r,n[Jo]=u,Im(n,r,!1,!1),r.stateNode=n;e:{switch(R=Ie(l,u),l){case"dialog":Qt("cancel",n),Qt("close",n),p=u;break;case"iframe":case"object":case"embed":Qt("load",n),p=u;break;case"video":case"audio":for(p=0;p<jo.length;p++)Qt(jo[p],n);p=u;break;case"source":Qt("error",n),p=u;break;case"img":case"image":case"link":Qt("error",n),Qt("load",n),p=u;break;case"details":Qt("toggle",n),p=u;break;case"input":zt(n,u),p=mt(n,u),Qt("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=W({},u,{value:void 0}),Qt("invalid",n);break;case"textarea":on(n,u),p=Ht(n,u),Qt("invalid",n);break;default:p=u}ge(l,p),G=p;for(x in G)if(G.hasOwnProperty(x)){var Z=G[x];x==="style"?ne(n,Z):x==="dangerouslySetInnerHTML"?(Z=Z?Z.__html:void 0,Z!=null&&ye(n,Z)):x==="children"?typeof Z=="string"?(l!=="textarea"||Z!=="")&&je(n,Z):typeof Z=="number"&&je(n,""+Z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?Z!=null&&x==="onScroll"&&Qt("scroll",n):Z!=null&&D(n,x,Z,R))}switch(l){case"input":we(n),tt(n,u,!1);break;case"textarea":we(n),hn(n);break;case"option":u.value!=null&&n.setAttribute("value",""+xe(u.value));break;case"select":n.multiple=!!u.multiple,x=u.value,x!=null?yt(n,!!u.multiple,x,!1):u.defaultValue!=null&&yt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=nl)}switch(l){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Un(r),null;case 6:if(n&&r.stateNode!=null)Um(n,r,n.memoizedProps,u);else{if(typeof u!="string"&&r.stateNode===null)throw Error(t(166));if(l=as(ia.current),as(Vi.current),cl(r)){if(u=r.stateNode,l=r.memoizedProps,u[Gi]=r,(x=u.nodeValue!==l)&&(n=ni,n!==null))switch(n.tag){case 3:tl(u.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tl(u.nodeValue,l,(n.mode&1)!==0)}x&&(r.flags|=4)}else u=(l.nodeType===9?l:l.ownerDocument).createTextNode(u),u[Gi]=r,r.stateNode=u}return Un(r),null;case 13:if(en(an),u=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(rn&&ii!==null&&(r.mode&1)!==0&&(r.flags&128)===0)kp(),Ys(),r.flags|=98560,x=!1;else if(x=cl(r),u!==null&&u.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Gi]=r}else Ys(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Un(r),x=!1}else Ei!==null&&(cf(Ei),Ei=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(an.current&1)!==0?Mn===0&&(Mn=3):df())),r.updateQueue!==null&&(r.flags|=4),Un(r),null);case 4:return Zs(),Zu(n,r),n===null&&Ko(r.stateNode.containerInfo),Un(r),null;case 10:return Tu(r.type._context),Un(r),null;case 17:return $n(r.type)&&rl(),Un(r),null;case 19:if(en(an),x=r.memoizedState,x===null)return Un(r),null;if(u=(r.flags&128)!==0,R=x.rendering,R===null)if(u)la(x,!1);else{if(Mn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(R=ml(n),R!==null){for(r.flags|=128,la(x,!1),u=R.updateQueue,u!==null&&(r.updateQueue=u,r.flags|=4),r.subtreeFlags=0,u=l,l=r.child;l!==null;)x=l,n=u,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,n=R.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Zt(an,an.current&1|2),r.child}n=n.sibling}x.tail!==null&&nn()>to&&(r.flags|=128,u=!0,la(x,!1),r.lanes=4194304)}else{if(!u)if(n=ml(R),n!==null){if(r.flags|=128,u=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),la(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!rn)return Un(r),null}else 2*nn()-x.renderingStartTime>to&&l!==1073741824&&(r.flags|=128,u=!0,la(x,!1),r.lanes=4194304);x.isBackwards?(R.sibling=r.child,r.child=R):(l=x.last,l!==null?l.sibling=R:r.child=R,x.last=R)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=nn(),r.sibling=null,l=an.current,Zt(an,u?l&1|2:l&1),r):(Un(r),null);case 22:case 23:return ff(),u=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(r.flags|=8192),u&&(r.mode&1)!==0?(ri&1073741824)!==0&&(Un(r),r.subtreeFlags&6&&(r.flags|=8192)):Un(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Rx(n,r){switch(xu(r),r.tag){case 1:return $n(r.type)&&rl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Zs(),en(Yn),en(In),Nu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Pu(r),null;case 13:if(en(an),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ys()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return en(an),null;case 4:return Zs(),null;case 10:return Tu(r.type._context),null;case 22:case 23:return ff(),null;case 24:return null;default:return null}}var wl=!1,Fn=!1,Cx=typeof WeakSet=="function"?WeakSet:Set,Ke=null;function Qs(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(u){fn(n,r,u)}else l.current=null}function Ju(n,r,l){try{l()}catch(u){fn(n,r,u)}}var Fm=!1;function Px(n,r){if(uu=Wa,n=pp(),nu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var p=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var R=0,G=-1,Z=-1,de=0,Ce=0,Pe=n,be=null;t:for(;;){for(var Ye;Pe!==l||p!==0&&Pe.nodeType!==3||(G=R+p),Pe!==x||u!==0&&Pe.nodeType!==3||(Z=R+u),Pe.nodeType===3&&(R+=Pe.nodeValue.length),(Ye=Pe.firstChild)!==null;)be=Pe,Pe=Ye;for(;;){if(Pe===n)break t;if(be===l&&++de===p&&(G=R),be===x&&++Ce===u&&(Z=R),(Ye=Pe.nextSibling)!==null)break;Pe=be,be=Pe.parentNode}Pe=Ye}l=G===-1||Z===-1?null:{start:G,end:Z}}else l=null}l=l||{start:0,end:0}}else l=null;for(fu={focusedElem:n,selectionRange:l},Wa=!1,Ke=r;Ke!==null;)if(r=Ke,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ke=n;else for(;Ke!==null;){r=Ke;try{var et=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(et!==null){var it=et.memoizedProps,pn=et.memoizedState,ce=r.stateNode,ee=ce.getSnapshotBeforeUpdate(r.elementType===r.type?it:wi(r.type,it),pn);ce.__reactInternalSnapshotBeforeUpdate=ee}break;case 3:var fe=r.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){fn(r,r.return,Fe)}if(n=r.sibling,n!==null){n.return=r.return,Ke=n;break}Ke=r.return}return et=Fm,Fm=!1,et}function ca(n,r,l){var u=r.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&Ju(r,l,x)}p=p.next}while(p!==u)}}function Tl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var u=l.create;l.destroy=u()}l=l.next}while(l!==r)}}function Qu(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Om(n){var r=n.alternate;r!==null&&(n.alternate=null,Om(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Gi],delete r[Jo],delete r[mu],delete r[dx],delete r[hx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function km(n){return n.tag===5||n.tag===3||n.tag===4}function Bm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||km(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ef(n,r,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=nl));else if(u!==4&&(n=n.child,n!==null))for(ef(n,r,l),n=n.sibling;n!==null;)ef(n,r,l),n=n.sibling}function tf(n,r,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(tf(n,r,l),n=n.sibling;n!==null;)tf(n,r,l),n=n.sibling}var Rn=null,Ti=!1;function Ur(n,r,l){for(l=l.child;l!==null;)zm(n,r,l),l=l.sibling}function zm(n,r,l){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(K,l)}catch{}switch(l.tag){case 5:Fn||Qs(l,r);case 6:var u=Rn,p=Ti;Rn=null,Ur(n,r,l),Rn=u,Ti=p,Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Rn.removeChild(l.stateNode));break;case 18:Rn!==null&&(Ti?(n=Rn,l=l.stateNode,n.nodeType===8?pu(n.parentNode,l):n.nodeType===1&&pu(n,l),Ho(n)):pu(Rn,l.stateNode));break;case 4:u=Rn,p=Ti,Rn=l.stateNode.containerInfo,Ti=!0,Ur(n,r,l),Rn=u,Ti=p;break;case 0:case 11:case 14:case 15:if(!Fn&&(u=l.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var x=p,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&Ju(l,r,R),p=p.next}while(p!==u)}Ur(n,r,l);break;case 1:if(!Fn&&(Qs(l,r),u=l.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=l.memoizedProps,u.state=l.memoizedState,u.componentWillUnmount()}catch(G){fn(l,r,G)}Ur(n,r,l);break;case 21:Ur(n,r,l);break;case 22:l.mode&1?(Fn=(u=Fn)||l.memoizedState!==null,Ur(n,r,l),Fn=u):Ur(n,r,l);break;default:Ur(n,r,l)}}function Hm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Cx),r.forEach(function(u){var p=Bx.bind(null,n,u);l.has(u)||(l.add(u),u.then(p,p))})}}function Ai(n,r){var l=r.deletions;if(l!==null)for(var u=0;u<l.length;u++){var p=l[u];try{var x=n,R=r,G=R;e:for(;G!==null;){switch(G.tag){case 5:Rn=G.stateNode,Ti=!1;break e;case 3:Rn=G.stateNode.containerInfo,Ti=!0;break e;case 4:Rn=G.stateNode.containerInfo,Ti=!0;break e}G=G.return}if(Rn===null)throw Error(t(160));zm(x,R,p),Rn=null,Ti=!1;var Z=p.alternate;Z!==null&&(Z.return=null),p.return=null}catch(de){fn(p,r,de)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Gm(r,n),r=r.sibling}function Gm(n,r){var l=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ai(r,n),Xi(n),u&4){try{ca(3,n,n.return),Tl(3,n)}catch(it){fn(n,n.return,it)}try{ca(5,n,n.return)}catch(it){fn(n,n.return,it)}}break;case 1:Ai(r,n),Xi(n),u&512&&l!==null&&Qs(l,l.return);break;case 5:if(Ai(r,n),Xi(n),u&512&&l!==null&&Qs(l,l.return),n.flags&32){var p=n.stateNode;try{je(p,"")}catch(it){fn(n,n.return,it)}}if(u&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,R=l!==null?l.memoizedProps:x,G=n.type,Z=n.updateQueue;if(n.updateQueue=null,Z!==null)try{G==="input"&&x.type==="radio"&&x.name!=null&&Ve(p,x),Ie(G,R);var de=Ie(G,x);for(R=0;R<Z.length;R+=2){var Ce=Z[R],Pe=Z[R+1];Ce==="style"?ne(p,Pe):Ce==="dangerouslySetInnerHTML"?ye(p,Pe):Ce==="children"?je(p,Pe):D(p,Ce,Pe,de)}switch(G){case"input":ct(p,x);break;case"textarea":J(p,x);break;case"select":var be=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var Ye=x.value;Ye!=null?yt(p,!!x.multiple,Ye,!1):be!==!!x.multiple&&(x.defaultValue!=null?yt(p,!!x.multiple,x.defaultValue,!0):yt(p,!!x.multiple,x.multiple?[]:"",!1))}p[Jo]=x}catch(it){fn(n,n.return,it)}}break;case 6:if(Ai(r,n),Xi(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(it){fn(n,n.return,it)}}break;case 3:if(Ai(r,n),Xi(n),u&4&&l!==null&&l.memoizedState.isDehydrated)try{Ho(r.containerInfo)}catch(it){fn(n,n.return,it)}break;case 4:Ai(r,n),Xi(n);break;case 13:Ai(r,n),Xi(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(sf=nn())),u&4&&Hm(n);break;case 22:if(Ce=l!==null&&l.memoizedState!==null,n.mode&1?(Fn=(de=Fn)||Ce,Ai(r,n),Fn=de):Ai(r,n),Xi(n),u&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!Ce&&(n.mode&1)!==0)for(Ke=n,Ce=n.child;Ce!==null;){for(Pe=Ke=Ce;Ke!==null;){switch(be=Ke,Ye=be.child,be.tag){case 0:case 11:case 14:case 15:ca(4,be,be.return);break;case 1:Qs(be,be.return);var et=be.stateNode;if(typeof et.componentWillUnmount=="function"){u=be,l=be.return;try{r=u,et.props=r.memoizedProps,et.state=r.memoizedState,et.componentWillUnmount()}catch(it){fn(u,l,it)}}break;case 5:Qs(be,be.return);break;case 22:if(be.memoizedState!==null){Xm(Pe);continue}}Ye!==null?(Ye.return=be,Ke=Ye):Xm(Pe)}Ce=Ce.sibling}e:for(Ce=null,Pe=n;;){if(Pe.tag===5){if(Ce===null){Ce=Pe;try{p=Pe.stateNode,de?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(G=Pe.stateNode,Z=Pe.memoizedProps.style,R=Z!=null&&Z.hasOwnProperty("display")?Z.display:null,G.style.display=C("display",R))}catch(it){fn(n,n.return,it)}}}else if(Pe.tag===6){if(Ce===null)try{Pe.stateNode.nodeValue=de?"":Pe.memoizedProps}catch(it){fn(n,n.return,it)}}else if((Pe.tag!==22&&Pe.tag!==23||Pe.memoizedState===null||Pe===n)&&Pe.child!==null){Pe.child.return=Pe,Pe=Pe.child;continue}if(Pe===n)break e;for(;Pe.sibling===null;){if(Pe.return===null||Pe.return===n)break e;Ce===Pe&&(Ce=null),Pe=Pe.return}Ce===Pe&&(Ce=null),Pe.sibling.return=Pe.return,Pe=Pe.sibling}}break;case 19:Ai(r,n),Xi(n),u&4&&Hm(n);break;case 21:break;default:Ai(r,n),Xi(n)}}function Xi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(km(l)){var u=l;break e}l=l.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(je(p,""),u.flags&=-33);var x=Bm(n);tf(n,x,p);break;case 3:case 4:var R=u.stateNode.containerInfo,G=Bm(n);ef(n,G,R);break;default:throw Error(t(161))}}catch(Z){fn(n,n.return,Z)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Lx(n,r,l){Ke=n,Vm(n)}function Vm(n,r,l){for(var u=(n.mode&1)!==0;Ke!==null;){var p=Ke,x=p.child;if(p.tag===22&&u){var R=p.memoizedState!==null||wl;if(!R){var G=p.alternate,Z=G!==null&&G.memoizedState!==null||Fn;G=wl;var de=Fn;if(wl=R,(Fn=Z)&&!de)for(Ke=p;Ke!==null;)R=Ke,Z=R.child,R.tag===22&&R.memoizedState!==null?qm(p):Z!==null?(Z.return=R,Ke=Z):qm(p);for(;x!==null;)Ke=x,Vm(x),x=x.sibling;Ke=p,wl=G,Fn=de}Wm(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Ke=x):Wm(n)}}function Wm(n){for(;Ke!==null;){var r=Ke;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Fn||Tl(5,r);break;case 1:var u=r.stateNode;if(r.flags&4&&!Fn)if(l===null)u.componentDidMount();else{var p=r.elementType===r.type?l.memoizedProps:wi(r.type,l.memoizedProps);u.componentDidUpdate(p,l.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&Xp(r,x,u);break;case 3:var R=r.updateQueue;if(R!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Xp(r,R,l)}break;case 5:var G=r.stateNode;if(l===null&&r.flags&4){l=G;var Z=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":Z.autoFocus&&l.focus();break;case"img":Z.src&&(l.src=Z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var de=r.alternate;if(de!==null){var Ce=de.memoizedState;if(Ce!==null){var Pe=Ce.dehydrated;Pe!==null&&Ho(Pe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Fn||r.flags&512&&Qu(r)}catch(be){fn(r,r.return,be)}}if(r===n){Ke=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ke=l;break}Ke=r.return}}function Xm(n){for(;Ke!==null;){var r=Ke;if(r===n){Ke=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ke=l;break}Ke=r.return}}function qm(n){for(;Ke!==null;){var r=Ke;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Tl(4,r)}catch(Z){fn(r,l,Z)}break;case 1:var u=r.stateNode;if(typeof u.componentDidMount=="function"){var p=r.return;try{u.componentDidMount()}catch(Z){fn(r,p,Z)}}var x=r.return;try{Qu(r)}catch(Z){fn(r,x,Z)}break;case 5:var R=r.return;try{Qu(r)}catch(Z){fn(r,R,Z)}}}catch(Z){fn(r,r.return,Z)}if(r===n){Ke=null;break}var G=r.sibling;if(G!==null){G.return=r.return,Ke=G;break}Ke=r.return}}var Nx=Math.ceil,Al=P.ReactCurrentDispatcher,nf=P.ReactCurrentOwner,pi=P.ReactCurrentBatchConfig,Ot=0,An=null,gn=null,Cn=0,ri=0,eo=Pr(0),Mn=0,ua=null,cs=0,bl=0,rf=0,fa=null,Kn=null,sf=0,to=1/0,ur=null,Rl=!1,of=null,Fr=null,Cl=!1,Or=null,Pl=0,da=0,af=null,Ll=-1,Nl=0;function Gn(){return(Ot&6)!==0?nn():Ll!==-1?Ll:Ll=nn()}function kr(n){return(n.mode&1)===0?1:(Ot&2)!==0&&Cn!==0?Cn&-Cn:mx.transition!==null?(Nl===0&&(Nl=Wt()),Nl):(n=st,n!==0||(n=window.event,n=n===void 0?16:$h(n.type)),n)}function bi(n,r,l,u){if(50<da)throw da=0,af=null,Error(t(185));cn(n,l,u),((Ot&2)===0||n!==An)&&(n===An&&((Ot&2)===0&&(bl|=l),Mn===4&&Br(n,Cn)),Zn(n,u),l===1&&Ot===0&&(r.mode&1)===0&&(to=nn()+500,ol&&Nr()))}function Zn(n,r){var l=n.callbackNode;bt(n,r);var u=At(n,n===An?Cn:0);if(u===0)l!==null&&Fo(l),n.callbackNode=null,n.callbackPriority=0;else if(r=u&-u,n.callbackPriority!==r){if(l!=null&&Fo(l),r===1)n.tag===0?px($m.bind(null,n)):Ip($m.bind(null,n)),ux(function(){(Ot&6)===0&&Nr()}),l=null;else{switch(zi(u)){case 1:l=Oo;break;case 4:l=Ha;break;case 16:l=Ds;break;case 536870912:l=L;break;default:l=Ds}l=n0(l,Ym.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Ym(n,r){if(Ll=-1,Nl=0,(Ot&6)!==0)throw Error(t(327));var l=n.callbackNode;if(no()&&n.callbackNode!==l)return null;var u=At(n,n===An?Cn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||r)r=Il(n,u);else{r=u;var p=Ot;Ot|=2;var x=Km();(An!==n||Cn!==r)&&(ur=null,to=nn()+500,fs(n,r));do try{Ux();break}catch(G){jm(n,G)}while(!0);wu(),Al.current=x,Ot=p,gn!==null?r=0:(An=null,Cn=0,r=Mn)}if(r!==0){if(r===2&&(p=Kt(n),p!==0&&(u=p,r=lf(n,p))),r===1)throw l=ua,fs(n,0),Br(n,u),Zn(n,nn()),l;if(r===6)Br(n,u);else{if(p=n.current.alternate,(u&30)===0&&!Ix(p)&&(r=Il(n,u),r===2&&(x=Kt(n),x!==0&&(u=x,r=lf(n,x))),r===1))throw l=ua,fs(n,0),Br(n,u),Zn(n,nn()),l;switch(n.finishedWork=p,n.finishedLanes=u,r){case 0:case 1:throw Error(t(345));case 2:ds(n,Kn,ur);break;case 3:if(Br(n,u),(u&130023424)===u&&(r=sf+500-nn(),10<r)){if(At(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){Gn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=hu(ds.bind(null,n,Kn,ur),r);break}ds(n,Kn,ur);break;case 4:if(Br(n,u),(u&4194240)===u)break;for(r=n.eventTimes,p=-1;0<u;){var R=31-ae(u);x=1<<R,R=r[R],R>p&&(p=R),u&=~x}if(u=p,u=nn()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Nx(u/1960))-u,10<u){n.timeoutHandle=hu(ds.bind(null,n,Kn,ur),u);break}ds(n,Kn,ur);break;case 5:ds(n,Kn,ur);break;default:throw Error(t(329))}}}return Zn(n,nn()),n.callbackNode===l?Ym.bind(null,n):null}function lf(n,r){var l=fa;return n.current.memoizedState.isDehydrated&&(fs(n,r).flags|=256),n=Il(n,r),n!==2&&(r=Kn,Kn=l,r!==null&&cf(r)),n}function cf(n){Kn===null?Kn=n:Kn.push.apply(Kn,n)}function Ix(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var u=0;u<l.length;u++){var p=l[u],x=p.getSnapshot;p=p.value;try{if(!Mi(x(),p))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Br(n,r){for(r&=~rf,r&=~bl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-ae(r),u=1<<l;n[l]=-1,r&=~u}}function $m(n){if((Ot&6)!==0)throw Error(t(327));no();var r=At(n,0);if((r&1)===0)return Zn(n,nn()),null;var l=Il(n,r);if(n.tag!==0&&l===2){var u=Kt(n);u!==0&&(r=u,l=lf(n,u))}if(l===1)throw l=ua,fs(n,0),Br(n,r),Zn(n,nn()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,ds(n,Kn,ur),Zn(n,nn()),null}function uf(n,r){var l=Ot;Ot|=1;try{return n(r)}finally{Ot=l,Ot===0&&(to=nn()+500,ol&&Nr())}}function us(n){Or!==null&&Or.tag===0&&(Ot&6)===0&&no();var r=Ot;Ot|=1;var l=pi.transition,u=st;try{if(pi.transition=null,st=1,n)return n()}finally{st=u,pi.transition=l,Ot=r,(Ot&6)===0&&Nr()}}function ff(){ri=eo.current,en(eo)}function fs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,cx(l)),gn!==null)for(l=gn.return;l!==null;){var u=l;switch(xu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&rl();break;case 3:Zs(),en(Yn),en(In),Nu();break;case 5:Pu(u);break;case 4:Zs();break;case 13:en(an);break;case 19:en(an);break;case 10:Tu(u.type._context);break;case 22:case 23:ff()}l=l.return}if(An=n,gn=n=zr(n.current,null),Cn=ri=r,Mn=0,ua=null,rf=bl=cs=0,Kn=fa=null,os!==null){for(r=0;r<os.length;r++)if(l=os[r],u=l.interleaved,u!==null){l.interleaved=null;var p=u.next,x=l.pending;if(x!==null){var R=x.next;x.next=p,u.next=R}l.pending=u}os=null}return n}function jm(n,r){do{var l=gn;try{if(wu(),gl.current=yl,vl){for(var u=ln.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}vl=!1}if(ls=0,Tn=Sn=ln=null,ra=!1,sa=0,nf.current=null,l===null||l.return===null){Mn=1,ua=r,gn=null;break}e:{var x=n,R=l.return,G=l,Z=r;if(r=Cn,G.flags|=32768,Z!==null&&typeof Z=="object"&&typeof Z.then=="function"){var de=Z,Ce=G,Pe=Ce.tag;if((Ce.mode&1)===0&&(Pe===0||Pe===11||Pe===15)){var be=Ce.alternate;be?(Ce.updateQueue=be.updateQueue,Ce.memoizedState=be.memoizedState,Ce.lanes=be.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var Ye=ym(R);if(Ye!==null){Ye.flags&=-257,Sm(Ye,R,G,x,r),Ye.mode&1&&xm(x,de,r),r=Ye,Z=de;var et=r.updateQueue;if(et===null){var it=new Set;it.add(Z),r.updateQueue=it}else et.add(Z);break e}else{if((r&1)===0){xm(x,de,r),df();break e}Z=Error(t(426))}}else if(rn&&G.mode&1){var pn=ym(R);if(pn!==null){(pn.flags&65536)===0&&(pn.flags|=256),Sm(pn,R,G,x,r),Mu(Js(Z,G));break e}}x=Z=Js(Z,G),Mn!==4&&(Mn=2),fa===null?fa=[x]:fa.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var ce=vm(x,Z,r);Wp(x,ce);break e;case 1:G=Z;var ee=x.type,fe=x.stateNode;if((x.flags&128)===0&&(typeof ee.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Fr===null||!Fr.has(fe)))){x.flags|=65536,r&=-r,x.lanes|=r;var Fe=_m(x,G,r);Wp(x,Fe);break e}}x=x.return}while(x!==null)}Jm(l)}catch(ot){r=ot,gn===l&&l!==null&&(gn=l=l.return);continue}break}while(!0)}function Km(){var n=Al.current;return Al.current=yl,n===null?yl:n}function df(){(Mn===0||Mn===3||Mn===2)&&(Mn=4),An===null||(cs&268435455)===0&&(bl&268435455)===0||Br(An,Cn)}function Il(n,r){var l=Ot;Ot|=2;var u=Km();(An!==n||Cn!==r)&&(ur=null,fs(n,r));do try{Dx();break}catch(p){jm(n,p)}while(!0);if(wu(),Ot=l,Al.current=u,gn!==null)throw Error(t(261));return An=null,Cn=0,Mn}function Dx(){for(;gn!==null;)Zm(gn)}function Ux(){for(;gn!==null&&!ts();)Zm(gn)}function Zm(n){var r=t0(n.alternate,n,ri);n.memoizedProps=n.pendingProps,r===null?Jm(n):gn=r,nf.current=null}function Jm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=bx(l,r,ri),l!==null){gn=l;return}}else{if(l=Rx(l,r),l!==null){l.flags&=32767,gn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Mn=6,gn=null;return}}if(r=r.sibling,r!==null){gn=r;return}gn=r=n}while(r!==null);Mn===0&&(Mn=5)}function ds(n,r,l){var u=st,p=pi.transition;try{pi.transition=null,st=1,Fx(n,r,l,u)}finally{pi.transition=p,st=u}return null}function Fx(n,r,l,u){do no();while(Or!==null);if((Ot&6)!==0)throw Error(t(327));l=n.finishedWork;var p=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(Qe(n,x),n===An&&(gn=An=null,Cn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Cl||(Cl=!0,n0(Ds,function(){return no(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=pi.transition,pi.transition=null;var R=st;st=1;var G=Ot;Ot|=4,nf.current=null,Px(n,l),Gm(l,n),nx(fu),Wa=!!uu,fu=uu=null,n.current=l,Lx(l),Wc(),Ot=G,st=R,pi.transition=x}else n.current=l;if(Cl&&(Cl=!1,Or=n,Pl=p),x=n.pendingLanes,x===0&&(Fr=null),le(l.stateNode),Zn(n,nn()),r!==null)for(u=n.onRecoverableError,l=0;l<r.length;l++)p=r[l],u(p.value,{componentStack:p.stack,digest:p.digest});if(Rl)throw Rl=!1,n=of,of=null,n;return(Pl&1)!==0&&n.tag!==0&&no(),x=n.pendingLanes,(x&1)!==0?n===af?da++:(da=0,af=n):da=0,Nr(),null}function no(){if(Or!==null){var n=zi(Pl),r=pi.transition,l=st;try{if(pi.transition=null,st=16>n?16:n,Or===null)var u=!1;else{if(n=Or,Or=null,Pl=0,(Ot&6)!==0)throw Error(t(331));var p=Ot;for(Ot|=4,Ke=n.current;Ke!==null;){var x=Ke,R=x.child;if((Ke.flags&16)!==0){var G=x.deletions;if(G!==null){for(var Z=0;Z<G.length;Z++){var de=G[Z];for(Ke=de;Ke!==null;){var Ce=Ke;switch(Ce.tag){case 0:case 11:case 15:ca(8,Ce,x)}var Pe=Ce.child;if(Pe!==null)Pe.return=Ce,Ke=Pe;else for(;Ke!==null;){Ce=Ke;var be=Ce.sibling,Ye=Ce.return;if(Om(Ce),Ce===de){Ke=null;break}if(be!==null){be.return=Ye,Ke=be;break}Ke=Ye}}}var et=x.alternate;if(et!==null){var it=et.child;if(it!==null){et.child=null;do{var pn=it.sibling;it.sibling=null,it=pn}while(it!==null)}}Ke=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,Ke=R;else e:for(;Ke!==null;){if(x=Ke,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ca(9,x,x.return)}var ce=x.sibling;if(ce!==null){ce.return=x.return,Ke=ce;break e}Ke=x.return}}var ee=n.current;for(Ke=ee;Ke!==null;){R=Ke;var fe=R.child;if((R.subtreeFlags&2064)!==0&&fe!==null)fe.return=R,Ke=fe;else e:for(R=ee;Ke!==null;){if(G=Ke,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:Tl(9,G)}}catch(ot){fn(G,G.return,ot)}if(G===R){Ke=null;break e}var Fe=G.sibling;if(Fe!==null){Fe.return=G.return,Ke=Fe;break e}Ke=G.return}}if(Ot=p,Nr(),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(K,n)}catch{}u=!0}return u}finally{st=l,pi.transition=r}}return!1}function Qm(n,r,l){r=Js(l,r),r=vm(n,r,1),n=Dr(n,r,1),r=Gn(),n!==null&&(cn(n,1,r),Zn(n,r))}function fn(n,r,l){if(n.tag===3)Qm(n,n,l);else for(;r!==null;){if(r.tag===3){Qm(r,n,l);break}else if(r.tag===1){var u=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Fr===null||!Fr.has(u))){n=Js(l,n),n=_m(r,n,1),r=Dr(r,n,1),n=Gn(),r!==null&&(cn(r,1,n),Zn(r,n));break}}r=r.return}}function Ox(n,r,l){var u=n.pingCache;u!==null&&u.delete(r),r=Gn(),n.pingedLanes|=n.suspendedLanes&l,An===n&&(Cn&l)===l&&(Mn===4||Mn===3&&(Cn&130023424)===Cn&&500>nn()-sf?fs(n,0):rf|=l),Zn(n,r)}function e0(n,r){r===0&&((n.mode&1)===0?r=1:(r=at,at<<=1,(at&130023424)===0&&(at=4194304)));var l=Gn();n=ar(n,r),n!==null&&(cn(n,r,l),Zn(n,l))}function kx(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),e0(n,l)}function Bx(n,r){var l=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(r),e0(n,l)}var t0;t0=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||Yn.current)jn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return jn=!1,Ax(n,r,l);jn=(n.flags&131072)!==0}else jn=!1,rn&&(r.flags&1048576)!==0&&Dp(r,ll,r.index);switch(r.lanes=0,r.tag){case 2:var u=r.type;El(n,r),n=r.pendingProps;var p=Ws(r,In.current);Ks(r,l),p=Uu(null,r,u,n,p,l);var x=Fu();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,$n(u)?(x=!0,sl(r)):x=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Ru(r),p.updater=Sl,r.stateNode=p,p._reactInternals=r,Gu(r,u,n,l),r=qu(null,r,u,!0,x,l)):(r.tag=0,rn&&x&&_u(r),Hn(null,r,p,l),r=r.child),r;case 16:u=r.elementType;e:{switch(El(n,r),n=r.pendingProps,p=u._init,u=p(u._payload),r.type=u,p=r.tag=Hx(u),n=wi(u,n),p){case 0:r=Xu(null,r,u,n,l);break e;case 1:r=bm(null,r,u,n,l);break e;case 11:r=Mm(null,r,u,n,l);break e;case 14:r=Em(null,r,u,wi(u.type,n),l);break e}throw Error(t(306,u,""))}return r;case 0:return u=r.type,p=r.pendingProps,p=r.elementType===u?p:wi(u,p),Xu(n,r,u,p,l);case 1:return u=r.type,p=r.pendingProps,p=r.elementType===u?p:wi(u,p),bm(n,r,u,p,l);case 3:e:{if(Rm(r),n===null)throw Error(t(387));u=r.pendingProps,x=r.memoizedState,p=x.element,Vp(n,r),pl(r,u,null,l);var R=r.memoizedState;if(u=R.element,x.isDehydrated)if(x={element:u,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){p=Js(Error(t(423)),r),r=Cm(n,r,u,l,p);break e}else if(u!==p){p=Js(Error(t(424)),r),r=Cm(n,r,u,l,p);break e}else for(ii=Cr(r.stateNode.containerInfo.firstChild),ni=r,rn=!0,Ei=null,l=Hp(r,null,u,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ys(),u===p){r=cr(n,r,l);break e}Hn(n,r,u,l)}r=r.child}return r;case 5:return qp(r),n===null&&Su(r),u=r.type,p=r.pendingProps,x=n!==null?n.memoizedProps:null,R=p.children,du(u,p)?R=null:x!==null&&du(u,x)&&(r.flags|=32),Am(n,r),Hn(n,r,R,l),r.child;case 6:return n===null&&Su(r),null;case 13:return Pm(n,r,l);case 4:return Cu(r,r.stateNode.containerInfo),u=r.pendingProps,n===null?r.child=$s(r,null,u,l):Hn(n,r,u,l),r.child;case 11:return u=r.type,p=r.pendingProps,p=r.elementType===u?p:wi(u,p),Mm(n,r,u,p,l);case 7:return Hn(n,r,r.pendingProps,l),r.child;case 8:return Hn(n,r,r.pendingProps.children,l),r.child;case 12:return Hn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(u=r.type._context,p=r.pendingProps,x=r.memoizedProps,R=p.value,Zt(fl,u._currentValue),u._currentValue=R,x!==null)if(Mi(x.value,R)){if(x.children===p.children&&!Yn.current){r=cr(n,r,l);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var G=x.dependencies;if(G!==null){R=x.child;for(var Z=G.firstContext;Z!==null;){if(Z.context===u){if(x.tag===1){Z=lr(-1,l&-l),Z.tag=2;var de=x.updateQueue;if(de!==null){de=de.shared;var Ce=de.pending;Ce===null?Z.next=Z:(Z.next=Ce.next,Ce.next=Z),de.pending=Z}}x.lanes|=l,Z=x.alternate,Z!==null&&(Z.lanes|=l),Au(x.return,l,r),G.lanes|=l;break}Z=Z.next}}else if(x.tag===10)R=x.type===r.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(t(341));R.lanes|=l,G=R.alternate,G!==null&&(G.lanes|=l),Au(R,l,r),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===r){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}Hn(n,r,p.children,l),r=r.child}return r;case 9:return p=r.type,u=r.pendingProps.children,Ks(r,l),p=di(p),u=u(p),r.flags|=1,Hn(n,r,u,l),r.child;case 14:return u=r.type,p=wi(u,r.pendingProps),p=wi(u.type,p),Em(n,r,u,p,l);case 15:return wm(n,r,r.type,r.pendingProps,l);case 17:return u=r.type,p=r.pendingProps,p=r.elementType===u?p:wi(u,p),El(n,r),r.tag=1,$n(u)?(n=!0,sl(r)):n=!1,Ks(r,l),mm(r,u,p),Gu(r,u,p,l),qu(null,r,u,!0,n,l);case 19:return Nm(n,r,l);case 22:return Tm(n,r,l)}throw Error(t(156,r.tag))};function n0(n,r){return Uo(n,r)}function zx(n,r,l,u){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(n,r,l,u){return new zx(n,r,l,u)}function hf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Hx(n){if(typeof n=="function")return hf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===V)return 11;if(n===ie)return 14}return 2}function zr(n,r){var l=n.alternate;return l===null?(l=mi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Dl(n,r,l,u,p,x){var R=2;if(u=n,typeof n=="function")hf(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case M:return hs(l.children,p,x,r);case b:R=8,p|=8;break;case U:return n=mi(12,l,r,p|2),n.elementType=U,n.lanes=x,n;case k:return n=mi(13,l,r,p),n.elementType=k,n.lanes=x,n;case $:return n=mi(19,l,r,p),n.elementType=$,n.lanes=x,n;case O:return Ul(l,p,x,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case I:R=10;break e;case H:R=9;break e;case V:R=11;break e;case ie:R=14;break e;case se:R=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=mi(R,l,r,p),r.elementType=n,r.type=u,r.lanes=x,r}function hs(n,r,l,u){return n=mi(7,n,u,r),n.lanes=l,n}function Ul(n,r,l,u){return n=mi(22,n,u,r),n.elementType=O,n.lanes=l,n.stateNode={isHidden:!1},n}function pf(n,r,l){return n=mi(6,n,null,r),n.lanes=l,n}function mf(n,r,l){return r=mi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function Gx(n,r,l,u,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gt(0),this.expirationTimes=Gt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gt(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function gf(n,r,l,u,p,x,R,G,Z){return n=new Gx(n,r,l,G,Z),r===1?(r=1,x===!0&&(r|=8)):r=0,x=mi(3,null,null,r),n.current=x,x.stateNode=n,x.memoizedState={element:u,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ru(x),n}function Vx(n,r,l){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:u==null?null:""+u,children:n,containerInfo:r,implementation:l}}function i0(n){if(!n)return Lr;n=n._reactInternals;e:{if(ki(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if($n(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if($n(l))return Lp(n,l,r)}return r}function r0(n,r,l,u,p,x,R,G,Z){return n=gf(l,u,!0,n,p,x,R,G,Z),n.context=i0(null),l=n.current,u=Gn(),p=kr(l),x=lr(u,p),x.callback=r??null,Dr(l,x,p),n.current.lanes=p,cn(n,p,u),Zn(n,u),n}function Fl(n,r,l,u){var p=r.current,x=Gn(),R=kr(p);return l=i0(l),r.context===null?r.context=l:r.pendingContext=l,r=lr(x,R),r.payload={element:n},u=u===void 0?null:u,u!==null&&(r.callback=u),n=Dr(p,r,R),n!==null&&(bi(n,p,R,x),hl(n,p,R)),R}function Ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function s0(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function vf(n,r){s0(n,r),(n=n.alternate)&&s0(n,r)}function Wx(){return null}var o0=typeof reportError=="function"?reportError:function(n){console.error(n)};function _f(n){this._internalRoot=n}kl.prototype.render=_f.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Fl(n,r,null,null)},kl.prototype.unmount=_f.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;us(function(){Fl(null,n,null,null)}),r[ir]=null}};function kl(n){this._internalRoot=n}kl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Hi();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Ar.length&&r!==0&&r<Ar[l].priority;l++);Ar.splice(l,0,n),l===0&&qh(n)}};function xf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function a0(){}function Xx(n,r,l,u,p){if(p){if(typeof u=="function"){var x=u;u=function(){var de=Ol(R);x.call(de)}}var R=r0(r,u,n,0,null,!1,!1,"",a0);return n._reactRootContainer=R,n[ir]=R.current,Ko(n.nodeType===8?n.parentNode:n),us(),R}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var G=u;u=function(){var de=Ol(Z);G.call(de)}}var Z=gf(n,0,!1,null,null,!1,!1,"",a0);return n._reactRootContainer=Z,n[ir]=Z.current,Ko(n.nodeType===8?n.parentNode:n),us(function(){Fl(r,Z,l,u)}),Z}function zl(n,r,l,u,p){var x=l._reactRootContainer;if(x){var R=x;if(typeof p=="function"){var G=p;p=function(){var Z=Ol(R);G.call(Z)}}Fl(r,R,n,p)}else R=Xx(l,r,n,p,u);return Ol(R)}xn=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=ft(r.pendingLanes);l!==0&&(_n(r,l|1),Zn(r,nn()),(Ot&6)===0&&(to=nn()+500,Nr()))}break;case 13:us(function(){var u=ar(n,1);if(u!==null){var p=Gn();bi(u,n,1,p)}}),vf(n,1)}},wr=function(n){if(n.tag===13){var r=ar(n,134217728);if(r!==null){var l=Gn();bi(r,n,134217728,l)}vf(n,134217728)}},Si=function(n){if(n.tag===13){var r=kr(n),l=ar(n,r);if(l!==null){var u=Gn();bi(l,n,r,u)}vf(n,r)}},Hi=function(){return st},Nt=function(n,r){var l=st;try{return st=n,r()}finally{st=l}},ve=function(n,r,l){switch(r){case"input":if(ct(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var u=l[r];if(u!==n&&u.form===n.form){var p=il(u);if(!p)throw Error(t(90));De(u),ct(u,p)}}}break;case"textarea":J(n,l);break;case"select":r=l.value,r!=null&&yt(n,!!l.multiple,r,!1)}},Ne=uf,Be=us;var qx={usingClientEntryPoint:!1,Events:[Qo,Gs,il,pe,Te,uf]},ha={findFiberByHostInstance:ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Yx={bundleType:ha.bundleType,version:ha.version,rendererPackageName:ha.rendererPackageName,rendererConfig:ha.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Do(n),n===null?null:n.stateNode},findFiberByHostInstance:ha.findFiberByHostInstance||Wx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{K=Hl.inject(Yx),ue=Hl}catch{}}return Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qx,Jn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!xf(r))throw Error(t(200));return Vx(n,r,null,l)},Jn.createRoot=function(n,r){if(!xf(n))throw Error(t(299));var l=!1,u="",p=o0;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=gf(n,1,!1,null,null,l,!1,u,p),n[ir]=r.current,Ko(n.nodeType===8?n.parentNode:n),new _f(r)},Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Do(r),n=n===null?null:n.stateNode,n},Jn.flushSync=function(n){return us(n)},Jn.hydrate=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!0,l)},Jn.hydrateRoot=function(n,r,l){if(!xf(n))throw Error(t(405));var u=l!=null&&l.hydratedSources||null,p=!1,x="",R=o0;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(R=l.onRecoverableError)),r=r0(r,null,n,1,l??null,p,!1,x,R),n[ir]=r.current,Ko(n),u)for(n=0;n<u.length;n++)l=u[n],p=l._getVersion,p=p(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,p]:r.mutableSourceEagerHydrationData.push(l,p);return new kl(r)},Jn.render=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!1,l)},Jn.unmountComponentAtNode=function(n){if(!Bl(n))throw Error(t(40));return n._reactRootContainer?(us(function(){zl(null,null,n,!1,function(){n._reactRootContainer=null,n[ir]=null})}),!0):!1},Jn.unstable_batchedUpdates=uf,Jn.unstable_renderSubtreeIntoContainer=function(n,r,l,u){if(!Bl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return zl(n,r,l,!1,u)},Jn.version="18.3.1-next-f1338f8080-20240426",Jn}var m0;function ry(){if(m0)return Mf.exports;m0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Mf.exports=iy(),Mf.exports}var g0;function sy(){if(g0)return Gl;g0=1;var s=ry();return Gl.createRoot=s.createRoot,Gl.hydrateRoot=s.hydrateRoot,Gl}var oy=sy();const Ac=[{id:"bo",label:"Bo",color:"#3aa0ff",image:"./assets/bo.jpg"},{id:"vanessa",label:"Vanessa",color:"#ff5fa8",image:"./assets/vanessa.jpg"},{id:"lion",label:"Løve",color:"#ffb627",emoji:"🦁"},{id:"fox",label:"Ræv",color:"#ff7a33",emoji:"🦊"},{id:"crown",label:"Konge",color:"#ffd84d",emoji:"👑"},{id:"fire",label:"Ild",color:"#ff4838",emoji:"🔥"},{id:"guitar",label:"Rock",color:"#b56bff",emoji:"🎸"},{id:"beer",label:"Skål",color:"#52d17c",emoji:"🍺"},{id:"bunny",label:"Kanin",color:"#ff7fd4",emoji:"🐰"},{id:"unicorn",label:"Enhjørning",color:"#b084ff",emoji:"🦄"}],Na=Object.fromEntries(Ac.map(s=>[s.id,s])),_i=1023;function ay(){return{strikes:0,spares:0,gutters:0,bestRoll:0,splitsConverted:0}}function v0(s){return{...s,frames:Array.from({length:10},()=>[]),frame:0,done:!1,aimX:0,stats:ay()}}const ly=[[1,2,4],[0,2,3,4],[0,1,4,5],[1,4,6,7],[0,1,2,3,5,7,8],[2,4,8,9],[3,7],[3,4,6,8],[4,5,7,9],[5,8]];function lv(s){let e=0,t=s&_i;for(;t>0;)e+=t&1,t>>=1;return e}function cv(s){const e=s&_i;if((e&1)!==0)return!1;const t=[];for(let a=0;a<10;a++)(e&1<<a)!==0&&t.push(a);if(t.length<2)return!1;const i=new Set([t[0]]),o=[t[0]];for(;o.length>0;){const a=o.shift();for(const c of ly[a])(e&1<<c)!==0&&!i.has(c)&&(i.add(c),o.push(c))}return i.size<t.length}function uv(s){const e=[];s.forEach(a=>a.forEach(c=>e.push(c)));const t=[];let i=0,o=0;for(let a=0;a<10;a++){const c=s[a]||[];if(!c.length){t.push(null);continue}if(a===9){const f=c[0]===10||c.length>=2&&c[0]+c[1]===10?3:2;if(c.length<f){t.push(null);continue}o+=c.reduce((d,h)=>d+h,0),t.push(o);continue}if(c[0]===10){e.length>i+2?(o+=10+e[i+1]+e[i+2],t.push(o)):t.push(null),i+=1;continue}if(c.length<2){t.push(null),i+=c.length;continue}c[0]+c[1]===10?e.length>i+2?(o+=10+e[i+2],t.push(o)):t.push(null):(o+=c[0]+c[1],t.push(o)),i+=2}for(let a=0;a<10;a++)if(t[a]==null){for(let c=a+1;c<10;c++)t[c]=null;break}return t}function bc(s){const e=uv(s).filter(t=>t!=null);return e.length?e[e.length-1]:0}function cy(s,e){const t=[],i=f=>f===0?"–":String(f);if(!e)return s[0]===10?["","X"]:(s.length>0&&t.push(i(s[0])),s.length>1&&t.push(s[0]+s[1]===10?"/":i(s[1])),t);const o=s[0],a=s[1],c=s[2];return o!=null&&t.push(o===10?"X":i(o)),a!=null&&t.push(o===10?a===10?"X":i(a):o+a===10?"/":i(a)),c!=null&&t.push(o===10&&a<10?a+c===10?"/":c===10?"X":i(c):c===10?"X":o!==10&&o+a===10?i(c):a===10&&c===10?"X":i(c)),t}function uy(s,e){let t=0;for(let i=e;i>=0;i--){const o=s[i];if(!o||o.length===0)break;if(i===9){let a=0;for(let c=o.length-1;c>=0&&o[c]===10;c--)a++;if(a===0)return 0;if(t+=a,a<o.length)return t}else if(o[0]===10)t++;else break}return t}function fy(s,e,t,i,o,a,c=!1){const f=s[e],d=f.frame,h=f.frames[d],m=lv(t),g=Math.max(0,Math.min(m,i)),_=o&_i,v=g===m||_===0,E=m===10;h.push(g),g>f.stats.bestRoll&&(f.stats.bestRoll=g);let w="normal";v&&E?(w="strike",f.stats.strikes+=1):v?(w=a?"split_spare":"spare",f.stats.spares+=1,a&&(f.stats.splitsConverted+=1)):g===0&&(w=c?"gutter":"miss",c&&(f.stats.gutters+=1));let y="rack",S=!1;if(d<9)h.length===1&&h[0]===10||h.length===2?S=!0:y="keep";else{const b=h[0],U=h[1];h.length===1?y=b===10?"rack":"keep":h.length===2&&(b===10||b+U===10)?y=b===10&&U<10?"keep":"rack":S=!0}const A=y==="keep"&&cv(_),D=w==="strike"?uy(f.frames,d):0;let P=e,N=y==="rack"?_i:_,T=y==="keep"?A:!1,M=!1;if(S){f.frame>=9?f.done=!0:f.frame+=1;const b=s.length;let U=-1;for(let I=1;I<=b;I++){const H=(e+I)%b;if(!s[H].done){U=H;break}}U===-1?M=!0:P=U,N=_i,T=!1}return{nextCur:P,nextStandingMask:N,nextIsSplit:T,gameOver:M,resultKind:w,leftSplit:A,streakCount:D}}const xi=.68,vi=.83,Wn=11,Kr=Wn+1.25,Di=.13,dy=.075,hy=6,Tf=1.4,Rc=7.2,Mo=[];for(let s=0;s<4;s++)for(let e=0;e<=s;e++)Mo.push({x:(e-s/2)*.325,z:Wn+s*.268});function Yt(s,e,t){return Math.max(e,Math.min(t,s))}function fv(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function dv(s){const e=[];for(let t=0;t<Mo.length;t++){if((s&1<<t)===0)continue;const i=Mo[t];e.push({i:t,x:i.x,z:i.z,y:0,vx:0,vz:0,vy:0,yaw:0,vyaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0})}return e}function py(s){let e=0;for(const t of s)t.st===0&&!t.out&&(e|=1<<t.i);return e&_i}function ps(s){return dv(s).map(e=>({i:e.i,x:e.x,z:e.z,y:0,yaw:0,st:0,tilt:0,fx:0,fz:1,out:!1,wob:0}))}function Af(s){if(s.st===0)return{x:s.x,z:s.z,r:dy,vx:s.vx,vz:s.vz};const e=Math.sin(s.tilt)*.22;return{x:s.x+s.fx*e,z:s.z+s.fz*e,r:.088,vx:s.vx,vz:s.vz}}function _0(s,e,t,i,o){const a=t.x-s.x,c=t.z-s.z,f=Math.hypot(a,c),d=s.r+t.r;if(f>=d||f<1e-6)return 0;const h=a/f,m=c/f,g=d-f,_=1/e+1/i;s.x-=h*g*(1/e)/_,s.z-=m*g*(1/e)/_,t.x+=h*g*(1/i)/_,t.z+=m*g*(1/i)/_;const v=(t.vx-s.vx)*h+(t.vz-s.vz)*m;if(v>0)return 0;const w=-(1+(o?.58:.68))*v/_;return s.vx-=w*h/e,s.vz-=w*m/e,t.vx+=w*h/i,t.vz+=w*m/i,-v}function hv(s){const e=Number.isFinite(s.x)?Yt(s.x,-.54,.54):0,t=Number.isFinite(s.ang)?Yt(s.ang,-.2,.2):0,i=Number.isFinite(s.power)?Yt(s.power,3.8,11.5):7.5,o=Number.isFinite(s.spin)?Yt(s.spin,-1,1):0;return{x:e,ang:t,power:i,spin:o,bumpers:!!s.bumpers}}function It(s){return Math.round(s*1e3)/1e3}function my(s,e,t,i,o=!1){const a=hv(s),c=fv(i),f=1/120,d=4,h=f*d,m=7,g=dv(e&_i),_=g.length,v={x:a.x,z:0,vx:Math.sin(a.ang)*a.power,vz:Math.cos(a.ang)*a.power,spin:a.spin*.52,rot:0,gut:!1,gone:!1,hit:!1},E=[],w=[],y=[];let S=null,A=-1,D=-1;const P=()=>{E.push({x:It(v.x),z:It(v.z),rot:It(v.rot),gut:v.gut,gone:v.gone}),w.push(g.map(se=>({i:se.i,x:It(se.x),z:It(se.z),y:It(se.y),yaw:It(se.yaw),st:se.st,tilt:It(se.tilt),fx:It(se.fx),fz:It(se.fz),out:se.out,wob:It(se.wob)})))},N=(se,O,z,Y,W=.7)=>{if(se.st!==0)return;const B=Math.hypot(O,z)||1;se.st=1,se.fx=O/B+(c()-.5)*.42,se.fz=z/B+(c()-.3)*.32;const te=Math.hypot(se.fx,se.fz)||1;se.fx/=te,se.fz/=te,se.tilt=.05,se.vy=Math.max(se.vy,Yt(W*.28,.28,1.55)),se.vyaw=(c()-.5)*11,y.push({t:It(Y),kind:"topple",power:.7,x:It(se.x),z:It(se.z),pinIndex:se.i}),c()<.5&&y.push({t:It(Y),kind:"clink",power:.65,x:It(se.x),z:It(se.z)})};let T=0,M=0,b=0;for(P();T<m;){if(M++,T=M*f,!v.gone){const O=v.z<Rc?.45:1.85;v.gut||(v.vx+=v.spin*O*f);const z=Math.hypot(v.vx,v.vz);if(z>.01){const Y=v.z<Rc?.14:.24,W=Math.max(0,z-Y*f);v.vx*=W/z,v.vz*=W/z}if(v.x+=v.vx*f,v.z+=v.vz*f,v.rot+=z*f/Di,a.bumpers&&v.z<Wn-.35){const Y=xi-Di*.55;if(Math.abs(v.x)>Y){const W=Math.sign(v.x);v.x=W*Y,(Math.sign(v.vx)===W||Math.abs(v.vx)<.05)&&(v.vx=-v.vx*.84,Math.abs(v.vx)<.35&&(v.vx=-W*.45)),v.spin*=-.4,T-D>.15&&(D=T,y.push({t:It(T),kind:"boing",power:.9,x:It(v.x),z:It(v.z)}))}}else!v.gut&&Math.abs(v.x)>xi-.015&&v.z<Wn-.4&&(v.gut=!0,y.push({t:It(T),kind:"gutter",power:1,x:It(v.x),z:It(v.z)}));if(v.gut?(v.x=Math.sign(v.x)*(xi+.075),v.vx=0):Math.abs(v.x)>vi-Di&&(v.x=Math.sign(v.x)*(vi-Di),v.vx*=-.25),(v.z>Kr+.45||z<.35&&v.z>1)&&(v.gone=!0),!v.gut){const Y={x:v.x,z:v.z,r:Di,vx:v.vx,vz:v.vz};for(const W of g){if(W.out)continue;const B=Af(W),te=B.x,Le=B.z,re=_0(Y,hy,B,Tf,!0);re>0&&(W.x+=B.x-te,W.z+=B.z-Le,W.vx=B.vx,W.vz=B.vz,v.x=Y.x,v.z=Y.z,v.vx=Y.vx,v.vz=Y.vz,v.hit||(v.hit=!0,S=It(T)),T-A>.028&&(A=T,y.push({t:It(T),kind:"clack",power:It(Yt(re/6,.2,1)),x:It(W.x),z:It(W.z),pinIndex:W.i})),W.st===0?N(W,W.vx,W.vz,T,re):(W.vy=Math.max(W.vy,Yt(re*.22,.2,1.35)),W.vyaw+=(c()-.5)*8))}}}for(let O=0;O<g.length;O++)for(let z=O+1;z<g.length;z++){const Y=g[O],W=g[z];if(Y.out||W.out||Y.st===0&&W.st===0&&Math.hypot(Y.vx,Y.vz)+Math.hypot(W.vx,W.vz)<.04)continue;const B=Af(Y),te=Af(W),Le=B.x,re=B.z,_e=te.x,Ee=te.z,Re=_0(B,Tf,te,Tf,!1);Re>0&&(Y.x+=B.x-Le,Y.z+=B.z-re,W.x+=te.x-_e,W.z+=te.z-Ee,Y.vx=B.vx,Y.vz=B.vz,W.vx=te.vx,W.vz=te.vz,Re>.32?(T-A>.032&&(A=T,y.push({t:It(T),kind:"clack",power:It(Yt(Re/4,.18,1)),x:It((Y.x+W.x)/2),z:It((Y.z+W.z)/2)})),Y.st===0&&N(Y,Y.vx,Y.vz,T,Re),W.st===0&&N(W,W.vx,W.vz,T,Re)):(Y.wob=Math.max(Y.wob,.55),W.wob=Math.max(W.wob,.55)))}for(const O of g){if(O.out)continue;O.st===1&&(O.tilt+=(2.7+O.tilt*9.5)*f,O.vx+=O.fx*.95*f,O.vz+=O.fz*.95*f,O.tilt>=Math.PI/2&&(O.tilt=Math.PI/2,O.st=2,y.push({t:It(T),kind:"thud",power:.75,x:It(O.x+O.fx*.35),z:It(O.z+O.fz*.35),pinIndex:O.i})));const z=Math.hypot(O.vx,O.vz),Y=O.st===0?2.9:2.1;if(z>0){const W=Math.max(0,z-Y*f);O.vx*=W/z,O.vz*=W/z}O.x+=O.vx*f,O.z+=O.vz*f,(O.y>0||O.vy>0)&&(O.vy-=9.8*f,O.y+=O.vy*f,O.y<=0&&(O.y=0,Math.abs(O.vy)>.65?O.vy*=-.26:O.vy=0)),Math.abs(O.vyaw)>.05&&(O.yaw+=O.vyaw*f,O.vyaw*=O.st===2?.96:.99),O.wob>0&&(O.wob=Math.max(0,O.wob-f*1.2)),Math.abs(O.x)>xi+.04&&(O.st===0&&N(O,Math.sign(O.x),.3,T),Math.abs(O.x)>vi&&(O.x=Math.sign(O.x)*vi,O.vx=0)),O.z>Kr+.15&&(O.st===0&&N(O,O.vx,1,T),O.z>Kr+.6&&(O.out=!0)),O.z<Wn-2.5&&(O.z=Wn-2.5,O.vz=0)}M%d===0&&P();const se=g.every(O=>O.out||O.st!==1&&Math.hypot(O.vx,O.vz)<.045);if(v.gone&&se&&T>.9){if(b+=f,b>=.35){M%d!==0&&P();break}}else b=0}const U=py(g),I=lv(U),H=Math.max(0,_-I),V=I===0,k=_===10;let $="normal";V&&k?$="strike":V?$=o?"split_spare":"spare":H===0&&($=v.gut?"gutter":"miss");const ie=!V&&cv(U);return{playerIndex:t,input:a,seed:i,dt:h,duration:It(T),ballFrames:E,pinFrames:w,events:y,knocked:H,standingAfterMask:U,resultKind:$,leftSplit:ie,strikeImpactTime:$==="strike"?S:null}}function gy(s,e,t){const i=[];for(let v=0;v<10;v++)(s&1<<v)!==0&&i.push(Mo[v]);const o=e==="easy"?.2:e==="normal"?.085:.025,a=e==="easy"?.055:e==="normal"?.022:.008;let c=t()<.5?.11:-.11;if(i.length>0&&i.length<10){let v=0;for(const E of i)v+=E.x;c=v/i.length}const f=Yt((e==="pro"?.18*-Math.sign(c||1):c*.45)+(t()-.5)*o,-.48,.48),d=Math.atan2(c-f,Wn),h=e!=="easy"&&i.length===10&&t()<.65,m=h?Yt(-Math.sign(f||1)*(.28+t()*.25),-.6,.6):(t()-.5)*.18,g=Yt(d+(h?-m*.085:0)+(t()-.5)*a,-.14,.14),_=e==="easy"?6.2+t()*2.8:e==="normal"?7.8+t()*2:8.8+t()*1.4;return hv({x:f,ang:g,power:_,spin:m})}const bf={voice:"./assets/skidespraeller.mp3",hit:"./assets/kegle_hit.mp3",bell:"./assets/koklokke.mp3"},pv="skidespraeller_audio_v3";function vy(){try{const s=localStorage.getItem(pv);if(s)return{sfxOn:JSON.parse(s).sfxOn!==!1}}catch{}return{sfxOn:!0}}function x0(s){try{localStorage.setItem(pv,JSON.stringify(s))}catch{}}function ma(s,e,t){return Math.max(e,Math.min(t,s))}function _y(s){try{s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}const Gr=s=>440*Math.pow(2,(s-69)/12);class xy{constructor(){$e(this,"ac",null);$e(this,"master",null);$e(this,"sfxBus",null);$e(this,"noiseBuf",null);$e(this,"rumbleNode",null);$e(this,"clipPool",{voice:[],hit:[],bell:[]});$e(this,"clipUnlocked",{voice:!1,hit:!1,bell:!1});$e(this,"clipUnlocking",{voice:!1,hit:!1,bell:!1});$e(this,"voiceBuf",null);$e(this,"voiceLoading",!1);$e(this,"voicePendingAt",0);$e(this,"prefs",vy());$e(this,"lastClack",0);$e(this,"bellNext",0)}get sfxEnabled(){return this.prefs.sfxOn}ensureContext(){if(!this.ac)try{const e=window,t=e.AudioContext||e.webkitAudioContext;if(!t)return null;this.ac=new t;const i=this.ac.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=10,i.ratio.value=4,this.master=this.ac.createGain(),this.master.gain.value=1,this.sfxBus=this.ac.createGain(),this.sfxBus.gain.value=this.prefs.sfxOn?1.1:0,this.sfxBus.connect(this.master),this.master.connect(i),i.connect(this.ac.destination)}catch{this.ac=null}return this.ac&&this.ac.state!=="running"&&_y(this.ac.resume()),this.ac}makeClipEl(e){try{const t=document.createElement("audio");return t.preload="auto",t.setAttribute("playsinline",""),t.playsInline=!0,t.src=bf[e],t.load(),t}catch{return null}}poolFor(e){const t=this.clipPool[e];if(!t.length){const i=e==="voice"?1:4;for(let o=0;o<i;o++){const a=this.makeClipEl(e);a&&t.push(a)}}return t}loadVoiceBuffer(){!this.ac||this.voiceBuf||this.voiceLoading||(this.voiceLoading=!0,fetch(bf.voice).then(e=>e.arrayBuffer()).then(e=>{if(!this.ac){this.voiceLoading=!1;return}return this.ac.decodeAudioData(e)}).then(e=>{this.voiceLoading=!1,e&&(this.voiceBuf=e,this.voicePendingAt&&performance.now()-this.voicePendingAt<3500&&this.playVoiceWeb(),this.voicePendingAt=0)}).catch(()=>{this.voiceLoading=!1}))}unlock(){try{const t=navigator;t.audioSession&&(t.audioSession.type="playback")}catch{}const e=this.ensureContext();if(e){try{const t=e.createBuffer(1,1,22050),i=e.createBufferSource();i.buffer=t,i.connect(e.destination),i.start(0)}catch{}this.loadVoiceBuffer()}Object.keys(bf).forEach(t=>{if(this.clipUnlocked[t]||this.clipUnlocking[t])return;const i=this.poolFor(t);if(!i.length)return;this.clipUnlocking[t]=!0;let o=i.length;i.forEach(a=>{const c=f=>{if(f&&a.volume===0)try{a.pause(),a.currentTime=0}catch{}a.volume===0&&(a.volume=1),o--,o<=0&&(this.clipUnlocking[t]=!1,f&&(this.clipUnlocked[t]=!0))};try{a.muted=!1,a.volume=0;const f=a.play();f&&typeof f.then=="function"?f.then(()=>c(!0),()=>c(!1)):c(!0)}catch{c(!1)}})})}setSfxEnabled(e){this.prefs.sfxOn=e,x0(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=e?1.1:0),e||(this.rumbleStop(),this.voicePendingAt=0,Object.keys(this.clipPool).forEach(t=>{this.clipPool[t].forEach(i=>{try{i.pause()}catch{}})}))}playClip(e,t=1){if(!this.prefs.sfxOn)return!1;const i=this.poolFor(e);if(!i.length)return!1;let o=i.find(a=>a.paused||a.ended);if(!o){o=i[0];for(const a of i)a.currentTime>o.currentTime&&(o=a)}try{o.pause(),o.currentTime=0,o.muted=!1,o.volume=ma(t,0,1);const a=o.play();return a&&typeof a.then=="function"&&a.then(()=>{this.clipUnlocked[e]=!0},()=>{e==="voice"&&this.playVoiceWeb()}),!0}catch{return!1}}playVoiceWeb(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus)){if(!this.voiceBuf){this.voicePendingAt=performance.now(),this.loadVoiceBuffer();return}try{const t=e.createBufferSource();t.buffer=this.voiceBuf;const i=e.createGain();i.gain.value=1.4,t.connect(i),i.connect(this.sfxBus),t.start(0)}catch{}}}playSkide(){this.prefs.sfxOn&&(this.playClip("voice",1)||this.playVoiceWeb())}testSound(){this.prefs.sfxOn=!0,x0(this.prefs),this.sfxBus&&(this.sfxBus.gain.value=1.1),this.unlock(),this.playSkide(),window.setTimeout(()=>this.playBell(.42),850)}getNoise(){const e=this.ac;if(!this.noiseBuf){this.noiseBuf=e.createBuffer(1,e.sampleRate,e.sampleRate);const t=this.noiseBuf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}return this.noiseBuf}tone(e,t,i={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const o=this.ac.currentTime+(i.delay??0),a=this.ac.createOscillator(),c=this.ac.createGain();a.type=i.type??"sine",a.frequency.setValueAtTime(e,o),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i.vol??.22,o+(i.attack??.012)),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c),c.connect(this.sfxBus),a.start(o),a.stop(o+t+.05)}catch{}}noise(e,t={}){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const i=this.ac.currentTime+(t.delay??0),o=this.ac.createBufferSource(),a=this.ac.createBiquadFilter(),c=this.ac.createGain();o.buffer=this.getNoise(),o.loop=!0,a.type=t.type??"lowpass",a.Q.value=t.q??1,a.frequency.setValueAtTime(t.f??1200,i),t.to&&a.frequency.exponentialRampToValueAtTime(t.to,i+e),t.attack?(c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(t.vol??.28,i+t.attack)):c.gain.setValueAtTime(t.vol??.28,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),o.connect(a),a.connect(c),c.connect(this.sfxBus),o.start(i),o.stop(i+e+.05)}catch{}}cowbell(e=.28,t=.45,i=0,o=1){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn))try{const a=this.ac.currentTime+i,c=this.ac.createBiquadFilter(),f=this.ac.createGain();c.type="bandpass",c.frequency.value=2100*o,c.Q.value=.9,f.gain.setValueAtTime(1e-4,a),f.gain.exponentialRampToValueAtTime(e,a+.003),f.gain.exponentialRampToValueAtTime(e*.32,a+.06),f.gain.exponentialRampToValueAtTime(1e-4,a+t),[562,845].forEach(m=>{const g=this.ac.createOscillator();g.type="square",g.frequency.value=m*o,g.connect(c),g.start(a),g.stop(a+t+.05)});const d=this.ac.createOscillator(),h=this.ac.createGain();d.type="triangle",d.frequency.value=562*o,h.gain.value=.32,d.connect(h),h.connect(f),d.start(a),d.stop(a+t+.05),c.connect(f),f.connect(this.sfxBus),this.noise(.025,{type:"highpass",f:4e3,vol:e*.45,delay:i})}catch{}}playBell(e=.32){if(!this.prefs.sfxOn)return;if(!this.ac){this.playClip("bell",ma(e*2.1,.3,1));return}const t=this.ac.currentTime;this.bellNext=Math.max(this.bellNext,t);const i=this.bellNext-t;i>1.2||(this.cowbell(e,.48,i,.96+Math.random()*.08),this.playClip("bell",ma(e*2.1,.3,1)),this.bellNext+=.1)}wood(e,t,i=.12,o=0){[1,1.9,3.1].forEach((a,c)=>this.tone(e*.28*a,i/(1+c*.8),{type:"triangle",vol:t*1.3/(1+c),delay:o,attack:.001}))}click(){this.tone(900,.055,{type:"square",vol:.06})}whoosh(e){this.noise(.42,{type:"bandpass",f:380,to:2200,vol:.18+e*.1,q:1.4}),this.tone(210,.28,{type:"sine",to:90,vol:.12})}clack(e){if(!this.prefs.sfxOn||(this.playClip("hit",ma(e,.35,1)),!this.ac))return;const t=this.ac.currentTime;if(t-this.lastClack<.028)return;this.lastClack=t;const i=ma(e,.18,1);this.noise(.065,{type:"highpass",f:3e3,vol:.28*i}),this.wood(1700+Math.random()*1400,.2*i,.12),this.tone(300+Math.random()*100,.1,{type:"sine",to:140,vol:.16*i})}thud(){this.prefs.sfxOn&&(this.playClip("hit",.72),this.noise(.11,{type:"bandpass",f:2400,vol:.16,q:1.5}),this.wood(1100+Math.random()*600,.11,.11),this.tone(120,.11,{type:"sine",to:60,vol:.14}))}clink(e=.6){const t=1900+Math.random()*900;this.wood(t,.13*e),this.wood(t*1.13,.08*e,.1,.032),this.noise(.035,{type:"highpass",f:5e3,vol:.1*e})}boing(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(560,t+.08),i.frequency.exponentialRampToValueAtTime(240,t+.16),i.frequency.exponentialRampToValueAtTime(490,t+.24),i.frequency.exponentialRampToValueAtTime(300,t+.36);const a=e.createOscillator(),c=e.createGain();a.frequency.value=26,c.gain.value=34,a.connect(c),c.connect(i.frequency),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.42,t+.015),o.gain.exponentialRampToValueAtTime(1e-4,t+.39),i.connect(o),o.connect(this.sfxBus),i.start(t),a.start(t),i.stop(t+.42),a.stop(t+.42)}catch{}}slideWhistleDown(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(1350,t),i.frequency.exponentialRampToValueAtTime(230,t+.62),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(1e-4,t+.66),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.68),this.noise(.5,{type:"bandpass",f:1800,to:500,vol:.05,q:4})}catch{}}slideWhistleUp(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(320,t),i.frequency.exponentialRampToValueAtTime(1450,t+.26),o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.22,t+.03),o.gain.exponentialRampToValueAtTime(1e-4,t+.3),i.connect(o),o.connect(this.sfxBus),i.start(t),i.stop(t+.32)}catch{}}honk(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();!e||!this.sfxBus||[0,.17].forEach(t=>{try{const i=e.currentTime+t,o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1080,o.Q.value=2.4;const a=e.createGain();a.gain.setValueAtTime(.001,i),a.gain.exponentialRampToValueAtTime(.36,i+.012),a.gain.exponentialRampToValueAtTime(1e-4,i+.13),[330,415].forEach(c=>{const f=e.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(c,i),f.frequency.linearRampToValueAtTime(c*.94,i+.12),f.connect(o),f.start(i),f.stop(i+.15)}),o.connect(a),a.connect(this.sfxBus)}catch{}})}fartPffft(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createOscillator(),o=e.createOscillator(),a=e.createGain(),c=e.createBiquadFilter(),f=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(76,t),i.frequency.exponentialRampToValueAtTime(42,t+.42),o.type="sine",o.frequency.setValueAtTime(28,t),o.frequency.linearRampToValueAtTime(17,t+.42),a.gain.value=.2,c.type="lowpass",c.frequency.setValueAtTime(340,t),c.frequency.linearRampToValueAtTime(160,t+.42),f.gain.setValueAtTime(.001,t),f.gain.exponentialRampToValueAtTime(.42,t+.025),f.gain.exponentialRampToValueAtTime(1e-4,t+.44),o.connect(a),a.connect(f.gain),i.connect(c),c.connect(f),f.connect(this.sfxBus),i.start(t),o.start(t),i.stop(t+.46),o.stop(t+.46),this.noise(.36,{type:"bandpass",f:560,to:210,vol:.16,q:1.6})}catch{}}partyHorn(){if(!this.prefs.sfxOn)return;const e=this.ensureContext();if(!(!e||!this.sfxBus))try{const t=e.currentTime,i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(750,t),i.frequency.exponentialRampToValueAtTime(1600,t+.25),i.Q.value=1.8;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.exponentialRampToValueAtTime(.3,t+.03),o.gain.setValueAtTime(.26,t+.34),o.gain.exponentialRampToValueAtTime(1e-4,t+.56),["sawtooth","square"].forEach((a,c)=>{const f=e.createOscillator();f.type=a,f.frequency.setValueAtTime(260+c*8,t),f.frequency.exponentialRampToValueAtTime(520+c*12,t+.2),f.connect(i),f.start(t),f.stop(t+.58)}),i.connect(o),o.connect(this.sfxBus),[76,79,84,88].forEach((a,c)=>this.tone(Gr(a),.2,{type:"triangle",vol:.11,delay:.18+c*.05}))}catch{}}bunnyHop(){this.prefs.sfxOn&&(this.tone(380,.11,{type:"sine",to:880,vol:.22,delay:0}),this.tone(520,.12,{type:"sine",to:1120,vol:.2,delay:.1}))}taDa(){this.prefs.sfxOn&&([60,64,67].forEach(e=>this.tone(Gr(e),.22,{type:"triangle",vol:.14,delay:0})),[67,71,74,79].forEach(e=>this.tone(Gr(e),.85,{type:"triangle",vol:.16,delay:.18})),this.partyHorn())}gutter(){this.noise(.35,{type:"lowpass",f:400,to:120,vol:.35}),this.tone(140,.3,{type:"square",to:70,vol:.06}),this.slideWhistleDown(),Math.random()<.45&&window.setTimeout(()=>this.fartPffft(),420)}sad(){[64,63,62,61].forEach((e,t)=>this.tone(Gr(e-12),t===3?.75:.3,{type:"sawtooth",vol:.055,delay:t*.28}))}spare(){this.cowbell(.34,.3,0),this.cowbell(.38,1.2,.16),this.partyHorn(),[67,72,76,79].forEach((e,t)=>this.tone(Gr(e),.3,{type:"triangle",vol:.14,delay:t*.08}))}strike(){[0,.13,.26,.39].forEach(e=>this.cowbell(.34,.35,e)),this.cowbell(.42,2,.55),this.cowbell(.25,2,.55,1.5),window.setTimeout(()=>this.partyHorn(),220),[60,64,67,72,76,79,84].forEach((e,t)=>{this.tone(Gr(e),.35,{type:"square",vol:.05,delay:t*.065}),this.tone(Gr(e),.4,{type:"triangle",vol:.12,delay:t*.065})})}sweep(){this.noise(.85,{type:"bandpass",f:300,to:900,vol:.18,q:1,attack:.18})}over(){this.taDa(),[60,64,67,72,67,72,76,79].forEach((e,t)=>this.tone(Gr(e),.3,{type:"triangle",vol:.12,delay:t*.12}))}rumbleStart(){if(!(!this.ac||!this.sfxBus||!this.prefs.sfxOn||this.rumbleNode))try{const e=this.ac.createBufferSource(),t=this.ac.createBiquadFilter(),i=this.ac.createGain();e.buffer=this.getNoise(),e.loop=!0,t.type="lowpass",t.frequency.value=160,t.Q.value=2,i.gain.value=1e-4,e.connect(t),t.connect(i),i.connect(this.sfxBus),e.start(),this.rumbleNode={s:e,g:i,fl:t}}catch{}}rumbleSet(e){if(this.rumbleNode&&this.ac)try{this.rumbleNode.g.gain.setTargetAtTime(e*.5,this.ac.currentTime,.05),this.rumbleNode.fl.frequency.setTargetAtTime(120+e*140,this.ac.currentTime,.1)}catch{}}rumbleStop(){if(this.rumbleNode){try{this.ac&&this.rumbleNode.g.gain.setTargetAtTime(1e-4,this.ac.currentTime,.08);const e=this.rumbleNode.s;window.setTimeout(()=>{try{e.stop()}catch{}},360)}catch{}this.rumbleNode=null}}}const ut=new xy;function yy({showMenuBtn:s,sfxOn:e,kidsMode:t,onToggleSfx:i,onToggleKidsMode:o,onPlayFunny:a,onTestSound:c,onMenu:f}){const[d,h]=Ft.useState(!1);return Q.jsxs("div",{className:"corner-controls",children:[s&&Q.jsxs(Q.Fragment,{children:[Q.jsx("button",{type:"button",className:`round-btn ${t?"kids-active":""}`,style:{fontSize:20},onClick:o,"aria-label":t?"Slå børne-sjov fra":"Slå børne-sjov til",title:"Børne-sjov (kaniner, regnbue & bander)",children:"🐰"}),Q.jsx("button",{type:"button",className:"round-btn",onClick:()=>{h(!1),f()},"aria-label":"Til forsiden",children:"Menu"})]}),Q.jsxs("div",{style:{position:"relative"},children:[Q.jsx("button",{type:"button",className:"round-btn",style:{opacity:e?1:.6,fontSize:18},onClick:()=>h(m=>!m),"aria-label":"Lydindstillinger",children:e?"🔊":"🔇"}),d&&Q.jsxs("div",{className:"audio-popover",children:[Q.jsxs("button",{type:"button",className:"audio-toggle",onClick:i,children:[Q.jsx("span",{children:"Lyd"}),Q.jsx("span",{children:e?"TIL":"FRA"})]}),Q.jsxs("button",{type:"button",className:"audio-toggle",style:{background:"rgba(50,155,65,0.45)"},onClick:c,children:[Q.jsx("span",{children:"Test lyd"}),Q.jsx("span",{children:"🔔"})]}),Q.jsx("div",{className:"soundboard-label",children:"Sjove lyde:"}),Q.jsxs("div",{className:"soundboard-grid",children:[Q.jsx("button",{type:"button",className:"funny-btn",onClick:()=>a("fart"),children:"💨 Prut"}),Q.jsx("button",{type:"button",className:"funny-btn",onClick:()=>a("horn"),children:"📯 Trut"}),Q.jsx("button",{type:"button",className:"funny-btn",onClick:()=>a("honk"),children:"🤡 Dyt"}),Q.jsx("button",{type:"button",className:"funny-btn",onClick:()=>a("boing"),children:"🐰 Boing"})]})]})]})]})}function Ss({avatar:s,size:e,active:t,color:i}){const o=Na[s]??Na.bo,a=t?i||o.color:"#ffb627";return Q.jsx("div",{className:"avatar-circle",style:{width:e,height:e,border:`${e>=50?3:2.5}px solid ${a}`,boxShadow:t?`0 0 12px ${a}`:"0 2px 0 rgba(0,0,0,0.3)",fontSize:Math.round(e*.56)},children:o.image?Q.jsx("img",{src:o.image,alt:o.label}):Q.jsx("span",{"aria-hidden":"true",children:o.emoji||"🎳"})})}function Sy({players:s,isOnline:e,isHost:t,newRecord:i,onRematch:o,onMenu:a}){var m;const c=s.map(g=>({p:g,score:bc(g.frames)})).sort((g,_)=>_.score-g.score),f=((m=c[0])==null?void 0:m.score)??0,d=c.filter(g=>g.score===f),h=d.length>1?"Uafgjort! 🤝":`${d[0].p.name} vinder! 🏆`;return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[i&&Q.jsx("div",{style:{display:"inline-block",background:"#c8102e",color:"#fff",fontWeight:900,fontSize:12.5,padding:"3px 11px",borderRadius:999,marginBottom:6},children:"🔥 NY HIGHSCORE!"}),Q.jsx("h2",{style:{fontSize:30},children:h}),Q.jsx("div",{className:"stack",style:{marginTop:10,marginBottom:14},children:c.map(({p:g,score:_},v)=>{const E=_===f;return Q.jsxs("div",{className:"roster-item",style:{borderColor:E?"#c8102e":"#e0a542",borderWidth:E?3:2,background:E?"rgba(255,248,220,0.96)":"rgba(255,255,255,0.72)"},children:[Q.jsx("div",{style:{fontWeight:900,fontSize:18,width:28,textAlign:"center"},children:v===0?"🥇":v===1?"🥈":v===2?"🥉":`#${v+1}`}),Q.jsx(Ss,{avatar:g.avatar,size:E?48:38,active:E,color:g.color}),Q.jsxs("div",{style:{flex:1,minWidth:0},children:[Q.jsxs("div",{style:{fontWeight:900,fontSize:16},children:[g.name,g.isAi?" (AI)":""]}),Q.jsxs("div",{style:{fontSize:12,opacity:.78},children:[g.stats.strikes," strikes · ",g.stats.spares," spares · ",g.stats.gutters," render"]})]}),Q.jsx("div",{style:{fontWeight:900,fontSize:24,color:"#c8102e"},children:_})]},g.id)})}),!e||t?Q.jsx("button",{type:"button",className:"btn-primary",onClick:o,children:"En omgang til! 🎳"}):Q.jsx("div",{style:{fontWeight:800,fontSize:14,color:"#7d3600",marginBottom:6},children:"Venter på at værten starter en omgang til..."}),Q.jsx("button",{type:"button",className:"btn-ghost",style:{marginTop:10,width:"100%"},onClick:a,children:"Til forsiden"})]})})}const My=[{id:"p1",name:"Bo",avatar:"bo",isAi:!1,aiLevel:"normal"},{id:"p2",name:"Vanessa",avatar:"vanessa",isAi:!1,aiLevel:"normal"}],y0=["lion","fox","crown","fire"];function Ey({onStart:s,onCancel:e}){const[t,i]=Ft.useState(My),[o,a]=Ft.useState(null),c=(m,g)=>{i(_=>_.map((v,E)=>E===m?{...v,...g}:v))},f=()=>{if(t.length>=4)return;const m=t.length;i(g=>[...g,{id:`p${Date.now()}-${m}`,name:`Spiller ${m+1}`,avatar:y0[(m-2)%y0.length]||"lion",isAi:!1,aiLevel:"normal"}])},d=m=>{t.length<=2||(i(g=>g.filter((_,v)=>v!==m)),a(null))},h=()=>{const m=t.map((g,_)=>({id:g.id,name:g.name.trim()||`Spiller ${_+1}`,avatar:g.avatar,color:Na[g.avatar].color,isAi:g.isAi,aiLevel:g.aiLevel}));s(m)};return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"👥 Lokal kamp"}),Q.jsx("div",{style:{fontSize:13.5,marginBottom:10},children:"2–4 spillere skiftes på samme iPhone/iPad (eller spil mod AI)"}),Q.jsx("div",{className:"stack",children:t.map((m,g)=>Q.jsxs("div",{style:{background:"rgba(255,255,255,0.78)",border:"2px solid #d4902b",borderRadius:16,padding:9,display:"flex",flexDirection:"column",gap:7},children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[Q.jsx("button",{type:"button",onClick:()=>a(o===g?null:g),style:{background:"none",border:"none",padding:0,cursor:"pointer"},"aria-label":"Vælg billede",children:Q.jsx(Ss,{avatar:m.avatar,size:40,active:!0})}),Q.jsx("input",{className:"text-input",value:m.name,maxLength:18,onChange:_=>c(g,{name:_.target.value}),placeholder:`Spiller ${g+1}`,style:{flex:1,padding:"7px 10px"}}),t.length>2&&Q.jsx("button",{type:"button",className:"btn-chip",onClick:()=>d(g),"aria-label":"Fjern spiller",children:"✕"})]}),o===g&&Q.jsx("div",{className:"avatar-picker",children:Ac.map(_=>Q.jsx("button",{type:"button",className:`avatar-opt ${m.avatar===_.id?"selected":""}`,style:{borderColor:_.color},onClick:()=>{c(g,{avatar:_.id}),a(null)},children:_.image?Q.jsx("img",{src:_.image,alt:_.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):_.emoji},_.id))}),Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,justifyContent:"space-between"},children:[Q.jsx("button",{type:"button",className:"btn-chip",style:{background:m.isAi?"#3aa0ff":"rgba(255,255,255,0.9)",color:m.isAi?"#fff":"#5a2a08",borderColor:m.isAi?"#1e6ec7":"#d4902b"},onClick:()=>c(g,{isAi:!m.isAi}),children:m.isAi?"🤖 AI-spiller":"🧑 Menneske"}),m.isAi&&Q.jsx("div",{style:{display:"flex",gap:4},children:["easy","normal","pro"].map(_=>Q.jsx("button",{type:"button",className:"btn-chip",style:{padding:"5px 9px",background:m.aiLevel===_?"#c8102e":"rgba(255,255,255,0.9)",color:m.aiLevel===_?"#fff":"#5a2a08",borderColor:m.aiLevel===_?"#6a0a18":"#d4902b"},onClick:()=>c(g,{aiLevel:_}),children:_==="easy"?"Let":_==="normal"?"Normal":"Pro"},_))})]})]},m.id))}),t.length<4&&Q.jsxs("button",{type:"button",className:"btn-chip",style:{marginTop:9,width:"100%"},onClick:f,children:["+ Tilføj spiller (",t.length,"/4)"]}),Q.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:e,children:"Tilbage"}),Q.jsx("button",{type:"button",className:"btn-primary",onClick:h,children:"Start kamp! 🎳"})]})]})})}const mv="skidespraeller_highscores_v2",gv="skidespraeller_profile_v2";function vv(){try{const s=localStorage.getItem(mv);if(s){const e=JSON.parse(s);return{boWins:e.boWins??0,vanessaWins:e.vanessaWins??0,draws:e.draws??0,gamesPlayed:e.gamesPlayed??0,topScores:Array.isArray(e.topScores)?e.topScores.slice(0,8):[]}}}catch{}return{boWins:0,vanessaWins:0,draws:0,gamesPlayed:0,topScores:[]}}function S0(s){var d;const e=vv(),t=((d=e.topScores[0])==null?void 0:d.score)??0;let i=!1;e.gamesPlayed+=1;const o=s.map(h=>({p:h,score:bc(h.frames)})).sort((h,m)=>m.score-h.score),a=o.find(h=>h.p.avatar==="bo"||h.p.name.toLowerCase()==="bo"),c=o.find(h=>h.p.avatar==="vanessa"||h.p.name.toLowerCase()==="vanessa");a&&c&&(a.score>c.score?e.boWins+=1:c.score>a.score?e.vanessaWins+=1:e.draws+=1);const f=new Date().toLocaleDateString("da-DK",{day:"numeric",month:"short"});for(const h of o)h.p.isAi||(h.score>t&&h.score>0&&(i=!0),h.score>0&&e.topScores.push({name:h.p.name,avatar:h.p.avatar,score:h.score,strikes:h.p.stats.strikes,date:f}));e.topScores.sort((h,m)=>m.score-h.score),e.topScores=e.topScores.slice(0,8);try{localStorage.setItem(mv,JSON.stringify(e))}catch{}return i}function wy(){try{const s=localStorage.getItem(gv);if(s){const e=JSON.parse(s);if(e.name&&e.avatar)return{name:e.name,avatar:e.avatar}}}catch{}return{name:"Bo",avatar:"bo"}}function Rf(s,e){try{localStorage.setItem(gv,JSON.stringify({name:s,avatar:e}))}catch{}}function Ty({kidsMode:s,onToggleKidsMode:e,onQuickPlay:t,onOpenOnline:i,onOpenLocalSetup:o,onTestSound:a}){const[c,f]=Ft.useState(!1),[d,h]=Ft.useState(!1),m=vv();return Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("div",{className:"duo-frame",children:Q.jsx("img",{src:"./assets/duo.jpg",alt:"Bo og Vanessa"})}),Q.jsxs("h1",{className:"game-title",children:["Skidespræller",Q.jsx("br",{}),"Bowling"]}),Q.jsx("div",{className:"game-sub",children:"Bo & Vanessa · v2 Multiplayer"}),Q.jsxs("div",{className:"stack",children:[Q.jsx("button",{className:"btn-primary",onClick:t,children:"🎳 Hurtigt spil (Bo vs Vanessa)"}),Q.jsx("button",{className:"btn-amber",onClick:i,children:"🌐 Online Multiplayer (iPhone / iPad)"}),Q.jsx("button",{className:"btn-amber",onClick:o,children:"👥 Lokal kamp (2–4 spillere / AI)"}),Q.jsxs("button",{type:"button",className:`btn-kids-toggle ${s?"on":""}`,onClick:e,children:["🐰 Børne-sjov (kaniner & bander): ",s?"TIL":"FRA"]})]}),Q.jsxs("div",{className:"row-btns",children:[Q.jsx("button",{className:"btn-green",onClick:a,children:"🔊 Test lyd"}),Q.jsx("button",{className:"btn-ghost",onClick:()=>f(g=>!g),children:"🏆 Highscore"})]}),c&&Q.jsxs("div",{style:{marginTop:10,padding:10,borderRadius:16,background:"rgba(255,255,255,0.75)",border:"2px solid #d4902b",textAlign:"left",fontSize:13.5},children:[Q.jsxs("div",{style:{fontWeight:900,marginBottom:4,textAlign:"center"},children:["Bo ",m.boWins," – ",m.vanessaWins," Vanessa (",m.draws," uafgjort)"]}),m.topScores.length===0?Q.jsx("div",{style:{textAlign:"center",opacity:.75},children:"Ingen kampe gemt endnu."}):Q.jsx("div",{style:{display:"flex",flexDirection:"column",gap:4},children:m.topScores.slice(0,5).map((g,_)=>Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[Q.jsxs("b",{style:{width:16},children:["#",_+1]}),Q.jsx(Ss,{avatar:g.avatar,size:22}),Q.jsx("span",{style:{flex:1,fontWeight:800},children:g.name}),Q.jsxs("span",{style:{opacity:.7,fontSize:12},children:[g.strikes," X"]}),Q.jsx("b",{style:{color:"#c8102e"},children:g.score})]},`${g.name}-${_}-${g.score}`))})]}),Q.jsx("button",{onClick:()=>h(g=>!g),style:{marginTop:10,background:"none",border:"none",color:"#7d3600",fontWeight:800,fontSize:13,cursor:"pointer",textDecoration:"underline"},children:"📱 Tip: Sådan gemmer I den som app på iPhone/iPad"}),d&&Q.jsxs("div",{style:{fontSize:12.5,lineHeight:1.4,marginTop:4,opacity:.9},children:["Åbn i ",Q.jsx("b",{children:"Safari"})," → tryk på ",Q.jsx("b",{children:"Del"}),"-knappen → vælg ",Q.jsx("b",{children:"Føj til hjemmeskærm"}),". Så kører den i fuldskærm som en rigtig app!"]})]})})}var io={},Cf,M0;function Ay(){return M0||(M0=1,Cf=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Cf}var Pf={},Vr={},E0;function bs(){if(E0)return Vr;E0=1;let s;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Vr.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Vr.getSymbolTotalCodewords=function(i){return e[i]},Vr.getBCHDigit=function(t){let i=0;for(;t!==0;)i++,t>>>=1;return i},Vr.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');s=i},Vr.isKanjiModeEnabled=function(){return typeof s<"u"},Vr.toSJIS=function(i){return s(i)},Vr}var Lf={},w0;function gh(){return w0||(w0=1,(function(s){s.L={bit:1},s.M={bit:0},s.Q={bit:3},s.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return s.L;case"m":case"medium":return s.M;case"q":case"quartile":return s.Q;case"h":case"high":return s.H;default:throw new Error("Unknown EC Level: "+t)}}s.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},s.from=function(i,o){if(s.isValid(i))return i;try{return e(i)}catch{return o}}})(Lf)),Lf}var Nf,T0;function by(){if(T0)return Nf;T0=1;function s(){this.buffer=[],this.length=0}return s.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let i=0;i<t;i++)this.putBit((e>>>t-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},Nf=s,Nf}var If,A0;function Ry(){if(A0)return If;A0=1;function s(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return s.prototype.set=function(e,t,i,o){const a=e*this.size+t;this.data[a]=i,o&&(this.reservedBit[a]=!0)},s.prototype.get=function(e,t){return this.data[e*this.size+t]},s.prototype.xor=function(e,t,i){this.data[e*this.size+t]^=i},s.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},If=s,If}var Df={},b0;function Cy(){return b0||(b0=1,(function(s){const e=bs().getSymbolSize;s.getRowColCoords=function(i){if(i===1)return[];const o=Math.floor(i/7)+2,a=e(i),c=a===145?26:Math.ceil((a-13)/(2*o-2))*2,f=[a-7];for(let d=1;d<o-1;d++)f[d]=f[d-1]-c;return f.push(6),f.reverse()},s.getPositions=function(i){const o=[],a=s.getRowColCoords(i),c=a.length;for(let f=0;f<c;f++)for(let d=0;d<c;d++)f===0&&d===0||f===0&&d===c-1||f===c-1&&d===0||o.push([a[f],a[d]]);return o}})(Df)),Df}var Uf={},R0;function Py(){if(R0)return Uf;R0=1;const s=bs().getSymbolSize,e=7;return Uf.getPositions=function(i){const o=s(i);return[[0,0],[o-e,0],[0,o-e]]},Uf}var Ff={},C0;function Ly(){return C0||(C0=1,(function(s){s.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};s.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},s.from=function(o){return s.isValid(o)?parseInt(o,10):void 0},s.getPenaltyN1=function(o){const a=o.size;let c=0,f=0,d=0,h=null,m=null;for(let g=0;g<a;g++){f=d=0,h=m=null;for(let _=0;_<a;_++){let v=o.get(g,_);v===h?f++:(f>=5&&(c+=e.N1+(f-5)),h=v,f=1),v=o.get(_,g),v===m?d++:(d>=5&&(c+=e.N1+(d-5)),m=v,d=1)}f>=5&&(c+=e.N1+(f-5)),d>=5&&(c+=e.N1+(d-5))}return c},s.getPenaltyN2=function(o){const a=o.size;let c=0;for(let f=0;f<a-1;f++)for(let d=0;d<a-1;d++){const h=o.get(f,d)+o.get(f,d+1)+o.get(f+1,d)+o.get(f+1,d+1);(h===4||h===0)&&c++}return c*e.N2},s.getPenaltyN3=function(o){const a=o.size;let c=0,f=0,d=0;for(let h=0;h<a;h++){f=d=0;for(let m=0;m<a;m++)f=f<<1&2047|o.get(h,m),m>=10&&(f===1488||f===93)&&c++,d=d<<1&2047|o.get(m,h),m>=10&&(d===1488||d===93)&&c++}return c*e.N3},s.getPenaltyN4=function(o){let a=0;const c=o.data.length;for(let d=0;d<c;d++)a+=o.data[d];return Math.abs(Math.ceil(a*100/c/5)-10)*e.N4};function t(i,o,a){switch(i){case s.Patterns.PATTERN000:return(o+a)%2===0;case s.Patterns.PATTERN001:return o%2===0;case s.Patterns.PATTERN010:return a%3===0;case s.Patterns.PATTERN011:return(o+a)%3===0;case s.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case s.Patterns.PATTERN101:return o*a%2+o*a%3===0;case s.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case s.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}s.applyMask=function(o,a){const c=a.size;for(let f=0;f<c;f++)for(let d=0;d<c;d++)a.isReserved(d,f)||a.xor(d,f,t(o,d,f))},s.getBestMask=function(o,a){const c=Object.keys(s.Patterns).length;let f=0,d=1/0;for(let h=0;h<c;h++){a(h),s.applyMask(h,o);const m=s.getPenaltyN1(o)+s.getPenaltyN2(o)+s.getPenaltyN3(o)+s.getPenaltyN4(o);s.applyMask(h,o),m<d&&(d=m,f=h)}return f}})(Ff)),Ff}var Vl={},P0;function _v(){if(P0)return Vl;P0=1;const s=gh(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Vl.getBlocksCount=function(o,a){switch(a){case s.L:return e[(o-1)*4+0];case s.M:return e[(o-1)*4+1];case s.Q:return e[(o-1)*4+2];case s.H:return e[(o-1)*4+3];default:return}},Vl.getTotalCodewordsCount=function(o,a){switch(a){case s.L:return t[(o-1)*4+0];case s.M:return t[(o-1)*4+1];case s.Q:return t[(o-1)*4+2];case s.H:return t[(o-1)*4+3];default:return}},Vl}var Of={},ga={},L0;function Ny(){if(L0)return ga;L0=1;const s=new Uint8Array(512),e=new Uint8Array(256);return(function(){let i=1;for(let o=0;o<255;o++)s[o]=i,e[i]=o,i<<=1,i&256&&(i^=285);for(let o=255;o<512;o++)s[o]=s[o-255]})(),ga.log=function(i){if(i<1)throw new Error("log("+i+")");return e[i]},ga.exp=function(i){return s[i]},ga.mul=function(i,o){return i===0||o===0?0:s[e[i]+e[o]]},ga}var N0;function Iy(){return N0||(N0=1,(function(s){const e=Ny();s.mul=function(i,o){const a=new Uint8Array(i.length+o.length-1);for(let c=0;c<i.length;c++)for(let f=0;f<o.length;f++)a[c+f]^=e.mul(i[c],o[f]);return a},s.mod=function(i,o){let a=new Uint8Array(i);for(;a.length-o.length>=0;){const c=a[0];for(let d=0;d<o.length;d++)a[d]^=e.mul(o[d],c);let f=0;for(;f<a.length&&a[f]===0;)f++;a=a.slice(f)}return a},s.generateECPolynomial=function(i){let o=new Uint8Array([1]);for(let a=0;a<i;a++)o=s.mul(o,new Uint8Array([1,e.exp(a)]));return o}})(Of)),Of}var kf,I0;function Dy(){if(I0)return kf;I0=1;const s=Iy();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(i){this.degree=i,this.genPoly=s.generateECPolynomial(this.degree)},e.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const o=new Uint8Array(i.length+this.degree);o.set(i);const a=s.mod(o,this.genPoly),c=this.degree-a.length;if(c>0){const f=new Uint8Array(this.degree);return f.set(a,c),f}return a},kf=e,kf}var Bf={},zf={},Hf={},D0;function xv(){return D0||(D0=1,Hf.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),Hf}var qi={},U0;function yv(){if(U0)return qi;U0=1;const s="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;qi.KANJI=new RegExp(t,"g"),qi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),qi.BYTE=new RegExp(i,"g"),qi.NUMERIC=new RegExp(s,"g"),qi.ALPHANUMERIC=new RegExp(e,"g");const o=new RegExp("^"+t+"$"),a=new RegExp("^"+s+"$"),c=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return qi.testKanji=function(d){return o.test(d)},qi.testNumeric=function(d){return a.test(d)},qi.testAlphanumeric=function(d){return c.test(d)},qi}var F0;function Rs(){return F0||(F0=1,(function(s){const e=xv(),t=yv();s.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},s.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},s.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},s.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},s.MIXED={bit:-1},s.getCharCountIndicator=function(a,c){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!e.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?a.ccBits[0]:c<27?a.ccBits[1]:a.ccBits[2]},s.getBestModeForData=function(a){return t.testNumeric(a)?s.NUMERIC:t.testAlphanumeric(a)?s.ALPHANUMERIC:t.testKanji(a)?s.KANJI:s.BYTE},s.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},s.isValid=function(a){return a&&a.bit&&a.ccBits};function i(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return s.NUMERIC;case"alphanumeric":return s.ALPHANUMERIC;case"kanji":return s.KANJI;case"byte":return s.BYTE;default:throw new Error("Unknown mode: "+o)}}s.from=function(a,c){if(s.isValid(a))return a;try{return i(a)}catch{return c}}})(zf)),zf}var O0;function Uy(){return O0||(O0=1,(function(s){const e=bs(),t=_v(),i=gh(),o=Rs(),a=xv(),c=7973,f=e.getBCHDigit(c);function d(_,v,E){for(let w=1;w<=40;w++)if(v<=s.getCapacity(w,E,_))return w}function h(_,v){return o.getCharCountIndicator(_,v)+4}function m(_,v){let E=0;return _.forEach(function(w){const y=h(w.mode,v);E+=y+w.getBitsLength()}),E}function g(_,v){for(let E=1;E<=40;E++)if(m(_,E)<=s.getCapacity(E,v,o.MIXED))return E}s.from=function(v,E){return a.isValid(v)?parseInt(v,10):E},s.getCapacity=function(v,E,w){if(!a.isValid(v))throw new Error("Invalid QR Code version");typeof w>"u"&&(w=o.BYTE);const y=e.getSymbolTotalCodewords(v),S=t.getTotalCodewordsCount(v,E),A=(y-S)*8;if(w===o.MIXED)return A;const D=A-h(w,v);switch(w){case o.NUMERIC:return Math.floor(D/10*3);case o.ALPHANUMERIC:return Math.floor(D/11*2);case o.KANJI:return Math.floor(D/13);case o.BYTE:default:return Math.floor(D/8)}},s.getBestVersionForData=function(v,E){let w;const y=i.from(E,i.M);if(Array.isArray(v)){if(v.length>1)return g(v,y);if(v.length===0)return 1;w=v[0]}else w=v;return d(w.mode,w.getLength(),y)},s.getEncodedBits=function(v){if(!a.isValid(v)||v<7)throw new Error("Invalid QR Code version");let E=v<<12;for(;e.getBCHDigit(E)-f>=0;)E^=c<<e.getBCHDigit(E)-f;return v<<12|E}})(Bf)),Bf}var Gf={},k0;function Fy(){if(k0)return Gf;k0=1;const s=bs(),e=1335,t=21522,i=s.getBCHDigit(e);return Gf.getEncodedBits=function(a,c){const f=a.bit<<3|c;let d=f<<10;for(;s.getBCHDigit(d)-i>=0;)d^=e<<s.getBCHDigit(d)-i;return(f<<10|d)^t},Gf}var Vf={},Wf,B0;function Oy(){if(B0)return Wf;B0=1;const s=Rs();function e(t){this.mode=s.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let o,a,c;for(o=0;o+3<=this.data.length;o+=3)a=this.data.substr(o,3),c=parseInt(a,10),i.put(c,10);const f=this.data.length-o;f>0&&(a=this.data.substr(o),c=parseInt(a,10),i.put(c,f*3+1))},Wf=e,Wf}var Xf,z0;function ky(){if(z0)return Xf;z0=1;const s=Rs(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(i){this.mode=s.ALPHANUMERIC,this.data=i}return t.getBitsLength=function(o){return 11*Math.floor(o/2)+6*(o%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(o){let a;for(a=0;a+2<=this.data.length;a+=2){let c=e.indexOf(this.data[a])*45;c+=e.indexOf(this.data[a+1]),o.put(c,11)}this.data.length%2&&o.put(e.indexOf(this.data[a]),6)},Xf=t,Xf}var qf,H0;function By(){if(H0)return qf;H0=1;const s=Rs();function e(t){this.mode=s.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(i){return i*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let i=0,o=this.data.length;i<o;i++)t.put(this.data[i],8)},qf=e,qf}var Yf,G0;function zy(){if(G0)return Yf;G0=1;const s=Rs(),e=bs();function t(i){this.mode=s.KANJI,this.data=i}return t.getBitsLength=function(o){return o*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let o;for(o=0;o<this.data.length;o++){let a=e.toSJIS(this.data[o]);if(a>=33088&&a<=40956)a-=33088;else if(a>=57408&&a<=60351)a-=49472;else throw new Error("Invalid SJIS character: "+this.data[o]+`
Make sure your charset is UTF-8`);a=(a>>>8&255)*192+(a&255),i.put(a,13)}},Yf=t,Yf}var $f={exports:{}},V0;function Hy(){return V0||(V0=1,(function(s){var e={single_source_shortest_paths:function(t,i,o){var a={},c={};c[i]=0;var f=e.PriorityQueue.make();f.push(i,0);for(var d,h,m,g,_,v,E,w,y;!f.empty();){d=f.pop(),h=d.value,g=d.cost,_=t[h]||{};for(m in _)_.hasOwnProperty(m)&&(v=_[m],E=g+v,w=c[m],y=typeof c[m]>"u",(y||w>E)&&(c[m]=E,f.push(m,E),a[m]=h))}if(typeof o<"u"&&typeof c[o]>"u"){var S=["Could not find a path from ",i," to ",o,"."].join("");throw new Error(S)}return a},extract_shortest_path_from_predecessor_list:function(t,i){for(var o=[],a=i;a;)o.push(a),t[a],a=t[a];return o.reverse(),o},find_path:function(t,i,o){var a=e.single_source_shortest_paths(t,i,o);return e.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(t){var i=e.PriorityQueue,o={},a;t=t||{};for(a in i)i.hasOwnProperty(a)&&(o[a]=i[a]);return o.queue=[],o.sorter=t.sorter||i.default_sorter,o},default_sorter:function(t,i){return t.cost-i.cost},push:function(t,i){var o={value:t,cost:i};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};s.exports=e})($f)),$f.exports}var W0;function Gy(){return W0||(W0=1,(function(s){const e=Rs(),t=Oy(),i=ky(),o=By(),a=zy(),c=yv(),f=bs(),d=Hy();function h(S){return unescape(encodeURIComponent(S)).length}function m(S,A,D){const P=[];let N;for(;(N=S.exec(D))!==null;)P.push({data:N[0],index:N.index,mode:A,length:N[0].length});return P}function g(S){const A=m(c.NUMERIC,e.NUMERIC,S),D=m(c.ALPHANUMERIC,e.ALPHANUMERIC,S);let P,N;return f.isKanjiModeEnabled()?(P=m(c.BYTE,e.BYTE,S),N=m(c.KANJI,e.KANJI,S)):(P=m(c.BYTE_KANJI,e.BYTE,S),N=[]),A.concat(D,P,N).sort(function(M,b){return M.index-b.index}).map(function(M){return{data:M.data,mode:M.mode,length:M.length}})}function _(S,A){switch(A){case e.NUMERIC:return t.getBitsLength(S);case e.ALPHANUMERIC:return i.getBitsLength(S);case e.KANJI:return a.getBitsLength(S);case e.BYTE:return o.getBitsLength(S)}}function v(S){return S.reduce(function(A,D){const P=A.length-1>=0?A[A.length-1]:null;return P&&P.mode===D.mode?(A[A.length-1].data+=D.data,A):(A.push(D),A)},[])}function E(S){const A=[];for(let D=0;D<S.length;D++){const P=S[D];switch(P.mode){case e.NUMERIC:A.push([P,{data:P.data,mode:e.ALPHANUMERIC,length:P.length},{data:P.data,mode:e.BYTE,length:P.length}]);break;case e.ALPHANUMERIC:A.push([P,{data:P.data,mode:e.BYTE,length:P.length}]);break;case e.KANJI:A.push([P,{data:P.data,mode:e.BYTE,length:h(P.data)}]);break;case e.BYTE:A.push([{data:P.data,mode:e.BYTE,length:h(P.data)}])}}return A}function w(S,A){const D={},P={start:{}};let N=["start"];for(let T=0;T<S.length;T++){const M=S[T],b=[];for(let U=0;U<M.length;U++){const I=M[U],H=""+T+U;b.push(H),D[H]={node:I,lastCount:0},P[H]={};for(let V=0;V<N.length;V++){const k=N[V];D[k]&&D[k].node.mode===I.mode?(P[k][H]=_(D[k].lastCount+I.length,I.mode)-_(D[k].lastCount,I.mode),D[k].lastCount+=I.length):(D[k]&&(D[k].lastCount=I.length),P[k][H]=_(I.length,I.mode)+4+e.getCharCountIndicator(I.mode,A))}}N=b}for(let T=0;T<N.length;T++)P[N[T]].end=0;return{map:P,table:D}}function y(S,A){let D;const P=e.getBestModeForData(S);if(D=e.from(A,P),D!==e.BYTE&&D.bit<P.bit)throw new Error('"'+S+'" cannot be encoded with mode '+e.toString(D)+`.
 Suggested mode is: `+e.toString(P));switch(D===e.KANJI&&!f.isKanjiModeEnabled()&&(D=e.BYTE),D){case e.NUMERIC:return new t(S);case e.ALPHANUMERIC:return new i(S);case e.KANJI:return new a(S);case e.BYTE:return new o(S)}}s.fromArray=function(A){return A.reduce(function(D,P){return typeof P=="string"?D.push(y(P,null)):P.data&&D.push(y(P.data,P.mode)),D},[])},s.fromString=function(A,D){const P=g(A,f.isKanjiModeEnabled()),N=E(P),T=w(N,D),M=d.find_path(T.map,"start","end"),b=[];for(let U=1;U<M.length-1;U++)b.push(T.table[M[U]].node);return s.fromArray(v(b))},s.rawSplit=function(A){return s.fromArray(g(A,f.isKanjiModeEnabled()))}})(Vf)),Vf}var X0;function Vy(){if(X0)return Pf;X0=1;const s=bs(),e=gh(),t=by(),i=Ry(),o=Cy(),a=Py(),c=Ly(),f=_v(),d=Dy(),h=Uy(),m=Fy(),g=Rs(),_=Gy();function v(T,M){const b=T.size,U=a.getPositions(M);for(let I=0;I<U.length;I++){const H=U[I][0],V=U[I][1];for(let k=-1;k<=7;k++)if(!(H+k<=-1||b<=H+k))for(let $=-1;$<=7;$++)V+$<=-1||b<=V+$||(k>=0&&k<=6&&($===0||$===6)||$>=0&&$<=6&&(k===0||k===6)||k>=2&&k<=4&&$>=2&&$<=4?T.set(H+k,V+$,!0,!0):T.set(H+k,V+$,!1,!0))}}function E(T){const M=T.size;for(let b=8;b<M-8;b++){const U=b%2===0;T.set(b,6,U,!0),T.set(6,b,U,!0)}}function w(T,M){const b=o.getPositions(M);for(let U=0;U<b.length;U++){const I=b[U][0],H=b[U][1];for(let V=-2;V<=2;V++)for(let k=-2;k<=2;k++)V===-2||V===2||k===-2||k===2||V===0&&k===0?T.set(I+V,H+k,!0,!0):T.set(I+V,H+k,!1,!0)}}function y(T,M){const b=T.size,U=h.getEncodedBits(M);let I,H,V;for(let k=0;k<18;k++)I=Math.floor(k/3),H=k%3+b-8-3,V=(U>>k&1)===1,T.set(I,H,V,!0),T.set(H,I,V,!0)}function S(T,M,b){const U=T.size,I=m.getEncodedBits(M,b);let H,V;for(H=0;H<15;H++)V=(I>>H&1)===1,H<6?T.set(H,8,V,!0):H<8?T.set(H+1,8,V,!0):T.set(U-15+H,8,V,!0),H<8?T.set(8,U-H-1,V,!0):H<9?T.set(8,15-H-1+1,V,!0):T.set(8,15-H-1,V,!0);T.set(U-8,8,1,!0)}function A(T,M){const b=T.size;let U=-1,I=b-1,H=7,V=0;for(let k=b-1;k>0;k-=2)for(k===6&&k--;;){for(let $=0;$<2;$++)if(!T.isReserved(I,k-$)){let ie=!1;V<M.length&&(ie=(M[V]>>>H&1)===1),T.set(I,k-$,ie),H--,H===-1&&(V++,H=7)}if(I+=U,I<0||b<=I){I-=U,U=-U;break}}}function D(T,M,b){const U=new t;b.forEach(function($){U.put($.mode.bit,4),U.put($.getLength(),g.getCharCountIndicator($.mode,T)),$.write(U)});const I=s.getSymbolTotalCodewords(T),H=f.getTotalCodewordsCount(T,M),V=(I-H)*8;for(U.getLengthInBits()+4<=V&&U.put(0,4);U.getLengthInBits()%8!==0;)U.putBit(0);const k=(V-U.getLengthInBits())/8;for(let $=0;$<k;$++)U.put($%2?17:236,8);return P(U,T,M)}function P(T,M,b){const U=s.getSymbolTotalCodewords(M),I=f.getTotalCodewordsCount(M,b),H=U-I,V=f.getBlocksCount(M,b),k=U%V,$=V-k,ie=Math.floor(U/V),se=Math.floor(H/V),O=se+1,z=ie-se,Y=new d(z);let W=0;const B=new Array(V),te=new Array(V);let Le=0;const re=new Uint8Array(T.buffer);for(let q=0;q<V;q++){const j=q<$?se:O;B[q]=re.slice(W,W+j),te[q]=Y.encode(B[q]),W+=j,Le=Math.max(Le,j)}const _e=new Uint8Array(U);let Ee=0,Re,xe;for(Re=0;Re<Le;Re++)for(xe=0;xe<V;xe++)Re<B[xe].length&&(_e[Ee++]=B[xe][Re]);for(Re=0;Re<z;Re++)for(xe=0;xe<V;xe++)_e[Ee++]=te[xe][Re];return _e}function N(T,M,b,U){let I;if(Array.isArray(T))I=_.fromArray(T);else if(typeof T=="string"){let ie=M;if(!ie){const se=_.rawSplit(T);ie=h.getBestVersionForData(se,b)}I=_.fromString(T,ie||40)}else throw new Error("Invalid data");const H=h.getBestVersionForData(I,b);if(!H)throw new Error("The amount of data is too big to be stored in a QR Code");if(!M)M=H;else if(M<H)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+H+`.
`);const V=D(M,b,I),k=s.getSymbolSize(M),$=new i(k);return v($,M),E($),w($,M),S($,b,0),M>=7&&y($,M),A($,V),isNaN(U)&&(U=c.getBestMask($,S.bind(null,$,b))),c.applyMask(U,$),S($,b,U),{modules:$,version:M,errorCorrectionLevel:b,maskPattern:U,segments:I}}return Pf.create=function(M,b){if(typeof M>"u"||M==="")throw new Error("No input text");let U=e.M,I,H;return typeof b<"u"&&(U=e.from(b.errorCorrectionLevel,e.M),I=h.from(b.version),H=c.from(b.maskPattern),b.toSJISFunc&&s.setToSJISFunction(b.toSJISFunc)),N(M,I,U,H)},Pf}var jf={},Kf={},q0;function Sv(){return q0||(q0=1,(function(s){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let i=t.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+t);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(a){return[a,a]}))),i.length===6&&i.push("F","F");const o=parseInt(i.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+i.slice(0,6).join("")}}s.getOptions=function(i){i||(i={}),i.color||(i.color={});const o=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,a=i.width&&i.width>=21?i.width:void 0,c=i.scale||4;return{width:a,scale:a?4:c,margin:o,color:{dark:e(i.color.dark||"#000000ff"),light:e(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},s.getScale=function(i,o){return o.width&&o.width>=i+o.margin*2?o.width/(i+o.margin*2):o.scale},s.getImageWidth=function(i,o){const a=s.getScale(i,o);return Math.floor((i+o.margin*2)*a)},s.qrToImageData=function(i,o,a){const c=o.modules.size,f=o.modules.data,d=s.getScale(c,a),h=Math.floor((c+a.margin*2)*d),m=a.margin*d,g=[a.color.light,a.color.dark];for(let _=0;_<h;_++)for(let v=0;v<h;v++){let E=(_*h+v)*4,w=a.color.light;if(_>=m&&v>=m&&_<h-m&&v<h-m){const y=Math.floor((_-m)/d),S=Math.floor((v-m)/d);w=g[f[y*c+S]?1:0]}i[E++]=w.r,i[E++]=w.g,i[E++]=w.b,i[E]=w.a}}})(Kf)),Kf}var Y0;function Wy(){return Y0||(Y0=1,(function(s){const e=Sv();function t(o,a,c){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=c,a.width=c,a.style.height=c+"px",a.style.width=c+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}s.render=function(a,c,f){let d=f,h=c;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),c||(h=i()),d=e.getOptions(d);const m=e.getImageWidth(a.modules.size,d),g=h.getContext("2d"),_=g.createImageData(m,m);return e.qrToImageData(_.data,a,d),t(g,h,m),g.putImageData(_,0,0),h},s.renderToDataURL=function(a,c,f){let d=f;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),d||(d={});const h=s.render(a,c,d),m=d.type||"image/png",g=d.rendererOpts||{};return h.toDataURL(m,g.quality)}})(jf)),jf}var Zf={},$0;function Xy(){if($0)return Zf;$0=1;const s=Sv();function e(o,a){const c=o.a/255,f=a+'="'+o.hex+'"';return c<1?f+" "+a+'-opacity="'+c.toFixed(2).slice(1)+'"':f}function t(o,a,c){let f=o+a;return typeof c<"u"&&(f+=" "+c),f}function i(o,a,c){let f="",d=0,h=!1,m=0;for(let g=0;g<o.length;g++){const _=Math.floor(g%a),v=Math.floor(g/a);!_&&!h&&(h=!0),o[g]?(m++,g>0&&_>0&&o[g-1]||(f+=h?t("M",_+c,.5+v+c):t("m",d,0),d=0,h=!1),_+1<a&&o[g+1]||(f+=t("h",m),m=0)):d++}return f}return Zf.render=function(a,c,f){const d=s.getOptions(c),h=a.modules.size,m=a.modules.data,g=h+d.margin*2,_=d.color.light.a?"<path "+e(d.color.light,"fill")+' d="M0 0h'+g+"v"+g+'H0z"/>':"",v="<path "+e(d.color.dark,"stroke")+' d="'+i(m,h,d.margin)+'"/>',E='viewBox="0 0 '+g+" "+g+'"',y='<svg xmlns="http://www.w3.org/2000/svg" '+(d.width?'width="'+d.width+'" height="'+d.width+'" ':"")+E+' shape-rendering="crispEdges">'+_+v+`</svg>
`;return typeof f=="function"&&f(null,y),y},Zf}var j0;function qy(){if(j0)return io;j0=1;const s=Ay(),e=Vy(),t=Wy(),i=Xy();function o(a,c,f,d,h){const m=[].slice.call(arguments,1),g=m.length,_=typeof m[g-1]=="function";if(!_&&!s())throw new Error("Callback required as last argument");if(_){if(g<2)throw new Error("Too few arguments provided");g===2?(h=f,f=c,c=d=void 0):g===3&&(c.getContext&&typeof h>"u"?(h=d,d=void 0):(h=d,d=f,f=c,c=void 0))}else{if(g<1)throw new Error("Too few arguments provided");return g===1?(f=c,c=d=void 0):g===2&&!c.getContext&&(d=f,f=c,c=void 0),new Promise(function(v,E){try{const w=e.create(f,d);v(a(w,c,d))}catch(w){E(w)}})}try{const v=e.create(f,d);h(null,a(v,c,d))}catch(v){h(v)}}return io.create=e.create,io.toCanvas=o.bind(null,t.render),io.toDataURL=o.bind(null,t.renderToDataURL),io.toString=o.bind(null,function(a,c,f){return i.render(a,f)}),io}var Yy=qy();const $y=Zx(Yy),Jf="skidespraeller_session_v2";function Mv(){const s="https://skidespraeller-bowling.onrender.com".trim();if(s){let t=s.replace(/\/+$/,"");return/^https:\/\//i.test(t)?t="wss://"+t.slice(8):/^http:\/\//i.test(t)?t="ws://"+t.slice(7):/^wss?:\/\//i.test(t)||(t=(location.protocol==="https:"?"wss://":"ws://")+t),t.endsWith("/ws")?t:`${t}/ws`}return`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws`}function jy(){return Mv().replace(/\/ws$/,"").replace(/^wss:/i,"https:").replace(/^ws:/i,"http:")}class Ky{constructor(){$e(this,"ws",null);$e(this,"listeners",{});$e(this,"connState","disconnected");$e(this,"reconnectAttempts",0);$e(this,"reconnectTimer",null);$e(this,"pingTimer",null);$e(this,"manualClose",!1);$e(this,"code",null);$e(this,"playerId",null);const e=this.loadSession();e&&(this.code=e.code,this.playerId=e.playerId)}loadSession(){try{const e=sessionStorage.getItem(Jf);if(!e)return null;const t=JSON.parse(e);if(t.code&&t.playerId)return{code:t.code,playerId:t.playerId}}catch{}return null}saveSession(e,t){this.code=e,this.playerId=t;try{sessionStorage.setItem(Jf,JSON.stringify({code:e,playerId:t}))}catch{}}clearSession(){this.code=null,this.playerId=null;try{sessionStorage.removeItem(Jf)}catch{}}setListeners(e){this.listeners=e}setConn(e){var t,i;this.connState=e,(i=(t=this.listeners).onConnChange)==null||i.call(t,e)}get connectionState(){return this.connState}connect(){if(this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;this.manualClose=!1,this.setConn("connecting");const e=Mv();try{const t=new WebSocket(e);this.ws=t,t.onopen=()=>{this.reconnectAttempts=0,this.setConn("connected"),this.startPing(),this.code&&this.playerId&&this.send({type:"reconnect",code:this.code,playerId:this.playerId})},t.onmessage=i=>{this.handleMessage(typeof i.data=="string"?i.data:"")},t.onclose=()=>{this.stopPing(),this.ws=null,this.setConn("disconnected"),!this.manualClose&&this.code&&this.playerId&&this.scheduleReconnect()},t.onerror=()=>{}}catch{this.setConn("disconnected"),this.scheduleReconnect()}}scheduleReconnect(){if(this.reconnectTimer!==null)return;const e=Math.min(8e3,600*Math.pow(1.6,this.reconnectAttempts));this.reconnectAttempts++,this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.manualClose||this.connect()},e)}startPing(){this.stopPing(),this.pingTimer=window.setInterval(()=>{var e;((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN&&this.send({type:"ping"})},2e4)}stopPing(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}handleMessage(e){var i,o,a,c,f,d,h,m,g,_,v,E;let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case"room_joined":this.saveSession(t.code,t.playerId),(o=(i=this.listeners).onRoomJoined)==null||o.call(i,t.code,t.playerId,t.state);break;case"room_state":(c=(a=this.listeners).onRoomState)==null||c.call(a,t.state);break;case"aim_update":(d=(f=this.listeners).onAimUpdate)==null||d.call(f,t.playerIndex,t.aimX);break;case"throw_broadcast":(m=(h=this.listeners).onThrowBroadcast)==null||m.call(h,t.replay,t.streakCount,t.reaction);break;case"reaction":(_=(g=this.listeners).onReaction)==null||_.call(g,t.reaction);break;case"error":(E=(v=this.listeners).onError)==null||E.call(v,t.message);break}}send(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return!1;try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}}leaveRoom(){this.send({type:"leave_room"}),this.clearSession()}disconnect(){if(this.manualClose=!0,this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.stopPing(),this.ws){try{this.ws.close()}catch{}this.ws=null}this.setConn("disconnected")}}function Zy({initialCode:s,connState:e,room:t,playerId:i,error:o,onCreateRoom:a,onJoinRoom:c,onUpdateProfile:f,onAddAi:d,onRemovePlayer:h,onStartGame:m,onLeave:g,onBack:_}){const v=wy(),[E,w]=Ft.useState(s?"join":"create"),[y,S]=Ft.useState(v.name),[A,D]=Ft.useState(v.avatar),[P,N]=Ft.useState((s||"").toUpperCase()),[T,M]=Ft.useState(""),[b,U]=Ft.useState(""),[I,H]=Ft.useState(!1),V=!!(t&&i&&t.hostId===i),[k,$]=Ft.useState(!1);Ft.useEffect(()=>{if(e==="connected"){$(!1);return}const z=window.setTimeout(()=>$(!0),4e3);return()=>window.clearTimeout(z)},[e]),Ft.useEffect(()=>{if(!t){M(""),U("");return}let z=!1;return(async()=>{let W=window.location.origin;if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")try{const _e=await(await fetch(`${jy()}/api/info`)).json();if(_e.lanIps&&_e.lanIps.length>0){const Ee=window.location.port?`:${window.location.port}`:"";W=`${window.location.protocol}//${_e.lanIps[0]}${Ee}`}}catch{}const te=window.location.pathname.replace(/index\.html$/,""),Le=`${W}${te}?room=${t.code}`;if(!z){U(Le);try{const re=await $y.toDataURL(Le,{width:180,margin:1,color:{dark:"#2a1206",light:"#ffffff"}});z||M(re)}catch{}}})(),()=>{z=!0}},[t==null?void 0:t.code]);const ie=()=>{const z=y.trim()||"Bo";Rf(z,A),a(z,A)},se=()=>{const z=y.trim()||"Vanessa",Y=P.trim().toUpperCase();Y&&(Rf(z,A),c(Y,z,A))},O=async()=>{if(!(!b||!t)){if(navigator.share)try{await navigator.share({title:"Skidespræller Bowling",text:`Kom med i mit bowlingrum! Kode: ${t.code}`,url:b});return}catch{}try{await navigator.clipboard.writeText(b),H(!0),window.setTimeout(()=>H(!1),2e3)}catch{}}};return t?Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"🎳 Bowlingrum"}),Q.jsx("div",{style:{fontSize:13,fontWeight:800},children:"Del koden eller scan med iPhone/iPad:"}),Q.jsx("div",{className:"room-code-box",children:t.code}),T&&Q.jsxs("div",{className:"qr-box",children:[Q.jsx("img",{src:T,alt:`QR-kode til rum ${t.code}`}),Q.jsx("div",{style:{fontSize:11.5,color:"#5a2a08",fontWeight:700,wordBreak:"break-all"},children:b})]}),Q.jsx("button",{type:"button",className:"btn-amber",onClick:O,style:{marginBottom:10},children:I?"✅ Link kopieret!":"📤 Del link / invitér"}),o&&Q.jsx("div",{className:"error-banner",children:o}),Q.jsxs("div",{style:{textAlign:"left",fontWeight:900,fontSize:13.5,marginBottom:5},children:["Spillere (",t.players.length,"/4):"]}),Q.jsx("div",{className:"stack",children:t.players.map(z=>Q.jsxs("div",{className:"roster-item",children:[Q.jsx(Ss,{avatar:z.avatar,size:36,active:z.id===i,color:z.color}),Q.jsxs("div",{style:{flex:1,minWidth:0},children:[Q.jsxs("div",{style:{fontWeight:900,fontSize:15,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[z.name,z.id===i?" (dig)":"",z.isAi?" · AI":"",z.isHost?" 👑":""]}),Q.jsx("div",{style:{fontSize:11.5,opacity:.78},children:z.isAi?`Sværhed: ${z.aiLevel==="easy"?"Let":z.aiLevel==="pro"?"Pro":"Normal"}`:z.connected?"Online":"Forbinder..."})]}),Q.jsx("span",{className:"status-dot",style:{background:z.isAi||z.connected?"#28b849":"#d83c3c"}}),V&&z.id!==i&&Q.jsx("button",{type:"button",className:"btn-chip",onClick:()=>h(z.id),"aria-label":`Fjern ${z.name}`,children:"✕"})]},z.id))}),V&&t.players.length<4&&Q.jsxs("div",{style:{display:"flex",gap:6,marginTop:9},children:[Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("easy"),children:"+ AI Let"}),Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("normal"),children:"+ AI Normal"}),Q.jsx("button",{type:"button",className:"btn-chip",style:{flex:1},onClick:()=>d("pro"),children:"+ AI Pro"})]}),Q.jsxs("div",{style:{marginTop:10},children:[Q.jsx("div",{style:{fontSize:12,fontWeight:800,marginBottom:4},children:"Skift dit billede:"}),Q.jsx("div",{className:"avatar-picker",children:Ac.map(z=>{var Y;return Q.jsx("button",{type:"button",className:`avatar-opt ${((Y=t.players.find(W=>W.id===i))==null?void 0:Y.avatar)===z.id?"selected":""}`,style:{borderColor:z.color,width:34,height:34,fontSize:17},onClick:()=>{const W=t.players.find(B=>B.id===i);Rf((W==null?void 0:W.name)||y,z.id),f((W==null?void 0:W.name)||y,z.id)},children:z.image?Q.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id)})})]}),Q.jsxs("div",{className:"row-btns",style:{marginTop:12},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:g,children:"Forlad"}),V?Q.jsx("button",{type:"button",className:"btn-primary",disabled:t.players.length<2,onClick:m,children:"Start kamp! 🎳"}):Q.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13.5,color:"#7d3600"},children:"Venter på værten..."})]})]})}):Q.jsx("div",{className:"overlay-backdrop",children:Q.jsxs("div",{className:"pub-card",children:[Q.jsx("h2",{children:"🌐 Online Multiplayer"}),e!=="connected"&&Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,color:"#9c4a00",marginBottom:6},children:k?"Vækker serveren… (op til ~50 sek.)":e==="connecting"?"Forbinder til spilserver...":"Ingen forbindelse til spilserver."}),Q.jsxs("div",{className:"tab-bar",children:[Q.jsx("button",{type:"button",className:`tab-btn ${E==="create"?"active":""}`,onClick:()=>w("create"),children:"Opret rum"}),Q.jsx("button",{type:"button",className:`tab-btn ${E==="join"?"active":""}`,onClick:()=>w("join"),children:"Deltag med kode"})]}),Q.jsxs("div",{className:"stack",style:{textAlign:"left"},children:[Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Dit navn"}),Q.jsx("input",{className:"text-input",value:y,maxLength:18,onChange:z=>S(z.target.value),placeholder:"Fx Bo eller Vanessa"})]}),Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:5},children:"Vælg avatar"}),Q.jsx("div",{className:"avatar-picker",children:Ac.map(z=>Q.jsx("button",{type:"button",className:`avatar-opt ${A===z.id?"selected":""}`,style:{borderColor:z.color},onClick:()=>{D(z.id),(y==="Bo"||y==="Vanessa"||!y.trim())&&(z.id==="bo"&&S("Bo"),z.id==="vanessa"&&S("Vanessa"))},children:z.image?Q.jsx("img",{src:z.image,alt:z.label,style:{width:"100%",height:"100%",objectFit:"cover"}}):z.emoji},z.id))})]}),E==="join"&&Q.jsxs("div",{children:[Q.jsx("div",{style:{fontSize:12.5,fontWeight:800,marginBottom:4},children:"Rumkode (4 tegn)"}),Q.jsx("input",{className:"text-input code-input",value:P,maxLength:4,onChange:z=>N(z.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"")),placeholder:"AB12"})]})]}),o&&Q.jsx("div",{className:"error-banner",children:o}),Q.jsxs("div",{className:"row-btns",style:{marginTop:14},children:[Q.jsx("button",{type:"button",className:"btn-ghost",onClick:_,children:"Tilbage"}),E==="create"?Q.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected",onClick:ie,children:"Opret rum"}):Q.jsx("button",{type:"button",className:"btn-primary",disabled:e!=="connected"||P.trim().length<4,onClick:se,children:"Deltag!"})]})]})})}function Jy({player:s,active:e}){const t=uv(s.frames);return Q.jsx("div",{className:"frame-grid",style:{border:`2.5px solid ${e?s.color:"#ffb627"}`},children:s.frames.map((i,o)=>{const a=o===9,c=cy(i,a),f=a?3:2,d=e&&s.frame===o;return Q.jsxs("div",{className:`frame-cell ${d?"current":""}`,children:[Q.jsx("div",{className:"frame-cell-head",children:o+1}),Q.jsx("div",{className:"frame-cell-marks",children:Array.from({length:f},(h,m)=>Q.jsx("span",{style:{flex:`0 0 ${a?33.33:50}%`},children:c[m]||""},m))}),Q.jsx("div",{className:"frame-cell-total",children:t[o]!=null?t[o]:""})]},o)})})}function Qy({players:s,cur:e,roomCode:t,isMyTurn:i,isOver:o}){const[a,c]=Ft.useState(!1),f=s[e]??s[0],d=f?Math.max(1,Math.min(3,(f.frames[f.frame]||[]).length+1)):1;return Q.jsxs(Q.Fragment,{children:[Q.jsxs("div",{className:"hud-top",children:[Q.jsx("div",{className:"hud-pills",onClick:()=>c(!0),role:"button","aria-label":"Åbn fuld pointtavle",children:s.map((h,m)=>{const g=m===e&&!o;return Q.jsxs("div",{className:`player-pill ${g?"active":""}`,style:{borderColor:g?h.color:"#ffb627",boxShadow:g?`0 0 14px ${h.color}`:void 0},children:[Q.jsx(Ss,{avatar:h.avatar,size:28,active:g,color:h.color}),Q.jsx("span",{className:"p-name",children:h.name}),Q.jsx("span",{className:"p-score",children:bc(h.frames)})]},h.id)})}),!o&&f&&Q.jsxs("div",{className:"turn-badge",onClick:()=>c(!0),children:[i?Q.jsx("span",{style:{color:"#7cff6b"},children:"Din tur · "}):Q.jsxs("span",{children:[f.name,f.isAi?" (AI)":""," ·"," "]}),"Runde ",Q.jsx("b",{style:{color:"#ffb627"},children:f.frame+1})," · Kast"," ",Q.jsx("b",{style:{color:"#ffb627"},children:d}),t?` · #${t}`:"",Q.jsx("span",{style:{opacity:.72,marginLeft:5,fontSize:11.5},children:"▾ tavle"})]})]}),a&&Q.jsx("div",{className:"overlay-backdrop",onClick:()=>c(!1),children:Q.jsxs("div",{className:"pub-card",style:{maxWidth:640},onClick:h=>h.stopPropagation(),children:[Q.jsx("h2",{children:"📋 Pointtavle"}),Q.jsx("div",{className:"stack",children:s.map((h,m)=>Q.jsxs("div",{style:{textAlign:"left"},children:[Q.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,marginBottom:3,fontWeight:900},children:[Q.jsx(Ss,{avatar:h.avatar,size:28,active:m===e,color:h.color}),Q.jsxs("span",{style:{flex:1},children:[h.name,h.isAi?" (AI)":""]}),Q.jsxs("span",{style:{fontSize:12.5,opacity:.75},children:[h.stats.strikes," X · ",h.stats.spares," /"]}),Q.jsxs("span",{style:{color:"#c8102e",fontSize:17},children:[bc(h.frames)," p"]})]}),Q.jsx(Jy,{player:h,active:m===e&&!o})]},h.id))}),Q.jsx("button",{type:"button",className:"btn-primary",style:{marginTop:14},onClick:()=>c(!1),children:"Luk pointtavle"})]})})]})}function Ri(s){return s[Math.floor(Math.random()*s.length)]}function eS(s,e,t,i,o){var d;const a=s[e],c=s.length>1?(e+1)%s.length:e,f=((d=s[c])==null?void 0:d.avatar)==="vanessa";return t==="strike"?o>=3?{who:c,text:Ri(["TURKEY!! Er du blevet pro?!","STOP DIG SELV! 🦃"])}:o===2?{who:c,text:Ri(["DOUBLE?! Nu må det stoppe!","To i træk! Vildt! 🔥"])}:f?{who:c,text:Ri(["HVAD?! Så du det?!","Nej nej nej!",`Det er snyd, ${a.name}!`])}:{who:c,text:Ri([`Hold da op, ${a.name}!`,"Okay, den sad lige i skabet!","STEEERKE saker!"])}:t==="split_spare"?{who:c,text:Ri(["DU KLAREDE SPLITTET?! 🤯","Helt umuligt!!"])}:t==="spare"?f?{who:c,text:Ri(["Spare?! Seriøst?","Hmm, ikke dårligt..."])}:{who:c,text:Ri([`Flot spare, ${a.name}!`,"Stærkt samlet op!"])}:t==="gutter"?a.avatar==="vanessa"?{who:e,text:Ri(["Hvad skete der lige?! 😳","Kuglen ville ikke!","Ups..."])}:{who:c,text:Ri([`Haha, renden kalder, ${a.name}! 😳`,`Så du det?! ${a.name} i renden!`,`Åh nej, ${a.name}...`])}:t==="miss"?{who:e,text:Ri(["Øv, lige ved siden af!","Den gled forbi!"])}:i>=8?{who:e,text:Ri(["Tæt på!","Næsten strike!"])}:null}function tS(s,e,t,i,o){return s==="strike"?i>=3?{title:"TURKEY! 🦃",subtitle:`${i} strikes i træk af ${e}!`}:i===2?{title:"DOUBLE! 🔥",subtitle:`To strikes i træk af ${e}!`}:{title:"STRIKE! 🎳",subtitle:`${e} væltede alle keglerne!`}:s==="split_spare"?{title:"SPLIT KLARET! 🤯",subtitle:`Vanvittigt kast, ${e}!`}:s==="spare"?{title:"SPARE! ✨",subtitle:`Flot klaret, ${e}!`}:s==="gutter"?{title:"RENDE! 😬",subtitle:"Kuglen tog en svømmetur"}:s==="miss"?{title:"ØV! 🙈",subtitle:"Ingen kegler væltet"}:o?{title:`${t} kegler · SPLIT!`,subtitle:"Held og lykke med næste kast!"}:{title:`${t} ${t===1?"kegle":"kegler"}`,subtitle:`${e} er på vej`}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vh="188",nS=0,K0=1,iS=2,_c=1,Ev=2,Ta=3,Ms=0,Xn=1,Ui=2,yo=0,ba=1,Z0=2,J0=3,Q0=4,rS=5,xo=100,sS=101,oS=102,aS=103,lS=104,cS=200,uS=201,fS=202,dS=203,wv=204,Tv=205,hS=206,pS=207,mS=208,gS=209,vS=210,_S=211,xS=212,yS=213,SS=214,Rd=0,Cd=1,Pd=2,Ia=3,Ld=4,Nd=5,Id=6,Dd=7,_h=0,MS=1,ES=2,xr=0,Av=1,bv=2,Rv=3,xh=4,Cv=5,Pv=6,Lv=7,Nv=300,Jr=301,Es=302,xc=303,yc=304,ws=1e3,_r=1001,Ud=1002,dn=1003,Qf=1004,eg=1005,ei=1006,wS=1007,Eo=1008,ci=1009,Iv=1010,Dv=1011,Da=1012,yh=1013,tr=1014,yi=1015,nr=1016,Sh=1017,Mh=1018,wo=1020,Uv=35902,Fv=35899,Ov=1021,kv=1022,Qi=1023,Sr=1026,vr=1027,Eh=1028,wh=1029,Ts=1030,Th=1031,Ah=1033,Sc=33776,Mc=33777,Ec=33778,wc=33779,Fd=35840,Od=35841,kd=35842,Bd=35843,zd=36196,Hd=37492,Gd=37496,Vd=37488,Wd=37489,Cc=37490,Xd=37491,qd=37808,Yd=37809,$d=37810,jd=37811,Kd=37812,Zd=37813,Jd=37814,Qd=37815,eh=37816,th=37817,nh=37818,ih=37819,rh=37820,sh=37821,oh=36492,ah=36494,lh=36495,ch=36283,uh=36284,Pc=36285,fh=36286,TS=3200,Lc=0,AS=1,$r="",mn="srgb",Nc="srgb-linear",Ic="linear",Xt="srgb",ed=7680,bS=519,RS=512,CS=513,PS=514,Bv=515,LS=516,NS=517,zv=518,Hv=519,IS=35044,tg="300 es",Fi=2e3,Ua=2001;function DS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function US(){const s=Dc("canvas");return s.style.display="block",s}const ng={};function ig(...s){const e="THREE."+s.shift();console.log(e,...s)}function Gv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function _t(...s){s=Gv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Bt(...s){s=Gv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Oi(...s){const e=s.join(" ");e in ng||(ng[e]=!0,_t(...s))}function FS(s,e,t){return new Promise(function(i,o){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const OS={[Rd]:Rd,[Pd]:Id,[Ld]:Ld,[Ia]:Nd,[Cd]:Cd,[Id]:Pd,[Dd]:Dd,[Nd]:Ia};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rg=1234567;const Ra=Math.PI/180,To=180/Math.PI;function Co(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function bh(s,e){return(s%e+e)%e}function kS(s,e,t,i,o){return i+(s-e)*(o-i)/(t-e)}function BS(s,e,t){return s!==e?(t-s)/(e-s):0}function Ca(s,e,t){return(1-t)*s+t*e}function zS(s,e,t,i){return Ca(s,e,1-Math.exp(-t*i))}function HS(s,e=1){return e-Math.abs(bh(s,e*2)-e)}function GS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function VS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function WS(s,e){return s+Math.floor(Math.random()*(e-s+1))}function XS(s,e){return s+Math.random()*(e-s)}function qS(s){return s*(.5-Math.random())}function YS(s){s!==void 0&&(rg=s);let e=rg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $S(s){return s*Ra}function jS(s){return s*To}function KS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ZS(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Uc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function JS(s,e,t,i,o){const a=Math.cos,c=Math.sin,f=a(t/2),d=c(t/2),h=a((e+i)/2),m=c((e+i)/2),g=a((e-i)/2),_=c((e-i)/2),v=a((i-e)/2),E=c((i-e)/2);switch(o){case"XYX":s.set(f*m,d*g,d*_,f*h);break;case"YZY":s.set(d*_,f*m,d*g,f*h);break;case"ZXZ":s.set(d*g,d*_,f*m,f*h);break;case"XZX":s.set(f*m,d*E,d*v,f*h);break;case"YXY":s.set(d*v,f*m,d*E,f*h);break;case"ZYZ":s.set(d*E,d*v,f*m,f*h);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const td={DEG2RAD:Ra,RAD2DEG:To,generateUUID:Co,clamp:Ct,euclideanModulo:bh,mapLinear:kS,inverseLerp:BS,lerp:Ca,damp:zS,pingpong:HS,smoothstep:GS,smootherstep:VS,randInt:WS,randFloat:XS,randFloatSpread:qS,seededRandom:YS,degToRad:$S,radToDeg:jS,isPowerOfTwo:KS,ceilPowerOfTwo:ZS,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:JS,normalize:Wv,denormalize:Vv},Hh=class Hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*o+e.x,this.y=a*o+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;let xt=Hh;class Qr{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,a,c,f){let d=i[o+0],h=i[o+1],m=i[o+2],g=i[o+3],_=a[c+0],v=a[c+1],E=a[c+2],w=a[c+3];if(g!==w||d!==_||h!==v||m!==E){let y=d*_+h*v+m*E+g*w;y<0&&(_=-_,v=-v,E=-E,w=-w,y=-y);let S=1-f;if(y<.9995){const A=Math.acos(y),D=Math.sin(A);S=Math.sin(S*A)/D,f=Math.sin(f*A)/D,d=d*S+_*f,h=h*S+v*f,m=m*S+E*f,g=g*S+w*f}else{d=d*S+_*f,h=h*S+v*f,m=m*S+E*f,g=g*S+w*f;const A=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=A,h*=A,m*=A,g*=A}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,o,a,c){const f=i[o],d=i[o+1],h=i[o+2],m=i[o+3],g=a[c],_=a[c+1],v=a[c+2],E=a[c+3];return e[t]=f*E+m*g+d*v-h*_,e[t+1]=d*E+m*_+h*g-f*v,e[t+2]=h*E+m*v+f*_-d*g,e[t+3]=m*E-f*g-d*_-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,a=e._z,c=e._order,f=Math.cos,d=Math.sin,h=f(i/2),m=f(o/2),g=f(a/2),_=d(i/2),v=d(o/2),E=d(a/2);switch(c){case"XYZ":this._x=_*m*g+h*v*E,this._y=h*v*g-_*m*E,this._z=h*m*E+_*v*g,this._w=h*m*g-_*v*E;break;case"YXZ":this._x=_*m*g+h*v*E,this._y=h*v*g-_*m*E,this._z=h*m*E-_*v*g,this._w=h*m*g+_*v*E;break;case"ZXY":this._x=_*m*g-h*v*E,this._y=h*v*g+_*m*E,this._z=h*m*E+_*v*g,this._w=h*m*g-_*v*E;break;case"ZYX":this._x=_*m*g-h*v*E,this._y=h*v*g+_*m*E,this._z=h*m*E-_*v*g,this._w=h*m*g+_*v*E;break;case"YZX":this._x=_*m*g+h*v*E,this._y=h*v*g+_*m*E,this._z=h*m*E-_*v*g,this._w=h*m*g-_*v*E;break;case"XZY":this._x=_*m*g-h*v*E,this._y=h*v*g-_*m*E,this._z=h*m*E+_*v*g,this._w=h*m*g+_*v*E;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],a=t[8],c=t[1],f=t[5],d=t[9],h=t[2],m=t[6],g=t[10],_=i+f+g;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(m-d)*v,this._y=(a-h)*v,this._z=(c-o)*v}else if(i>f&&i>g){const v=2*Math.sqrt(1+i-f-g);this._w=(m-d)/v,this._x=.25*v,this._y=(o+c)/v,this._z=(a+h)/v}else if(f>g){const v=2*Math.sqrt(1+f-i-g);this._w=(a-h)/v,this._x=(o+c)/v,this._y=.25*v,this._z=(d+m)/v}else{const v=2*Math.sqrt(1+g-i-f);this._w=(c-o)/v,this._x=(a+h)/v,this._y=(d+m)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,a=e._z,c=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=i*m+c*f+o*h-a*d,this._y=o*m+c*d+a*f-i*h,this._z=a*m+c*h+i*d-o*f,this._w=c*m-i*f-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,o=e._y,a=e._z,c=e._w,f=this.dot(e);f<0&&(i=-i,o=-o,a=-a,c=-c,f=-f);let d=1-t;if(f<.9995){const h=Math.acos(f),m=Math.sin(h);d=Math.sin(d*h)/m,t=Math.sin(t*h)/m,this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gh=class Gh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*o,this.y=a[1]*t+a[4]*i+a[7]*o,this.z=a[2]*t+a[5]*i+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,a=e.x,c=e.y,f=e.z,d=e.w,h=2*(c*o-f*i),m=2*(f*t-a*o),g=2*(a*i-c*t);return this.x=t+d*h+c*g-f*m,this.y=i+d*m+f*h-a*g,this.z=o+d*g+a*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o,this.y=a[1]*t+a[5]*i+a[9]*o,this.z=a[2]*t+a[6]*i+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,a=e.z,c=t.x,f=t.y,d=t.z;return this.x=o*d-a*f,this.y=a*c-i*d,this.z=i*f-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nd.copy(this).projectOnVector(e),this.sub(nd)}reflect(e){return this.sub(nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;let oe=Gh;const nd=new oe,sg=new Qr,Vh=class Vh{constructor(e,t,i,o,a,c,f,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,c,f,d,h)}set(e,t,i,o,a,c,f,d,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=a,m[5]=d,m[6]=i,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,c=i[0],f=i[3],d=i[6],h=i[1],m=i[4],g=i[7],_=i[2],v=i[5],E=i[8],w=o[0],y=o[3],S=o[6],A=o[1],D=o[4],P=o[7],N=o[2],T=o[5],M=o[8];return a[0]=c*w+f*A+d*N,a[3]=c*y+f*D+d*T,a[6]=c*S+f*P+d*M,a[1]=h*w+m*A+g*N,a[4]=h*y+m*D+g*T,a[7]=h*S+m*P+g*M,a[2]=_*w+v*A+E*N,a[5]=_*y+v*D+E*T,a[8]=_*S+v*P+E*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*c*m-t*f*h-i*a*m+i*f*d+o*a*h-o*c*d}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=m*c-f*h,_=f*d-m*a,v=h*a-c*d,E=t*g+i*_+o*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(o*h-m*i)*w,e[2]=(f*i-o*c)*w,e[3]=_*w,e[4]=(m*t-o*d)*w,e[5]=(o*a-f*t)*w,e[6]=v*w,e[7]=(i*d-h*t)*w,e[8]=(c*t-i*a)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,a,c,f){const d=Math.cos(a),h=Math.sin(a);return this.set(i*d,i*h,-i*(d*c+h*f)+c+e,-o*h,o*d,-o*(-h*c+d*f)+f+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(id.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(id.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;let Et=Vh;const id=new Et,og=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ag=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function QS(){const s={enabled:!0,workingColorSpace:Nc,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Xt&&(o.r=yr(o.r),o.g=yr(o.g),o.b=yr(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Xt&&(o.r=So(o.r),o.g=So(o.g),o.b=So(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===$r?Ic:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Nc]:{primaries:e,whitePoint:i,transfer:Ic,toXYZ:og,fromXYZ:ag,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:og,fromXYZ:ag,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}const Dt=QS();function yr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function So(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ro;class eM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Dc("canvas")),ro.width=e.width,ro.height=e.height;const o=ro.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=yr(a[c]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tM=0;class Ch{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?a.push(rd(o[c].image)):a.push(rd(o[c]))}else a=rd(o);i.url=a}return t||(e.images[this.uuid]=i),i}}function rd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?eM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let nM=0;const sd=new oe;class zn extends Cs{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,i=_r,o=_r,a=ei,c=Eo,f=Qi,d=ci,h=zn.DEFAULT_ANISOTROPY,m=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Co(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Nv;zn.DEFAULT_ANISOTROPY=1;const Wh=class Wh{constructor(e=0,t=0,i=0,o=1){this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ct(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,o,a;const d=e.elements,h=d[0],m=d[4],g=d[8],_=d[1],v=d[5],E=d[9],w=d[2],y=d[6],S=d[10];if(Math.abs(m-_)<.01&&Math.abs(g-w)<.01&&Math.abs(E-y)<.01){if(Math.abs(m+_)<.1&&Math.abs(g+w)<.1&&Math.abs(E+y)<.1&&Math.abs(h+v+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(h+1)/2,P=(v+1)/2,N=(S+1)/2,T=(m+_)/4,M=(g+w)/4,b=(E+y)/4;return D>P&&D>N?D<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(D),o=T/i,a=M/i):P>N?P<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(P),i=T/o,a=b/o):N<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(N),i=M/a,o=b/a),this.set(i,o,a,t),this}let A=Math.sqrt((y-E)*(y-E)+(g-w)*(g-w)+(_-m)*(_-m));return Math.abs(A)<.001&&(A=1),this.x=(y-E)/A,this.y=(g-w)/A,this.z=(_-m)/A,this.w=Math.acos((h+v+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;let tn=Wh;class iM extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=new zn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,c=this.textures.length;a<c;a++){const f=this.textures[a],d=f.images?f.images[0]:f.image;d.width=e,d.height=t,d.depth=i,f.isData3DTexture!==!0&&(f.isArrayTexture=d.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends iM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xv extends zn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=dn,this.minFilter=dn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rM extends zn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=dn,this.minFilter=dn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Bc=class Bc{constructor(e,t,i,o,a,c,f,d,h,m,g,_,v,E,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,c,f,d,h,m,g,_,v,E,w,y)}set(e,t,i,o,a,c,f,d,h,m,g,_,v,E,w,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=o,S[1]=a,S[5]=c,S[9]=f,S[13]=d,S[2]=h,S[6]=m,S[10]=g,S[14]=_,S[3]=v,S[7]=E,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,o=1/so.setFromMatrixColumn(e,0).length(),a=1/so.setFromMatrixColumn(e,1).length(),c=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,a=e.z,c=Math.cos(i),f=Math.sin(i),d=Math.cos(o),h=Math.sin(o),m=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=c*m,v=c*g,E=f*m,w=f*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=v+E*h,t[5]=_-w*h,t[9]=-f*d,t[2]=w-_*h,t[6]=E+v*h,t[10]=c*d}else if(e.order==="YXZ"){const _=d*m,v=d*g,E=h*m,w=h*g;t[0]=_+w*f,t[4]=E*f-v,t[8]=c*h,t[1]=c*g,t[5]=c*m,t[9]=-f,t[2]=v*f-E,t[6]=w+_*f,t[10]=c*d}else if(e.order==="ZXY"){const _=d*m,v=d*g,E=h*m,w=h*g;t[0]=_-w*f,t[4]=-c*g,t[8]=E+v*f,t[1]=v+E*f,t[5]=c*m,t[9]=w-_*f,t[2]=-c*h,t[6]=f,t[10]=c*d}else if(e.order==="ZYX"){const _=c*m,v=c*g,E=f*m,w=f*g;t[0]=d*m,t[4]=E*h-v,t[8]=_*h+w,t[1]=d*g,t[5]=w*h+_,t[9]=v*h-E,t[2]=-h,t[6]=f*d,t[10]=c*d}else if(e.order==="YZX"){const _=c*d,v=c*h,E=f*d,w=f*h;t[0]=d*m,t[4]=w-_*g,t[8]=E*g+v,t[1]=g,t[5]=c*m,t[9]=-f*m,t[2]=-h*m,t[6]=v*g+E,t[10]=_-w*g}else if(e.order==="XZY"){const _=c*d,v=c*h,E=f*d,w=f*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=_*g+w,t[5]=c*m,t[9]=v*g-E,t[2]=E*g-v,t[6]=f*m,t[10]=w*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sM,e,oM)}lookAt(e,t,i){const o=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Wr.crossVectors(i,si),Wr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Wr.crossVectors(i,si)),Wr.normalize(),Wl.crossVectors(si,Wr),o[0]=Wr.x,o[4]=Wl.x,o[8]=si.x,o[1]=Wr.y,o[5]=Wl.y,o[9]=si.y,o[2]=Wr.z,o[6]=Wl.z,o[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,a=this.elements,c=i[0],f=i[4],d=i[8],h=i[12],m=i[1],g=i[5],_=i[9],v=i[13],E=i[2],w=i[6],y=i[10],S=i[14],A=i[3],D=i[7],P=i[11],N=i[15],T=o[0],M=o[4],b=o[8],U=o[12],I=o[1],H=o[5],V=o[9],k=o[13],$=o[2],ie=o[6],se=o[10],O=o[14],z=o[3],Y=o[7],W=o[11],B=o[15];return a[0]=c*T+f*I+d*$+h*z,a[4]=c*M+f*H+d*ie+h*Y,a[8]=c*b+f*V+d*se+h*W,a[12]=c*U+f*k+d*O+h*B,a[1]=m*T+g*I+_*$+v*z,a[5]=m*M+g*H+_*ie+v*Y,a[9]=m*b+g*V+_*se+v*W,a[13]=m*U+g*k+_*O+v*B,a[2]=E*T+w*I+y*$+S*z,a[6]=E*M+w*H+y*ie+S*Y,a[10]=E*b+w*V+y*se+S*W,a[14]=E*U+w*k+y*O+S*B,a[3]=A*T+D*I+P*$+N*z,a[7]=A*M+D*H+P*ie+N*Y,a[11]=A*b+D*V+P*se+N*W,a[15]=A*U+D*k+P*O+N*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[12],c=e[1],f=e[5],d=e[9],h=e[13],m=e[2],g=e[6],_=e[10],v=e[14],E=e[3],w=e[7],y=e[11],S=e[15],A=d*v-h*_,D=f*v-h*g,P=f*_-d*g,N=c*v-h*m,T=c*_-d*m,M=c*g-f*m;return t*(w*A-y*D+S*P)-i*(E*A-y*N+S*T)+o*(E*D-w*N+S*M)-a*(E*P-w*T+y*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],o=e[8],a=e[1],c=e[5],f=e[9],d=e[2],h=e[6],m=e[10];return t*(c*m-f*h)-i*(a*m-f*d)+o*(a*h-c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],c=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=e[9],_=e[10],v=e[11],E=e[12],w=e[13],y=e[14],S=e[15],A=t*f-i*c,D=t*d-o*c,P=t*h-a*c,N=i*d-o*f,T=i*h-a*f,M=o*h-a*d,b=m*w-g*E,U=m*y-_*E,I=m*S-v*E,H=g*y-_*w,V=g*S-v*w,k=_*S-v*y,$=A*k-D*V+P*H+N*I-T*U+M*b;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/$;return e[0]=(f*k-d*V+h*H)*ie,e[1]=(o*V-i*k-a*H)*ie,e[2]=(w*M-y*T+S*N)*ie,e[3]=(_*T-g*M-v*N)*ie,e[4]=(d*I-c*k-h*U)*ie,e[5]=(t*k-o*I+a*U)*ie,e[6]=(y*P-E*M-S*D)*ie,e[7]=(m*M-_*P+v*D)*ie,e[8]=(c*V-f*I+h*b)*ie,e[9]=(i*I-t*V-a*b)*ie,e[10]=(E*T-w*P+S*A)*ie,e[11]=(g*P-m*T-v*A)*ie,e[12]=(f*U-c*H-d*b)*ie,e[13]=(t*H-i*U+o*b)*ie,e[14]=(w*D-E*N-y*A)*ie,e[15]=(m*N-g*D+_*A)*ie,this}scale(e){const t=this.elements,i=e.x,o=e.y,a=e.z;return t[0]*=i,t[4]*=o,t[8]*=a,t[1]*=i,t[5]*=o,t[9]*=a,t[2]*=i,t[6]*=o,t[10]*=a,t[3]*=i,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),a=1-i,c=e.x,f=e.y,d=e.z,h=a*c,m=a*f;return this.set(h*c+i,h*f-o*d,h*d+o*f,0,h*f+o*d,m*f+i,m*d-o*c,0,h*d-o*f,m*d+o*c,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,a,c){return this.set(1,i,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,a=t._x,c=t._y,f=t._z,d=t._w,h=a+a,m=c+c,g=f+f,_=a*h,v=a*m,E=a*g,w=c*m,y=c*g,S=f*g,A=d*h,D=d*m,P=d*g,N=i.x,T=i.y,M=i.z;return o[0]=(1-(w+S))*N,o[1]=(v+P)*N,o[2]=(E-D)*N,o[3]=0,o[4]=(v-P)*T,o[5]=(1-(_+S))*T,o[6]=(y+A)*T,o[7]=0,o[8]=(E+D)*M,o[9]=(y-A)*M,o[10]=(1-(_+w))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let c=so.set(o[0],o[1],o[2]).length();const f=so.set(o[4],o[5],o[6]).length(),d=so.set(o[8],o[9],o[10]).length();a<0&&(c=-c),Ci.copy(this);const h=1/c,m=1/f,g=1/d;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=m,Ci.elements[5]*=m,Ci.elements[6]*=m,Ci.elements[8]*=g,Ci.elements[9]*=g,Ci.elements[10]*=g,t.setFromRotationMatrix(Ci),i.x=c,i.y=f,i.z=d,this}makePerspective(e,t,i,o,a,c,f=Fi,d=!1){const h=this.elements,m=2*a/(t-e),g=2*a/(i-o),_=(t+e)/(t-e),v=(i+o)/(i-o);let E,w;if(d)E=a/(c-a),w=c*a/(c-a);else if(f===Fi)E=-(c+a)/(c-a),w=-2*c*a/(c-a);else if(f===Ua)E=-c/(c-a),w=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=g,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,a,c,f=Fi,d=!1){const h=this.elements,m=2/(t-e),g=2/(i-o),_=-(t+e)/(t-e),v=-(i+o)/(i-o);let E,w;if(d)E=1/(c-a),w=c/(c-a);else if(f===Fi)E=-2/(c-a),w=-(c+a)/(c-a);else if(f===Ua)E=-1/(c-a),w=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=0,h[12]=_,h[1]=0,h[5]=g,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=E,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bc.prototype.isMatrix4=!0;let $t=Bc;const so=new oe,Ci=new $t,sM=new oe(0,0,0),oM=new oe(1,1,1),Wr=new oe,Wl=new oe,si=new oe,lg=new $t,cg=new Qr;class Mr{constructor(e=0,t=0,i=0,o=Mr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,a=o[0],c=o[4],f=o[8],d=o[1],h=o[5],m=o[9],g=o[2],_=o[6],v=o[10];switch(t){case"XYZ":this._y=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,v),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,v),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-Ct(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(f,v));break;case"XZY":this._z=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(f,a)):(this._x=Math.atan2(-m,v),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cg.setFromEuler(this),this.setFromQuaternion(cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mr.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let aM=0;const ug=new oe,oo=new Qr,fr=new $t,Xl=new oe,va=new oe,lM=new oe,cM=new Qr,fg=new oe(1,0,0),dg=new oe(0,1,0),hg=new oe(0,0,1),pg={type:"added"},uM={type:"removed"},ao={type:"childadded",child:null},od={type:"childremoved",child:null};let ad=!0,ld=!0;class Pn extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new oe,t=new Mr,i=new Qr,o=new oe(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new $t},normalMatrix:{value:new Et}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ad,this.matrixWorldAutoUpdate=ld,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(fg,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(hg,e)}translateOnAxis(e,t){return ug.copy(e).applyQuaternion(this.quaternion),this.position.add(ug.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fg,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(hg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(va,Xl,this.up):fr.lookAt(Xl,va,this.up),this.quaternion.setFromRotationMatrix(fr),o&&(fr.extractRotation(o.matrixWorld),oo.setFromRotationMatrix(fr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pg),ao.child=e,this.dispatchEvent(ao),ao.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uM),od.child=e,this.dispatchEvent(od),od.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pg),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,lM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,cM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*o,a[13]+=i-a[1]*t-a[5]*i-a[9]*o,a[14]+=o-a[2]*t-a[6]*i-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let c=0,f=a.length;c<f;c++)a[c].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const g=d[h];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(a(e.materials,this.material[d]));o.material=f}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(a(e.animations,d))}}if(t){const f=c(e.geometries),d=c(e.materials),h=c(e.textures),m=c(e.images),g=c(e.shapes),_=c(e.skeletons),v=c(e.animations),E=c(e.nodes);f.length>0&&(i.geometries=f),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),m.length>0&&(i.images=m),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),v.length>0&&(i.animations=v),E.length>0&&(i.nodes=E)}return i.object=o,i;function c(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld=e}}Pn.DEFAULT_UP=new oe(0,1,0);class Qn extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fM={type:"move"};class cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,a=null,c=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const w of e.hand.values()){const y=t.getJointPose(w,i),S=this._getHandJoint(h,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=m.position.distanceTo(g.position),v=.02,E=.005;h.inputState.pinching&&_>v+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=v-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(fM)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const qv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function ud(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=Dt.workingColorSpace){if(e=bh(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=ud(c,a,e+1/3),this.g=ud(c,a,e),this.b=ud(c,a,e-1/3)}return Dt.colorSpaceToWorking(this,o),this}setStyle(e,t=mn){function i(a){a!==void 0&&parseFloat(a)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=qv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Dt.workingToColorSpace(kn.copy(this),e),Math.round(Ct(kn.r*255,0,255))*65536+Math.round(Ct(kn.g*255,0,255))*256+Math.round(Ct(kn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(kn.copy(this),t);const i=kn.r,o=kn.g,a=kn.b,c=Math.max(i,o,a),f=Math.min(i,o,a);let d,h;const m=(f+c)/2;if(f===c)d=0,h=0;else{const g=c-f;switch(h=m<=.5?g/(c+f):g/(2-c-f),c){case i:d=(o-a)/g+(o<a?6:0);break;case o:d=(a-i)/g+2;break;case a:d=(i-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=mn){Dt.workingToColorSpace(kn.copy(this),e);const t=kn.r,i=kn.g,o=kn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(ms),Pi.s===0&&(Pi.h=ms.h),ms.s===0&&(ms.h=Pi.h);const i=Ca(Pi.h,ms.h,t),o=Ca(Pi.s,ms.s,t),a=Ca(Pi.l,ms.l,t);return this.setHSL(i,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*o,this.g=a[1]*t+a[4]*i+a[7]*o,this.b=a[2]*t+a[5]*i+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Tt;Tt.NAMES=qv;class Lh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(e),this.near=t,this.far=i}clone(){return new Lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yv extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mr,this.environmentIntensity=1,this.environmentRotation=new Mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new oe,dr=new oe,fd=new oe,hr=new oe,lo=new oe,co=new oe,mg=new oe,dd=new oe,hd=new oe,pd=new oe,md=new tn,gd=new tn,vd=new tn;class jr{constructor(e=new oe,t=new oe,i=new oe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Li.subVectors(e,t),o.cross(Li);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,i,o,a){Li.subVectors(o,t),dr.subVectors(i,t),fd.subVectors(e,t);const c=Li.dot(Li),f=Li.dot(dr),d=Li.dot(fd),h=dr.dot(dr),m=dr.dot(fd),g=c*h-f*f;if(g===0)return a.set(0,0,0),null;const _=1/g,v=(h*d-f*m)*_,E=(c*m-f*d)*_;return a.set(1-v-E,E,v)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,o,a,c,f,d){return this.getBarycoord(e,t,i,o,hr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,hr.x),d.addScaledVector(c,hr.y),d.addScaledVector(f,hr.z),d)}static getInterpolatedAttribute(e,t,i,o,a,c){return md.setScalar(0),gd.setScalar(0),vd.setScalar(0),md.fromBufferAttribute(e,t),gd.fromBufferAttribute(e,i),vd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(md,a.x),c.addScaledVector(gd,a.y),c.addScaledVector(vd,a.z),c}static isFrontFacing(e,t,i,o){return Li.subVectors(i,t),dr.subVectors(e,t),Li.cross(dr).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Li.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,a){return jr.getInterpolation(e,this.a,this.b,this.c,t,i,o,a)}containsPoint(e){return jr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,a=this.c;let c,f;lo.subVectors(o,i),co.subVectors(a,i),dd.subVectors(e,i);const d=lo.dot(dd),h=co.dot(dd);if(d<=0&&h<=0)return t.copy(i);hd.subVectors(e,o);const m=lo.dot(hd),g=co.dot(hd);if(m>=0&&g<=m)return t.copy(o);const _=d*g-m*h;if(_<=0&&d>=0&&m<=0&&d-m>0)return c=d/(d-m),t.copy(i).addScaledVector(lo,c);pd.subVectors(e,a);const v=lo.dot(pd),E=co.dot(pd);if(E>=0&&v<=E)return t.copy(a);const w=v*h-d*E;if(w<=0&&h>=0&&E<=0)return f=h/(h-E),t.copy(i).addScaledVector(co,f);const y=m*E-v*g;if(y<=0&&g-m>=0&&v-E>=0)return mg.subVectors(a,o),f=(g-m)/(g-m+(v-E)),t.copy(o).addScaledVector(mg,f);const S=1/(y+w+_);return c=w*S,f=_*S,t.copy(i).addScaledVector(lo,c).addScaledVector(co,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ps{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,f=a.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,Ni):Ni.fromBufferAttribute(a,c),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),Yl.subVectors(this.max,_a),uo.subVectors(e.a,_a),fo.subVectors(e.b,_a),ho.subVectors(e.c,_a),!_d(dM,uo,fo,ho,Yl)))return!1;Xr.subVectors(fo,uo),qr.subVectors(ho,fo),gs.subVectors(uo,ho);let t=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-gs.z,gs.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,gs.z,0,-gs.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-gs.y,gs.x,0];return _d(t,uo,fo,ho,Yl)?($l.crossVectors(Xr,qr),t=[$l.x,$l.y,$l.z],_d(t,uo,fo,ho,Yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Ni=new oe,ql=new Ps,uo=new oe,fo=new oe,ho=new oe,Xr=new oe,qr=new oe,gs=new oe,_a=new oe,Yl=new oe,$l=new oe,vs=new oe,dM=[1,0,0,0,1,0,0,0,1];function _d(s,e,t,i,o){for(let a=0,c=s.length-3;a<=c;a+=3){vs.fromArray(s,a);const f=o.x*Math.abs(vs.x)+o.y*Math.abs(vs.y)+o.z*Math.abs(vs.z),d=e.dot(vs),h=t.dot(vs),m=i.dot(vs);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}const vn=new oe,jl=new xt;let hM=0;class Zr extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=IS,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wv(e,this.array)}}class $v extends Zr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class jv extends Zr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class jt extends Zr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const pM=new Ps,xa=new oe,xd=new oe;class Po{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):pM.setFromPoints(e).getCenter(i);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(xa,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(xd)),this.expandByPoint(xa.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mM=0;const gi=new $t,yd=new Pn,po=new oe,oi=new Ps,ya=new Ps,Yi=new oe,Kl=new oe,Zl=new oe;class qn extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(DS(e)?jv:$v)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Et().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new jt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const a=t[i];oi.setFromBufferAttribute(a),this.morphTargetsRelative?(Kl.addVectors(this.boundingBox.min,oi.min),Zl.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Kl),this.boundingBox.expandByPoint(Zl)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const f=t[a];ya.setFromBufferAttribute(f),this.morphTargetsRelative?(Kl.addVectors(oi.min,ya.min),Zl.addVectors(oi.max,ya.max),oi.expandByPoint(Kl),oi.expandByPoint(Zl)):(oi.expandByPoint(ya.min),oi.expandByPoint(ya.max))}oi.getCenter(i);let o=0;for(let a=0,c=e.count;a<c;a++)Yi.fromBufferAttribute(e,a),o=Math.max(o,i.distanceToSquared(Yi));if(t)for(let a=0,c=t.length;a<c;a++){const f=t[a],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)Yi.fromBufferAttribute(f,h),d&&(po.fromBufferAttribute(e,h),Yi.add(po)),o=Math.max(o,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,a=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Zr(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));const f=[],d=[],h=new Uint8Array(i.count);for(let U=0;U<i.count;U++)f[U]=new oe,d[U]=new oe;const m=new oe,g=new oe,_=new oe,v=new xt,E=new xt,w=new xt,y=new oe,S=new oe;function A(U,I,H){h[U]=h[I]=h[H]=1,m.fromBufferAttribute(i,U),g.fromBufferAttribute(i,I),_.fromBufferAttribute(i,H),v.fromBufferAttribute(a,U),E.fromBufferAttribute(a,I),w.fromBufferAttribute(a,H),g.sub(m),_.sub(m),E.sub(v),w.sub(v);const V=1/(E.x*w.y-w.x*E.y);isFinite(V)&&(y.copy(g).multiplyScalar(w.y).addScaledVector(_,-E.y).multiplyScalar(V),S.copy(_).multiplyScalar(E.x).addScaledVector(g,-w.x).multiplyScalar(V),f[U].add(y),f[I].add(y),f[H].add(y),d[U].add(S),d[I].add(S),d[H].add(S))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let U=0,I=D.length;U<I;++U){const H=D[U],V=H.start,k=H.count;for(let $=V,ie=Math.min(e.count,V+k);$<ie;$+=3)A(e.getX($+0),e.getX($+1),e.getX($+2))}const P=new oe,N=new oe,T=new oe,M=new oe;function b(U){T.fromBufferAttribute(o,U),M.copy(T);const I=f[U];P.copy(I),P.sub(T.multiplyScalar(T.dot(I))).normalize(),P.lengthSq()===0&&(Math.abs(M.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(M,P).normalize()),N.crossVectors(M,I);const V=N.dot(d[U])<0?-1:1;c.setXYZW(U,P.x,P.y,P.z,V)}for(let U=0,I=i.count;U<I;++U)h[U]&&b(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,v=i.count;_<v;_++)i.setXYZ(_,0,0,0);const o=new oe,a=new oe,c=new oe,f=new oe,d=new oe,h=new oe,m=new oe,g=new oe;if(e)for(let _=0,v=e.count;_<v;_+=3){const E=e.getX(_+0),w=e.getX(_+1),y=e.getX(_+2);o.fromBufferAttribute(t,E),a.fromBufferAttribute(t,w),c.fromBufferAttribute(t,y),m.subVectors(c,a),g.subVectors(o,a),m.cross(g),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),f.add(m),d.add(m),h.add(m),i.setXYZ(E,f.x,f.y,f.z),i.setXYZ(w,d.x,d.y,d.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let _=0,v=t.count;_<v;_+=3)o.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,a),g.subVectors(o,a),m.cross(g),i.setXYZ(_+0,m.x,m.y,m.z),i.setXYZ(_+1,m.x,m.y,m.z),i.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(f,d){const h=f.array,m=f.itemSize,g=f.normalized,_=new h.constructor(d.length*m);let v=0,E=0;for(let w=0,y=d.length;w<y;w++){f.isInterleavedBufferAttribute?v=d[w]*f.data.stride+f.offset:v=d[w]*m;for(let S=0;S<m;S++)_[E++]=h[v++]}return new Zr(_,m,g)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qn,i=this.index.array,o=this.attributes;for(const f in o){const d=o[f],h=e(d,i);t.setAttribute(f,h)}const a=this.morphAttributes;for(const f in a){const d=[],h=a[f];for(let m=0,g=h.length;m<g;m++){const _=h[m],v=e(_,i);d.push(v)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,d=c.length;f<d;f++){const h=c[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let g=0,_=h.length;g<_;g++){const v=h[g];m.push(v.toJSON(e.data))}m.length>0&&(o[d]=m,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const a=e.morphAttributes;for(const h in a){const m=[],g=a[h];for(let _=0,v=g.length;_<v;_++)m.push(g[_].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const g=c[h];this.addGroup(g.start,g.count,g.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sd=new oe,gM=new oe,vM=new Et;class gr{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Sd.subVectors(i,t).cross(gM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const o=e.delta(Sd),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vM.getNormalMatrix(e),o=this.coplanarPoint(Sd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _M=0;class Ls extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=ba,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wv,this.blendDst=Tv,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ed,this.stencilZFail=ed,this.stencilZPass=ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector2&&i&&i.isVector2||o&&o.isEuler&&i&&i.isEuler||o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){const c=[];for(const f in a){const d=a[f];delete d.metadata,c.push(d)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mr=new oe,Md=new oe,Jl=new oe,Ql=new oe;class Nh{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Md.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(Md);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Jl),f=Ql.dot(this.direction),d=-Ql.dot(Jl),h=Ql.lengthSq(),m=Math.abs(1-c*c);let g,_,v,E;if(m>0)if(g=c*d-f,_=c*f-d,E=a*m,g>=0)if(_>=-E)if(_<=E){const w=1/m;g*=w,_*=w,v=g*(g+c*_+2*f)+_*(c*g+_+2*d)+h}else _=a,g=Math.max(0,-(c*_+f)),v=-g*g+_*(_+2*d)+h;else _=-a,g=Math.max(0,-(c*_+f)),v=-g*g+_*(_+2*d)+h;else _<=-E?(g=Math.max(0,-(-c*a+f)),_=g>0?-a:Math.min(Math.max(-a,-d),a),v=-g*g+_*(_+2*d)+h):_<=E?(g=0,_=Math.min(Math.max(-a,-d),a),v=_*(_+2*d)+h):(g=Math.max(0,-(c*a+f)),_=g>0?a:Math.min(Math.max(-a,-d),a),v=-g*g+_*(_+2*d)+h);else _=c>0?-a:a,g=Math.max(0,-(c*_+f)),v=-g*g+_*(_+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Md).addScaledVector(Jl,_),v}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const i=mr.dot(this.direction),o=mr.dot(mr)-i*i,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),f=i-c,d=i+c;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,a,c,f,d;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(i=(e.min.x-_.x)*h,o=(e.max.x-_.x)*h):(i=(e.max.x-_.x)*h,o=(e.min.x-_.x)*h),m>=0?(a=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(a=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),i>c||a>o||((a>i||isNaN(i))&&(i=a),(c<o||isNaN(o))&&(o=c),g>=0?(f=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(f=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),i>d||f>o)||((f>i||i!==i)&&(i=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,i,o,a){const c=this.origin,f=this.direction,d=f.x,h=f.y,m=f.z,g=e.x-c.x,_=e.y-c.y,v=e.z-c.z,E=t.x-c.x,w=t.y-c.y,y=t.z-c.z,S=i.x-c.x,A=i.y-c.y,D=i.z-c.z,P=Math.abs(d),N=Math.abs(h),T=Math.abs(m);let M,b,U,I,H,V,k,$,ie,se,O,z;if(P>=N&&P>=T?(U=d,V=g,ie=E,z=S,d>=0?(M=h,b=m,I=_,H=v,k=w,$=y,se=A,O=D):(M=m,b=h,I=v,H=_,k=y,$=w,se=D,O=A)):N>=T?(U=h,V=_,ie=w,z=A,h>=0?(M=m,b=d,I=v,H=g,k=y,$=E,se=D,O=S):(M=d,b=m,I=g,H=v,k=E,$=y,se=S,O=D)):(U=m,V=v,ie=y,z=D,m>=0?(M=d,b=h,I=g,H=_,k=E,$=w,se=S,O=A):(M=h,b=d,I=_,H=g,k=w,$=E,se=A,O=S)),U===0)return null;const Y=M/U,W=b/U,B=1/U,te=I-Y*V,Le=H-W*V,re=k-Y*ie,_e=$-W*ie,Ee=se-Y*z,Re=O-W*z,xe=Ee*_e-Re*re,q=te*Re-Le*Ee,j=re*Le-_e*te;if(o){if(xe<0||q<0||j<0)return null}else if((xe<0||q<0||j<0)&&(xe>0||q>0||j>0))return null;const we=xe+q+j;if(we===0)return null;const De=B*(xe*V+q*ie+j*z);return(we>0?De<0:De>0)?null:this.at(De/we,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ii extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gg=new $t,_s=new Nh,ec=new Po,vg=new oe,tc=new oe,nc=new oe,ic=new oe,_g=new oe,xg=new oe,yg=new oe,rc=new xt,sc=new xt,oc=new xt,Ed=new tn,ac=new tn,Sg=new oe,lc=new oe;class lt extends Pn{constructor(e=new qn,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const o=this.geometry,a=o.attributes[e],c=o.morphAttributes[e],f=o.morphTargetsRelative;i.fromBufferAttribute(a,t);const d=this.morphTargetInfluences;if(c&&d){ac.setScalar(0);for(let h=0,m=c.length;h<m;h++){const g=d[h];g!==0&&(Ed.fromBufferAttribute(c[h],t),f?ac.addScaledVector(Ed,g):ac.addScaledVector(Ed.sub(i),g))}i.add(ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(a),_s.copy(e.ray).recast(e.near),!(ec.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ec,vg)===null||_s.origin.distanceToSquared(vg)>(e.far-e.near)**2))&&(gg.copy(a).invert(),_s.copy(e.ray).applyMatrix4(gg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let o;const a=this.geometry,c=this.material,f=a.index,d=a.attributes.position,h=a.attributes.uv,m=a.attributes.uv1,g=a.attributes.normal,_=a.groups,v=a.drawRange;if(f!==null)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const y=_[E],S=c[y.materialIndex],A=Math.max(y.start,v.start),D=Math.min(f.count,Math.min(y.start+y.count,v.start+v.count));for(let P=A,N=D;P<N;P+=3){const T=f.getX(P),M=f.getX(P+1),b=f.getX(P+2);o=cc(this,S,e,i,h,m,g,T,M,b),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,v.start),w=Math.min(f.count,v.start+v.count);for(let y=E,S=w;y<S;y+=3){const A=f.getX(y),D=f.getX(y+1),P=f.getX(y+2);o=cc(this,c,e,i,h,m,g,A,D,P),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const y=_[E],S=c[y.materialIndex],A=Math.max(y.start,v.start),D=Math.min(d.count,Math.min(y.start+y.count,v.start+v.count));for(let P=A,N=D;P<N;P+=3){const T=P,M=P+1,b=P+2;o=cc(this,S,e,i,h,m,g,T,M,b),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,v.start),w=Math.min(d.count,v.start+v.count);for(let y=E,S=w;y<S;y+=3){const A=y,D=y+1,P=y+2;o=cc(this,c,e,i,h,m,g,A,D,P),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function xM(s,e,t,i,o,a,c,f){let d;if(e.side===Xn?d=i.intersectTriangle(c,a,o,!0,f):d=i.intersectTriangle(o,a,c,e.side===Ms,f),d===null)return null;lc.copy(f),lc.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(lc);return h<t.near||h>t.far?null:{distance:h,point:lc.clone(),object:s}}function cc(s,e,t,i,o,a,c,f,d,h){s.getVertexAttribute("position",f,tc),s.getVertexAttribute("position",d,nc),s.getVertexAttribute("position",h,ic);const m=xM(s,e,t,i,tc,nc,ic,Sg);if(m){const g=new oe;jr.getBarycoord(Sg,tc,nc,ic,g),o&&(s.getVertexAttribute("uv",f,rc),s.getVertexAttribute("uv",d,sc),s.getVertexAttribute("uv",h,oc),m.uv=new xt().addScaledVector(rc,g.x).addScaledVector(sc,g.y).addScaledVector(oc,g.z)),a&&(s.getVertexAttribute("uv1",f,rc),s.getVertexAttribute("uv1",d,sc),s.getVertexAttribute("uv1",h,oc),m.uv1=new xt().addScaledVector(rc,g.x).addScaledVector(sc,g.y).addScaledVector(oc,g.z)),c&&(s.getVertexAttribute("normal",f,_g),s.getVertexAttribute("normal",d,xg),s.getVertexAttribute("normal",h,yg),m.normal=new oe().addScaledVector(_g,g.x).addScaledVector(xg,g.y).addScaledVector(yg,g.z),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const _={a:f,b:d,c:h,normal:new oe,materialIndex:0};jr.getNormal(tc,nc,ic,_.normal),m.face=_,m.barycoord=g}return m}class Kv extends zn{constructor(e=null,t=1,i=1,o,a,c,f,d,h=dn,m=dn,g,_){super(null,c,f,d,h,m,o,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mg extends Zr{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new $t,Eg=new $t,uc=[],wg=new Ps,yM=new $t,Sa=new lt,Ma=new Po;class SM extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,yM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),wg.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(wg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ma.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let f=0;f<i.length;f++)i[f]=o[c+f]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,mo),Eg.multiplyMatrices(i,mo),Sa.matrixWorld=Eg,Sa.raycast(e,uc);for(let c=0,f=uc.length;c<f;c++){const d=uc[c];d.instanceId=a,d.object=this,t.push(d)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kv(new Float32Array(o*this.count),o,this.count,Eh,yi));const a=this.morphTexture.source.data.data;let c=0;for(let h=0;h<i.length;h++)c+=i[h];const f=this.geometry.morphTargetsRelative?1:1-c,d=o*e;return a[d]=f,a.set(i,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xs=new Po,MM=new xt(.5,.5),fc=new oe;class Fa{constructor(e=new gr,t=new gr,i=new gr,o=new gr,a=new gr,c=new gr){this.planes=[e,t,i,o,a,c]}set(e,t,i,o,a,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(i),f[3].copy(o),f[4].copy(a),f[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const o=this.planes,a=e.elements,c=a[0],f=a[1],d=a[2],h=a[3],m=a[4],g=a[5],_=a[6],v=a[7],E=a[8],w=a[9],y=a[10],S=a[11],A=a[12],D=a[13],P=a[14],N=a[15];if(o[0].setComponents(h-c,v-m,S-E,N-A).normalize(),o[1].setComponents(h+c,v+m,S+E,N+A).normalize(),o[2].setComponents(h+f,v+g,S+w,N+D).normalize(),o[3].setComponents(h-f,v-g,S-w,N-D).normalize(),i)o[4].setComponents(d,_,y,P).normalize(),o[5].setComponents(h-d,v-_,S-y,N-P).normalize();else if(o[4].setComponents(h-d,v-_,S-y,N-P).normalize(),t===Fi)o[5].setComponents(h+d,v+_,S+y,N+P).normalize();else if(t===Ua)o[5].setComponents(d,_,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=MM.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(fc.x=o.normal.x>0?e.max.x:e.min.x,fc.y=o.normal.y>0?e.max.y:e.min.y,fc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tg=new $t;class Ih{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let o=0;o<t.length;o++){const a=t[o];Tg.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[o]===void 0&&(i[o]=new Fa),i[o].setFromProjectionMatrix(Tg,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Fa),t[o].copy(i[o]);return this._count=e._count,this}clone(){return new Ih().copy(this)}}class Zv extends Ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fc=new oe,Oc=new oe,Ag=new $t,Ea=new Nh,dc=new Po,wd=new oe,bg=new oe;class EM extends Pn{constructor(e=new qn,t=new Zv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,a=t.count;o<a;o++)Fc.fromBufferAttribute(t,o-1),Oc.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Fc.distanceTo(Oc);e.setAttribute("lineDistance",new jt(i,1))}else _t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(o),dc.radius+=a,e.ray.intersectsSphere(dc)===!1)return;Ag.copy(o).invert(),Ea.copy(e.ray).applyMatrix4(Ag);const f=a/o.getMaxScaleOnAxis(),d=f*f,h=this.isLineSegments?2:1,m=i.index,_=i.attributes.position;if(m!==null){const v=Math.max(0,c.start),E=Math.min(m.count,c.start+c.count);for(let w=v,y=E-1;w<y;w+=h){const S=m.getX(w),A=m.getX(w+1),D=hc(this,e,Ea,d,S,A,w);D&&t.push(D)}if(this.isLineLoop){const w=m.getX(E-1),y=m.getX(v),S=hc(this,e,Ea,d,w,y,E-1);S&&t.push(S)}}else{const v=Math.max(0,c.start),E=Math.min(_.count,c.start+c.count);for(let w=v,y=E-1;w<y;w+=h){const S=hc(this,e,Ea,d,w,w+1,w);S&&t.push(S)}if(this.isLineLoop){const w=hc(this,e,Ea,d,E-1,v,E-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}}function hc(s,e,t,i,o,a,c){const f=s.geometry.attributes.position;if(Fc.fromBufferAttribute(f,o),Oc.fromBufferAttribute(f,a),t.distanceSqToSegment(Fc,Oc,wd,bg)>i)return;wd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(wd);if(!(h<e.near||h>e.far))return{distance:h,point:bg.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class Jv extends zn{constructor(e=[],t=Jr,i,o,a,c,f,d,h,m){super(e,t,i,o,a,c,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Er extends zn{constructor(e,t,i,o,a,c,f,d,h){super(e,t,i,o,a,c,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ao extends zn{constructor(e,t,i=tr,o,a,c,f=dn,d=dn,h,m=Sr,g=1){if(m!==Sr&&m!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:g};super(_,o,a,c,f,d,m,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qv extends Ao{constructor(e,t=tr,i=Jr,o,a,c=dn,f=dn,d,h=Sr){const m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,i,o,a,c,f,d,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class e_ extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bn extends qn{constructor(e=1,t=1,i=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:a,depthSegments:c};const f=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const d=[],h=[],m=[],g=[];let _=0,v=0;E("z","y","x",-1,-1,i,t,e,c,a,0),E("z","y","x",1,-1,i,t,-e,c,a,1),E("x","z","y",1,1,e,i,t,o,c,2),E("x","z","y",1,-1,e,i,-t,o,c,3),E("x","y","z",1,-1,e,t,i,o,a,4),E("x","y","z",-1,-1,e,t,-i,o,a,5),this.setIndex(d),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(g,2));function E(w,y,S,A,D,P,N,T,M,b,U){const I=P/M,H=N/b,V=P/2,k=N/2,$=T/2,ie=M+1,se=b+1;let O=0,z=0;const Y=new oe;for(let W=0;W<se;W++){const B=W*H-k;for(let te=0;te<ie;te++){const Le=te*I-V;Y[w]=Le*A,Y[y]=B*D,Y[S]=$,h.push(Y.x,Y.y,Y.z),Y[w]=0,Y[y]=0,Y[S]=T>0?1:-1,m.push(Y.x,Y.y,Y.z),g.push(te/M),g.push(1-W/b),O+=1}}for(let W=0;W<b;W++)for(let B=0;B<M;B++){const te=_+B+ie*W,Le=_+B+ie*(W+1),re=_+(B+1)+ie*(W+1),_e=_+(B+1)+ie*W;d.push(te,Le,_e),d.push(Le,re,_e),z+=6}f.addGroup(v,z,U),v+=z,_+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bo extends qn{constructor(e=1,t=1,i=4,o=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:o,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),a=Math.max(1,Math.floor(a));const c=[],f=[],d=[],h=[],m=t/2,g=Math.PI/2*e,_=t,v=2*g+_,E=i*2+a,w=o+1,y=new oe,S=new oe;for(let A=0;A<=E;A++){let D=0,P=0,N=0,T=0;if(A<=i){const U=A/i,I=U*Math.PI/2;P=-m-e*Math.cos(I),N=e*Math.sin(I),T=-e*Math.cos(I),D=U*g}else if(A<=i+a){const U=(A-i)/a;P=-m+U*t,N=e,T=0,D=g+U*_}else{const U=(A-i-a)/i,I=U*Math.PI/2;P=m+e*Math.sin(I),N=e*Math.cos(I),T=e*Math.sin(I),D=g+_+U*g}const M=Math.max(0,Math.min(1,D/v));let b=0;A===0?b=-.5/o:A===E&&(b=.5/o);for(let U=0;U<=o;U++){const I=U/o,H=I*Math.PI*2,V=Math.sin(H),k=Math.cos(H);S.x=-N*k,S.y=P,S.z=N*V,f.push(S.x,S.y,S.z),y.set(-N*k,T,N*V),y.normalize(),d.push(y.x,y.y,y.z),h.push(I+b,M)}if(A>0){const U=(A-1)*w;for(let I=0;I<o;I++){const H=U+I,V=U+I+1,k=A*w+I,$=A*w+I+1;c.push(H,V,k),c.push(V,$,k)}}}this.setIndex(c),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ys extends qn{constructor(e=1,t=1,i=1,o=32,a=1,c=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:a,openEnded:c,thetaStart:f,thetaLength:d};const h=this;o=Math.floor(o),a=Math.floor(a);const m=[],g=[],_=[],v=[];let E=0;const w=[],y=i/2;let S=0;A(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(m),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(v,2));function A(){const P=new oe,N=new oe;let T=0;const M=(t-e)/i;for(let b=0;b<=a;b++){const U=[],I=b/a,H=I*(t-e)+e;for(let V=0;V<=o;V++){const k=V/o,$=k*d+f,ie=Math.sin($),se=Math.cos($);N.x=H*ie,N.y=-I*i+y,N.z=H*se,g.push(N.x,N.y,N.z),P.set(ie,M,se).normalize(),_.push(P.x,P.y,P.z),v.push(k,1-I),U.push(E++)}w.push(U)}for(let b=0;b<o;b++)for(let U=0;U<a;U++){const I=w[U][b],H=w[U+1][b],V=w[U+1][b+1],k=w[U][b+1];(e>0||U!==0)&&(m.push(I,H,k),T+=3),(t>0||U!==a-1)&&(m.push(H,V,k),T+=3)}h.addGroup(S,T,0),S+=T}function D(P){const N=E,T=new xt,M=new oe;let b=0;const U=P===!0?e:t,I=P===!0?1:-1;for(let V=1;V<=o;V++)g.push(0,y*I,0),_.push(0,I,0),v.push(.5,.5),E++;const H=E;for(let V=0;V<=o;V++){const $=V/o*d+f,ie=Math.cos($),se=Math.sin($);M.x=U*se,M.y=y*I,M.z=U*ie,g.push(M.x,M.y,M.z),_.push(0,I,0),T.x=ie*.5+.5,T.y=se*.5*I+.5,v.push(T.x,T.y),E++}for(let V=0;V<o;V++){const k=N+V,$=H+V;P===!0?m.push($,$+1,k):m.push($+1,$,k),b+=3}h.addGroup(S,b,P===!0?1:2),S+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dh extends ys{constructor(e=1,t=1,i=32,o=1,a=!1,c=0,f=Math.PI*2){super(0,e,t,i,o,a,c,f),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:f}}static fromJSON(e){return new Dh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uh extends qn{constructor(e=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],t=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:o},t=Math.floor(t),o=Ct(o,0,Math.PI*2);const a=[],c=[],f=[],d=[],h=[],m=1/t,g=new oe,_=new xt,v=new oe,E=new oe,w=new oe;let y=0,S=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:y=e[A+1].x-e[A].x,S=e[A+1].y-e[A].y,v.x=S*1,v.y=-y,v.z=S*0,w.copy(v),v.normalize(),d.push(v.x,v.y,v.z);break;case e.length-1:w.normalize(),d.push(w.x,w.y,w.z);break;default:y=e[A+1].x-e[A].x,S=e[A+1].y-e[A].y,v.x=S*1,v.y=-y,v.z=S*0,E.copy(v),v.x+=w.x,v.y+=w.y,v.z+=w.z,v.normalize(),d.push(v.x,v.y,v.z),w.copy(E)}for(let A=0;A<=t;A++){const D=i+A*m*o,P=Math.sin(D),N=Math.cos(D);for(let T=0;T<=e.length-1;T++){g.x=e[T].x*P,g.y=e[T].y,g.z=e[T].x*N,c.push(g.x,g.y,g.z),_.x=A/t,_.y=T/(e.length-1),f.push(_.x,_.y);const M=d[3*T+0]*P,b=d[3*T+1],U=d[3*T+0]*N;h.push(M,b,U)}}for(let A=0;A<t;A++)for(let D=0;D<e.length-1;D++){const P=D+A*e.length,N=P,T=P+e.length,M=P+e.length+1,b=P+1;a.push(N,T,b),a.push(M,b,T)}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("uv",new jt(f,2)),this.setAttribute("normal",new jt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uh(e.points,e.segments,e.phiStart,e.phiLength)}}class Zi extends qn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const a=e/2,c=t/2,f=Math.floor(i),d=Math.floor(o),h=f+1,m=d+1,g=e/f,_=t/d,v=[],E=[],w=[],y=[];for(let S=0;S<m;S++){const A=S*_-c;for(let D=0;D<h;D++){const P=D*g-a;E.push(P,-A,0),w.push(0,0,1),y.push(D/f),y.push(1-S/d)}}for(let S=0;S<d;S++)for(let A=0;A<f;A++){const D=A+h*S,P=A+h*(S+1),N=A+1+h*(S+1),T=A+1+h*S;v.push(D,P,T),v.push(P,N,T)}this.setIndex(v),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(w,3)),this.setAttribute("uv",new jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fh extends qn{constructor(e=.5,t=1,i=32,o=1,a=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:a,thetaLength:c},i=Math.max(3,i),o=Math.max(1,o);const f=[],d=[],h=[],m=[];let g=e;const _=(t-e)/o,v=new oe,E=new xt;for(let w=0;w<=o;w++){for(let y=0;y<=i;y++){const S=a+y/i*c;v.x=g*Math.cos(S),v.y=g*Math.sin(S),d.push(v.x,v.y,v.z),h.push(0,0,1),E.x=(v.x/t+1)/2,E.y=(v.y/t+1)/2,m.push(E.x,E.y)}g+=_}for(let w=0;w<o;w++){const y=w*(i+1);for(let S=0;S<i;S++){const A=S+y,D=A,P=A+i+1,N=A+i+2,T=A+1;f.push(D,P,T),f.push(P,N,T)}}this.setIndex(f),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ai extends qn{constructor(e=1,t=32,i=16,o=0,a=Math.PI*2,c=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:a,thetaStart:c,thetaLength:f},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+f,Math.PI);let h=0;const m=[],g=new oe,_=new oe,v=[],E=[],w=[],y=[];for(let S=0;S<=i;S++){const A=[],D=S/i,P=c+D*f,N=e*Math.cos(P),T=Math.sqrt(e*e-N*N);let M=0;S===0&&c===0?M=.5/t:S===i&&d===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){const U=b/t,I=o+U*a;g.x=-T*Math.cos(I),g.y=N,g.z=T*Math.sin(I),E.push(g.x,g.y,g.z),_.copy(g).normalize(),w.push(_.x,_.y,_.z),y.push(U+M,1-D),A.push(h++)}m.push(A)}for(let S=0;S<i;S++)for(let A=0;A<t;A++){const D=m[S][A+1],P=m[S][A],N=m[S+1][A],T=m[S+1][A+1];(S!==0||c>0)&&v.push(D,P,T),(S!==i-1||d<Math.PI)&&v.push(P,N,T)}this.setIndex(v),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(w,3)),this.setAttribute("uv",new jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oh extends qn{constructor(e=1,t=.4,i=12,o=48,a=Math.PI*2,c=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:a,thetaStart:c,thetaLength:f},i=Math.floor(i),o=Math.floor(o);const d=[],h=[],m=[],g=[],_=new oe,v=new oe,E=new oe;for(let w=0;w<=i;w++){const y=c+w/i*f;for(let S=0;S<=o;S++){const A=S/o*a;v.x=(e+t*Math.cos(y))*Math.cos(A),v.y=(e+t*Math.cos(y))*Math.sin(A),v.z=t*Math.sin(y),h.push(v.x,v.y,v.z),_.x=e*Math.cos(A),_.y=e*Math.sin(A),E.subVectors(v,_).normalize(),m.push(E.x,E.y,E.z),g.push(S/o),g.push(w/i)}}for(let w=1;w<=i;w++)for(let y=1;y<=o;y++){const S=(o+1)*w+y-1,A=(o+1)*(w-1)+y-1,D=(o+1)*(w-1)+y,P=(o+1)*w+y;d.push(S,A,P),d.push(A,D,P)}this.setIndex(d),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ro(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const o=s[t][i];if(Rg(o))o.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone();else if(Array.isArray(o))if(Rg(o[0])){const a=[];for(let c=0,f=o.length;c<f;c++)a[c]=o[c].clone();e[t][i]=a}else e[t][i]=o.slice();else e[t][i]=o}}return e}function Vn(s){const e={};for(let t=0;t<s.length;t++){const i=Ro(s[t]);for(const o in i)e[o]=i[o]}return e}function Rg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wM(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function t_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const TM={clone:Ro,merge:Vn};var AM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AM,this.fragmentShader=bM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=wM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const o=e.uniforms[i];switch(this.uniforms[i]={},o.type){case"t":this.uniforms[i].value=t[o.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(o.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(o.value);break;case"v3":this.uniforms[i].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(o.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(o.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(o.value);break;default:this.uniforms[i].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RM extends As{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sn extends Ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pa extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class CM extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class PM extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=TS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LM extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zc extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class NM extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Td=new $t,Cg=new oe,Pg=new oe;class kh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Pg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,o){Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,c=o?o.z/a.x:1,f=o?o.w/a.y:1,d=o?o.x/a.x:0,h=o?o.y/a.y:0;e.coordinateSystem===Ua||e.reversedDepth?t.set(.5*c,0,0,.5*c+d,0,.5*f,0,.5*f+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+d,0,.5*f,0,.5*f+h,0,0,.5,.5,0,0,0,1),t.multiply(Td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pc=new oe,mc=new Qr,$i=new oe;class n_ extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const o=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(pc,mc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,$i.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Yr=new oe,Lg=new xt,Ng=new xt;class li extends n_{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,Lg,Ng),t.subVectors(Ng,Lg)}setViewOffset(e,t,i,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/d,t-=c.offsetY*i/h,o*=c.width/d,i*=c.height/h}const f=this.filmOffset;f!==0&&(a+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class IM extends kh{constructor(){super(new li(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=To*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ig extends zc{constructor(e,t,i=0,o=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.distance=i,this.angle=o,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new IM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class DM extends kh{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class dh extends zc{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new DM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class i_ extends n_{constructor(e=-1,t=1,i=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=i-e,c=i+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(a,c,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class UM extends kh{constructor(){super(new i_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class FM extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new UM}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const go=-90,vo=1;class Bh extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(go,vo,e,t);o.layers=this.layers,this.add(o);const a=new li(go,vo,e,t);a.layers=this.layers,this.add(a);const c=new li(go,vo,e,t);c.layers=this.layers,this.add(c);const f=new li(go,vo,e,t);f.layers=this.layers,this.add(f);const d=new li(go,vo,e,t);d.layers=this.layers,this.add(d);const h=new li(go,vo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,a,c,f,d]=t;for(const h of t)this.remove(h);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,f,d,h,m]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,_,v),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class OM extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Dg=new $t;class kM{constructor(e,t,i=0,o=1/0){this.ray=new Nh(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dg),this}intersectObject(e,t=!0,i=[]){return hh(e,this,i,t),i.sort(Ug),i}intersectObjects(e,t=!0,i=[]){for(let o=0,a=e.length;o<a;o++)hh(e[o],this,i,t);return i.sort(Ug),i}}function Ug(s,e){return s.distance-e.distance}function hh(s,e,t,i){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const a=s.children;for(let c=0,f=a.length;c<f;c++)hh(a[c],e,t,!0)}}function Fg(s,e,t,i){const o=BM(i);switch(t){case Ov:return s*e;case Eh:return s*e/o.components*o.byteLength;case wh:return s*e/o.components*o.byteLength;case Ts:return s*e*2/o.components*o.byteLength;case Th:return s*e*2/o.components*o.byteLength;case kv:return s*e*3/o.components*o.byteLength;case Qi:return s*e*4/o.components*o.byteLength;case Ah:return s*e*4/o.components*o.byteLength;case Sc:case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ec:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Od:case Bd:return Math.max(s,16)*Math.max(e,8)/4;case Fd:case kd:return Math.max(s,8)*Math.max(e,8)/2;case zd:case Hd:case Vd:case Wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gd:case Cc:case Xd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ch:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pc:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function BM(s){switch(s){case ci:case Iv:return{byteLength:1,components:1};case Da:case Dv:case nr:return{byteLength:2,components:1};case Sh:case Mh:return{byteLength:2,components:4};case tr:case yh:case yi:return{byteLength:4,components:1};case Uv:case Fv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function r_(){let s=null,e=!1,t=null,i=null;function o(a,c){i=s.requestAnimationFrame(o),t(a,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function zM(s){const e=new WeakMap;function t(d,h){const m=d.array,g=d.usage,_=m.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,m,g),d.onUploadCallback();let E;if(m instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=s.HALF_FLOAT;else if(m instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=s.SHORT;else if(m instanceof Uint32Array)E=s.UNSIGNED_INT;else if(m instanceof Int32Array)E=s.INT;else if(m instanceof Int8Array)E=s.BYTE;else if(m instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function i(d,h,m){const g=h.array,_=h.updateRanges;if(s.bindBuffer(m,d),_.length===0)s.bufferSubData(m,0,g);else{_.sort(o);let v=0;for(let E=1;E<_.length;E++){const w=_[v],y=_[E];y.start<=w.start+w.count+1?w.count=Math.max(w.count,y.start+y.count-w.start):(++v,_[v]=y)}_.length=v+1;for(let E=0,w=_.length;E<w;E++){const y=_[E];s.bufferSubData(m,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d,h){return d.start-h.start}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function f(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,d,h),m.version=d.version}}return{get:a,remove:c,update:f}}var HM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GM=`#ifdef USE_ALPHAHASH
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
#endif`,VM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YM=`#ifdef USE_AOMAP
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
#endif`,$M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jM=`#ifdef USE_BATCHING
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
#endif`,KM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,t1=`#ifdef USE_BUMPMAP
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u1=`#define PI 3.141592653589793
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
} // validated`,f1=`vec3 transformedNormal = objectNormal;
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
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b1=`#ifdef USE_GRADIENTMAP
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
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N1=`#ifdef USE_ANISOTROPY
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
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
#endif`,k1=`uniform sampler2D dfgLUT;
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
}`,B1=`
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eE=`#if defined( USE_MORPHCOLORS )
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
#endif`,tE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nE=`#ifdef USE_MORPHTARGETS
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
#endif`,iE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cE=`#ifdef USE_NORMALMAP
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
#endif`,uE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ME=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TE=`float getShadowMask() {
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
}`,AE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bE=`#ifdef USE_SKINNING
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
#endif`,RE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CE=`#ifdef USE_SKINNING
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
#endif`,PE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DE=`#ifdef USE_TRANSMISSION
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
#endif`,UE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HE=`uniform sampler2D t2D;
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
}`,GE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VE=`uniform float backgroundBlurriness;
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
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qE=`#include <common>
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
}`,YE=`#if DEPTH_PACKING == 3200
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
}`,$E=`#define DISTANCE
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
}`,jE=`#define DISTANCE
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`uniform float scale;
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
}`,QE=`uniform vec3 diffuse;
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
}`,ew=`#include <common>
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
}`,tw=`uniform vec3 diffuse;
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
}`,nw=`#define LAMBERT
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
}`,iw=`#define LAMBERT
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
}`,rw=`#define MATCAP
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
}`,sw=`#define MATCAP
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
}`,ow=`#define NORMAL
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
}`,aw=`#define NORMAL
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
}`,lw=`#define PHONG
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
}`,cw=`#define PHONG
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
}`,uw=`#define STANDARD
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
}`,fw=`#define STANDARD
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
}`,dw=`#define TOON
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
}`,hw=`#define TOON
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
}`,pw=`uniform float size;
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
}`,mw=`uniform vec3 diffuse;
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
}`,gw=`#include <common>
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
}`,vw=`uniform vec3 color;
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
}`,_w=`uniform float rotation;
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
}`,xw=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:HM,alphahash_pars_fragment:GM,alphamap_fragment:VM,alphamap_pars_fragment:WM,alphatest_fragment:XM,alphatest_pars_fragment:qM,aomap_fragment:YM,aomap_pars_fragment:$M,batching_pars_vertex:jM,batching_vertex:KM,begin_vertex:ZM,beginnormal_vertex:JM,bsdfs:QM,iridescence_fragment:e1,bumpmap_pars_fragment:t1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:s1,color_fragment:o1,color_pars_fragment:a1,color_pars_vertex:l1,color_vertex:c1,common:u1,defaultnormal_vertex:f1,displacementmap_pars_vertex:d1,displacementmap_vertex:h1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:v1,envmap_fragment:_1,envmap_common_pars_fragment:x1,envmap_pars_fragment:y1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:N1,envmap_vertex:M1,fog_vertex:E1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:A1,gradientmap_pars_fragment:b1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:P1,lights_pars_begin:L1,lights_toon_fragment:I1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:k1,lights_fragment_begin:B1,lights_fragment_maps:z1,lights_fragment_end:H1,lightprobes_pars_fragment:G1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:$1,map_particle_fragment:j1,map_particle_pars_fragment:K1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:J1,morphinstance_vertex:Q1,morphcolor_vertex:eE,morphnormal_vertex:tE,morphtarget_pars_vertex:nE,morphtarget_vertex:iE,normal_fragment_begin:rE,normal_fragment_maps:sE,normal_pars_fragment:oE,normal_pars_vertex:aE,normal_vertex:lE,normalmap_pars_fragment:cE,clearcoat_normal_fragment_begin:uE,clearcoat_normal_fragment_maps:fE,clearcoat_pars_fragment:dE,iridescence_pars_fragment:hE,opaque_fragment:pE,packing:mE,premultiplied_alpha_fragment:gE,project_vertex:vE,dithering_fragment:_E,dithering_pars_fragment:xE,roughnessmap_fragment:yE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:ME,shadowmap_pars_vertex:EE,shadowmap_vertex:wE,shadowmask_pars_fragment:TE,skinbase_vertex:AE,skinning_pars_vertex:bE,skinning_vertex:RE,skinnormal_vertex:CE,specularmap_fragment:PE,specularmap_pars_fragment:LE,tonemapping_fragment:NE,tonemapping_pars_fragment:IE,transmission_fragment:DE,transmission_pars_fragment:UE,uv_pars_fragment:FE,uv_pars_vertex:OE,uv_vertex:kE,worldpos_vertex:BE,background_vert:zE,background_frag:HE,backgroundCube_vert:GE,backgroundCube_frag:VE,cube_vert:WE,cube_frag:XE,depth_vert:qE,depth_frag:YE,distance_vert:$E,distance_frag:jE,equirect_vert:KE,equirect_frag:ZE,linedashed_vert:JE,linedashed_frag:QE,meshbasic_vert:ew,meshbasic_frag:tw,meshlambert_vert:nw,meshlambert_frag:iw,meshmatcap_vert:rw,meshmatcap_frag:sw,meshnormal_vert:ow,meshnormal_frag:aw,meshphong_vert:lw,meshphong_frag:cw,meshphysical_vert:uw,meshphysical_frag:fw,meshtoon_vert:dw,meshtoon_frag:hw,points_vert:pw,points_frag:mw,shadow_vert:gw,shadow_frag:vw,sprite_vert:_w,sprite_frag:xw};class zh extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new Jv(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Bn(5,5,5),a=new As({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:yo});a.uniforms.tEquirect.value=t;const c=new lt(o,a),f=t.minFilter;return t.minFilter===Eo&&(t.minFilter=ei),new Bh(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,o);e.setRenderTarget(a)}}class s_{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bh(1,10,null),this._boxMesh=new lt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Jr||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=kg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const o=this._boxMesh,a=this._cubeCamera;o.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function kc(s,e,t){return new zh(s,{minFilter:Eo,generateMipmaps:e,type:nr,colorSpace:Nc,depthBuffer:t})}function Lo(s,e,t){return new As({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Xn,blending:yo,depthTest:!1,depthWrite:!1})}function Og(s){return Lo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kg(s){return Lo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const yw=256,Bg=256,Sw=512;class Mw{constructor(e){this._cubeMapGenerator=new s_(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const o=t*9-1,a=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(Uc(6/a),16),yw),f=Math.min(2*c,Bg),d=2/f,h=2/c,m=Math.max(Math.sqrt(Math.max(a*a-h*h/3-d*d/6,0)),.25*h);i!==null&&i.width!==c&&(i.dispose(),i=null),i===null&&(i=kc(c,!1,!1),i.texture.minFilter=ei);const g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ew());const _=this._blurMaterial.uniforms;return _.envMap.value=g.texture,_.falloff.value=-.5/(m*m),_.level.value=Math.log2(g.width/f),_.sourceSize.value=f,_.radius.value=c>16?Math.ceil(4*m/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Jr||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Uc(o),Bg),Sw);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ew(){return Lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const We={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Ji={basic:{uniforms:Vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Vn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Vn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Vn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Vn([We.points,We.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Vn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Vn([We.common,We.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Vn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Vn([We.sprite,We.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Vn([We.common,We.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Vn([We.lights,We.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Ji.physical={uniforms:Vn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};const gc={r:0,b:0,g:0},ww=new $t,o_=new Et;o_.set(-1,0,0,0,1,0,0,0,1);function Tw(s,e,t,i,o,a){const c=new Tt(0);let f=o===!0?0:1,d,h,m=null,g=0,_=null,v=new WeakMap,E=null;function w(N){let T=N.isScene===!0?N.background:null;if(T&&T.isTexture){const M=T.mapping;(M===Jr||M===Es||M===xc||M===yc)&&N.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=y(N):T=e.get(T)}return T}function y(N){const T=N.background;let M=v.get(N);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},v.set(N,M));const b=N.backgroundBlurriness;if(M.texture!==T||M.version!==T.pmremVersion||M.blurriness!==b){const U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;E===null&&(E=new Mw(s)),M.renderTarget=E.fromTexture(T,b,M.renderTarget),M.texture!==T&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),T.addEventListener("dispose",M.onTextureDispose),M.texture=T),M.version=T.pmremVersion,M.blurriness=b}return M.renderTarget.texture}function S(N){let T=!1;const M=w(N);M===null?D(c,f):M&&M.isColor&&(D(M,1),T=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function A(N,T){const M=w(T);M&&M.isCubeTexture?(h===void 0&&(h=new lt(new Bn(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:Ro(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ww.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(o_),h.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Xt,(m!==M||g!==M.version||_!==s.toneMapping)&&(h.material.needsUpdate=!0,m=M,g=M.version,_=s.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new lt(new Zi(2,2),new As({name:"BackgroundMaterial",uniforms:Ro(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(m!==M||g!==M.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,m=M,g=M.version,_=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function D(N,T){N.getRGB(gc,t_(s)),t.buffers.color.setClear(gc.r,gc.g,gc.b,T,a)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),v=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return c},setClearColor:function(N,T=1){c.set(N),f=T,D(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(N){f=N,D(c,f)},render:S,addToRenderList:A,dispose:P}}function Aw(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=_(null);let a=o,c=!1;function f(H,V,k,$,ie){let se=!1;const O=g(H,$,k,V);a!==O&&(a=O,h(a.object)),se=v(H,$,k,ie),se&&E(H,$,k,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(se||c)&&(c=!1,P(H,V,k,$),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return s.createVertexArray()}function h(H){return s.bindVertexArray(H)}function m(H){return s.deleteVertexArray(H)}function g(H,V,k,$){const ie=$.wireframe===!0;let se=i[V.id];se===void 0&&(se={},i[V.id]=se);const O=H.isInstancedMesh===!0?H.id:0;let z=se[O];z===void 0&&(z={},se[O]=z);let Y=z[k.id];Y===void 0&&(Y={},z[k.id]=Y);let W=Y[ie];return W===void 0&&(W=_(d()),Y[ie]=W),W}function _(H){const V=[],k=[],$=[];for(let ie=0;ie<t;ie++)V[ie]=0,k[ie]=0,$[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:$,object:H,attributes:{},index:null}}function v(H,V,k,$){const ie=a.attributes,se=V.attributes;let O=0;const z=k.getAttributes();for(const Y in z)if(z[Y].location>=0){const B=ie[Y];let te=se[Y];if(te===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(te=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(te=H.instanceColor)),B===void 0||B.attribute!==te||te&&B.data!==te.data)return!0;O++}return a.attributesNum!==O||a.index!==$}function E(H,V,k,$){const ie={},se=V.attributes;let O=0;const z=k.getAttributes();for(const Y in z)if(z[Y].location>=0){let B=se[Y];B===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(B=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(B=H.instanceColor));const te={};te.attribute=B,B&&B.data&&(te.data=B.data),ie[Y]=te,O++}a.attributes=ie,a.attributesNum=O,a.index=$}function w(){const H=a.newAttributes;for(let V=0,k=H.length;V<k;V++)H[V]=0}function y(H){S(H,0)}function S(H,V){const k=a.newAttributes,$=a.enabledAttributes,ie=a.attributeDivisors;k[H]=1,$[H]===0&&(s.enableVertexAttribArray(H),$[H]=1),ie[H]!==V&&(s.vertexAttribDivisor(H,V),ie[H]=V)}function A(){const H=a.newAttributes,V=a.enabledAttributes;for(let k=0,$=V.length;k<$;k++)V[k]!==H[k]&&(s.disableVertexAttribArray(k),V[k]=0)}function D(H,V,k,$,ie,se,O){O===!0?s.vertexAttribIPointer(H,V,k,ie,se):s.vertexAttribPointer(H,V,k,$,ie,se)}function P(H,V,k,$){w();const ie=$.attributes,se=k.getAttributes(),O=V.defaultAttributeValues;for(const z in se){const Y=se[z];if(Y.location>=0){let W=ie[z];if(W===void 0&&(z==="instanceMatrix"&&H.instanceMatrix&&(W=H.instanceMatrix),z==="instanceColor"&&H.instanceColor&&(W=H.instanceColor)),W!==void 0){const B=W.normalized,te=W.itemSize,Le=e.get(W);if(Le===void 0)continue;const re=Le.buffer,_e=Le.type,Ee=Le.bytesPerElement,Re=_e===s.INT||_e===s.UNSIGNED_INT||W.gpuType===yh;if(W.isInterleavedBufferAttribute){const xe=W.data,q=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,j=W.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)S(Y.location+we,xe.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let we=0;we<Y.locationSize;we++)y(Y.location+we);s.bindBuffer(s.ARRAY_BUFFER,re);for(let we=0;we<Y.locationSize;we++)D(Y.location+we,te/Y.locationSize,_e,B,q*Ee,(j+te/Y.locationSize*we)*Ee,Re)}else{if(W.isInstancedBufferAttribute){for(let xe=0;xe<Y.locationSize;xe++)S(Y.location+xe,W.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<Y.locationSize;xe++)y(Y.location+xe);s.bindBuffer(s.ARRAY_BUFFER,re);for(let xe=0;xe<Y.locationSize;xe++)D(Y.location+xe,te/Y.locationSize,_e,B,te*Ee,te/Y.locationSize*xe*Ee,Re)}}else if(O!==void 0){const B=O[z];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(Y.location,B);break;case 3:s.vertexAttrib3fv(Y.location,B);break;case 4:s.vertexAttrib4fv(Y.location,B);break;default:s.vertexAttrib1fv(Y.location,B)}}}}A()}function N(){U();for(const H in i){const V=i[H];for(const k in V){const $=V[k];for(const ie in $){const se=$[ie];for(const O in se)m(se[O].object),delete se[O];delete $[ie]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;const V=i[H.id];for(const k in V){const $=V[k];for(const ie in $){const se=$[ie];for(const O in se)m(se[O].object),delete se[O];delete $[ie]}}delete i[H.id]}function M(H){for(const V in i){const k=i[V];for(const $ in k){const ie=k[$];if(ie[H.id]===void 0)continue;const se=ie[H.id];for(const O in se)m(se[O].object),delete se[O];delete ie[H.id]}}}function b(H){for(const V in i){const k=i[V],$=H.isInstancedMesh===!0?H.id:0,ie=k[$];if(ie!==void 0){for(const se in ie){const O=ie[se];for(const z in O)m(O[z].object),delete O[z];delete ie[se]}delete k[$],Object.keys(k).length===0&&delete i[V]}}}function U(){I(),c=!0,a!==o&&(a=o,h(a.object))}function I(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:U,resetDefaultState:I,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:y,disableUnusedAttributes:A}}function bw(s,e,t){let i;function o(d){i=d}function a(d,h){s.drawArrays(i,d,h),t.update(h,i,1)}function c(d,h,m){m!==0&&(s.drawArraysInstanced(i,d,h,m),t.update(h,i,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,m);let _=0;for(let v=0;v<m;v++)_+=h[v];t.update(_,i,1)}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=f}function Rw(s,e,t,i){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(M){return!(M!==Qi&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(M){const b=M===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ci&&M!==yi&&!b&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(_t("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:A,maxVaryings:D,maxFragmentUniforms:P,maxSamples:N,samples:T}}function Cw(s){const e=this;let t=null,i=0,o=!1,a=!1;const c=new gr,f=new Et,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const v=g.length!==0||_||i!==0||o;return o=_,i=g.length,v},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,v){const E=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,S=s.get(g);if(!o||E===null||E.length===0||a&&!y)a?m(null):h();else{const A=a?0:i,D=A*4;let P=S.clippingState||null;d.value=P,P=m(E,_,D,v);for(let N=0;N!==D;++N)P[N]=t[N];S.clippingState=P,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(g,_,v,E){const w=g!==null?g.length:0;let y=null;if(w!==0){if(y=d.value,E!==!0||y===null){const S=v+w*4,A=_.matrixWorldInverse;f.getNormalMatrix(A),(y===null||y.length<S)&&(y=new Float32Array(S));for(let D=0,P=v;D!==w;++D,P+=4)c.copy(g[D]).applyMatrix4(A,f),c.normal.toArray(y,P),y[P+3]=c.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}const zg=256,Pw=3,Lw=20,a_=256,l_=16,Nw=3,Iw=new oe,Dw=new Tt;class Oa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new s_(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,o=100,a={}){const{size:c=256,position:f=Iw}=a,d=this._renderer;this._setSize(c);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const g=d.autoClear,_=d.autoClearColor,v=d.autoClearDepth,E=d.autoClearStencil,w=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,w===null&&(e.background=d.getClearColor(Dw));const y=new Bh(i,o,m);return y.position.copy(f),y.update(d,e),d.autoClear=g,d.autoClearColor=_,d.autoClearDepth=v,d.autoClearStencil=E,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zg,Uc(e))}_fromTexture(e,t){e.mapping===Jr||e.mapping===Es?this._setSize(e.image.length===0?zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=kc(e,!1,!1),i=Math.log2(e)-Pw;for(let o=0;o<=i;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Uw(),this._integrationMaterial=Fw());const t=this._cubeSize,i=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/l_);for(let c=0;c<=i;c++){const f=Oa.lodToRoughness(c,i);if(c>i-Nw)a.roughness.value=f,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const d=f>0?Math.log2(t)+.5*Math.log2(6/(a_*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=d,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ow());const i=this._blurMaterial,o=i.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),o.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function Uw(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a_}u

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
	`)}function Fw(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l_}},`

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
	`)}function Ow(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lw}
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
	`)}function kw(s){let e=new WeakMap,t=new WeakMap,i=null;function o(_,v=!1){return _==null?null:v?c(_):a(_)}function a(_){if(_&&_.isTexture){const v=_.mapping;if(v===xc||v===yc)if(e.has(_)){const E=e.get(_).texture;return f(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const w=new zh(E.height);return w.fromEquirectangularTexture(s,_),e.set(_,w),_.addEventListener("dispose",h),f(w.texture,_.mapping)}else return null}}return _}function c(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const v=_.mapping,E=v===xc||v===yc,w=v===Jr||v===Es;if(E||w){let y=t.get(_);const S=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==S)return i===null&&(i=new Oa(s)),y=E?i.fromEquirectangular(_,y):i.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,t.set(_,y),y.texture;if(y!==void 0)return y.texture;{const A=_.image;return E&&A&&A.height>0||w&&A&&d(A)?(i===null&&(i=new Oa(s)),y=E?i.fromEquirectangular(_):i.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,t.set(_,y),_.addEventListener("dispose",m),y.texture):null}}}return _}function f(_,v){return v===xc?_.mapping=Jr:v===yc&&(_.mapping=Es),_}function d(_){let v=0;const E=6;for(let w=0;w<E;w++)_[w]!==void 0&&v++;return v===E}function h(_){const v=_.target;v.removeEventListener("dispose",h);const E=e.get(v);E!==void 0&&(e.delete(v),E.dispose())}function m(_){const v=_.target;v.removeEventListener("dispose",m);const E=t.get(v);E!==void 0&&(t.delete(v),E.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:g}}function Bw(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const o=s.getExtension(i);return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Oi("WebGLRenderer: "+i+" extension not supported."),o}}}function zw(s,e,t,i){const o={},a=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function f(E){d(E.target)}function d(E){E.index!==null&&e.remove(E.index);for(const y in E.attributes)e.remove(E.attributes[y]);E.removeEventListener("dispose",f),delete o[E.id],c.unregister(E);const w=a.get(E);w&&(e.remove(w),a.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function h(E,w){return o[w.id]!==void 0||(w.addEventListener("dispose",f),o[w.id]=new WeakRef(w),c.register(w,w.id,w),t.memory.geometries++),w}function m(E){const w=E.attributes;for(const y in w)e.update(w[y],s.ARRAY_BUFFER)}function g(E){const w=E.index,y=E.attributes.position;let S=0;if(y===void 0)return;const A=w!==null?w.count:y.count-1,D=y.count>=65535?jv:$v,P=new D(Math.ceil(A/3)*6,1),N=P.array;if(w!==null){const M=w.array;S=w.version;for(let b=0,U=0;b<A;b+=3){const I=M[b+0],H=M[b+1],V=M[b+2];N[U++]=I,N[U++]=H,N[U++]=H,N[U++]=V,N[U++]=V,N[U++]=I}}else{S=y.version;for(let M=0,b=0;M<A;M+=3){const U=M+0,I=M+1,H=M+2;N[b++]=U,N[b++]=I,N[b++]=I,N[b++]=H,N[b++]=H,N[b++]=U}}P.version=S;const T=a.get(E);T&&e.remove(T),a.set(E,P)}function _(E){const w=a.get(E);if(w){const y=E.index;y!==null&&w.version<y.version&&g(E)}else g(E);return a.get(E)}function v(){for(const E in o){const w=o[E].deref();w!==void 0&&d(w)}}return{get:h,update:m,getWireframeAttribute:_,dispose:v}}function Hw(s,e,t){let i;function o(g){i=g}let a,c;function f(g){a=g.type,c=g.bytesPerElement}function d(g,_){s.drawElements(i,_,a,g*c),t.update(_,i,1)}function h(g,_,v){v!==0&&(s.drawElementsInstanced(i,_,a,g*c,v),t.update(_,i,v))}function m(g,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,g,0,v);let w=0;for(let y=0;y<v;y++)w+=_[y];t.update(w,i,1)}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m}function Gw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,f){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=f*(a/3);break;case s.LINES:t.lines+=f*(a/2);break;case s.LINE_STRIP:t.lines+=f*(a-1);break;case s.LINE_LOOP:t.lines+=f*a;break;case s.POINTS:t.points+=f*a;break;default:Bt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Vw(s,e,t){const i=new WeakMap,o=new tn;function a(c,f,d){const h=c.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=m!==void 0?m.length:0;let _=i.get(f);if(_===void 0||_.count!==g){let I=function(){b.dispose(),i.delete(f),f.removeEventListener("dispose",I)};var v=I;_!==void 0&&_.texture.dispose();const E=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],D=f.morphAttributes.color||[];let P=0;E===!0&&(P=1),w===!0&&(P=2),y===!0&&(P=3);let N=f.attributes.position.count*P,T=1;N>e.maxTextureSize&&(T=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const M=new Float32Array(N*T*4*g),b=new Xv(M,N,T,g);b.type=yi,b.needsUpdate=!0;const U=P*4;for(let H=0;H<g;H++){const V=S[H],k=A[H],$=D[H],ie=N*T*4*H;for(let se=0;se<V.count;se++){const O=se*U;E===!0&&(o.fromBufferAttribute(V,se),M[ie+O+0]=o.x,M[ie+O+1]=o.y,M[ie+O+2]=o.z,M[ie+O+3]=0),w===!0&&(o.fromBufferAttribute(k,se),M[ie+O+4]=o.x,M[ie+O+5]=o.y,M[ie+O+6]=o.z,M[ie+O+7]=0),y===!0&&(o.fromBufferAttribute($,se),M[ie+O+8]=o.x,M[ie+O+9]=o.y,M[ie+O+10]=o.z,M[ie+O+11]=$.itemSize===4?o.w:1)}}_={count:g,texture:b,size:new xt(N,T)},i.set(f,_),f.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const w=f.morphTargetsRelative?1:1-E;d.getUniforms().setValue(s,"morphTargetBaseInfluence",w),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function Ww(s,e,t,i,o){let a=new WeakMap;function c(h){const m=o.render.frame,g=h.geometry,_=e.get(h,g);if(a.get(_)!==m&&(e.update(_),a.set(_,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const v=h.skeleton;a.get(v)!==m&&(v.update(),a.set(v,m))}return _}function f(){a=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:c,dispose:f}}const Xw={[Av]:"LINEAR_TONE_MAPPING",[bv]:"REINHARD_TONE_MAPPING",[Rv]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[Pv]:"AGX_TONE_MAPPING",[Lv]:"NEUTRAL_TONE_MAPPING",[Cv]:"CUSTOM_TONE_MAPPING"};function qw(s,e,t,i,o,a){const c=new er(e,t,{type:s,depthBuffer:o,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,d=null,h=null;const m=new qn;m.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new jt([0,2,0,0,2,0],2));const g=new RM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new lt(m,g),v=new i_(-1,1,1,-1,0,1);let E=null,w=null,y=!1,S,A=null,D=[],P=!1,N=performance.now();this.setSize=function(T,M){c.setSize(T,M),f!==null&&f.setSize(T,M),d!==null&&d.setSize(T,M);for(let b=0;b<D.length;b++){const U=D[b];U.setSize&&U.setSize(T,M)}},this.setEffects=function(T){D=T,P=D.length>0&&D[0].isRenderPass===!0;const M=c.width,b=c.height;D.length>0&&f===null&&(f=new er(M,b,{type:nr,depthBuffer:!1,stencilBuffer:!1}),d=new er(M,b,{type:nr,depthBuffer:!1,stencilBuffer:!1}));const U=o===!0&&D.some(I=>I.needsDepthTexture===!0);U!==(c.depthTexture!==null)&&(U===!0&&h===null&&(h=new Ao(M,b),a===!0&&(h.format=vr,h.type=wo)),c.dispose(),c.depthTexture=U?h:null,c.resolveDepthBuffer=U,c.storeMultisampledDepthBuffer=U);for(let I=0;I<D.length;I++){const H=D[I];H.setSize&&H.setSize(M,b),U&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(T,M){if(y||T.toneMapping===xr&&D.length===0)return!1;if(A=M,M!==null){const b=M.width,U=M.height;(c.width!==b||c.height!==U)&&this.setSize(b,U)}return P===!1&&T.setRenderTarget(c),S=T.toneMapping,T.toneMapping=xr,!0},this.hasRenderPass=function(){return P},this.end=function(T){T.toneMapping=S,y=!0;const M=performance.now(),b=(M-N)/1e3;N=M;let U=c,I=f;for(let H=0;H<D.length;H++){const V=D[H];V.enabled!==!1&&(V.render(T,I,U,b),V.needsSwap!==!1&&(U=I,I=I===f?d:f))}if(E!==T.outputColorSpace||w!==T.toneMapping){E=T.outputColorSpace,w=T.toneMapping,g.defines={},Dt.getTransfer(E)===Xt&&(g.defines.SRGB_TRANSFER="");const H=Xw[w];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(A),T.render(_,v),A=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){c.dispose(),f!==null&&f.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),m.dispose(),g.dispose()}}const c_=new zn,u_=new Ao(1,1),f_=new Qv(1),d_=new Xv,h_=new rM,p_=new Jv,Hg=[],Gg=[],Vg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function No(s,e,t){const i=s[0];if(i<=0||i>0)return s;const o=e*t;let a=Hg[o];if(a===void 0&&(a=new Float32Array(o),Hg[o]=a),e!==0){i.toArray(a,0);for(let c=1,f=0;c!==e;++c)f+=t,s[c].toArray(a,f)}return a}function En(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function wn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Hc(s,e){let t=Gg[e];t===void 0&&(t=new Int32Array(e),Gg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Yw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $w(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2fv(this.addr,e),wn(t,e)}}function jw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;s.uniform3fv(this.addr,e),wn(t,e)}}function Kw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4fv(this.addr,e),wn(t,e)}}function Zw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Xg.set(i),s.uniformMatrix2fv(this.addr,!1,Xg),wn(t,i)}}function Jw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Wg.set(i),s.uniformMatrix3fv(this.addr,!1,Wg),wn(t,i)}}function Qw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Vg.set(i),s.uniformMatrix4fv(this.addr,!1,Vg),wn(t,i)}}function eT(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function tT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2iv(this.addr,e),wn(t,e)}}function nT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3iv(this.addr,e),wn(t,e)}}function iT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4iv(this.addr,e),wn(t,e)}}function rT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2uiv(this.addr,e),wn(t,e)}}function oT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3uiv(this.addr,e),wn(t,e)}}function aT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4uiv(this.addr,e),wn(t,e)}}function Gc(s){return s.version===0&&(s.compareFunction=Hv,s.needsUpdate=!0),s}function lT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_2D_SHADOW?a=Gc(u_):a=c_,t.setTexture2D(e||a,o)}function cT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||h_,o)}function uT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Gc(f_):a=p_,t.setTextureCube(e||a,o)}function fT(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||d_,o)}function dT(s){switch(s){case 5126:return Yw;case 35664:return $w;case 35665:return jw;case 35666:return Kw;case 35674:return Zw;case 35675:return Jw;case 35676:return Qw;case 5124:case 35670:return eT;case 35667:case 35671:return tT;case 35668:case 35672:return nT;case 35669:case 35673:return iT;case 5125:return rT;case 36294:return sT;case 36295:return oT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return lT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return uT;case 36289:case 36303:case 36311:case 36292:return fT}}function hT(s,e){s.uniform1fv(this.addr,e)}function pT(s,e){const t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function mT(s,e){const t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function gT(s,e){const t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function vT(s,e){const t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _T(s,e){const t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xT(s,e){const t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function yT(s,e){s.uniform1iv(this.addr,e)}function ST(s,e){s.uniform2iv(this.addr,e)}function MT(s,e){s.uniform3iv(this.addr,e)}function ET(s,e){s.uniform4iv(this.addr,e)}function wT(s,e){s.uniform1uiv(this.addr,e)}function TT(s,e){s.uniform2uiv(this.addr,e)}function AT(s,e){s.uniform3uiv(this.addr,e)}function bT(s,e){s.uniform4uiv(this.addr,e)}function RT(s,e,t){const i=this.cache,o=e.length,a=Hc(t,o);En(i,a)||(s.uniform1iv(this.addr,a),wn(i,a));let c;this.type===s.SAMPLER_2D_SHADOW?c=Gc(u_):c=c_;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||c,a[f])}function CT(s,e,t){const i=this.cache,o=e.length,a=Hc(t,o);En(i,a)||(s.uniform1iv(this.addr,a),wn(i,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||h_,a[c])}function PT(s,e,t){const i=this.cache,o=e.length,a=Hc(t,o);En(i,a)||(s.uniform1iv(this.addr,a),wn(i,a));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Gc(f_):c=p_;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||c,a[f])}function LT(s,e,t){const i=this.cache,o=e.length,a=Hc(t,o);En(i,a)||(s.uniform1iv(this.addr,a),wn(i,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||d_,a[c])}function NT(s){switch(s){case 5126:return hT;case 35664:return pT;case 35665:return mT;case 35666:return gT;case 35674:return vT;case 35675:return _T;case 35676:return xT;case 5124:case 35670:return yT;case 35667:case 35671:return ST;case 35668:case 35672:return MT;case 35669:case 35673:return ET;case 5125:return wT;case 36294:return TT;case 36295:return AT;case 36296:return bT;case 35678:case 36198:case 36298:case 36306:case 35682:return RT;case 35679:case 36299:case 36307:return CT;case 35680:case 36300:case 36308:case 36293:return PT;case 36289:case 36303:case 36311:case 36292:return LT}}class IT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dT(t.type)}}class DT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NT(t.type)}}class UT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const f=o[a];f.setValue(e,t[f.id],i)}}}const Ad=/(\w+)(\])?(\[|\.)?/g;function qg(s,e){s.seq.push(e),s.map[e.id]=e}function FT(s,e,t){const i=s.name,o=i.length;for(Ad.lastIndex=0;;){const a=Ad.exec(i),c=Ad.lastIndex;let f=a[1];const d=a[2]==="]",h=a[3];if(d&&(f=f|0),h===void 0||h==="["&&c+2===o){qg(t,h===void 0?new IT(f,s,e):new DT(f,s,e));break}else{let g=t.map[f];g===void 0&&(g=new UT(f),qg(t,g)),t=g}}}class Tc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const f=e.getActiveUniform(t,c),d=e.getUniformLocation(t,f.name);FT(f,d,this)}const o=[],a=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):a.push(c);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,i,o){const a=this.map[t];a!==void 0&&a.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let a=0,c=t.length;a!==c;++a){const f=t[a],d=i[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&i.push(c)}return i}}function Yg(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const OT=37297;let kT=0;function BT(s,e){const t=s.split(`
`),i=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const f=c+1;i.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return i.join(`
`)}const $g=new Et;function zT(s){Dt._getMatrix($g,Dt.workingColorSpace,s);const e=`mat3( ${$g.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Ic:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jg(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const f=parseInt(c[1]);return t.toUpperCase()+`

`+a+`

`+BT(s.getShaderSource(e),f)}else return a}function HT(s,e){const t=zT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const GT={[Av]:"Linear",[bv]:"Reinhard",[Rv]:"Cineon",[xh]:"ACESFilmic",[Pv]:"AgX",[Lv]:"Neutral",[Cv]:"Custom"};function VT(s,e){const t=GT[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vc=new oe;function WT(){Dt.getLuminanceCoefficients(vc);const s=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function qT(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YT(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=s.getActiveAttrib(e,o),c=a.name;let f=1;a.type===s.FLOAT_MAT2&&(f=2),a.type===s.FLOAT_MAT3&&(f=3),a.type===s.FLOAT_MAT4&&(f=4),t[c]={type:a.type,location:s.getAttribLocation(e,c),locationSize:f}}return t}function Aa(s){return s!==""}function Kg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $T=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(s){return s.replace($T,jT)}function jT(s,e){const t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}const KT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(s){return s.replace(KT,ZT)}function ZT(s,e,t,i){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Qg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const JT={[_c]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function QT(s){return JT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eA={[Es]:"ENVMAP_MODE_REFRACTION"};function tA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nA={[_h]:"ENVMAP_BLENDING_MULTIPLY",[MS]:"ENVMAP_BLENDING_MIX",[ES]:"ENVMAP_BLENDING_ADD"};function iA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nA[s.combine]||"ENVMAP_BLENDING_NONE"}function rA(s,e,t,i){const o=s.getContext(),a=t.defines;let c=t.vertexShader,f=t.fragmentShader;const d=QT(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=tA(t),g=iA(t),_=XT(t),v=qT(a),E=o.createProgram();let w,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Aa).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Aa).join(`
`),y.length>0&&(y+=`
`)):(w=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),y=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?Rt.tonemapping_pars_fragment:"",t.toneMapping!==xr?VT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,HT("linearToOutputTexel",t.outputColorSpace),WT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),c=ph(c),c=Kg(c,t),c=Zg(c,t),f=ph(f),f=Kg(f,t),f=Zg(f,t),c=Jg(c),f=Jg(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",t.glslVersion===tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const A=S+w+c,D=S+y+f,P=Yg(o,o.VERTEX_SHADER,A),N=Yg(o,o.FRAGMENT_SHADER,D);o.attachShader(E,P),o.attachShader(E,N),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function T(I){if(s.debug.checkShaderErrors){const H=o.getProgramInfoLog(E)||"",V=o.getShaderInfoLog(P)||"",k=o.getShaderInfoLog(N)||"",$=H.trim(),ie=V.trim(),se=k.trim();let O=!0,z=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,P,N);else{const Y=jg(o,P,"vertex"),W=jg(o,N,"fragment");Bt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+Y+`
`+W)}else $!==""?_t("WebGLProgram: Program Info Log:",$):(ie===""||se==="")&&(z=!1);z&&(I.diagnostics={runnable:O,programLog:$,vertexShader:{log:ie,prefix:w},fragmentShader:{log:se,prefix:y}})}o.deleteShader(P),o.deleteShader(N),M=new Tc(o,E),b=YT(o,E)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=o.getProgramParameter(E,OT)),U},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kT++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=N,this}let sA=0;class oA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(i)===!1&&(o.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new aA(e),t.set(e,i)),i}}class aA{constructor(e){this.id=sA++,this.code=e,this.usedTimes=0}}function lA(s){return s===Ts||s===Cc||s===Pc}function cA(s,e,t,i,o,a){const c=new Ph,f=new oA,d=new Set,h=[],m=new Map,g=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return d.add(M),M===0?"uv":`uv${M}`}function E(M,b,U,I,H,V){const k=I.fog,$=H.geometry,ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,O=e.get(M.envMap||ie,se),z=_[M.type];let Y=i.precision;M.precision!==null&&(Y=i.getMaxPrecision(M.precision),Y!==M.precision&&_t("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));const W=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,B=W!==void 0?W.length:0;let te=0;$.morphAttributes.position!==void 0&&(te=1),$.morphAttributes.normal!==void 0&&(te=2),$.morphAttributes.color!==void 0&&(te=3);let Le,re,_e,Ee;if(z){const He=Ji[z];Le=He.vertexShader,re=He.fragmentShader}else{Le=M.vertexShader,re=M.fragmentShader;const He=f.getVertexShaderStage(M),St=f.getFragmentShaderStage(M);f.update(M,He,St),_e=He.id,Ee=St.id}const Re=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),q=H.isInstancedMesh===!0,j=H.isBatchedMesh===!0,we=!!M.map,De=!!M.matcap,gt=!!O,mt=gt&&O.isPMREMTexture===!0,zt=!!M.aoMap,Ve=!!M.lightMap,ct=!!M.bumpMap&&M.wireframe===!1,tt=!!M.normalMap,Lt=!!M.displacementMap,wt=!!M.emissiveMap,yt=!!M.metalnessMap,Ht=!!M.roughnessMap,on=M.anisotropy>0,J=M.clearcoat>0,hn=M.diffuseRoughness>0,Vt=M.dispersion>0,rt=M.retroreflectivity>0,he=M.iridescence>0,ye=M.sheen>0,je=M.transmission>0,Xe=on&&!!M.anisotropyMap,F=J&&!!M.clearcoatMap,C=J&&!!M.clearcoatNormalMap,ne=J&&!!M.clearcoatRoughnessMap,Se=hn&&!!M.diffuseRoughnessMap,ge=he&&!!M.iridescenceMap,Ie=he&&!!M.iridescenceThicknessMap,Ae=ye&&!!M.sheenColorMap,me=ye&&!!M.sheenRoughnessMap,ve=!!M.specularMap,Ue=!!M.specularColorMap,qe=!!M.specularIntensityMap,X=je&&!!M.transmissionMap,pe=je&&!!M.thicknessMap,Te=!!M.gradientMap,Ne=!!M.alphaMap,Be=M.alphaTest>0,ze=!!M.alphaHash,dt=!!M.extensions;let Me=xr;M.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Me=s.toneMapping);const Mt=mt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ze={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Le,fragmentShader:re,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:j,batchingColor:j&&H._colorsTexture!==null,instancing:q,instancingColor:q&&H.instanceColor!==null,instancingMorph:q&&H.morphTexture!==null,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:De,envMap:gt,envMapMode:gt&&O.mapping,envMapPMREM:mt,envMapMaxLod:mt?Mt.length-1:null,envMapSize:mt?Mt[0].width:null,aoMap:zt,lightMap:Ve,bumpMap:ct,normalMap:tt,displacementMap:Lt,emissiveMap:wt,normalMapObjectSpace:tt&&M.normalMapType===AS,normalMapTangentSpace:tt&&M.normalMapType===Lc,packedNormalMap:tt&&M.normalMapType===Lc&&lA(M.normalMap.format),metalnessMap:yt,roughnessMap:Ht,anisotropy:on,anisotropyMap:Xe,clearcoat:J,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:ne,diffuseRoughness:hn,diffuseRoughnessMap:Se,dispersion:Vt,retroreflection:rt,iridescence:he,iridescenceMap:ge,iridescenceThicknessMap:Ie,sheen:ye,sheenColorMap:Ae,sheenRoughnessMap:me,specularMap:ve,specularColorMap:Ue,specularIntensityMap:qe,transmission:je,transmissionMap:X,thicknessMap:pe,gradientMap:Te,opaque:M.transparent===!1&&M.blending===ba&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Be,alphaHash:ze,combine:M.combine,mapUv:we&&v(M.map.channel),aoMapUv:zt&&v(M.aoMap.channel),lightMapUv:Ve&&v(M.lightMap.channel),bumpMapUv:ct&&v(M.bumpMap.channel),normalMapUv:tt&&v(M.normalMap.channel),displacementMapUv:Lt&&v(M.displacementMap.channel),emissiveMapUv:wt&&v(M.emissiveMap.channel),metalnessMapUv:yt&&v(M.metalnessMap.channel),roughnessMapUv:Ht&&v(M.roughnessMap.channel),anisotropyMapUv:Xe&&v(M.anisotropyMap.channel),clearcoatMapUv:F&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&v(M.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(M.sheenRoughnessMap.channel),specularMapUv:ve&&v(M.specularMap.channel),specularColorMapUv:Ue&&v(M.specularColorMap.channel),specularIntensityMapUv:qe&&v(M.specularIntensityMap.channel),transmissionMapUv:X&&v(M.transmissionMap.channel),thicknessMapUv:pe&&v(M.thicknessMap.channel),alphaMapUv:Ne&&v(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(tt||on),vertexNormals:!!$.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(we||Ne),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||$.attributes.normal===void 0&&tt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:xe,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(He=>He.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&Dt.getTransfer(M.map.colorSpace)===Xt,decodeVideoTextureEmissive:wt&&M.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(M.emissiveMap.colorSpace)===Xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ui,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=d.has(1),Ze.vertexUv2s=d.has(2),Ze.vertexUv3s=d.has(3),d.clear(),Ze}function w(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(y(b,M),S(b,M)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){c.disableAll(),b.instancing&&c.enable(0),b.instancingColor&&c.enable(1),b.instancingMorph&&c.enable(2),b.matcap&&c.enable(3),b.envMap&&c.enable(4),b.normalMapObjectSpace&&c.enable(5),b.normalMapTangentSpace&&c.enable(6),b.clearcoat&&c.enable(7),b.iridescence&&c.enable(8),b.alphaTest&&c.enable(9),b.vertexColors&&c.enable(10),b.vertexAlphas&&c.enable(11),b.vertexUv1s&&c.enable(12),b.vertexUv2s&&c.enable(13),b.vertexUv3s&&c.enable(14),b.vertexTangents&&c.enable(15),b.anisotropy&&c.enable(16),b.alphaHash&&c.enable(17),b.batching&&c.enable(18),b.dispersion&&c.enable(19),b.retroreflection&&c.enable(24),b.diffuseRoughness&&c.enable(25),b.batchingColor&&c.enable(20),b.gradientMap&&c.enable(21),b.packedNormalMap&&c.enable(22),b.vertexNormals&&c.enable(23),M.push(c.mask),c.disableAll(),b.fog&&c.enable(0),b.useFog&&c.enable(1),b.flatShading&&c.enable(2),b.logarithmicDepthBuffer&&c.enable(3),b.reversedDepthBuffer&&c.enable(4),b.skinning&&c.enable(5),b.morphTargets&&c.enable(6),b.morphNormals&&c.enable(7),b.morphColors&&c.enable(8),b.premultipliedAlpha&&c.enable(9),b.shadowMapEnabled&&c.enable(10),b.doubleSided&&c.enable(11),b.flipSided&&c.enable(12),b.useDepthPacking&&c.enable(13),b.dithering&&c.enable(14),b.transmission&&c.enable(15),b.sheen&&c.enable(16),b.opaque&&c.enable(17),b.pointsUvs&&c.enable(18),b.decodeVideoTexture&&c.enable(19),b.decodeVideoTextureEmissive&&c.enable(20),b.alphaToCoverage&&c.enable(21),b.numLightProbeGrids>0&&c.enable(22),b.hasPositionAttribute&&c.enable(23),M.push(c.mask)}function A(M){const b=_[M.type];let U;if(b){const I=Ji[b];U=TM.clone(I.uniforms)}else U=M.uniforms;return U}function D(M,b){let U=m.get(b);return U!==void 0?++U.usedTimes:(U=new rA(s,b,M,o),h.push(U),m.set(b,U)),U}function P(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),m.delete(M.cacheKey),M.destroy()}}function N(M){f.remove(M)}function T(){f.dispose()}return{getParameters:E,getProgramCacheKey:w,getUniforms:A,acquireProgram:D,releaseProgram:P,releaseShaderCache:N,programs:h,dispose:T}}function uA(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let f=s.get(c);return f===void 0&&(f={},s.set(c,f)),f}function i(c){s.delete(c)}function o(c,f,d){s.get(c)[f]=d}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:a}}function fA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ev(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tv(){const s=[];let e=0;const t=[],i=[],o=[];function a(){e=0,t.length=0,i.length=0,o.length=0}function c(_){let v=0;return _.isInstancedMesh&&(v+=2),_.isSkinnedMesh&&(v+=1),v}function f(_,v,E,w,y,S){let A=s[e];return A===void 0?(A={id:_.id,object:_,geometry:v,material:E,materialVariant:c(_),groupOrder:w,renderOrder:_.renderOrder,z:y,group:S},s[e]=A):(A.id=_.id,A.object=_,A.geometry=v,A.material=E,A.materialVariant=c(_),A.groupOrder=w,A.renderOrder=_.renderOrder,A.z=y,A.group=S),e++,A}function d(_,v,E,w,y,S,A){A.reversedDepth===!0&&(y=-y);const D=f(_,v,E,w,y,S);E.transmission>0?i.push(D):E.transparent===!0?o.push(D):t.push(D)}function h(_,v,E,w,y,S){const A=f(_,v,E,w,y,S);E.transmission>0?i.unshift(A):E.transparent===!0?o.unshift(A):t.unshift(A)}function m(_,v){t.length>1&&t.sort(_||fA),i.length>1&&i.sort(v||ev),o.length>1&&o.sort(v||ev)}function g(){for(let _=e,v=s.length;_<v;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:d,unshift:h,finish:g,sort:m}}function dA(){let s=new WeakMap;function e(i,o){const a=s.get(i);let c;return a===void 0?(c=new tv,s.set(i,[c])):o>=a.length?(c=new tv,a.push(c)):c=a[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function hA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new Tt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return s[e.id]=t,t}}}function pA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let mA=0;function gA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function vA(s){const e=new hA,t=pA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new oe,a=new $t,c=new $t;function f(h){let m=0,g=0,_=0,v=0,E=0,w=0,y=0,S=0,A=0,D=0,P=0,N=0,T=0,M=0,b=0,U=0;h.sort(gA);for(let H=0,V=h.length;H<V;H++){const k=h[H],$=k.color,ie=k.intensity,se=k.distance;let O=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ts?O=k.shadow.map.texture:O=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)m+=$.r*ie,g+=$.g*ie,_+=$.b*ie;else if(k.isSunLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,W=t.get(k);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[E]=W,i.sunShadowMap[E]=O;const B=Y.getViewportCount();for(let te=0;te<B;te++)i.sunShadowMatrix[w+te]=Y.getMatrix(te),i.sunShadowCascade[w+te]=Y._cascadeData[te];w+=B,E++}i.sun[v]=z,v++}else if(k.isDirectionalLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,W=t.get(k);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.directionalShadow[y]=W,i.directionalShadowMap[y]=O,i.directionalShadowMatrix[y]=k.shadow.matrix,N++}i.directional[y]=z,y++}else if(k.isSpotLight){const z=e.get(k);z.position.setFromMatrixPosition(k.matrixWorld),z.color.copy($).multiplyScalar(ie),z.distance=se,z.coneCos=Math.cos(k.angle),z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),z.decay=k.decay,i.spot[A]=z;const Y=k.shadow;if(k.map&&(i.spotLightMap[b]=k.map,b++,Y.updateMatrices(k),k.castShadow&&U++),i.spotLightMatrix[A]=Y.matrix,k.castShadow){const W=t.get(k);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.spotShadow[A]=W,i.spotShadowMap[A]=O,M++}A++}else if(k.isRectAreaLight){const z=e.get(k);z.color.copy($).multiplyScalar(ie),z.halfWidth.set(k.width*.5,0,0),z.halfHeight.set(0,k.height*.5,0),i.rectArea[D]=z,D++}else if(k.isPointLight){const z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity),z.distance=k.distance,z.decay=k.decay,k.castShadow){const Y=k.shadow,W=t.get(k);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,i.pointShadow[S]=W,i.pointShadowMap[S]=O,i.pointShadowMatrix[S]=k.shadow.matrix,T++}i.point[S]=z,S++}else if(k.isHemisphereLight){const z=e.get(k);z.skyColor.copy(k.color).multiplyScalar(ie),z.groundColor.copy(k.groundColor).multiplyScalar(ie),i.hemi[P]=z,P++}}D>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=_;const I=i.hash;(I.sunLength!==v||I.directionalLength!==y||I.pointLength!==S||I.spotLength!==A||I.rectAreaLength!==D||I.hemiLength!==P||I.numSunShadows!==E||I.numDirectionalShadows!==N||I.numPointShadows!==T||I.numSpotShadows!==M||I.numSpotMaps!==b)&&(i.sun.length=v,i.directional.length=y,i.spot.length=A,i.rectArea.length=D,i.point.length=S,i.hemi.length=P,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,I.sunLength=v,I.directionalLength=y,I.pointLength=S,I.spotLength=A,I.rectAreaLength=D,I.hemiLength=P,I.numSunShadows=E,I.numDirectionalShadows=N,I.numPointShadows=T,I.numSpotShadows=M,I.numSpotMaps=b,i.version=mA++)}function d(h,m){let g=0,_=0,v=0,E=0,w=0,y=0;const S=m.matrixWorldInverse;for(let A=0,D=h.length;A<D;A++){const P=h[A];if(P.isSunLight){const N=i.sun[g];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),g++}else if(P.isDirectionalLight){const N=i.directional[_];N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(S),_++}else if(P.isSpotLight){const N=i.spot[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(S),E++}else if(P.isRectAreaLight){const N=i.rectArea[w];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),c.identity(),a.copy(P.matrixWorld),a.premultiply(S),c.extractRotation(a),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),w++}else if(P.isPointLight){const N=i.point[v];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),v++}else if(P.isHemisphereLight){const N=i.hemi[y];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),y++}}}return{setup:f,setupView:d,state:i}}function nv(s){const e=new vA(s),t=[],i=[],o=[];function a(g){m.camera=g,t.length=0,i.length=0,o.length=0}function c(g){g.isLightProbeGrid?o.push(g):t.push(g)}function f(g){i.push(g)}function d(){e.setup(t),o.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function h(g){e.setupView(t,g)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:c,pushShadow:f}}function _A(s){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let f;return c===void 0?(f=new nv(s),e.set(o,[f])):a>=c.length?(f=new nv(s),c.push(f)):f=c[a],f}function i(){e=new WeakMap}return{get:t,dispose:i}}const xA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yA=`uniform sampler2D shadow_pass;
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
}`,SA=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],MA=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],iv=new $t,wa=new oe,bd=new oe;function EA(s,e,t){let i=new Fa;const o=new xt,a=new xt,c=new tn,f=new PM,d=new LM,h={},m=t.maxTextureSize,g={[Ms]:Xn,[Xn]:Ms,[Ui]:Ui},_=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:xA,fragmentShader:yA}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const E=new qn;E.setAttribute("position",new Zr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new lt(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let S=this.type;this.render=function(T,M,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===Ev&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_c);const U=s.getRenderTarget(),I=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),V=s.state;V.setBlending(yo),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=S!==this.type;k&&M.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ie=>ie.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ie=T.length;$<ie;$++){const se=T[$],O=se.shadow;if(O===void 0){_t("WebGLShadowMap:",se,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;o.copy(O.mapSize);const z=O.getFrameExtents();o.multiply(z),a.copy(O.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/z.x),o.x=a.x*z.x,O.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/z.y),o.y=a.y*z.y,O.mapSize.y=a.y));const Y=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Y,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ta){if(se.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new er(o.x,o.y,{format:Ts,type:nr,minFilter:ei,magFilter:ei,generateMipmaps:!1}),O.map.texture.name=se.name+".shadowMap",O.map.depthTexture=new Ao(o.x,o.y,yi),O.map.depthTexture.name=se.name+".shadowMapDepth",O.map.depthTexture.format=Sr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dn,O.map.depthTexture.magFilter=dn}else se.isPointLight?(O.map=new zh(o.x),O.map.depthTexture=new Qv(o.x,tr)):(O.map=new er(o.x,o.y),O.map.depthTexture=new Ao(o.x,o.y,tr)),O.map.depthTexture.name=se.name+".shadowMap",O.map.depthTexture.format=Sr,this.type===_c?(O.map.depthTexture.compareFunction=Y?zv:Bv,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=dn,O.map.depthTexture.magFilter=dn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==o.x||O.map.height!==o.y)&&O.map.setSize(o.x,o.y);const W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();se.isPointLight!==!0&&O.updateMatrices(se,b);const B=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let te=0;te<W;te++){const Le=O.getCamera(te);if(se.isPointLight){const re=O.camera,_e=O.matrix,Ee=se.distance||re.far;Ee!==re.far&&(re.far=Ee,re.updateProjectionMatrix()),wa.setFromMatrixPosition(se.matrixWorld),re.position.copy(wa),bd.copy(re.position),bd.add(SA[te]),re.up.copy(MA[te]),re.lookAt(bd),re.updateMatrixWorld(),_e.makeTranslation(-wa.x,-wa.y,-wa.z),iv.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),O._frustum.setFromProjectionMatrix(iv,re.coordinateSystem,re.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,te),s.clear();else{te===0&&(s.setRenderTarget(O.map),s.clear());const re=O.getViewport(te);c.set(a.x*re.x,a.y*re.y,a.x*re.z,a.y*re.w),V.viewport(c)}i=O.getFrustum(te),P(M,b,Le,se,B,this.type)}O.isPointLightShadow!==!0&&this.type===Ta&&A(O,b),O.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(U,I,H)};function A(T,M){const b=e.update(w);_.defines.VSM_SAMPLES!==T.blurSamples&&(_.defines.VSM_SAMPLES=T.blurSamples,v.defines.VSM_SAMPLES=T.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),T.mapPass===null?T.mapPass=new er(o.x,o.y,{format:Ts,type:nr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),_.uniforms.shadow_pass.value=T.map.depthTexture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,b,_,w,null),v.uniforms.shadow_pass.value=T.mapPass.texture,v.uniforms.resolution.value.set(T.map.width,T.map.height),v.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,b,v,w,null)}function D(T,M,b,U){let I=null;const H=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)I=H;else if(I=b.isPointLight===!0?d:f,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const V=I.uuid,k=M.uuid;let $=h[V];$===void 0&&($={},h[V]=$);let ie=$[k];ie===void 0&&(ie=I.clone(),$[k]=ie,M.addEventListener("dispose",N)),I=ie}if(I.visible=M.visible,I.wireframe=M.wireframe,U===Ta?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:g[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const V=s.properties.get(I);V.light=b}return I}function P(T,M,b,U,I,H){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Ta)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const $=e.update(T),ie=T.material;if(Array.isArray(ie)){const se=$.groups;for(let O=0,z=se.length;O<z;O++){const Y=se[O],W=ie[Y.materialIndex];if(W&&W.visible){const B=D(T,W,U,H);T.onBeforeShadow(s,T,M,b,$,B,Y),s.renderBufferDirect(b,null,$,B,T,Y),T.onAfterShadow(s,T,M,b,$,B,Y)}}}else if(ie.visible){const se=D(T,ie,U,H);T.onBeforeShadow(s,T,M,b,$,se,null),s.renderBufferDirect(b,null,$,se,T,null),T.onAfterShadow(s,T,M,b,$,se,null)}}const k=T.children;for(let $=0,ie=k.length;$<ie;$++)P(k[$],M,b,U,I,H)}function N(T){T.target.removeEventListener("dispose",N);for(const b in h){const U=h[b],I=T.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function wA(s,e){function t(){let X=!1;const pe=new tn;let Te=null;const Ne=new tn(0,0,0,0);return{setMask:function(Be){Te!==Be&&!X&&(s.colorMask(Be,Be,Be,Be),Te=Be)},setLocked:function(Be){X=Be},setClear:function(Be,ze,dt,Me,Mt){Mt===!0&&(Be*=Me,ze*=Me,dt*=Me),pe.set(Be,ze,dt,Me),Ne.equals(pe)===!1&&(s.clearColor(Be,ze,dt,Me),Ne.copy(pe))},reset:function(){X=!1,Te=null,Ne.set(-1,0,0,0)}}}function i(){let X=!1,pe=!1,Te=null,Ne=null,Be=null;return{setReversed:function(ze){if(pe!==ze){const dt=e.get("EXT_clip_control");ze?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),pe=ze;const Me=Be;Be=null,this.setClear(Me)}},getReversed:function(){return pe},setTest:function(ze){ze?xe(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(ze){Te!==ze&&!X&&(s.depthMask(ze),Te=ze)},setFunc:function(ze){if(pe&&(ze=OS[ze]),Ne!==ze){switch(ze){case Rd:s.depthFunc(s.NEVER);break;case Cd:s.depthFunc(s.ALWAYS);break;case Pd:s.depthFunc(s.LESS);break;case Ia:s.depthFunc(s.LEQUAL);break;case Ld:s.depthFunc(s.EQUAL);break;case Nd:s.depthFunc(s.GEQUAL);break;case Id:s.depthFunc(s.GREATER);break;case Dd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=ze}},setLocked:function(ze){X=ze},setClear:function(ze){Be!==ze&&(Be=ze,pe&&(ze=1-ze),s.clearDepth(ze))},reset:function(){X=!1,Te=null,Ne=null,Be=null,pe=!1}}}function o(){let X=!1,pe=null,Te=null,Ne=null,Be=null,ze=null,dt=null,Me=null,Mt=null;return{setTest:function(Ze){X||(Ze?xe(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(Ze){pe!==Ze&&!X&&(s.stencilMask(Ze),pe=Ze)},setFunc:function(Ze,He,St){(Te!==Ze||Ne!==He||Be!==St)&&(s.stencilFunc(Ze,He,St),Te=Ze,Ne=He,Be=St)},setOp:function(Ze,He,St){(ze!==Ze||dt!==He||Me!==St)&&(s.stencilOp(Ze,He,St),ze=Ze,dt=He,Me=St)},setLocked:function(Ze){X=Ze},setClear:function(Ze){Mt!==Ze&&(s.clearStencil(Ze),Mt=Ze)},reset:function(){X=!1,pe=null,Te=null,Ne=null,Be=null,ze=null,dt=null,Me=null,Mt=null}}}const a=new t,c=new i,f=new o;let d={};const h=new WeakMap;let m={},g={},_={},v=new WeakMap,E=[],w=null,y=!1,S=null,A=null,D=null,P=null,N=null,T=null,M=null,b=new Tt(0,0,0),U=0,I=!1,H=null,V=null,k=null,$=null,ie=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=z>=2);let W=null,B={};const te=s.getParameter(s.SCISSOR_BOX),Le=s.getParameter(s.VIEWPORT),re=new tn().fromArray(te),_e=new tn().fromArray(Le);function Ee(X,pe,Te,Ne){const Be=new Uint8Array(4),ze=s.createTexture();s.bindTexture(X,ze),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<Te;dt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(pe+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return ze}const Re={};Re[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),f.setClear(0),xe(s.DEPTH_TEST),c.setFunc(Ia),tt(!1),Lt(K0),xe(s.CULL_FACE),Ve(yo);function xe(X){m[X]!==!0&&(s.enable(X),m[X]=!0)}function q(X){m[X]!==!1&&(s.disable(X),m[X]=!1)}function j(X,pe){return X===s.FRAMEBUFFER?_[s.DRAW_FRAMEBUFFER]===pe&&_[s.READ_FRAMEBUFFER]===pe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,pe),_[s.DRAW_FRAMEBUFFER]=pe,_[s.READ_FRAMEBUFFER]=pe,!0):_[X]===pe?!1:(s.bindFramebuffer(X,pe),_[X]=pe,!0)}function we(X){return X===s.FRAMEBUFFER&&(X=s.DRAW_FRAMEBUFFER),_[X]||null}function De(X,pe){let Te=E,Ne=!1;if(X){Te=v.get(pe),Te===void 0&&(Te=[],v.set(pe,Te));const Be=X.textures;if(Te.length!==Be.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let ze=0,dt=Be.length;ze<dt;ze++)Te[ze]=s.COLOR_ATTACHMENT0+ze;Te.length=Be.length,Ne=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(Te)}function gt(X){return w!==X?(s.useProgram(X),w=X,!0):!1}const mt={[xo]:s.FUNC_ADD,[sS]:s.FUNC_SUBTRACT,[oS]:s.FUNC_REVERSE_SUBTRACT};mt[aS]=s.MIN,mt[lS]=s.MAX;const zt={[cS]:s.ZERO,[uS]:s.ONE,[fS]:s.SRC_COLOR,[wv]:s.SRC_ALPHA,[vS]:s.SRC_ALPHA_SATURATE,[mS]:s.DST_COLOR,[hS]:s.DST_ALPHA,[dS]:s.ONE_MINUS_SRC_COLOR,[Tv]:s.ONE_MINUS_SRC_ALPHA,[gS]:s.ONE_MINUS_DST_COLOR,[pS]:s.ONE_MINUS_DST_ALPHA,[_S]:s.CONSTANT_COLOR,[xS]:s.ONE_MINUS_CONSTANT_COLOR,[yS]:s.CONSTANT_ALPHA,[SS]:s.ONE_MINUS_CONSTANT_ALPHA};function Ve(X,pe,Te,Ne,Be,ze,dt,Me,Mt,Ze){if(X===yo){y===!0&&(q(s.BLEND),y=!1);return}if(y===!1&&(xe(s.BLEND),y=!0),X!==rS){if(X!==S||Ze!==I){if((A!==xo||N!==xo)&&(s.blendEquation(s.FUNC_ADD),A=xo,N=xo),Ze)switch(X){case ba:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Z0:s.blendFunc(s.ONE,s.ONE);break;case J0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Q0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",X);break}else switch(X){case ba:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Z0:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case J0:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Q0:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",X);break}D=null,P=null,T=null,M=null,b.set(0,0,0),U=0,S=X,I=Ze}return}Be=Be||pe,ze=ze||Te,dt=dt||Ne,(pe!==A||Be!==N)&&(s.blendEquationSeparate(mt[pe],mt[Be]),A=pe,N=Be),(Te!==D||Ne!==P||ze!==T||dt!==M)&&(s.blendFuncSeparate(zt[Te],zt[Ne],zt[ze],zt[dt]),D=Te,P=Ne,T=ze,M=dt),(Me.equals(b)===!1||Mt!==U)&&(s.blendColor(Me.r,Me.g,Me.b,Mt),b.copy(Me),U=Mt),S=X,I=!1}function ct(X,pe){X.side===Ui?q(s.CULL_FACE):xe(s.CULL_FACE);let Te=X.side===Xn;pe&&(Te=!Te),tt(Te),X.blending===ba&&X.transparent===!1?Ve(yo):Ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),a.setMask(X.colorWrite);const Ne=X.stencilWrite;f.setTest(Ne),Ne&&(f.setMask(X.stencilWriteMask),f.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),f.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){H!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),H=X)}function Lt(X){X!==nS?(xe(s.CULL_FACE),X!==V&&(X===K0?s.cullFace(s.BACK):X===iS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),V=X}function wt(X){X!==k&&(O&&s.lineWidth(X),k=X)}function yt(X,pe,Te){X?(xe(s.POLYGON_OFFSET_FILL),($!==pe||ie!==Te)&&($=pe,ie=Te,c.getReversed()&&(pe=-pe,Te=-Te),s.polygonOffset(pe,Te))):q(s.POLYGON_OFFSET_FILL)}function Ht(X){X?xe(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function on(X){X===void 0&&(X=s.TEXTURE0+se-1),W!==X&&(s.activeTexture(X),W=X)}function J(X,pe,Te){Te===void 0&&(W===null?Te=s.TEXTURE0+se-1:Te=W);let Ne=B[Te];Ne===void 0&&(Ne={type:void 0,texture:void 0},B[Te]=Ne),(Ne.type!==X||Ne.texture!==pe)&&(W!==Te&&(s.activeTexture(Te),W=Te),s.bindTexture(X,pe||Re[X]),Ne.type=X,Ne.texture=pe)}function hn(){const X=B[W];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Vt(){try{s.compressedTexImage2D(...arguments)}catch(X){Bt("WebGLState:",X)}}function rt(){try{s.compressedTexImage3D(...arguments)}catch(X){Bt("WebGLState:",X)}}function he(){try{s.texSubImage2D(...arguments)}catch(X){Bt("WebGLState:",X)}}function ye(){try{s.texSubImage3D(...arguments)}catch(X){Bt("WebGLState:",X)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(X){Bt("WebGLState:",X)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(X){Bt("WebGLState:",X)}}function F(){try{s.texStorage2D(...arguments)}catch(X){Bt("WebGLState:",X)}}function C(){try{s.texStorage3D(...arguments)}catch(X){Bt("WebGLState:",X)}}function ne(){try{s.texImage2D(...arguments)}catch(X){Bt("WebGLState:",X)}}function Se(){try{s.texImage3D(...arguments)}catch(X){Bt("WebGLState:",X)}}function ge(X){return g[X]!==void 0?g[X]:s.getParameter(X)}function Ie(X,pe){g[X]!==pe&&(s.pixelStorei(X,pe),g[X]=pe)}function Ae(X){re.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),re.copy(X))}function me(X){_e.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),_e.copy(X))}function ve(X,pe){let Te=h.get(pe);Te===void 0&&(Te=new WeakMap,h.set(pe,Te));let Ne=Te.get(X);Ne===void 0&&(Ne=s.getUniformBlockIndex(pe,X.name),s.uniformBlockBinding(pe,Ne,Ne),Te.set(X,Ne))}function Ue(X,pe,Te){const Be=h.get(pe).get(X);d[Be]!==Te&&(s.bindBufferBase(s.UNIFORM_BUFFER,Be,Te),d[Be]=Te)}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),m={},g={},W=null,B={},_={},d={},v=new WeakMap,E=[],w=null,y=!1,S=null,A=null,D=null,P=null,N=null,T=null,M=null,b=new Tt(0,0,0),U=0,I=!1,H=null,V=null,k=null,$=null,ie=null,re.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),f.reset()}return{buffers:{color:a,depth:c,stencil:f},enable:xe,disable:q,bindFramebuffer:j,getBoundFramebuffer:we,drawBuffers:De,useProgram:gt,setBlending:Ve,setMaterial:ct,setFlipSided:tt,setCullFace:Lt,setLineWidth:wt,setPolygonOffset:yt,setScissorTest:Ht,activeTexture:on,bindTexture:J,unbindTexture:hn,compressedTexImage2D:Vt,compressedTexImage3D:rt,texImage2D:ne,texImage3D:Se,pixelStorei:Ie,getParameter:ge,updateUBOMapping:ve,uniformBlockBinding:Ue,texStorage2D:F,texStorage3D:C,texSubImage2D:he,texSubImage3D:ye,compressedTexSubImage2D:je,compressedTexSubImage3D:Xe,scissor:Ae,viewport:me,reset:qe}}function TA(s,e,t,i,o,a,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,m=new WeakMap,g=new Set;let _;const v=new WeakMap,E=new Set,w=new FinalizationRegistry(F=>E.delete(F));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(F,C){return y?new OffscreenCanvas(F,C):Dc("canvas")}function A(F,C,ne){let Se=1;const ge=Xe(F);if((ge.width>ne||ge.height>ne)&&(Se=ne/Math.max(ge.width,ge.height)),Se<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ie=Math.floor(Se*ge.width),Ae=Math.floor(Se*ge.height);_===void 0&&(_=S(Ie,Ae));const me=C?S(Ie,Ae):_;return me.width=Ie,me.height=Ae,me.getContext("2d").drawImage(F,0,0,Ie,Ae),_t("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ie+"x"+Ae+")."),me}else return"data"in F&&_t("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function D(F){return F.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function P(F){s.generateMipmap(F)}function N(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,C,ne,Se,ge,Ie=!1){if(F!==null){if(s[F]!==void 0)return s[F];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ae;Se&&(Ae=e.get("EXT_texture_norm16"),Ae||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=C;if(C===s.RED&&(ne===s.FLOAT&&(me=s.R32F),ne===s.HALF_FLOAT&&(me=s.R16F),ne===s.UNSIGNED_BYTE&&(me=s.R8),ne===s.UNSIGNED_SHORT&&Ae&&(me=Ae.R16_EXT),ne===s.SHORT&&Ae&&(me=Ae.R16_SNORM_EXT)),C===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.R8UI),ne===s.UNSIGNED_SHORT&&(me=s.R16UI),ne===s.UNSIGNED_INT&&(me=s.R32UI),ne===s.BYTE&&(me=s.R8I),ne===s.SHORT&&(me=s.R16I),ne===s.INT&&(me=s.R32I)),C===s.RG&&(ne===s.FLOAT&&(me=s.RG32F),ne===s.HALF_FLOAT&&(me=s.RG16F),ne===s.UNSIGNED_BYTE&&(me=s.RG8),ne===s.UNSIGNED_SHORT&&Ae&&(me=Ae.RG16_EXT),ne===s.SHORT&&Ae&&(me=Ae.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RG8UI),ne===s.UNSIGNED_SHORT&&(me=s.RG16UI),ne===s.UNSIGNED_INT&&(me=s.RG32UI),ne===s.BYTE&&(me=s.RG8I),ne===s.SHORT&&(me=s.RG16I),ne===s.INT&&(me=s.RG32I)),C===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(me=s.RGB16UI),ne===s.UNSIGNED_INT&&(me=s.RGB32UI),ne===s.BYTE&&(me=s.RGB8I),ne===s.SHORT&&(me=s.RGB16I),ne===s.INT&&(me=s.RGB32I)),C===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),ne===s.UNSIGNED_INT&&(me=s.RGBA32UI),ne===s.BYTE&&(me=s.RGBA8I),ne===s.SHORT&&(me=s.RGBA16I),ne===s.INT&&(me=s.RGBA32I)),C===s.RGB&&(ne===s.UNSIGNED_SHORT&&Ae&&(me=Ae.RGB16_EXT),ne===s.SHORT&&Ae&&(me=Ae.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(me=s.R11F_G11F_B10F)),C===s.RGBA){const ve=Ie?Ic:Dt.getTransfer(ge);ne===s.FLOAT&&(me=s.RGBA32F),ne===s.HALF_FLOAT&&(me=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(me=ve===Xt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Ae&&(me=Ae.RGBA16_EXT),ne===s.SHORT&&Ae&&(me=Ae.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function M(F,C){let ne;return F?C===null||C===tr||C===wo?ne=s.DEPTH24_STENCIL8:C===yi?ne=s.DEPTH32F_STENCIL8:C===Da&&(ne=s.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===tr||C===wo?ne=s.DEPTH_COMPONENT24:C===yi?ne=s.DEPTH_COMPONENT32F:C===Da&&(ne=s.DEPTH_COMPONENT16),ne}function b(F,C){return D(F)===!0||F.isFramebufferTexture&&F.minFilter!==dn&&F.minFilter!==ei?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function U(F){const C=new WeakRef(F);i.get(F).__ref=C,E.add(C),w.register(F,C,C)}function I(F){const C=i.get(F).__ref;C!==void 0&&(E.delete(C),w.unregister(C))}function H(F){k(F.target)}function V(F){$(F.target)}function k(F){F.removeEventListener("dispose",H),I(F),se(F),F.isVideoTexture&&m.delete(F),F.isHTMLTexture&&g.delete(F)}function $(F){F.removeEventListener("dispose",V),I(F),z(F)}function ie(){for(const F of E){const C=F.deref();C!==void 0&&(C.isRenderTarget===!0?$(C):k(C))}E.clear(),g.clear()}function se(F){const C=i.get(F);if(C.__webglInit===void 0)return;const ne=F.source,Se=v.get(ne);if(Se){const ge=Se[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(F),Object.keys(Se).length===0&&v.delete(ne)}i.remove(F)}function O(F){const C=i.get(F);s.deleteTexture(C.__webglTexture);const ne=F.source,Se=v.get(ne);delete Se[C.__cacheKey],c.memory.textures--}function z(F){const C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();const ne=F.depthTexture;if(ne&&ne.renderTarget===F&&k(ne),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Ie=0;Ie<C.__webglFramebuffer[ge].length;Ie++)s.deleteFramebuffer(C.__webglFramebuffer[ge][Ie]);else s.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)s.deleteFramebuffer(C.__webglFramebuffer[ge]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Se=F.textures;for(let ge=0,Ie=Se.length;ge<Ie;ge++){const Ae=i.get(Se[ge]);Ae.__webglTexture&&(s.deleteTexture(Ae.__webglTexture),c.memory.textures--),i.remove(Se[ge])}i.remove(F)}let Y=0;function W(){Y=0}function B(){return Y}function te(F){Y=F}function Le(){const F=Y;return F>=o.maxTextures&&_t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,F}function re(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function _e(F,C){const ne=i.get(F);if(F.isVideoTexture&&ye(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){const Se=F.image;if(Se===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(ne,F,C);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+C)}function Ee(F,C){const ne=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Ve(ne,F,C);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+C)}function Re(F,C){const ne=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Ve(ne,F,C);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+C)}function xe(F,C){const ne=i.get(F);if(F.version>0&&ne.__version!==F.version){ct(ne,F,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+C)}const q={[ws]:s.REPEAT,[_r]:s.CLAMP_TO_EDGE,[Ud]:s.MIRRORED_REPEAT},j={[dn]:s.NEAREST,[Qf]:s.NEAREST_MIPMAP_NEAREST,[eg]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[wS]:s.LINEAR_MIPMAP_NEAREST,[Eo]:s.LINEAR_MIPMAP_LINEAR},we={[RS]:s.NEVER,[Hv]:s.ALWAYS,[CS]:s.LESS,[Bv]:s.LEQUAL,[PS]:s.EQUAL,[zv]:s.GEQUAL,[LS]:s.GREATER,[NS]:s.NOTEQUAL};function De(F,C){let ne=C.magFilter,Se=C.minFilter;if(C.type===yi&&C.format!==Sr&&C.format!==vr&&e.has("OES_texture_float_linear")===!1&&((ne!==dn||Se!==dn&&Se!==Qf)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=dn,Se=Se!==dn&&Se!==ei&&C.mipmaps.length>0?Qf:dn),s.texParameteri(F,s.TEXTURE_WRAP_S,q[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,q[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,q[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,j[ne]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,j[Se]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,we[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==eg&&C.minFilter!==Eo||C.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function gt(F,C){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",H),U(C));const Se=C.source;let ge=v.get(Se);ge===void 0&&(ge={},v.set(Se,ge));const Ie=re(C);if(Ie!==F.__cacheKey){ge[Ie]===void 0&&(ge[Ie]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ne=!0),ge[Ie].usedTimes++;const Ae=ge[F.__cacheKey];Ae!==void 0&&(ge[F.__cacheKey].usedTimes--,Ae.usedTimes===0&&O(C)),F.__cacheKey=Ie,F.__webglTexture=ge[Ie].texture}return ne}function mt(F,C,ne){return Math.floor(Math.floor(F/ne)/C)}function zt(F,C,ne,Se){const Ie=F.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,ne,Se,C.data);else{Ie.sort((qe,X)=>qe.start-X.start);let Ae=0;for(let qe=1;qe<Ie.length;qe++){const X=Ie[Ae],pe=Ie[qe],Te=X.start+X.count,Ne=mt(pe.start,C.width,4),Be=mt(X.start,C.width,4);pe.start<=Te+1&&Ne===Be&&mt(pe.start+pe.count-1,C.width,4)===Ne?X.count=Math.max(X.count,pe.start+pe.count-X.start):(++Ae,Ie[Ae]=pe)}Ie.length=Ae+1;const me=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),Ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let qe=0,X=Ie.length;qe<X;qe++){const pe=Ie[qe],Te=Math.floor(pe.start/4),Ne=Math.ceil(pe.count/4),Be=Te%C.width,ze=Math.floor(Te/C.width),dt=Ne,Me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(s.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(s.TEXTURE_2D,0,Be,ze,dt,Me,ne,Se,C.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function Ve(F,C,ne){let Se=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Se=s.TEXTURE_3D);const ge=gt(F,C),Ie=C.source;t.bindTexture(Se,F.__webglTexture,s.TEXTURE0+ne);const Ae=i.get(Ie);if(Ie.version!==Ae.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Me=Dt.getPrimaries(Dt.workingColorSpace),Mt=C.colorSpace===$r?null:Dt.getPrimaries(C.colorSpace),Ze=C.colorSpace===$r||Me===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ve=A(C.image,!1,o.maxTextureSize);ve=je(C,ve);const Ue=a.convert(C.format,C.colorSpace),qe=a.convert(C.type);let X=T(C.internalFormat,Ue,qe,C.normalized,C.colorSpace,C.isVideoTexture);De(Se,C);let pe;const Te=C.mipmaps,Ne=C.isVideoTexture!==!0,Be=Ae.__version===void 0||ge===!0,ze=Ie.dataReady,dt=b(C,ve);if(C.isDepthTexture)X=M(C.format===vr,C.type),Be&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,X,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,X,ve.width,ve.height,0,Ue,qe,null));else if(C.isDataTexture)if(Te.length>0){Ne&&Be&&t.texStorage2D(s.TEXTURE_2D,dt,X,Te[0].width,Te[0].height);for(let Me=0,Mt=Te.length;Me<Mt;Me++)pe=Te[Me],Ne?ze&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ue,qe,pe.data):t.texImage2D(s.TEXTURE_2D,Me,X,pe.width,pe.height,0,Ue,qe,pe.data);C.generateMipmaps=!1}else Ne?(Be&&t.texStorage2D(s.TEXTURE_2D,dt,X,ve.width,ve.height),ze&&zt(C,ve,Ue,qe)):t.texImage2D(s.TEXTURE_2D,0,X,ve.width,ve.height,0,Ue,qe,ve.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ne&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,X,Te[0].width,Te[0].height,ve.depth);for(let Me=0,Mt=Te.length;Me<Mt;Me++)if(pe=Te[Me],C.format!==Qi)if(Ue!==null)if(Ne){if(ze)if(C.layerUpdates.size>0){const Ze=Fg(pe.width,pe.height,C.format,C.type);for(const He of C.layerUpdates){const St=pe.data.subarray(He*Ze/pe.data.BYTES_PER_ELEMENT,(He+1)*Ze/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,He,pe.width,pe.height,1,Ue,St)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,ve.depth,Ue,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,X,pe.width,pe.height,ve.depth,0,pe.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?ze&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,ve.depth,Ue,qe,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,X,pe.width,pe.height,ve.depth,0,Ue,qe,pe.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ne&&Be&&t.texStorage2D(s.TEXTURE_2D,dt,X,Te[0].width,Te[0].height);for(let Me=0,Mt=Te.length;Me<Mt;Me++)pe=Te[Me],C.format!==Qi?Ue!==null?Ne?ze&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ue,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,X,pe.width,pe.height,0,pe.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?ze&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,pe.width,pe.height,Ue,qe,pe.data):t.texImage2D(s.TEXTURE_2D,Me,X,pe.width,pe.height,0,Ue,qe,pe.data)}else if(C.isDataArrayTexture)if(Ne){if(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,dt,X,ve.width,ve.height,ve.depth),ze)if(C.layerUpdates.size>0){const Me=Fg(ve.width,ve.height,C.format,C.type);for(const Mt of C.layerUpdates){const Ze=ve.data.subarray(Mt*Me/ve.data.BYTES_PER_ELEMENT,(Mt+1)*Me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Mt,ve.width,ve.height,1,Ue,qe,Ze)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ue,qe,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,X,ve.width,ve.height,ve.depth,0,Ue,qe,ve.data);else if(C.isData3DTexture)Ne?(Be&&t.texStorage3D(s.TEXTURE_3D,dt,X,ve.width,ve.height,ve.depth),ze&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ue,qe,ve.data)):t.texImage3D(s.TEXTURE_3D,0,X,ve.width,ve.height,ve.depth,0,Ue,qe,ve.data);else if(C.isFramebufferTexture){if(Be)if(Ne)t.texStorage2D(s.TEXTURE_2D,dt,X,ve.width,ve.height);else{let Me=ve.width,Mt=ve.height;for(let Ze=0;Ze<dt;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,X,Me,Mt,0,Ue,qe,null),Me>>=1,Mt>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const Me=s.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==Me){Me.appendChild(ve),g.add(C),Me.onpaint=St=>{const Jt=St.changedElements;for(const Ln of g)Jt.includes(Ln.image)&&(Ln.needsUpdate=!0)},Me.requestPaint();return}let Mt;try{Mt=Me.getElementImageDefaultSize(ve)}catch(St){if(St.name!=="InvalidStateError")throw St;Me.requestPaint();return}const Ze=Math.ceil(Mt.width),He=Math.ceil(Mt.height);if(Ze===0||He===0)return;(Be||F.__width!==Ze||F.__height!==He)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ze,He,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ze,F.__height=He),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ve,{width:Ze,height:He}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ne&&Be){const Me=Xe(Te[0]);t.texStorage2D(s.TEXTURE_2D,dt,X,Me.width,Me.height)}for(let Me=0,Mt=Te.length;Me<Mt;Me++)pe=Te[Me],Ne?ze&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ue,qe,pe):t.texImage2D(s.TEXTURE_2D,Me,X,Ue,qe,pe);C.generateMipmaps=!1}else if(Ne){if(Be){const Me=Xe(ve);t.texStorage2D(s.TEXTURE_2D,dt,X,Me.width,Me.height)}ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,qe,ve)}else t.texImage2D(s.TEXTURE_2D,0,X,Ue,qe,ve);D(C)&&C.mipmapsAutoUpdate===!0&&P(Se),Ae.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ct(F,C,ne){if(C.image.length!==6)return;const Se=gt(F,C),ge=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ne);const Ie=i.get(ge);if(ge.version!==Ie.__version||Se===!0){t.activeTexture(s.TEXTURE0+ne);const Ae=Dt.getPrimaries(Dt.workingColorSpace),me=C.colorSpace===$r?null:Dt.getPrimaries(C.colorSpace),ve=C.colorSpace===$r||Ae===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ue=C.isCompressedTexture||C.image[0].isCompressedTexture,qe=C.image[0]&&C.image[0].isDataTexture,X=[];for(let He=0;He<6;He++)!Ue&&!qe?X[He]=A(C.image[He],!0,o.maxCubemapSize):X[He]=qe?C.image[He].image:C.image[He],X[He]=je(C,X[He]);const pe=X[0],Te=a.convert(C.format,C.colorSpace),Ne=a.convert(C.type);let Be=T(C.internalFormat,Te,Ne,C.normalized,C.colorSpace);const ze=C.isVideoTexture!==!0,dt=Ie.__version===void 0||Se===!0,Me=ge.dataReady;let Mt=b(C,pe);De(s.TEXTURE_CUBE_MAP,C);let Ze;if(C.isDepthTexture){if(Be=M(C.format===vr,C.type),dt)if(ze)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Be,pe.width,pe.height);else for(let He=0;He<6;He++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,pe.width,pe.height,0,Te,Ne,null)}else if(Ue){ze&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Be,pe.width,pe.height);for(let He=0;He<6;He++){Ze=X[He].mipmaps;for(let St=0;St<Ze.length;St++){const Jt=Ze[St];C.format!==Qi?Te!==null?ze?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St,0,0,Jt.width,Jt.height,Te,Jt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St,Be,Jt.width,Jt.height,0,Jt.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St,0,0,Jt.width,Jt.height,Te,Ne,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St,Be,Jt.width,Jt.height,0,Te,Ne,Jt.data)}}}else{if(Ze=C.mipmaps,ze&&dt){Ze.length>0&&Mt++;const He=Xe(X[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Be,He.width,He.height)}for(let He=0;He<6;He++)if(qe){ze?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,X[He].width,X[He].height,Te,Ne,X[He].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,X[He].width,X[He].height,0,Te,Ne,X[He].data);for(let St=0;St<Ze.length;St++){const Ln=Ze[St].image[He].image;ze?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St+1,0,0,Ln.width,Ln.height,Te,Ne,Ln.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St+1,Be,Ln.width,Ln.height,0,Te,Ne,Ln.data)}}else{ze?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Te,Ne,X[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Be,Te,Ne,X[He]);for(let St=0;St<Ze.length;St++){const Jt=Ze[St];ze?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St+1,0,0,Te,Ne,Jt.image[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,St+1,Be,Te,Ne,Jt.image[He])}}}D(C)&&C.mipmapsAutoUpdate===!0&&P(s.TEXTURE_CUBE_MAP),Ie.__version=ge.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function tt(F,C,ne,Se,ge,Ie){const Ae=a.convert(ne.format,ne.colorSpace),me=a.convert(ne.type),ve=T(ne.internalFormat,Ae,me,ne.normalized,ne.colorSpace),Ue=i.get(C),qe=i.get(ne);if(qe.__renderTarget=C,!Ue.__hasExternalTextures){const X=Math.max(1,C.width>>Ie),pe=Math.max(1,C.height>>Ie);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ie,ve,X,pe,C.depth,0,Ae,me,null):t.texImage2D(ge,Ie,ve,X,pe,0,Ae,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),he(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ge,qe.__webglTexture,0,rt(C)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,ge,qe.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(F,C,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){const Se=C.depthTexture,ge=Se&&Se.isDepthTexture?Se.type:null,Ie=M(C.stencilBuffer,ge),Ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(C),Ie,C.width,C.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(C),Ie,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,F)}else{const Se=C.textures;for(let ge=0;ge<Se.length;ge++){const Ie=Se[ge],Ae=a.convert(Ie.format,Ie.colorSpace),me=a.convert(Ie.type),ve=T(Ie.internalFormat,Ae,me,Ie.normalized,Ie.colorSpace);he(C)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(C),ve,C.width,C.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(C),ve,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ve,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(F,C,ne){const Se=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=i.get(C.depthTexture);ge.__renderTarget=C;const Ie=Se?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Ie.width!==C.width||Ie.height!==C.height)&&(Ie.width=C.width,Ie.height=C.height,C.depthTexture.needsUpdate=!0),Se?xe(C.depthTexture,0):_e(C.depthTexture,0);const Ae=ge.__webglTexture,me=rt(C),ve=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Ue=C.depthTexture.format===vr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Sr)he(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,ve,Ae,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,ve,Ae,0);else if(C.depthTexture.format===vr)he(C)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,ve,Ae,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,ve,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(F){const C=i.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const Se=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Se){const ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Se.removeEventListener("dispose",ge)};Se.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=Se}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(ne)for(let Se=0;Se<6;Se++)wt(C.__webglFramebuffer[Se],F,Se);else F.texture.mipmaps.length>0?wt(C.__webglFramebuffer[0],F,0):wt(C.__webglFramebuffer,F,0);else if(ne){C.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[Se]),C.__webglDepthbuffer[Se]===void 0)C.__webglDepthbuffer[Se]=s.createRenderbuffer(),Lt(C.__webglDepthbuffer[Se],F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ie)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Lt(C.__webglDepthbuffer,F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(F,C,ne){const Se=i.get(F);C!==void 0&&tt(Se.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&yt(F)}function on(F){const C=F.texture,ne=i.get(F),Se=i.get(C);F.addEventListener("dispose",V),U(F);const ge=F.textures,Ie=F.isWebGLCubeRenderTarget===!0,Ae=ge.length>1;if(Ae||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=C.version,c.memory.textures++),Ie){ne.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps.length>0){ne.__webglFramebuffer[me]=[];for(let ve=0;ve<C.mipmaps.length;ve++)ne.__webglFramebuffer[me][ve]=s.createFramebuffer()}else ne.__webglFramebuffer[me]=s.createFramebuffer()}else{if(C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)ne.__webglFramebuffer[me]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let me=0,ve=ge.length;me<ve;me++){const Ue=i.get(ge[me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&he(F)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let me=0;me<ge.length;me++){const ve=ge[me];ne.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);const Ue=a.convert(ve.format,ve.colorSpace),qe=a.convert(ve.type),X=T(ve.internalFormat,Ue,qe,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),pe=rt(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,X,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,ne.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),De(s.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)tt(ne.__webglFramebuffer[me][ve],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else tt(ne.__webglFramebuffer[me],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);D(C)?P(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let me=0,ve=ge.length;me<ve;me++){const Ue=ge[me],qe=i.get(Ue);let X=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(X=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,qe.__webglTexture),De(X,Ue),tt(ne.__webglFramebuffer,F,Ue,s.COLOR_ATTACHMENT0+me,X,0),D(Ue)&&P(X)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Se.__webglTexture),De(me,C),C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)tt(ne.__webglFramebuffer[ve],F,C,s.COLOR_ATTACHMENT0,me,ve);else tt(ne.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,me,0);D(C)?P(me):C.mipmaps.length>0&&s.texParameteri(me,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&yt(F)}function J(F){const C=F.textures;for(let ne=0,Se=C.length;ne<Se;ne++){const ge=C[ne];if(D(ge)&&ge.mipmapsAutoUpdate===!0){const Ie=N(F),Ae=i.get(ge).__webglTexture;t.bindTexture(Ie,Ae),P(Ie),t.unbindTexture()}}}const hn=[];function Vt(F){if(F.samples>0){if(he(F)===!1){const C=F.textures,ne=F.width,Se=F.height;let ge=s.COLOR_BUFFER_BIT;const Ie=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=i.get(F),me=C.length>1;if(me)for(let Ue=0;Ue<C.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ue=0;Ue<C.length;Ue++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ue]);const qe=i.get(C[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,ne,Se,0,0,ne,Se,ge,s.NEAREST),d===!0&&(hn.length=0,hn.push(s.COLOR_ATTACHMENT0+Ue),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&hn.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Ue=0;Ue<C.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ue]);const qe=i.get(C[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&d){const C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function rt(F){return Math.min(o.maxSamples,F.samples)}function he(F){const C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(F){const C=c.render.frame;m.get(F)!==C&&(m.set(F,C),F.update())}function je(F,C){const ne=F.colorSpace,Se=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==Nc&&ne!==$r&&(Dt.getTransfer(ne)===Xt?(Se!==Qi||ge!==ci)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",ne)),C}function Xe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=Le,this.resetTextureUnits=W,this.getTextureUnits=B,this.setTextureUnits=te,this.setTexture2D=_e,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=Ht,this.setupRenderTarget=on,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=he,this.dispose=ie}function AA(s,e){function t(i,o=$r){let a;const c=Dt.getTransfer(o);if(i===ci)return s.UNSIGNED_BYTE;if(i===Sh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Uv)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iv)return s.BYTE;if(i===Dv)return s.SHORT;if(i===Da)return s.UNSIGNED_SHORT;if(i===yh)return s.INT;if(i===tr)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===nr)return s.HALF_FLOAT;if(i===Ov)return s.ALPHA;if(i===kv)return s.RGB;if(i===Qi)return s.RGBA;if(i===Sr)return s.DEPTH_COMPONENT;if(i===vr)return s.DEPTH_STENCIL;if(i===Eh)return s.RED;if(i===wh)return s.RED_INTEGER;if(i===Ts)return s.RG;if(i===Th)return s.RG_INTEGER;if(i===Ah)return s.RGBA_INTEGER;if(i===Sc||i===Mc||i===Ec||i===wc)if(c===Xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fd||i===Od||i===kd||i===Bd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Od)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Cc||i===Xd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zd||i===Hd)return c===Xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vd)return a.COMPRESSED_R11_EAC;if(i===Wd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Cc)return a.COMPRESSED_RG11_EAC;if(i===Xd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qd||i===Yd||i===$d||i===jd||i===Kd||i===Zd||i===Jd||i===Qd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===qd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$d)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qd)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return c===Xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===ah||i===lh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===oh)return c===Xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===uh||i===Pc||i===fh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ch)return a.COMPRESSED_RED_RGTC1_EXT;if(i===uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const bA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RA=`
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

}`;class CA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new e_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new As({vertexShader:bA,fragmentShader:RA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PA extends Cs{constructor(e,t){super();const i=this;let o=null,a=1,c=null,f="local-floor",d=1,h=null,m=null,g=null,_=null,v=null,E=null;const w=typeof XRWebGLBinding<"u",y=new CA,S={},A=t.getContextAttributes();let D=null,P=null;const N=[],T=[],M=new xt;let b=null,U=null;const I=new li;I.viewport=new tn;const H=new li;H.viewport=new tn;const V=[I,H],k=new OM;let $=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let _e=N[re];return _e===void 0&&(_e=new cd,N[re]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(re){let _e=N[re];return _e===void 0&&(_e=new cd,N[re]=_e),_e.getGripSpace()},this.getHand=function(re){let _e=N[re];return _e===void 0&&(_e=new cd,N[re]=_e),_e.getHandSpace()};function se(re){const _e=T.indexOf(re.inputSource);if(_e===-1)return;const Ee=N[_e];Ee!==void 0&&(Ee.update(re.inputSource,re.frame,h||c),Ee.dispatchEvent({type:re.type,data:re.inputSource}))}function O(){o.removeEventListener("select",se),o.removeEventListener("selectstart",se),o.removeEventListener("selectend",se),o.removeEventListener("squeeze",se),o.removeEventListener("squeezestart",se),o.removeEventListener("squeezeend",se),o.removeEventListener("end",O),o.removeEventListener("inputsourceschange",z);for(let re=0;re<N.length;re++){const _e=T[re];_e!==null&&(T[re]=null,N[re].disconnect(_e))}$=null,ie=null,y.reset();for(const re in S)delete S[re];if(e.setRenderTarget(D),v=null,_=null,g=null,o=null,P=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),U!==null){const re=U.camera;re.fov=U.fov,re.zoom=U.zoom,re.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){f=re,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(re){if(o=re,o!==null){if(D=e.getRenderTarget(),o.addEventListener("select",se),o.addEventListener("selectstart",se),o.addEventListener("selectend",se),o.addEventListener("squeeze",se),o.addEventListener("squeezestart",se),o.addEventListener("squeezeend",se),o.addEventListener("end",O),o.addEventListener("inputsourceschange",z),A.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,xe=null;A.depth&&(xe=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=A.stencil?vr:Sr,Re=A.stencil?wo:tr);const q={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};g=this.getBinding(),_=g.createProjectionLayer(q),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),P=new er(_.textureWidth,_.textureHeight,{format:Qi,type:ci,depthTexture:new Ao(_.textureWidth,_.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Ee={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),P=new er(v.framebufferWidth,v.framebufferHeight,{format:Qi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(f),Le.setContext(o),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(re){for(let _e=0;_e<re.removed.length;_e++){const Ee=re.removed[_e],Re=T.indexOf(Ee);Re>=0&&(T[Re]=null,N[Re].disconnect(Ee))}for(let _e=0;_e<re.added.length;_e++){const Ee=re.added[_e];let Re=T.indexOf(Ee);if(Re===-1){for(let q=0;q<N.length;q++)if(q>=T.length){T.push(Ee),Re=q;break}else if(T[q]===null){T[q]=Ee,Re=q;break}if(Re===-1)break}const xe=N[Re];xe&&xe.connect(Ee)}}function Y(re,_e){_e===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(_e.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(o===null)return;let _e=re.near,Ee=re.far;y.texture!==null&&(y.depthNear>0&&(_e=y.depthNear),y.depthFar>0&&(Ee=y.depthFar)),k.near=H.near=I.near=_e,k.far=H.far=I.far=Ee,($!==k.near||ie!==k.far)&&(o.updateRenderState({depthNear:k.near,depthFar:k.far}),$=k.near,ie=k.far),k.layers.mask=re.layers.mask|6,I.layers.mask=k.layers.mask&-5,H.layers.mask=k.layers.mask&-3;const Re=re.parent,xe=k.cameras;Y(k,Re);for(let q=0;q<xe.length;q++)Y(xe[q],Re);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&re.isPerspectiveCamera&&(U={camera:re,fov:re.fov,zoom:re.zoom}),W(re,k,Re)};function W(re,_e,Ee){Ee===null?re.matrix.copy(_e.matrixWorld):(re.matrix.copy(Ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(_e.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(_e.projectionMatrix),re.projectionMatrixInverse.copy(_e.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=To*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(_===null&&v===null))return d},this.setFoveation=function(re){d=re,_!==null&&(_.fixedFoveation=re),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(re){return S[re]};let B=null;function te(re,_e){if(m=_e.getViewerPose(h||c),E=_e,m!==null){const Ee=m.views;v!==null&&(e.setRenderTargetFramebuffer(P,v.framebuffer),e.setRenderTarget(P));let Re=!1;Ee.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let we=0;we<Ee.length;we++){const De=Ee[we];let gt=null;if(v!==null)gt=v.getViewport(De);else{const zt=g.getViewSubImage(_,De);gt=zt.viewport,we===0&&(e.setRenderTargetTextures(P,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(P))}let mt=V[we];mt===void 0&&(mt=new li,mt.layers.enable(we),mt.viewport=new tn,V[we]=mt),mt.matrix.fromArray(De.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(De.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),we===0&&(k.matrix.copy(mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(mt)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){g=i.getBinding();const we=g.getDepthInformation(Ee[0]);we&&we.isValid&&we.texture&&y.init(we,o.renderState)}if(xe&&xe.includes("camera-access")&&w){e.state.unbindTexture(),g=i.getBinding();for(let we=0;we<Ee.length;we++){const De=Ee[we].camera;if(De){let gt=S[De];gt||(gt=new e_,S[De]=gt);const mt=g.getCameraImage(De);gt.sourceTexture=mt}}}}for(let Ee=0;Ee<N.length;Ee++){const Re=T[Ee],xe=N[Ee];Re!==null&&xe!==void 0&&xe.update(Re,_e,h||c)}B&&B(re,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),E=null}const Le=new r_;Le.setAnimationLoop(te),this.setAnimationLoop=function(re){B=re},this.dispose=function(){}}}const LA=new $t,m_=new Et;m_.set(-1,0,0,0,1,0,0,0,1);function NA(s,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function i(y,S){S.color.getRGB(y.fogColor.value,t_(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,A,D,P){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(y,S):S.isMeshLambertMaterial?(a(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(y,S),g(y,S)):S.isMeshPhongMaterial?(a(y,S),m(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(y,S),_(y,S),S.isMeshPhysicalMaterial&&v(y,S,P)):S.isMeshMatcapMaterial?(a(y,S),E(y,S)):S.isMeshDepthMaterial?a(y,S):S.isMeshDistanceMaterial?(a(y,S),w(y,S)):S.isMeshNormalMaterial?a(y,S):S.isLineBasicMaterial?(c(y,S),S.isLineDashedMaterial&&f(y,S)):S.isPointsMaterial?d(y,S,A,D):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Xn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Xn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const A=e.get(S),D=A.envMap,P=A.envMapRotation;D&&(y.envMap.value=D,y.envMapRotation.value.setFromMatrix4(LA.makeRotationFromEuler(P)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(m_),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function c(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function f(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function d(y,S,A,D){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*A,y.scale.value=D*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function _(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function v(y,S,A){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Xn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const A=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function IA(s,e,t,i){let o={},a={};function c(A,D){const P=D.program;i.uniformBlockBinding(A,P,o[A.id])}function f(A,D){let P=o[A.id];P===void 0&&(E(A),P=d(A),o[A.id]=P,A.addEventListener("dispose",y));const N=D.program;i.updateUBOMapping(A,N);const T=e.render.frame;a[A.id]!==T&&(h(A),a[A.id]=T)}function d(A){const D=s.createBuffer(),P=A.__size,N=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,P,N),s.bindBuffer(s.UNIFORM_BUFFER,null),D}function h(A){const D=o[A.id],P=A.uniforms,N=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let T=0,M=P.length;T<M;T++){const b=P[T];if(Array.isArray(b))for(let U=0,I=b.length;U<I;U++)m(b[U],T,U,N);else m(b,T,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(A,D,P,N){if(_(A,D,P,N)===!0){const T=A.__offset,M=A.value;if(Array.isArray(M)){let b=0;for(let U=0;U<M.length;U++){const I=M[U],H=w(I,!0);g(I,A.__data,b),b+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else g(M,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,A.__data)}}function g(A,D,P){typeof A=="number"||typeof A=="boolean"?D[P]=A:A.isMatrix3?(D[P]=A.elements[0],D[P+1]=A.elements[1],D[P+2]=A.elements[2],D[P+3]=0,D[P+4]=A.elements[3],D[P+5]=A.elements[4],D[P+6]=A.elements[5],D[P+7]=0,D[P+8]=A.elements[6],D[P+9]=A.elements[7],D[P+10]=A.elements[8],D[P+11]=0):ArrayBuffer.isView(A)?D.set(A.subarray(0,D.length-P),P):A.toArray(D,P)}function _(A,D,P,N){const T=A.value,M=D+"_"+P;if(Array.isArray(T)){N[M]===void 0&&(N[M]=[]);const b=N[M];let U=!1;for(let I=0;I<T.length;I++)v(T[I],b,I)===!0&&(U=!0);return U}return v(T,N,M)}function v(A,D,P){if(D[P]===void 0)return typeof A=="number"||typeof A=="boolean"?D[P]=A:ArrayBuffer.isView(A)?D[P]=A.slice():D[P]=A.clone(),!0;{const N=D[P];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return D[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(N.equals(A)===!1)return N.copy(A),!0}}return!1}function E(A){const D=A.uniforms;let P=0;const N=16;for(let M=0,b=D.length;M<b;M++){const U=Array.isArray(D[M])?D[M]:[D[M]];for(let I=0,H=U.length;I<H;I++){const V=U[I],k=Array.isArray(V.value)?V.value:[V.value],$=Array.isArray(D[M])||Array.isArray(V.value);let ie=P;for(let O=0,z=k.length;O<z;O++){const Y=k[O],W=w(Y,$),B=P%N,te=B%W.boundary,Le=B+te;P+=te,Le!==0&&N-Le<W.storage&&(P+=N-Le),O===0&&(ie=P),P+=W.storage}const se=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new se((P-ie)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ie}}const T=P%N;return T>0&&(P+=N-T),A.__size=P,A.__cache={},this}function w(A,D){const P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=16,P.storage=48):A.isMatrix4?(P.boundary=16,P.storage=64):A.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(P.boundary=16,P.storage=A.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",A),D===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function y(A){const D=A.target;D.removeEventListener("dispose",y),s.deleteBuffer(o[D.id]),delete o[D.id],delete a[D.id]}function S(){for(const A in o)s.deleteBuffer(o[A]);o={},a={}}return{bind:c,update:f,dispose:S}}const DA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function UA(){return ji===null&&(ji=new Kv(DA,16,16,Ts,nr),ji.name="DFG_LUT",ji.minFilter=ei,ji.magFilter=ei,ji.wrapS=_r,ji.wrapT=_r,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class FA{constructor(e={}){const{canvas:t=US(),context:i=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:v=ci}=e;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=c;const w=v,y=new Set([Ah,Th,wh]),S=new Set([ci,tr,Da,wo,Sh,Mh]),A=new Uint32Array(4),D=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,T=null;const M=[],b=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let H=!1,V=null,k=null,$=null,ie=null;this._outputColorSpace=mn;let se=0,O=0,z=null,Y=-1,W=null;const B=new tn,te=new tn;let Le=null;const re=new Tt(0);let _e=0,Ee=t.width,Re=t.height,xe=1,q=null,j=null;const we=new tn(0,0,Ee,Re),De=new tn(0,0,Ee,Re);let gt=!1;const mt=new Fa,zt=new Ih;let Ve=!1,ct=!1;const tt=new $t,Lt=new oe,wt=new tn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function on(){return z===null?xe:1}let J=i;function hn(L,K){return t.getContext(L,K)}let Vt,rt,he,ye,je,Xe,F,C,ne,Se,ge,Ie,Ae,me,ve,Ue,qe,X,pe,Te,Ne,Be,ze;try{const L={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vh}`),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",He,!1),J===null){const K="webgl2";if(J=hn(K,L),J===null)throw hn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(L){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Bt("WebGLRenderer: "+L.message),L}function dt(){Vt=new Bw(J),Vt.init(),Ne=new AA(J,Vt),rt=new Rw(J,Vt,e,Ne),he=new wA(J,Vt),rt.reversedDepthBuffer&&_&&he.buffers.depth.setReversed(!0),k=J.createFramebuffer(),$=J.createFramebuffer(),ie=J.createFramebuffer(),ye=new Gw(J),je=new uA,Xe=new TA(J,Vt,he,je,rt,Ne,ye),F=new kw(I),C=new zM(J),Be=new Aw(J,C),ne=new zw(J,C,ye,Be),Se=new Ww(J,ne,C,Be,ye),X=new Vw(J,rt,Xe),ve=new Cw(je),ge=new cA(I,F,Vt,rt,Be,ve),Ie=new NA(I,je),Ae=new dA,me=new _A(Vt),qe=new Tw(I,F,he,Se,E,d),Ue=new EA(I,Se,rt),ze=new IA(J,ye,rt,he),pe=new bw(J,Vt,ye),Te=new Hw(J,Vt,ye),ye.programs=ge.programs,I.capabilities=rt,I.extensions=Vt,I.properties=je,I.renderLists=Ae,I.shadowMap=Ue,I.state=he,I.info=ye}w!==ci&&(U=new qw(w,t.width,t.height,f,o,a));const Me=new PA(I,J);this.xr=Me,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const L=Vt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Vt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(L){L===void 0||L===xe||(xe=L,this.setSize(Ee,Re,!1))},this.getSize=function(L){return L.set(Ee,Re)},this.setSize=function(L,K,ue=!0){if(Me.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=L,Re=K,t.width=Math.floor(L*xe),t.height=Math.floor(K*xe),ue===!0&&(t.style.width=L+"px",t.style.height=K+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(Ee*xe,Re*xe).floor()},this.setDrawingBufferSize=function(L,K,ue){Ee=L,Re=K,xe=ue,t.width=Math.floor(L*ue),t.height=Math.floor(K*ue),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,L,K)},this.setEffects=function(L){if(w===ci){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let K=0;K<L.length;K++)if(L[K].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(we)},this.setViewport=function(L,K,ue,le){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,K,ue,le),he.viewport(B.copy(we).multiplyScalar(on()).round())},this.getScissor=function(L){return L.copy(De)},this.setScissor=function(L,K,ue,le){L.isVector4?De.set(L.x,L.y,L.z,L.w):De.set(L,K,ue,le),he.scissor(te.copy(De).multiplyScalar(on()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(L){he.setScissorTest(gt=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,ue=!0){let le=0;if(L){let ae=!1;if(z!==null){const Oe=z.texture.format;ae=y.has(Oe)}if(ae){const Oe=z.texture.type,Je=S.has(Oe),ke=qe.getClearColor(),Ge=qe.getClearAlpha(),at=ke.r,ft=ke.g,At=ke.b;Je?(A[0]=at,A[1]=ft,A[2]=At,A[3]=Ge,J.clearBufferuiv(J.COLOR,0,A)):(D[0]=at,D[1]=ft,D[2]=At,D[3]=Ge,J.clearBufferiv(J.COLOR,0,D))}else le|=J.COLOR_BUFFER_BIT}K&&(le|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(le|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&J.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),V=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",He,!1),U!==null&&U.dispose(),qe.dispose(),Ae.dispose(),me.dispose(),Xe.dispose(),je.dispose(),F.dispose(),Se.dispose(),ne.dispose(),Be.dispose(),ze.dispose(),ge.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ka),Me.removeEventListener("sessionend",ki),Bi.stop()};function Mt(L){L.preventDefault(),ig("WebGLRenderer: Context Lost."),H=!0}function Ze(){ig("WebGLRenderer: Context Restored."),H=!1;const L=ye.autoReset,K=Ue.enabled,ue=Ue.autoUpdate,le=Ue.needsUpdate,ae=Ue.type;dt(),ye.autoReset=L,Ue.enabled=K,Ue.autoUpdate=ue,Ue.needsUpdate=le,Ue.type=ae}function He(L){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function St(L){const K=L.target;K.removeEventListener("dispose",St),Jt(K)}function Jt(L){Ln(L),je.remove(L)}function Ln(L){const K=je.get(L).programs;K!==void 0&&(K.forEach(function(ue){ge.releaseProgram(ue)}),(L.isShaderMaterial||L.isNodeMaterial)&&ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ue,le,ae,Oe){K===null&&(K=yt);const Je=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,ke=Oo(L,K,ue,le,ae);he.setMaterial(le,Je);let Ge=ue.index,at=1;if(le.wireframe===!0){if(Ge=ne.getWireframeAttribute(ue),Ge===void 0)return;at=2}const ft=ue.drawRange,At=ue.attributes.position;let nt=ft.start*at,bt=(ft.start+ft.count)*at;Oe!==null&&(nt=Math.max(nt,Oe.start*at),bt=Math.min(bt,(Oe.start+Oe.count)*at)),Ge!==null?(nt=Math.max(nt,0),bt=Math.min(bt,Ge.count)):At!=null&&(nt=Math.max(nt,0),bt=Math.min(bt,At.count));const Kt=bt-nt;if(Kt<0||Kt===1/0)return;Be.setup(ae,le,ke,ue,Ge);let Wt,Gt=pe;if(Ge!==null&&(Wt=C.get(Ge),Gt=Te,Gt.setIndex(Wt)),ae.isMesh)le.wireframe===!0?(he.setLineWidth(le.wireframeLinewidth*on()),Gt.setMode(J.LINES)):Gt.setMode(J.TRIANGLES);else if(ae.isLine){let cn=le.linewidth;cn===void 0&&(cn=1),he.setLineWidth(cn*on()),ae.isLineSegments?Gt.setMode(J.LINES):ae.isLineLoop?Gt.setMode(J.LINE_LOOP):Gt.setMode(J.LINE_STRIP)}else ae.isPoints?Gt.setMode(J.POINTS):ae.isSprite&&Gt.setMode(J.TRIANGLES);if(ae.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const cn=ae._multiDrawStarts,Qe=ae._multiDrawCounts,_n=ae._multiDrawCount,st=Ge?C.get(Ge).bytesPerElement:1,zi=je.get(le).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)zi.setValue(J,"_gl_DrawID",xn),Gt.render(cn[xn]/st,Qe[xn])}else if(ae.isInstancedMesh)Gt.renderInstances(nt,Kt,ae.count);else if(ue.isInstancedBufferGeometry){const cn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Qe=Math.min(ue.instanceCount,cn);Gt.renderInstances(nt,Kt,Qe)}else Gt.render(nt,Kt)};function Ns(L,K,ue,le){V!==null&&L.isNodeMaterial&&V.setObject(le,L),Ve===!0&&ve.setState(L,ue,!1),L.transparent===!0&&L.side===Ui&&L.forceSinglePass===!1?(L.side=Xn,L.needsUpdate=!0,ts(L,K,le),L.side=Ms,L.needsUpdate=!0,ts(L,K,le),L.side=Ui):ts(L,K,le)}this.compile=function(L,K,ue=null){ue===null&&(ue=L),V!==null&&V.renderStart(L,K,ue),T=me.get(ue),T.init(K),b.push(T),ue.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(T.pushLight(ae),ae.castShadow&&T.pushShadow(ae))}),L!==ue&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(T.pushLight(ae),ae.castShadow&&T.pushShadow(ae))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),ct=this.localClippingEnabled,Ve=ve.init(this.clippingPlanes,ct),Ve===!0&&ve.setGlobalState(this.clippingPlanes,K),V!==null&&Ue.render(T.state.shadowsArray,ue,K);const le=new Set;return L.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Oe=ae.material;if(Oe)if(Array.isArray(Oe))for(let Je=0;Je<Oe.length;Je++){const ke=Oe[Je];Ns(ke,ue,K,ae),le.add(ke)}else Ns(Oe,ue,K,ae),le.add(Oe)}),T=b.pop(),V!==null&&V.renderEnd(),le},this.compileAsync=function(L,K,ue=null){const le=this.compile(L,K,ue);return new Promise(ae=>{function Oe(){if(le.forEach(function(Je){const Ge=je.get(Je).currentProgram;(Ge===void 0||Ge.isReady())&&le.delete(Je)}),le.size===0){ae(L);return}setTimeout(Oe,10)}Vt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Io=null;function Vc(L){Io&&Io(L)}function ka(){Bi.stop()}function ki(){Bi.start()}const Bi=new r_;Bi.setAnimationLoop(Vc),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(L){Io=L,Me.setAnimationLoop(L),L===null?Bi.stop():Bi.start()},Me.addEventListener("sessionstart",ka),Me.addEventListener("sessionend",ki),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(L,K);const ue=Me.enabled===!0&&Me.isPresenting===!0,le=U!==null&&(z===null||ue)&&U.begin(I,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,K,z),T=me.get(L,b.length),T.init(K),T.state.textureUnits=Xe.getTextureUnits(),b.push(T),tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?zt.setFromArrayCamera(K):mt.setFromProjectionMatrix(tt,Fi,K.reversedDepth),ct=this.localClippingEnabled,Ve=ve.init(this.clippingPlanes,ct),N=Ae.get(L,M.length),N.init(),M.push(N),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const Je=I.xr.getDepthSensingMesh();Je!==null&&Is(Je,K,-1/0,I.sortObjects)}Is(L,K,0,I.sortObjects),N.finish(),V!==null&&V.updateLights(T.state.lightsArray),I.sortObjects===!0&&N.sort(q,j),Ht=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ht&&qe.addToRenderList(N,L),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ve.beginShadows();const ae=T.state.shadowsArray;if(Ue.render(ae,L,K),Ve===!0&&ve.endShadows(),(le&&U.hasRenderPass())===!1){const Je=N.opaque,ke=N.transmissive;if(T.setupLights(),K.isArrayCamera){const Ge=K.cameras;if(ke.length>0)for(let at=0,ft=Ge.length;at<ft;at++){const At=Ge[at];Do(Je,ke,L,At)}Ht&&qe.render(L);for(let at=0,ft=Ge.length;at<ft;at++){const At=Ge[at];Ba(N,L,At,At.viewport)}}else ke.length>0&&Do(Je,ke,L,K),Ht&&qe.render(L),Ba(N,L,K)}z!==null&&O===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),le&&U.end(I),L.isScene===!0&&L.onAfterRender(I,L,K),Be.resetDefaultState(),Y=-1,W=null,b.pop(),b.length>0?(T=b[b.length-1],Xe.setTextureUnits(T.state.textureUnits),Ve===!0&&ve.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?N=M[M.length-1]:N=null,V!==null&&V.renderEnd()};function Is(L,K,ue,le){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){const Je=K.isArrayCamera?zt:mt;if(!L.frustumCulled||L.intersectsFrustum(Je)){le&&wt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(tt);const ke=Se.update(L),Ge=L.material;Ge.visible&&N.push(L,ke,Ge,ue,wt.z,null,K)}}else if(L.isMesh||L.isLine||L.isPoints){const Je=K.isArrayCamera?zt:mt;if(!L.frustumCulled||L.intersectsFrustum(Je)){const ke=Se.update(L),Ge=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),wt.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),wt.copy(ke.boundingSphere.center)),wt.applyMatrix4(L.matrixWorld).applyMatrix4(tt)),Array.isArray(Ge)){const at=ke.groups;for(let ft=0,At=at.length;ft<At;ft++){const nt=at[ft],bt=Ge[nt.materialIndex];bt&&bt.visible&&N.push(L,ke,bt,ue,wt.z,nt,K)}}else Ge.visible&&N.push(L,ke,Ge,ue,wt.z,null,K)}}}const Oe=L.children;for(let Je=0,ke=Oe.length;Je<ke;Je++)Is(Oe[Je],K,ue,le)}function Ba(L,K,ue,le){const{opaque:ae,transmissive:Oe,transparent:Je}=L;T.setupLightsView(ue),Ve===!0&&ve.setGlobalState(I.clippingPlanes,ue),le&&he.viewport(B.copy(le)),ae.length>0&&es(ae,K,ue),Oe.length>0&&es(Oe,K,ue),Je.length>0&&es(Je,K,ue),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Do(L,K,ue,le){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[le.id]===void 0){const nt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[le.id]=new er(1,1,{generateMipmaps:!0,type:nt?nr:ci,minFilter:Eo,samples:Math.max(4,rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Oe=T.state.transmissionRenderTarget[le.id],Je=le.viewport||B;Oe.setSize(Je.z*I.transmissionResolutionScale,Je.w*I.transmissionResolutionScale);const ke=I.getRenderTarget(),Ge=I.getActiveCubeFace(),at=I.getActiveMipmapLevel();I.setRenderTarget(Oe),I.getClearColor(re),_e=I.getClearAlpha(),_e<1&&I.setClearColor(16777215,.5),I.clear(),Ht&&qe.render(ue);const ft=I.toneMapping;I.toneMapping=xr;const At=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),T.setupLightsView(le),Ve===!0&&ve.setGlobalState(I.clippingPlanes,le),es(L,ue,le),Xe.updateMultisampleRenderTarget(Oe),Xe.updateRenderTargetMipmap(Oe),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let bt=0,Kt=K.length;bt<Kt;bt++){const Wt=K[bt],{object:Gt,geometry:cn,material:Qe,group:_n}=Wt;if(Qe.side===Ui&&Gt.layers.test(le.layers)){const st=Qe.side;Qe.side=Xn,Qe.needsUpdate=!0,Uo(Gt,ue,le,cn,Qe,_n),Qe.side=st,Qe.needsUpdate=!0,nt=!0}}nt===!0&&(Xe.updateMultisampleRenderTarget(Oe),Xe.updateRenderTargetMipmap(Oe))}I.setRenderTarget(ke,Ge,at),I.setClearColor(re,_e),At!==void 0&&(le.viewport=At),I.toneMapping=ft}function es(L,K,ue){const le=K.isScene===!0?K.overrideMaterial:null;for(let ae=0,Oe=L.length;ae<Oe;ae++){const Je=L[ae],{object:ke,geometry:Ge,group:at}=Je;let ft=Je.material;ft.allowOverride===!0&&le!==null&&(ft=le),ke.layers.test(ue.layers)&&Uo(ke,K,ue,Ge,ft,at)}}function Uo(L,K,ue,le,ae,Oe){V!==null&&ae.isNodeMaterial&&V.setObject(L,ae),L.onBeforeRender(I,K,ue,le,ae,Oe),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(I,K,ue,le,L,Oe),ae.transparent===!0&&ae.side===Ui&&ae.forceSinglePass===!1?(ae.side=Xn,ae.needsUpdate=!0,I.renderBufferDirect(ue,K,le,ae,L,Oe),ae.side=Ms,ae.needsUpdate=!0,I.renderBufferDirect(ue,K,le,ae,L,Oe),ae.side=Ui):I.renderBufferDirect(ue,K,le,ae,L,Oe),L.onAfterRender(I,K,ue,le,ae,Oe)}function Fo(L){let K=0;for(const ue of L)ue.texture!==null&&K++;return K}function ts(L,K,ue){K.isScene!==!0&&(K=yt);const le=je.get(L),ae=T.state.lights,Oe=T.state.shadowsArray,Je=ae.state.version,ke=ge.getParameters(L,ae.state,Oe,K,ue,T.state.lightProbeGridArray),Ge=ge.getProgramCacheKey(ke);let at=le.programs;le.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?K.environment:null,le.fog=K.fog;const ft=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;le.envMap=F.get(L.envMap||le.environment,ft),le.envMapRotation=le.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",St),at=new Map,le.programs=at,le.programVariants=new Map);let At=at.get(Ge);if(At!==void 0){if(le.currentProgram===At&&le.lightsStateVersion===Je)return za(L,ke),At}else ke.uniforms=ge.getUniforms(L),V!==null&&L.isNodeMaterial&&V.build(L,ue,ke),L.onBeforeCompile(ke,I),At=ge.acquireProgram(ke,Ge),at.set(Ge,At),le.uniforms=ke.uniforms;const nt=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(nt.clippingPlanes=ve.uniform),za(L,ke),le.needsLights=Ds(L),le.lightsStateVersion=Je,le.needsLights&&(nt.ambientLightColor.value=ae.state.ambient,nt.sunLights.value=ae.state.sun,nt.sunLightShadows.value=ae.state.sunShadow,nt.directionalLights.value=ae.state.directional,nt.directionalLightShadows.value=ae.state.directionalShadow,nt.spotLights.value=ae.state.spot,nt.spotLightShadows.value=ae.state.spotShadow,nt.rectAreaLights.value=ae.state.rectArea,nt.ltc_1.value=ae.state.rectAreaLTC1,nt.ltc_2.value=ae.state.rectAreaLTC2,nt.pointLights.value=ae.state.point,nt.pointLightShadows.value=ae.state.pointShadow,nt.hemisphereLights.value=ae.state.hemi,nt.sunShadowMatrix.value=ae.state.sunShadowMatrix,nt.sunShadowCascade.value=ae.state.sunShadowCascade,nt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,nt.spotLightMatrix.value=ae.state.spotLightMatrix,nt.spotLightMap.value=ae.state.spotLightMap,nt.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.numLightProbeGrids=Fo(T.state.lightProbeGridArray),le.currentProgram=At,le.uniformsList=null,At}function Wc(L,K,ue,le,ae){const Oe=je.get(L),Je=Oe.currentProgram.id+","+le+","+ae;let ke=Oe.programVariants.get(Je);return ke===void 0?(ke=ts(L,K,ue),Oe.programVariants.set(Je,ke)):(Oe.currentProgram=ke,Oe.uniformsList=null,Oe.outputColorSpace=le,Oe.toneMapping=ae),ke}function nn(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=Tc.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function za(L,K){const ue=je.get(L);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function Oo(L,K,ue,le,ae){K.isScene!==!0&&(K=yt),Xe.resetTextureUnits();const Oe=K.fog,Je=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?K.environment:null,ke=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Dt.workingColorSpace,Ge=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,at=F.get(le.envMap||Je,Ge),ft=le.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,At=!!ue.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),nt=!!ue.morphAttributes.position,bt=!!ue.morphAttributes.normal,Kt=!!ue.morphAttributes.color;let Wt=xr;le.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Wt=I.toneMapping);const Gt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,cn=Gt!==void 0?Gt.length:0,Qe=je.get(le),_n=T.state.lights;if(Ve===!0&&(ct===!0||L!==W)){const Ut=L===W&&le.id===Y;ve.setState(le,L,Ut)}let st=!1,zi=!1;le.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==_n.state.version||ae.isBatchedMesh&&Qe.batching===!1||!ae.isBatchedMesh&&Qe.batching===!0||ae.isBatchedMesh&&Qe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Qe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Qe.instancing===!1||!ae.isInstancedMesh&&Qe.instancing===!0||ae.isSkinnedMesh&&Qe.skinning===!1||!ae.isSkinnedMesh&&Qe.skinning===!0||ae.isInstancedMesh&&Qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Qe.instancingMorph===!1&&ae.morphTexture!==null||Qe.envMap!==at||le.fog===!0&&Qe.fog!==Oe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ve.numPlanes||Qe.numIntersection!==ve.numIntersection)||Qe.vertexAlphas!==ft||Qe.vertexTangents!==At||Qe.morphTargets!==nt||Qe.morphNormals!==bt||Qe.morphColors!==Kt||Qe.morphTargetsCount!==cn||Qe.numLightProbeGrids!==Fo(T.state.lightProbeGridArray)?st=!0:(Qe.outputColorSpace!==ke||Qe.toneMapping!==Wt)&&(zi=!0):(st=!0,Qe.__version=le.version);let xn=Qe.currentProgram;(st===!0||zi===!0)&&(xn=zi===!0?Wc(le,K,ae,ke,Wt):ts(le,K,ae),V&&le.isNodeMaterial&&V.onUpdateProgram(le,xn,Qe));let wr=!1,Si=!1,Hi=!1;const Nt=xn.getUniforms(),un=Qe.uniforms;if(he.useProgram(xn.program)&&(wr=!0,Si=!0,Hi=!0),le.id!==Y&&(Y=le.id,Si=!0),wr||W!==L){he.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Nt.setValue(J,"projectionMatrix",L.projectionMatrix),Nt.setValue(J,"viewMatrix",L.matrixWorldInverse);const qt=Nt.map.cameraPosition;qt!==void 0&&qt.setValue(J,Lt.setFromMatrixPosition(L.matrixWorld)),rt.logarithmicDepthBuffer&&Nt.setValue(J,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Nt.setValue(J,"isOrthographic",L.isOrthographicCamera===!0),W!==L&&(W=L,Si=!0,Hi=!0)}if(Qe.needsLights&&(_n.state.sunShadowMap.length>0&&Nt.setValue(J,"sunShadowMap",_n.state.sunShadowMap,Xe),_n.state.directionalShadowMap.length>0&&Nt.setValue(J,"directionalShadowMap",_n.state.directionalShadowMap,Xe),_n.state.spotShadowMap.length>0&&Nt.setValue(J,"spotShadowMap",_n.state.spotShadowMap,Xe),_n.state.pointShadowMap.length>0&&Nt.setValue(J,"pointShadowMap",_n.state.pointShadowMap,Xe)),ae.isSkinnedMesh){Nt.setOptional(J,ae,"bindMatrix"),Nt.setOptional(J,ae,"bindMatrixInverse");const Ut=ae.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Nt.setValue(J,"boneTexture",Ut.boneTexture,Xe))}ae.isBatchedMesh&&(Nt.setOptional(J,ae,"batchingTexture"),Nt.setValue(J,"batchingTexture",ae._matricesTexture,Xe),Nt.setOptional(J,ae,"batchingIdTexture"),Nt.setValue(J,"batchingIdTexture",ae._indirectTexture,Xe),Nt.setOptional(J,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Nt.setValue(J,"batchingColorTexture",ae._colorsTexture,Xe));const Nn=ue.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&X.update(ae,ue,xn),(Si||Qe.receiveShadow!==ae.receiveShadow)&&(Qe.receiveShadow=ae.receiveShadow,Nt.setValue(J,"receiveShadow",ae.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=UA()),Si){if(Nt.setValue(J,"toneMappingExposure",I.toneMappingExposure),Qe.needsLights&&Ha(un,Hi),Oe&&le.fog===!0&&Ie.refreshFogUniforms(un,Oe),Ie.refreshMaterialUniforms(un,le,xe,Re,T.state.transmissionRenderTarget[L.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const Ut=P;let qt=0;for(const yn of T.state.lightProbeGridArray)yn.texture!==null&&(Ut.textures[qt]=yn.texture,Ut.min[qt]=yn.boundingBox.min,Ut.max[qt]=yn.boundingBox.max,Ut.resolution[qt]=yn.resolution,Ut.intensity[qt]=yn.intensity,qt++);for(const yn in Ut)Ut[yn].length=qt;un.probesSH.value=Ut.textures,un.probesMin.value=Ut.min,un.probesMax.value=Ut.max,un.probesResolution.value=Ut.resolution,un.probesIntensity.value=Ut.intensity}Tc.upload(J,nn(Qe),un,Xe)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Tc.upload(J,nn(Qe),un,Xe),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Nt.setValue(J,"center",ae.center),Nt.setValue(J,"modelViewMatrix",ae.modelViewMatrix),Nt.setValue(J,"normalMatrix",ae.normalMatrix),Nt.setValue(J,"modelMatrix",ae.matrixWorld),le.uniformsGroups!==void 0){const Ut=le.uniformsGroups;for(let qt=0,yn=Ut.length;qt<yn;qt++){const Tr=Ut[qt];ze.update(Tr,xn),ze.bind(Tr,xn)}}return xn}function Ha(L,K){L.ambientLightColor.needsUpdate=K,L.sunLights.needsUpdate=K,L.sunLightShadows.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Ds(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,K,ue){const le=je.get(L);le.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),je.get(L.texture).__webglTexture=K,je.get(L.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ue,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){const ue=je.get(L);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,ue=0){z=L,se=K,O=ue;let le=null,ae=!1,Oe=!1;if(L){const ke=je.get(L);if(ke.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(J.FRAMEBUFFER,ke.__webglFramebuffer),B.copy(L.viewport),te.copy(L.scissor),Le=L.scissorTest,he.viewport(B),he.scissor(te),he.setScissorTest(Le),Y=-1;return}else if(ke.__webglFramebuffer===void 0)Xe.setupRenderTarget(L);else if(ke.__hasExternalTextures)Xe.rebindTextures(L,je.get(L.texture).__webglTexture,je.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ft=L.depthTexture;if(ke.__boundDepthTexture!==ft){if(ft!==null&&je.has(ft)&&(L.width!==ft.image.width||L.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(L)}}const Ge=L.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Oe=!0);const at=je.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(at[K])?le=at[K][ue]:le=at[K],ae=!0):L.samples>0&&Xe.useMultisampledRTT(L)===!1?le=je.get(L).__webglMultisampledFramebuffer:Array.isArray(at)?le=at[ue]:le=at,B.copy(L.viewport),te.copy(L.scissor),Le=L.scissorTest}else B.copy(we).multiplyScalar(xe).round(),te.copy(De).multiplyScalar(xe).round(),Le=gt;if(ue!==0&&(le=k),he.bindFramebuffer(J.FRAMEBUFFER,le)&&he.drawBuffers(L,le),he.viewport(B),he.scissor(te),he.setScissorTest(Le),ae){const ke=je.get(L.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,ue)}else if(Oe){const ke=K;for(let Ge=0;Ge<L.textures.length;Ge++){const at=je.get(L.textures[Ge]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ge,at.__webglTexture,ue,ke)}}else if(L!==null&&ue!==0){const ke=je.get(L.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ke.__webglTexture,ue)}Y=-1};function Ga(L){const K=je.get(L);return(K.__readFormat!==L.format||K.__readType!==L.type)&&(K.__readFormat=L.format,K.__readType=L.type,K.__formatReadable=rt.textureFormatReadable(L.format),K.__typeReadable=rt.textureTypeReadable(L.type)),K}this.readRenderTargetPixels=function(L,K,ue,le,ae,Oe,Je,ke=0){if(!(L&&L.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Je!==void 0&&(Ge=Ge[Je]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){const at=he.getBoundFramebuffer(J.READ_FRAMEBUFFER);he.bindFramebuffer(J.READ_FRAMEBUFFER,Ge);try{const ft=L.textures[ke],At=ft.format,nt=ft.type;L.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ke);const bt=Ga(ft);if(bt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-le&&ue>=0&&ue<=L.height-ae&&J.readPixels(K,ue,le,ae,Ne.convert(At),Ne.convert(nt),Oe)}finally{he.bindFramebuffer(J.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,K,ue,le,ae,Oe,Je,ke=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Je!==void 0&&(Ge=Ge[Je]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(K>=0&&K<=L.width-le&&ue>=0&&ue<=L.height-ae){const at=he.getBoundFramebuffer(J.READ_FRAMEBUFFER);he.bindFramebuffer(J.READ_FRAMEBUFFER,Ge);const ft=L.textures[ke],At=ft.format,nt=ft.type;L.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ke);const bt=Ga(ft);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Kt),J.bufferData(J.PIXEL_PACK_BUFFER,Oe.byteLength,J.STREAM_READ),J.readPixels(K,ue,le,ae,Ne.convert(At),Ne.convert(nt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(J.READ_FRAMEBUFFER,at);const Wt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await FS(J,Wt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Kt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Oe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Kt),J.deleteSync(Wt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,ue=0){const le=Math.pow(2,-ue),ae=Math.floor(L.image.width*le),Oe=Math.floor(L.image.height*le),Je=K!==null?K.x:0,ke=K!==null?K.y:0;Xe.setTexture2D(L,0),he.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,ue,0,0,Je,ke,ae,Oe),he.unbindTexture()},this.copyTextureToTexture=function(L,K,ue=null,le=null,ae=0,Oe=0){let Je,ke,Ge,at,ft,At,nt,bt,Kt;const Wt=L.isCompressedTexture?L.mipmaps[Oe]:L.image;if(ue!==null)Je=ue.max.x-ue.min.x,ke=ue.max.y-ue.min.y,Ge=ue.isBox3?ue.max.z-ue.min.z:1,at=ue.min.x,ft=ue.min.y,At=ue.isBox3?ue.min.z:0;else{const Nt=Math.pow(2,-ae);Je=Math.floor(L.width*Nt),ke=Math.floor(L.height*Nt),L.isDataArrayTexture?Ge=Wt.depth:L.isData3DTexture?Ge=Math.floor(Wt.depth*Nt):Ge=1,at=0,ft=0,At=0}le!==null?(nt=le.x,bt=le.y,Kt=le.z):(nt=0,bt=0,Kt=0);const Gt=Ne.convert(K.format),cn=Ne.convert(K.type);let Qe;K.isData3DTexture?(Xe.setTexture3D(K,0),Qe=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Xe.setTexture2DArray(K,0),Qe=J.TEXTURE_2D_ARRAY):(Xe.setTexture2D(K,0),Qe=J.TEXTURE_2D),he.activeTexture(J.TEXTURE0),he.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),he.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),he.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);const _n=he.getParameter(J.UNPACK_ROW_LENGTH),st=he.getParameter(J.UNPACK_IMAGE_HEIGHT),zi=he.getParameter(J.UNPACK_SKIP_PIXELS),xn=he.getParameter(J.UNPACK_SKIP_ROWS),wr=he.getParameter(J.UNPACK_SKIP_IMAGES);he.pixelStorei(J.UNPACK_ROW_LENGTH,Wt.width),he.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Wt.height),he.pixelStorei(J.UNPACK_SKIP_PIXELS,at),he.pixelStorei(J.UNPACK_SKIP_ROWS,ft),he.pixelStorei(J.UNPACK_SKIP_IMAGES,At);const Si=L.isDataArrayTexture||L.isData3DTexture,Hi=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){const Nt=je.get(L),un=je.get(K),Nn=je.get(Nt.__renderTarget),Ut=je.get(un.__renderTarget);he.bindFramebuffer(J.READ_FRAMEBUFFER,Nn.__webglFramebuffer),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let qt=0;qt<Ge;qt++)Si&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,je.get(L).__webglTexture,ae,At+qt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,je.get(K).__webglTexture,Oe,Kt+qt)),J.blitFramebuffer(at,ft,at+Je,ft+ke,nt,bt,nt+Je,bt+ke,J.DEPTH_BUFFER_BIT,J.NEAREST);he.bindFramebuffer(J.READ_FRAMEBUFFER,null),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ae!==0||L.isRenderTargetTexture||je.has(L)){const Nt=je.get(L),un=je.get(K);he.bindFramebuffer(J.READ_FRAMEBUFFER,$),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,ie);for(let Nn=0;Nn<Ge;Nn++)Si?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Nt.__webglTexture,ae,At+Nn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Nt.__webglTexture,ae),Hi?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,un.__webglTexture,Oe,Kt+Nn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,un.__webglTexture,Oe),ae!==0?J.blitFramebuffer(at,ft,at+Je,ft+ke,nt,bt,nt+Je,bt+ke,J.COLOR_BUFFER_BIT,J.NEAREST):Hi?J.copyTexSubImage3D(Qe,Oe,nt,bt,Kt+Nn,at,ft,Je,ke):J.copyTexSubImage2D(Qe,Oe,nt,bt,at,ft,Je,ke);he.bindFramebuffer(J.READ_FRAMEBUFFER,null),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Hi?L.isDataTexture||L.isData3DTexture?J.texSubImage3D(Qe,Oe,nt,bt,Kt,Je,ke,Ge,Gt,cn,Wt.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(Qe,Oe,nt,bt,Kt,Wt.width,Wt.height,Ge,Gt,Wt.data):J.texSubImage3D(Qe,Oe,nt,bt,Kt,Je,ke,Ge,Gt,cn,Wt):L.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Oe,nt,bt,Je,ke,Gt,cn,Wt.data):L.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Oe,nt,bt,Wt.width,Wt.height,Gt,Wt.data):J.texSubImage2D(J.TEXTURE_2D,Oe,nt,bt,Je,ke,Gt,cn,Wt);he.pixelStorei(J.UNPACK_ROW_LENGTH,_n),he.pixelStorei(J.UNPACK_IMAGE_HEIGHT,st),he.pixelStorei(J.UNPACK_SKIP_PIXELS,zi),he.pixelStorei(J.UNPACK_SKIP_ROWS,xn),he.pixelStorei(J.UNPACK_SKIP_IMAGES,wr),Oe===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&J.generateMipmap(Qe),he.unbindTexture()},this.initRenderTarget=function(L){je.get(L).__webglFramebuffer===void 0&&Xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xe.setTextureCube(L,0):L.isData3DTexture?Xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xe.setTexture2DArray(L,0):Xe.setTexture2D(L,0),he.unbindTexture()},this.resetState=function(){se=0,O=0,z=null,he.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class OA extends Yv{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Bn;e.deleteAttribute("uv");const t=new sn({side:Xn}),i=new sn,o=new dh(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new lt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const c=new SM(e,i,6),f=new Pn;f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),f.updateMatrix(),c.setMatrixAt(0,f.matrix),f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),f.updateMatrix(),c.setMatrixAt(1,f.matrix),f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),f.updateMatrix(),c.setMatrixAt(2,f.matrix),f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),f.updateMatrix(),c.setMatrixAt(3,f.matrix),f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),f.updateMatrix(),c.setMatrixAt(4,f.matrix),f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),f.updateMatrix(),c.setMatrixAt(5,f.matrix),this.add(c);const d=new lt(e,_o(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const h=new lt(e,_o(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const m=new lt(e,_o(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const g=new lt(e,_o(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const _=new lt(e,_o(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);const v=new lt(e,_o(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _o(s){return new CM({color:0,emissive:16777215,emissiveIntensity:s})}const rv=["#ff4f7a","#ffd23f","#4fc3ff","#7cff6b","#ff9a3f","#c27bff","#ffffff"];function La(s,e,t,i,o,a){const c=Math.min(a??o/2,i/2,o/2);s.beginPath(),s.moveTo(e+c,t),s.arcTo(e+i,t,e+i,t+o,c),s.arcTo(e+i,t+o,e,t+o,c),s.arcTo(e,t+o,e,t,c),s.arcTo(e,t,e+i,t,c),s.closePath()}function sv(s){if(!s||s.mode!=="aim"||s.pts.length<2)return null;const e=s.pts[s.pts.length-1],t=e.x-s.sx,i=e.y-s.sy,o=Math.hypot(t,i);if(i>-12||o<16)return null;const a=s.pts[Math.floor(s.pts.length/2)],c=Math.atan2(a.x-s.sx,-(a.y-s.sy)||1),f=Math.atan2(e.x-a.x,-(e.y-a.y)||1),d=s.pts.length>4?Yt((f-c)*.9,-1,1):0;return{ang:Yt(Math.atan2(t,-i)*.22,-.15,.15),pow:Yt(o/230,.18,1),spin:d}}function kA(s,e){if(s.mode!=="aim")return null;const t=s.pts,i=t[t.length-1];let o=t.length-1;for(;o>0&&i.t-t[o-1].t<150;)o--;const a=t[Math.max(0,Math.min(o,t.length-2))],c=i.x-a.x,f=i.y-a.y,d=Math.max(16,i.t-a.t)/1e3,h=i.x-s.sx,m=i.y-s.sy,g=Math.hypot(h,m);if(m>-28||g<34)return null;const _=Math.hypot(c,f)/d,v=Yt(4.6+_*.0044+Math.min(g,300)*.0042,4.6,11.4),E=Yt(Math.atan2(h,-m)*.22,-.15,.15),w=t[Math.floor(t.length/2)],y=Math.atan2(w.x-s.sx,-(w.y-s.sy)||1),S=Math.atan2(i.x-w.x,-(i.y-w.y)||1),A=t.length>5?Yt((S-y)*.9,-1,1):0;return{x:Yt(e,-.4,.4),ang:E,power:v,spin:A}}function BA(s,e){const t=Math.max(0,s.ballFrames.length-1),i=Yt(e/s.dt,0,t),o=Math.floor(i),a=Math.min(t,o+1),c=i-o,f=s.ballFrames[o],d=s.ballFrames[a],h={x:f.x+(d.x-f.x)*c,z:f.z+(d.z-f.z)*c,rot:f.rot+(d.rot-f.rot)*c,gut:f.gut||d.gut,gone:c>.5?d.gone:f.gone},m=s.pinFrames[o],g=s.pinFrames[a],_=m.map((v,E)=>{const w=g[E]??v,y=v.y??0,S=w.y??0,A=v.yaw??0,D=w.yaw??0;return{i:v.i,x:v.x+(w.x-v.x)*c,z:v.z+(w.z-v.z)*c,y:y+(S-y)*c,yaw:A+(D-A)*c,st:c>.5?w.st:v.st,tilt:v.tilt+(w.tilt-v.tilt)*c,fx:v.fx+(w.fx-v.fx)*c,fz:v.fz+(w.fz-v.fz)*c,out:v.out||w.out,wob:v.wob+(w.wob-v.wob)*c}});return{ball:h,pins:_}}function zA(s){const i=document.createElement("canvas");i.width=1024,i.height=2048;const o=i.getContext("2d"),a=document.createElement("canvas");a.width=1024,a.height=2048;const c=a.getContext("2d"),f=-3.5,d=Kr,h=P=>(d-P)/(d-f)*2048,m=39,g=1024/m;for(let P=0;P<m;P++){const N=Math.sin(P*12.9898)*43758.5453,T=N-Math.floor(N),M=27+(T-.5)*5,b=66+(T-.5)*14,U=31+(T-.5)*12;o.fillStyle=`hsl(${M}, ${b}%, ${U}%)`,o.fillRect(P*g,0,g+.6,2048),o.fillStyle=`hsla(${M-3}, ${b+6}%, ${U-12}%, 0.28)`;for(let V=0;V<4;V++){const k=P*g+(V+T)/4*g;o.fillRect(k,0,1.4,2048)}const I=3;for(let V=0;V<I;V++){const k=(T*731+V*517)%2048;o.fillStyle="rgba(40,18,4,0.45)",o.fillRect(P*g,k,g,2.4);const $=V%2===0?4:-4;o.fillStyle=`hsla(${M}, ${b}%, ${U+$}%, 0.16)`,o.fillRect(P*g,k,g,360)}o.fillStyle="rgba(38,16,4,0.34)",o.fillRect(P*g,0,1.4,2048);const H=Math.round(34+T*22);c.fillStyle=`rgb(${H},${H},${H})`,c.fillRect(P*g,0,g+.6,2048)}const _=o.createLinearGradient(0,h(0),0,2048);_.addColorStop(0,"rgba(40,16,4,0)"),_.addColorStop(1,"rgba(25,10,2,0.35)"),o.fillStyle=_,o.fillRect(0,h(0),1024,2048-h(0));const v=h(Rc),E=c.createLinearGradient(0,v+120,0,v-220);E.addColorStop(0,"rgba(40,40,40,0)"),E.addColorStop(1,"rgba(135,135,135,0.85)"),c.fillStyle=E,c.fillRect(0,0,1024,v+120);const w=o.createLinearGradient(0,0,1024,0);w.addColorStop(0,"rgba(255,215,150,0)"),w.addColorStop(.5,"rgba(255,235,190,0.16)"),w.addColorStop(1,"rgba(255,215,150,0)"),o.fillStyle=w,o.fillRect(0,0,1024,h(0));const y=h(Wn-.45);o.fillStyle="rgba(255,232,190,0.16)",o.fillRect(0,0,1024,y),o.fillStyle="#331608";for(let P=-3;P<=3;P++){const N=512+P*.135/(xi*2)*1024,T=h(-.6);o.beginPath(),o.arc(N,T,P===0?11:7.5,0,Math.PI*2),o.fill()}for(let P=-3;P<=3;P++){const N=512+P*.13/(xi*2)*1024,T=4.2+Math.abs(P)*.34,M=h(T+.54),b=h(T);o.fillStyle=P===0?"#ffd23f":"#ff2e4c",o.beginPath(),o.moveTo(N,M),o.lineTo(N+22,b),o.lineTo(N,b-16),o.lineTo(N-22,b),o.closePath(),o.fill(),o.strokeStyle="#fff4d4",o.lineWidth=3,o.stroke()}o.fillStyle="rgba(70,32,8,0.65)";for(const P of Mo){const N=512+P.x/(xi*2)*1024,T=h(P.z);o.beginPath(),o.ellipse(N,T,22,11,0,0,Math.PI*2),o.fill()}const S=h(0);o.fillStyle="#1a0406",o.fillRect(0,S-8,1024,16),o.fillStyle="#ff2b3a",o.fillRect(0,S-5,1024,10);const A=new Er(i);A.colorSpace=mn,A.anisotropy=s;const D=new Er(a);return D.anisotropy=s,{map:A,roughnessMap:D}}function HA(s){const i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d"),a=o.createLinearGradient(0,0,0,512);a.addColorStop(0,"#fdfbf6"),a.addColorStop(.75,"#f5efe3"),a.addColorStop(1,"#dfd3be"),o.fillStyle=a,o.fillRect(0,0,512,512);const c=(d,h,m)=>{const g=(1-h)*512,_=(h-d)*512;o.fillStyle=m,o.fillRect(0,g,512,_)};c(.665,.715,"#d81928"),c(.722,.73,"#ffb627"),c(.738,.788,"#d81928"),c(0,.032,"#4a3320");const f=new Er(i);return f.colorSpace=mn,f.anisotropy=s,f}function GA(s){const i=document.createElement("canvas");i.width=1024,i.height=512;const o=i.getContext("2d");o.fillStyle="#060609",o.fillRect(0,0,1024,512);const a=o.createRadialGradient(1024*.36,512*.5,20,1024*.36,512*.5,1024*.42);a.addColorStop(0,"rgba(255,140,20,0.45)"),a.addColorStop(.55,"rgba(180,45,8,0.18)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,1024,512);const c=(h,m,g,_,v,E,w)=>{const y=o.createLinearGradient(h,m,h+g,m);y.addColorStop(0,E),y.addColorStop(.55,w),y.addColorStop(1,"rgba(255,90,0,0)"),o.fillStyle=y,o.beginPath(),o.moveTo(h,m-_),o.bezierCurveTo(h+g*.3,m-_*1.1+v,h+g*.72,m-_*.25-v,h+g,m+v*.2),o.bezierCurveTo(h+g*.68,m+_*.35-v,h+g*.28,m+_*1.15+v,h,m+_),o.closePath(),o.fill()};for(let h=0;h<14;h++){const m=h/14*Math.PI*2,g=512*.5+Math.sin(m)*(512*.34),_=h*79%1024-60,v=290+h%4*95,E=20+h%3*10,w=(h%2===0?1:-1)*(32+h%3*16);c(_,g,v,E,w,"#ff4a0e","#ff9e14"),c(_+18,g,v*.78,E*.56,w*.85,"#ffae24","#fff49e")}const f=(h,m,g)=>{o.fillStyle="rgba(255,215,140,0.35)",o.beginPath(),o.arc(h,m,g+4,0,Math.PI*2),o.fill(),o.fillStyle="#020203",o.beginPath(),o.arc(h,m,g,0,Math.PI*2),o.fill()};f(1024*.56,512*.3,17),f(1024*.61,512*.31,17),f(1024*.585,512*.44,21);const d=new Er(i);return d.colorSpace=mn,d.anisotropy=s,d}function VA(s){const i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d");o.fillStyle="#160c08",o.fillRect(0,0,512,512);const a=12,c=6,f=512/a,d=512/c;for(let g=0;g<a;g++){const _=g%2*(d*.5);for(let v=-1;v<=c;v++){const E=Math.sin(g*41.3+v*19.7)*43758.54,w=E-Math.floor(E),y=Math.round(13+w*11),S=Math.round(32+w*16);o.fillStyle=`hsl(18, ${S}%, ${y}%)`,o.fillRect(v*d+_+3,g*f+3,d-6,f-6)}}const h=o.createLinearGradient(0,512*.72,0,512);h.addColorStop(0,"#1c0e07"),h.addColorStop(1,"#0d0603"),o.fillStyle=h,o.fillRect(0,512*.72,512,512*.28);const m=new Er(i);return m.colorSpace=mn,m.wrapS=ws,m.wrapT=ws,m.repeat.set(3,1.4),m.anisotropy=s,m}function WA(s,e,t){const i=document.createElement("canvas");i.width=1024,i.height=192;const o=i.getContext("2d");o.fillStyle="#160805",o.fillRect(0,0,i.width,i.height),o.strokeStyle=e,o.lineWidth=8,o.shadowColor=t,o.shadowBlur=24,La(o,18,18,i.width-36,i.height-36,28),o.stroke(),o.font='900 84px ui-rounded, "SF Pro Rounded", system-ui, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle=e,o.shadowBlur=32,o.fillText(s,i.width/2,i.height/2+4),o.shadowBlur=8,o.fillStyle="#fff7df",o.fillText(s,i.width/2,i.height/2+2);const a=new Er(i);return a.colorSpace=mn,a}function XA(s){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),s==="heart"?(t.strokeStyle="#ff4aa8",t.shadowColor="#ff2b8f",t.shadowBlur=24,t.lineWidth=12,t.beginPath(),t.moveTo(128,200),t.bezierCurveTo(30,130,36,52,96,62),t.bezierCurveTo(116,65,128,86,128,92),t.bezierCurveTo(128,86,140,65,160,62),t.bezierCurveTo(220,52,226,130,128,200),t.stroke()):(t.strokeStyle="#ffc43d",t.shadowColor="#ff9618",t.shadowBlur=24,t.lineWidth=11,La(t,68,84,96,118,16),t.stroke(),t.beginPath(),t.arc(164,142,30,-Math.PI/2,Math.PI/2),t.stroke(),t.beginPath(),t.arc(92,72,22,Math.PI,0),t.arc(124,66,24,Math.PI,0),t.arc(150,74,18,Math.PI,0),t.stroke());const i=new Er(e);return i.colorSpace=mn,i}function qA(){const e=[[0,0],[.044,0],[.056,.03],[.072,.09],[.088,.17],[.094,.25],[.092,.34],[.082,.43],[.064,.51],[.046,.57],[.038,.62],[.039,.665],[.046,.705],[.055,.745],[.057,.79],[.048,.828],[.03,.85],[0,.86]].map(([t,i])=>new xt(t,i));return new Uh(e,28)}function YA(){const s=document.createElement("canvas");s.width=512,s.height=64;const e=s.getContext("2d"),t=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],i=32;for(let a=0;a<s.width;a+=i)e.fillStyle=t[a/i%t.length],e.fillRect(a,0,i,s.height);const o=new Er(s);return o.colorSpace=mn,o.wrapS=ws,o.wrapT=ws,o.repeat.set(6,1),o}function $A(s,e){const t=new Qn,i=new Pa({color:s,roughness:.48,metalness:.02,clearcoat:.18}),o=new sn({color:e,roughness:.55}),a=new sn({color:"#151114",roughness:.1,metalness:.2}),c=new sn({color:"#fffdf9",roughness:.7}),f=new lt(new ai(.145,16,14),i);f.scale.set(.95,1.12,.92),f.position.set(0,.155,0),f.castShadow=!0,t.add(f);const d=new lt(new ai(.055,10,10),c);d.position.set(0,.11,-.135),t.add(d);for(const E of[-1,1]){const w=new lt(new ai(.048,10,10),c);w.scale.set(.9,.65,1.35),w.position.set(E*.072,.03,.08),t.add(w)}const h=new lt(new ai(.118,16,14),i);h.position.set(0,.34,.02),h.castShadow=!0,t.add(h);for(const E of[-1,1]){const w=new lt(new ai(.017,8,8),a);w.position.set(E*.044,.355,.125),t.add(w)}const m=new lt(new ai(.016,8,8),o);m.scale.set(1.2,.85,.9),m.position.set(0,.325,.136),t.add(m);const g=E=>{const w=new Qn;w.position.set(E*.052,.43,.01);const y=new lt(new bo(.029,.155,6,10),i);y.position.set(0,.095,0),y.castShadow=!0,w.add(y);const S=new lt(new bo(.016,.115,4,8),o);return S.position.set(0,.095,.017),w.add(S),w.rotation.z=-E*.16,w.rotation.x=.06,t.add(w),w},_=g(-1),v=g(1);return{group:t,earL:_,earR:v}}function jA(s,e){const t=new Qn,i=new Pa({color:s,roughness:.35,clearcoat:.4}),o=new sn({color:e,roughness:.45});for(const a of[-1,1]){const c=new lt(new bo(.018,.11,5,8),i);c.position.set(a*.028,.885,0),c.rotation.z=-a*.22,t.add(c);const f=new lt(new bo(.01,.08,4,6),o);f.position.set(a*.028,.885,.012),f.rotation.z=-a*.22,t.add(f)}return t}class KA{constructor(e,t){$e(this,"webglCanvas");$e(this,"hudCanvas");$e(this,"hudCtx");$e(this,"renderer");$e(this,"scene");$e(this,"camera");$e(this,"pmrem");$e(this,"W",390);$e(this,"H",844);$e(this,"DPR",1);$e(this,"t",0);$e(this,"shake",0);$e(this,"emberTimer",0);$e(this,"baseCamPos",new oe(0,1.95,2.85));$e(this,"baseLook",new oe(0,-1.7,-9.4));$e(this,"curCamPos",new oe(0,1.95,2.85));$e(this,"curLook",new oe(0,-1.7,-9.4));$e(this,"ballMesh");$e(this,"ballGlowRing");$e(this,"ballGlowMat");$e(this,"pinMeshes",[]);$e(this,"pinEars",[]);$e(this,"railLedMats",[]);$e(this,"aimMarkers",[]);$e(this,"sweeperGroup");$e(this,"sparkGroup");$e(this,"sparks",[]);$e(this,"sparkGeo");$e(this,"kidsGroup");$e(this,"bunnies",[]);$e(this,"balloons",[]);$e(this,"bumperMeshes",[]);$e(this,"bunnyCelebrateTimer",0);$e(this,"screenCanvas");$e(this,"screenCtx");$e(this,"screenTex");$e(this,"lastScreenKey","");$e(this,"boImg");$e(this,"vanessaImg");$e(this,"confetti",[]);$e(this,"raycaster",new kM);$e(this,"floorPlane",new gr(new oe(0,1,0),0));$e(this,"tmpAxis",new oe);$e(this,"tmpQuatTilt",new Qr);$e(this,"tmpQuatYaw",new Qr);$e(this,"tmpUp",new oe(0,1,0));this.webglCanvas=e,this.hudCanvas=t;const i=t.getContext("2d");if(!i)throw new Error("HUD 2D context unavailable");this.hudCtx=i,this.boImg=new Image,this.boImg.src="./assets/bo.jpg",this.vanessaImg=new Image,this.vanessaImg.src="./assets/vanessa.jpg",this.renderer=new FA({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=xh,this.renderer.toneMappingExposure=.94,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ev,this.renderer.outputColorSpace=mn;const o=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.scene=new Yv,this.scene.background=new Tt("#0e0603"),this.scene.fog=new Lh("#120703",12,26),this.pmrem=new Oa(this.renderer);const a=this.pmrem.fromScene(new OA,.04).texture;this.scene.environment=a,this.scene.environmentIntensity=.45,this.camera=new li(42,9/16,.1,60),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseLook);const c=new NM("#ffcf99","#1d0c05",.36);this.scene.add(c);const f=new FM("#ffe7c2",.95);f.position.set(1.5,5.2,2.5),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.camera.near=.5,f.shadow.camera.far=22,f.shadow.camera.left=-2.2,f.shadow.camera.right=2.2,f.shadow.camera.top=14,f.shadow.camera.bottom=-4,f.shadow.bias=-5e-4,this.scene.add(f);const d=new Ig("#ffe7bc",26,14,Math.PI*.27,.52,1.35);d.position.set(0,3.4,-10.4),d.target.position.set(0,0,-Wn-.3),d.castShadow=!0,d.shadow.mapSize.set(512,512),this.scene.add(d),this.scene.add(d.target);const h=new Ig("#ffd9a0",8,7,Math.PI*.32,.65,1.3);h.position.set(0,2.5,1.4),h.target.position.set(0,0,-.5),this.scene.add(h),this.scene.add(h.target);const m=new dh("#ff3fa0",6.5,12,1.6);m.position.set(-2.2,2,-5.8),this.scene.add(m);const g=new dh("#ffb627",7.2,12,1.6);g.position.set(2.2,2,-6.8),this.scene.add(g);const _=Kr- -3.5,{map:v,roughnessMap:E}=zA(o),w=new Zi(xi*2,_),y=new sn({map:v,roughnessMap:E,roughness:.72,metalness:.08}),S=new lt(w,y);S.rotation.x=-Math.PI/2,S.position.set(0,0,-4.375),S.receiveShadow=!0,this.scene.add(S);const A=_+.3,D=new ys(.085,.085,A,16,1,!0,0,Math.PI),P=new sn({color:"#1b1412",roughness:.38,metalness:.65,side:Ui});for(const Ve of[-1,1]){const ct=new lt(D,P);ct.rotation.z=Math.PI/2,ct.rotation.y=Math.PI/2,ct.position.set(Ve*(xi+.082),-.012,-4.375),this.scene.add(ct);const tt=new Bn(.14,.075,A),Lt=new sn({color:"#2a160c",roughness:.3,metalness:.3}),wt=new lt(tt,Lt);wt.position.set(Ve*(vi+.085),.012,-4.375),wt.receiveShadow=!0,this.scene.add(wt);const yt=new sn({color:"#3aa0ff",emissive:"#3aa0ff",emissiveIntensity:1.5,roughness:.2});this.railLedMats.push(yt);const Ht=new lt(new Bn(.024,.018,A),yt);Ht.position.set(Ve*(vi+.03),.056,-4.375),this.scene.add(Ht)}const N=new sn({map:v,roughnessMap:E,color:"#573722",roughness:.52,metalness:.14}),T=VA(o),M=new sn({map:T,roughness:.88,metalness:.05});for(const Ve of[-1,1]){const ct=new lt(new Zi(1.5,_+1),N);ct.rotation.x=-Math.PI/2,ct.position.set(Ve*(vi+.92),-.02,-4.375),this.scene.add(ct);const tt=new lt(new Bn(.14,.09,_+1),new sn({color:"#1c0e08",roughness:.35,metalness:.45}));tt.position.set(Ve*(vi+1.68),.02,-4.375),this.scene.add(tt);const Lt=new lt(new Bn(.3,6.2,_+6),M);Lt.position.set(Ve*2.85,2.8,-5.5),this.scene.add(Lt);const wt=XA(Ve<0?"heart":"beer"),yt=new lt(new Zi(1.05,1.05),new Ii({map:wt,transparent:!0}));yt.rotation.y=Ve<0?Math.PI/2:-Math.PI/2,yt.position.set(Ve*2.66,1.65,-6.5),this.scene.add(yt);const Ht=new lt(new Bn(.08,.32,.18),new Ii({color:Ve<0?"#ff6fb8":"#ffc54d"}));Ht.position.set(Ve*2.66,1.9,-2.5),this.scene.add(Ht)}const b=new sn({color:"#120c09",roughness:.8}),U=new sn({color:"#2b1c12",metalness:.72,roughness:.32}),I=new Ii({color:"#ffdf99"});for(const Ve of[-2.4,-5.4,-8.4])for(const ct of[-1,1]){const tt=new Qn;tt.position.set(ct*1.68,2.55,Ve);const Lt=new lt(new ys(.012,.012,.9,6),b);Lt.position.y=.55,tt.add(Lt);const wt=new lt(new Dh(.18,.18,16,1,!0),U);wt.position.y=.06,tt.add(wt);const yt=new lt(new ai(.06,10,10),I);yt.position.y=-.01,tt.add(yt),this.scene.add(tt)}const H=new lt(new Zi(8,_+6),new sn({color:"#120804",roughness:1}));H.rotation.x=Math.PI/2,H.position.set(0,3.2,-5.5),this.scene.add(H);const V=new lt(new Bn(4.4,.2,2.4),new sn({color:"#0b0604",roughness:.9}));V.position.set(0,-.35,-13.25),this.scene.add(V);const k=new lt(new Bn(6.4,5.2,.4),M);k.position.set(0,2,-14.1),this.scene.add(k);const $=new Qn;$.position.set(0,0,-12.15);const ie=new lt(new Bn(2.08,1.44,.65),new sn({color:"#1c1310",roughness:.36,metalness:.62}));ie.position.set(0,1.74,0),$.add(ie);for(const Ve of[-1,1]){const ct=new lt(new Bn(.18,2.5,.55),new sn({color:"#22120b",roughness:.4,metalness:.5}));ct.position.set(Ve*1.02,1.25,.05),$.add(ct)}const se=WA("SKIDESPRÆLLER","#ffb627","#ff4a1a"),O=new lt(new Zi(1.94,.34),new Ii({map:se}));O.position.set(0,2.22,.335),$.add(O),this.screenCanvas=document.createElement("canvas"),this.screenCanvas.width=512,this.screenCanvas.height=256,this.screenCtx=this.screenCanvas.getContext("2d"),this.screenTex=new Er(this.screenCanvas),this.screenTex.colorSpace=mn;const z=new lt(new Zi(1.82,.86),new Ii({map:this.screenTex}));z.position.set(0,1.56,.335),$.add(z),this.scene.add($),this.sweeperGroup=new Qn;const Y=new lt(new ys(.055,.055,xi*2+.08,16),new sn({color:"#b6bec7",metalness:.85,roughness:.22}));Y.rotation.z=Math.PI/2,this.sweeperGroup.add(Y);const W=new lt(new Bn(xi*2+.08,.26,.08),new sn({color:"#2b3036",metalness:.65,roughness:.35}));W.position.set(0,.14,0),this.sweeperGroup.add(W),this.sweeperGroup.position.set(0,.55,-12.95),this.sweeperGroup.visible=!1,this.scene.add(this.sweeperGroup);const B=qA(),te=HA(o),Le=new Pa({map:te,roughness:.16,metalness:.04,clearcoat:1,clearcoatRoughness:.08}),re=[["#fff7fc","#ff8fcf"],["#fff2d6","#ff9bb5"],["#e6f6ff","#ff8fc6"],["#f3e8ff","#ff8fcf"]];for(let Ve=0;Ve<10;Ve++){const ct=new lt(B,Le);ct.castShadow=!0,ct.receiveShadow=!0;const tt=Mo[Ve];ct.position.set(tt.x,0,-tt.z);const[Lt,wt]=re[Ve%re.length],yt=jA(Lt,wt);yt.visible=!1,ct.add(yt),this.pinEars.push(yt),this.scene.add(ct),this.pinMeshes.push(ct)}this.kidsGroup=new Qn,this.kidsGroup.visible=!1,this.scene.add(this.kidsGroup),[{x:-1.1099999999999999,z:-2.2,coat:"#fff9fc",inner:"#ff85c8",rotY:.72},{x:vi+.28,z:-2.5,coat:"#ffe8f3",inner:"#ff66b2",rotY:-.78},{x:-1.1099999999999999,z:-5.8,coat:"#e6f5ff",inner:"#ff8ec6",rotY:.65},{x:vi+.28,z:-6.1,coat:"#fff5d2",inner:"#ff90b8",rotY:-.68},{x:-1.0899999999999999,z:-9.4,coat:"#f2e5ff",inner:"#ff85c8",rotY:.52},{x:vi+.26,z:-9.6,coat:"#fff7ee",inner:"#ff7bc0",rotY:-.52}].forEach((Ve,ct)=>{const tt=$A(Ve.coat,Ve.inner);tt.group.position.set(Ve.x,.04,Ve.z),tt.group.rotation.y=Ve.rotY,this.kidsGroup.add(tt.group),this.bunnies.push({...tt,baseY:.04,phase:ct*1.15})});const Ee=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"],Re=new Qn;Re.position.set(0,.02,-10.85),Ee.forEach((Ve,ct)=>{const tt=1.04-ct*.068,Lt=new lt(new Oh(tt,.036,10,48,Math.PI),new sn({color:Ve,emissive:Ve,emissiveIntensity:.65,roughness:.25}));Re.add(Lt)}),this.kidsGroup.add(Re);const xe=["#ff4f8a","#ffd43b","#4fc3ff","#7cff6b","#c27bff","#ff963f","#ff68b4","#5ef2d6"],q=new Zv({color:"#fff5dd",transparent:!0,opacity:.65});for(let Ve=0;Ve<8;Ve++){const ct=Ve%2===0?-1:1,tt=-1.7-Math.floor(Ve/2)*2.55,Lt=ct*(vi+.56),wt=1.38+Ve%3*.16,yt=new Qn;yt.position.set(Lt,wt,tt);const Ht=new lt(new ai(.16,18,16),new Pa({color:xe[Ve],roughness:.12,clearcoat:1,clearcoatRoughness:.05}));Ht.scale.set(.92,1.12,.92),yt.add(Ht);const on=new qn().setFromPoints([new oe(0,-.17,0),new oe(0,-wt+.05,0)]);yt.add(new EM(on,q)),this.kidsGroup.add(yt),this.balloons.push({group:yt,baseY:wt,phase:Ve*.85})}const j=YA(),we=Wn+.35;for(const Ve of[-1,1]){const ct=new sn({map:j,emissive:"#ffffff",emissiveIntensity:.08,roughness:.25,metalness:.12}),tt=new lt(new ys(.068,.068,we,14),ct);tt.rotation.x=Math.PI/2,tt.position.set(Ve*(xi+.03),-.16,-5.5249999999999995),this.scene.add(tt),this.bumperMeshes.push({mesh:tt,mat:ct,flash:0})}const De=new ai(Di,36,28),gt=GA(o),mt=new Pa({map:gt,roughness:.09,metalness:.22,clearcoat:1,clearcoatRoughness:.04});this.ballMesh=new lt(De,mt),this.ballMesh.castShadow=!0,this.ballMesh.receiveShadow=!0,this.ballMesh.position.set(0,Di,0),this.scene.add(this.ballMesh),this.ballGlowMat=new Ii({color:"#3aa0ff",transparent:!0,opacity:.65,side:Ui}),this.ballGlowRing=new lt(new Fh(Di*.95,Di*1.45,32),this.ballGlowMat),this.ballGlowRing.rotation.x=-Math.PI/2,this.ballGlowRing.position.set(0,.006,0),this.scene.add(this.ballGlowRing);const zt=new ai(.028,10,10);for(let Ve=0;Ve<20;Ve++){const ct=new lt(zt,new Ii({color:"#ffe9b8",transparent:!0,opacity:.65}));ct.visible=!1,this.scene.add(ct),this.aimMarkers.push(ct)}this.sparkGroup=new Qn,this.sparkGeo=new ai(.022,6,6),this.scene.add(this.sparkGroup),this.resize(window.innerWidth,window.innerHeight)}get width(){return this.W}get height(){return this.H}resize(e,t){const i=Math.max(2,Math.round(e)),o=Math.max(2,Math.round(t));this.DPR=Math.min(window.devicePixelRatio||1,2),this.W=i,this.H=o,this.renderer.setPixelRatio(this.DPR),this.renderer.setSize(i,o,!1),this.webglCanvas.style.width=`${i}px`,this.webglCanvas.style.height=`${o}px`,this.hudCanvas.width=Math.round(i*this.DPR),this.hudCanvas.height=Math.round(o*this.DPR),this.hudCanvas.style.width=`${i}px`,this.hudCanvas.style.height=`${o}px`;const a=i/o;this.camera.aspect=a,a<.72?(this.camera.fov=48,this.baseCamPos.set(0,2.08,3.22),this.baseLook.set(0,-1.35,-9.5)):a<1.05?(this.camera.fov=45,this.baseCamPos.set(0,2.02,3.12),this.baseLook.set(0,-1.28,-9.5)):(this.camera.fov=42,this.baseCamPos.set(0,1.96,3.15),this.baseLook.set(0,-1.15,-9.5)),this.camera.updateProjectionMatrix()}laneXFromScreen(e){const t=e/this.W*2-1,i=-.72;this.raycaster.setFromCamera(new xt(t,i),this.camera);const o=new oe;return this.raycaster.ray.intersectPlane(this.floorPlane,o)?o.x:t*.58}isInPositionZone(e){return e>this.H*.74}triggerThrowLean(){this.shake=Math.max(this.shake,.1)}addShake(e){this.shake=Math.min(1,Math.max(this.shake,e))}spawnImpact(e,t,i=.7){const o=Math.round(5+i*9);for(let a=0;a<o;a++){const c=Math.random()*Math.PI*2,f=.6+Math.random()*2.1*i,d=a%2===0?"#ffd85c":"#ff8c3a",h=new lt(this.sparkGeo,new Ii({color:d,transparent:!0,opacity:1}));h.position.set(e,.18+Math.random()*.28,-t),this.sparkGroup.add(h),this.sparks.push({mesh:h,vx:Math.cos(c)*f,vy:1.2+Math.random()*2.6*i,vz:Math.sin(c)*f,life:.35+Math.random()*.35,t:0})}}spawnStrikeBurst(e=0,t=Wn+.3){this.spawnImpact(e,t,1.45),this.spawnConfetti(140,!1)}spawnRainbowBoing(e,t){const i=["#ff4b6e","#ff9c2a","#ffe033","#4ce88a","#44b8ff","#b66bff"];for(let o=0;o<16;o++){const a=Math.random()*Math.PI*2,c=.7+Math.random()*1.9,f=new lt(this.sparkGeo,new Ii({color:i[o%i.length],transparent:!0,opacity:1}));f.position.set(e,.14,-t),this.sparkGroup.add(f),this.sparks.push({mesh:f,vx:Math.cos(a)*c,vy:1.4+Math.random()*2.2,vz:Math.sin(a)*c,life:.45+Math.random()*.3,t:0})}}triggerBumperFlash(e){const t=e<0?this.bumperMeshes[0]:this.bumperMeshes[1];t&&(t.flash=1),this.addShake(.16)}triggerBunnyJump(e=1.6){this.bunnyCelebrateTimer=Math.max(this.bunnyCelebrateTimer,e)}spawnConfetti(e,t){for(let i=0;i<e;i++)this.confetti.push({x:t?Math.random()*this.W:this.W/2+(Math.random()-.5)*90,y:t?-20-Math.random()*this.H*.5:this.H*.36,vx:t?(Math.random()-.5)*60:(Math.random()-.5)*680,vy:t?80+Math.random()*85:-220-Math.random()*480,r:Math.random()*6,vr:(Math.random()-.5)*12,w:6+Math.random()*6,h:4+Math.random()*5,c:rv[Math.random()*rv.length|0],life:2.8+Math.random()*2})}resetCamera(){this.curCamPos.copy(this.baseCamPos),this.curLook.copy(this.baseLook)}updateJumboScreen(e){var c;const t=[e.mode,e.activePlayerName,e.activePlayerAvatar,e.activePlayerColor,e.activeFrame,e.activeRoll,e.kidsMode?"k":"n",((c=e.banner)==null?void 0:c.title)||""].join("|");if(t===this.lastScreenKey)return;this.lastScreenKey=t;const i=this.screenCtx,o=512,a=256;if(i.fillStyle=e.kidsMode?"#261233":"#160a05",i.fillRect(0,0,o,a),e.kidsMode){const f=i.createLinearGradient(0,0,o,a);f.addColorStop(0,"#ff4b6e"),f.addColorStop(.33,"#ffe033"),f.addColorStop(.66,"#4ce88a"),f.addColorStop(1,"#44b8ff"),i.strokeStyle=f}else i.strokeStyle=e.activePlayerColor;if(i.lineWidth=10,La(i,8,8,o-16,a-16,22),i.stroke(),e.banner&&e.banner.title&&e.mode!=="menu")i.textAlign="center",i.textBaseline="middle",i.font="900 72px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.banner.title.replace(/[\u{1F300}-\u{1FAFF}]/gu,"").trim()||e.banner.title,o/2,a*.44),e.banner.subtitle&&(i.font="800 28px ui-rounded, system-ui, sans-serif",i.fillStyle="#fff4dc",i.fillText(e.banner.subtitle,o/2,a*.72));else{const f=Na[e.activePlayerAvatar]??Na.bo,d=e.activePlayerAvatar==="bo"?this.boImg:e.activePlayerAvatar==="vanessa"?this.vanessaImg:null,h=112,m=a/2,g=72;i.save(),i.beginPath(),i.arc(h,m,g,0,Math.PI*2),i.fillStyle="#2b1608",i.fill(),i.clip(),d&&d.complete&&d.naturalWidth>0?i.drawImage(d,h-g,m-g,g*2,g*2):(i.font="82px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(f.emoji||"🎳",h,m+4)),i.restore(),i.strokeStyle=e.activePlayerColor,i.lineWidth=7,i.beginPath(),i.arc(h,m,g,0,Math.PI*2),i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font="900 54px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffffff",i.fillText(e.activePlayerName.slice(0,12),208,a*.38),i.font="800 32px ui-rounded, system-ui, sans-serif",i.fillStyle="#ffb627",i.fillText(e.kidsMode?"🐰 BØRNE-SJOV!":e.mode==="menu"?"KLAR TIL KAMP":`RUNDE ${e.activeFrame+1} · KAST ${e.activeRoll}`,208,a*.65)}this.screenTex.needsUpdate=!0}updateSparks(e){for(let t=this.sparks.length-1;t>=0;t--){const i=this.sparks[t];if(i.t+=e,i.t>=i.life){this.sparkGroup.remove(i.mesh),i.mesh.material.dispose(),this.sparks.splice(t,1);continue}i.vy-=7.5*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.02,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e;const o=1-i.t/i.life;i.mesh.scale.setScalar(.5+o*.9),i.mesh.material.opacity=o}}drawHudOverlay(e,t){const i=this.hudCtx;i.setTransform(this.DPR,0,0,this.DPR,0,0),i.clearRect(0,0,this.W,this.H);const o=e.mode==="aim"&&e.canInteract?sv(e.drag):null;if(o){const c=this.W-26,f=this.H*.72,d=Math.min(210,this.H*.25);i.fillStyle="rgba(24,10,4,0.82)",i.strokeStyle="rgba(255,182,39,0.75)",i.lineWidth=2.5,La(i,c-11,f-d,22,d,11),i.fill(),i.stroke();const h=Math.max(8,(d-8)*o.pow),m=i.createLinearGradient(0,f,0,f-d);m.addColorStop(0,"#66ff7a"),m.addColorStop(.55,"#ffd23f"),m.addColorStop(1,"#ff4040"),i.fillStyle=m,La(i,c-7,f-4-h,14,h,7),i.fill()}this.confetti=this.confetti.filter(c=>(c.life-=t)>0&&c.y<this.H+40);for(const c of this.confetti)c.vy+=510*t,c.vx*=.985,c.vy>165&&(c.vy=165+(c.vy-165)*.9),c.x+=c.vx*t+Math.sin(c.life*5)*.6,c.y+=c.vy*t,c.r+=c.vr*t,i.save(),i.translate(c.x,c.y),i.rotate(c.r),i.scale(1,Math.cos(c.r*1.3)),i.fillStyle=c.c,i.fillRect(-c.w/2,-c.h/2,c.w,c.h),i.restore();const a=e.banner;if(a){const c=Math.min(1,a.t/.34),f=1+2.2*Math.pow(c-1,3)+1.2*Math.pow(c-1,2),d=a.duration-.3,h=a.t>d?Math.max(0,(a.duration-a.t)/.3):1;i.save(),i.globalAlpha=h,i.translate(this.W/2,this.H*.36),i.scale(Math.max(.05,f),Math.max(.05,f)),i.rotate(-.03*(1-c)),i.textAlign="center",i.textBaseline="middle";const m=Math.min(this.W*.88,520);let g=Math.min(64,this.W*.145);i.font=`900 ${g}px system-ui, sans-serif`;const _=i.measureText(a.title).width;_>m&&(g*=m/_),i.font=`900 ${g}px system-ui, sans-serif`,i.lineWidth=6,i.strokeStyle="#3a0a00",i.shadowColor="rgba(0,0,0,0.6)",i.shadowBlur=18,i.strokeText(a.title,0,3),i.shadowBlur=0,i.fillStyle="#c8102e",i.fillText(a.title,0,4),i.fillStyle="#ffffff",i.fillText(a.title,0,0),a.subtitle&&(i.font=`800 ${Math.round(g*.38)}px system-ui, sans-serif`,i.lineWidth=4,i.strokeStyle="#3a0a00",i.strokeText(a.subtitle,0,g*.85),i.fillStyle="#fff3dc",i.fillText(a.subtitle,0,g*.85)),i.restore()}if(e.slowMoActive){const c=i.createRadialGradient(this.W/2,this.H/2,Math.min(this.W,this.H)*.25,this.W/2,this.H/2,Math.max(this.W,this.H)*.72);c.addColorStop(0,"rgba(255,200,80,0)"),c.addColorStop(1,"rgba(255,165,30,0.24)"),i.fillStyle=c,i.fillRect(0,0,this.W,this.H)}}render(e,t){if(this.t+=t,this.shake=Math.max(0,this.shake-t*1.8),e.kidsMode)this.railLedMats.forEach((E,w)=>{const y=(this.t*.3+w*.35)%1;E.color.setHSL(y,.95,.62),E.emissive.setHSL(y,.95,.56)});else for(const E of this.railLedMats)E.color.set(e.activePlayerColor),E.emissive.set(e.activePlayerColor);this.ballGlowMat.color.set(e.activePlayerColor),this.kidsGroup.visible=e.kidsMode,this.bunnyCelebrateTimer=Math.max(0,this.bunnyCelebrateTimer-t);const i=e.mode==="replay"||this.bunnyCelebrateTimer>0;if(e.kidsMode){for(const E of this.bunnies){const w=i?9.5:2.6,y=this.bunnyCelebrateTimer>0?.34:e.mode==="replay"?.16:.04,S=Math.abs(Math.sin(this.t*w+E.phase))*y;E.group.position.y=E.baseY+S;const A=Math.sin(this.t*(i?12:4.2)+E.phase)*.14;E.earL.rotation.z=.16+A,E.earR.rotation.z=-.16-A}for(const E of this.balloons)E.group.position.y=E.baseY+Math.sin(this.t*1.9+E.phase)*.1,E.group.rotation.z=Math.sin(this.t*1.3+E.phase)*.08}const o=e.kidsMode?.085:-.16;for(const E of this.bumperMeshes)E.mesh.position.y+=(o-E.mesh.position.y)*Math.min(1,t*8),E.mesh.visible=e.kidsMode||E.mesh.position.y>-.14,E.flash>0?(E.flash=Math.max(0,E.flash-t*3.5),E.mat.emissiveIntensity=.08+E.flash*1.8):E.mat.emissiveIntensity=.08;for(const E of this.pinEars)E.visible=e.kidsMode;const a=e.ball,c=e.mode==="menu"||a.gone&&a.z>Kr;if(this.ballMesh.visible=!c,!c){const E=a.gut?Di-.055:Di;this.ballMesh.position.set(a.x,E,-a.z),this.ballMesh.rotation.set(-a.rot,.25+a.x*.8,0)}if(this.ballGlowRing.visible=e.mode==="aim"&&e.canInteract,this.ballGlowRing.visible){this.ballGlowRing.position.set(a.x,.008,0);const E=1+Math.sin(this.t*4.5)*.08;this.ballGlowRing.scale.set(E,E,1)}if(e.mode==="replay"&&!a.gut&&!a.gone&&(this.emberTimer+=t,this.emberTimer>.025)){this.emberTimer=0;const E=new lt(this.sparkGeo,new Ii({color:Math.random()<.5?"#ffb627":e.activePlayerColor,transparent:!0,opacity:.9}));E.position.set(a.x+(Math.random()-.5)*.1,.05+Math.random()*.09,-(a.z-.08)),this.sparkGroup.add(E),this.sparks.push({mesh:E,vx:(Math.random()-.5)*.35,vy:.35+Math.random()*.7,vz:.6+Math.random()*.4,life:.35,t:0})}const f=new Map;for(const E of e.pins)f.set(E.i,E);for(let E=0;E<10;E++){const w=this.pinMeshes[E],y=f.get(E);if(!y||y.out&&y.z>Kr+.5){w.visible=!1;continue}w.visible=!0;const S=y.y??0;if(w.position.set(y.x,S,-y.z),y.st===0){const A=Math.sin(this.t*14+y.i*2.1)*.12*y.wob+Math.sin(this.t*2+y.i)*.008;w.rotation.set(A*.4,y.yaw??0,A)}else this.tmpAxis.set(-y.fz,0,-y.fx),this.tmpAxis.lengthSq()<1e-4&&this.tmpAxis.set(1,0,0),this.tmpAxis.normalize(),this.tmpQuatTilt.setFromAxisAngle(this.tmpAxis,y.tilt),this.tmpQuatYaw.setFromAxisAngle(this.tmpUp,y.yaw??0),w.quaternion.copy(this.tmpQuatTilt).multiply(this.tmpQuatYaw),w.position.y=S+Math.sin(y.tilt)*.075}const d=e.mode==="aim"&&e.canInteract,h=d?sv(e.drag):null;for(let E=0;E<this.aimMarkers.length;E++){const w=this.aimMarkers[E];if(w.visible=d,!d)continue;const y=(E+1)*.5;if(y>Wn-.3){w.visible=!1;continue}const S=h?h.ang:0,A=h?h.spin:0,D=Math.max(0,y-Rc*.65),P=A*.011*D*D,N=e.ball.x+Math.tan(S)*y+P;w.position.set(N,.028,-y);const T=w.material;h?(T.color.setHSL((118-h.pow*118)/360,.96,.56),T.opacity=.95-E*.015,w.scale.setScalar(1.3)):(T.color.set("#ffea99"),T.opacity=.62+.3*Math.sin(this.t*4.5-E*.55),w.scale.setScalar(1))}if(e.mode==="sweep"){this.sweeperGroup.visible=!0;const E=Yt(e.sweepProgress,0,1),w=Kr+.65-Math.sin(E*Math.PI)*1.95,y=E>0&&E<1?.08:.65;this.sweeperGroup.position.set(0,y,-w)}else this.sweeperGroup.visible=!1;this.updateJumboScreen(e),this.updateSparks(t);const m=this.baseCamPos.clone(),g=this.baseLook.clone();if(e.mode==="replay"){const E=Yt(a.z/Wn,0,1),w=e.slowMoActive?-5.05:-3.95;m.set(a.x*.48,td.lerp(this.baseCamPos.y,e.slowMoActive?1.1:1.32,E),td.lerp(this.baseCamPos.z,w,E)),g.set(a.x*.25,td.lerp(-1.55,.28,E),-Wn)}else e.mode==="sweep"&&e.sweepProgress<.55&&(m.set(0,1.35,-3.5),g.set(0,.25,-Wn));const _=Math.min(1,t*(e.mode==="replay"?3.8:2.6));this.curCamPos.lerp(m,_),this.curLook.lerp(g,_);const v=this.shake*.065;this.camera.position.set(this.curCamPos.x+(Math.random()-.5)*v,this.curCamPos.y+(Math.random()-.5)*v,this.curCamPos.z),this.camera.lookAt(this.curLook),this.renderer.render(this.scene,this.camera),this.drawHudOverlay(e,t)}dispose(){this.pmrem.dispose(),this.renderer.dispose()}}const g_="skidespraeller_kids_v1";function ov(){try{return localStorage.getItem(g_)==="1"}catch{return!1}}const ZA=[{emoji:"🔔",text:"Koklokke!"},{emoji:"💨",text:"Prut!"},{emoji:"📯",text:"Truthorn!"},{emoji:"🤡",text:"Dyt-dyt!"},{emoji:"🐰",text:"Boing!"},{emoji:"🤪",text:"Skidespræller!"}],av=[{id:"bo",name:"Bo",avatar:"bo",color:"#3aa0ff",isAi:!1},{id:"vanessa",name:"Vanessa",avatar:"vanessa",color:"#ff5fa8",isAi:!1}];function Ki(s){return{x:s,z:0,rot:0,gut:!1,gone:!1}}function JA(){try{const s=new URLSearchParams(window.location.search).get("room");if(s&&s.trim().length>0)return s.trim().toUpperCase().slice(0,4)}catch{}}function QA(){var Re,xe;const s=Ft.useRef(null),e=Ft.useRef(null),t=Ft.useRef(null),i=Ft.useRef(null),o=Ft.useRef(null),[a,c]=Ft.useState("menu"),[f,d]=Ft.useState("disconnected"),[h,m]=Ft.useState(null),[g,_]=Ft.useState(null),[v,E]=Ft.useState(null),[w]=Ft.useState(JA),[y,S]=Ft.useState(ut.sfxEnabled),[A,D]=Ft.useState(ov),[,P]=Ft.useState(0),N=()=>P(q=>q+1),T=Ft.useRef({screen:"menu",mode:"local",phase:"aim",players:av.map(v0),cur:0,standingMask:_i,currentIsSplit:!1,aimX:0,ball:Ki(0),pins:ps(_i),drag:null,replay:null,replayTime:0,replayEventIdx:0,saidSkide:!1,sweepTimer:0,sweepDelay:1,banner:null,reaction:null,aiTimer:0,pendingOutcome:null,pendingOnlineState:null,showHint:!0,kidsMode:ov(),myPlayerId:null,hostId:null,lastAimSent:0,overRecorded:!1,newRecord:!1,streakBannerShown:!1}),M=(q,j,we=1.9)=>{T.current.banner={title:q,subtitle:j,t:0,duration:we}},b=(q,j,we,De)=>{T.current.reaction={id:`${Date.now()}-${Math.random()}`,avatar:q,color:j,name:De,text:we,remaining:2.9},N()},U=q=>{var we,De;const j=T.current;if(j.hostId=q.hostId,m(q),q.phase==="lobby"){j.screen!=="online_lobby"&&(j.screen="online_lobby",c("online_lobby")),j.players=q.players,j.cur=q.cur,j.standingMask=q.standingMask,j.currentIsSplit=q.currentIsSplit,j.pins=ps(q.standingMask),j.ball=Ki(0),j.replay=null,j.phase="aim",j.overRecorded=!1,N();return}if(q.phase==="playing"){if(j.mode="online",j.screen!=="playing"&&(j.screen="playing",c("playing"),j.overRecorded=!1,j.newRecord=!1,j.showHint=!0),j.phase==="replay"||j.phase==="sweep"){j.pendingOnlineState=q;return}j.players=q.players,j.cur=q.cur,j.standingMask=q.standingMask,j.currentIsSplit=q.currentIsSplit,j.aimX=((we=q.players[q.cur])==null?void 0:we.aimX)??0,j.ball=Ki(j.aimX),j.pins=ps(q.standingMask),j.phase="aim",N();return}if(q.phase==="finished"){if(j.mode="online",j.phase==="replay"||j.phase==="sweep"){j.pendingOnlineState=q;return}j.players=q.players,j.cur=q.cur,j.screen="over",c("over"),j.overRecorded||(j.overRecorded=!0,j.newRecord=S0(j.players),ut.over(),(De=i.current)==null||De.spawnConfetti(100,!0)),N()}},I=(q,j,we)=>{var zt;const De=T.current;De.replay=q,De.replayTime=0,De.replayEventIdx=0,De.saidSkide=!1,De.phase="replay",De.drag=null,De.showHint=!1,De.streakBannerShown=!1,(zt=i.current)==null||zt.triggerThrowLean(),ut.whoosh(q.input.power/11),q.input.power>=10.4&&ut.slideWhistleUp(),ut.rumbleStart();const gt=De.players[q.playerIndex],mt={streakCount:j,serverReaction:we,playerName:(gt==null?void 0:gt.name)??"Spiller"};De._finishInfo=mt,N()},H=()=>{var ct,tt,Lt,wt,yt,Ht,on,J;const q=T.current,j=q.replay;if(!j)return;ut.rumbleStop();const we=q._finishInfo;j.knocked>0&&!q.saidSkide&&(q.saidSkide=!0,ut.playSkide());const De=(we==null?void 0:we.playerName)??((ct=q.players[j.playerIndex])==null?void 0:ct.name)??"Spiller",gt=(we==null?void 0:we.streakCount)??((tt=q.pendingOutcome)==null?void 0:tt.streakCount)??0,mt=tS(j.resultKind,De,j.knocked,gt,j.leftSplit),zt=j.resultKind==="strike"||j.resultKind==="spare"||j.resultKind==="split_spare";M(mt.title,mt.subtitle,zt?2.1:1.55),j.resultKind==="strike"?(ut.strike(),(Lt=i.current)==null||Lt.spawnStrikeBurst(),(wt=i.current)==null||wt.triggerBunnyJump(2.2),(yt=i.current)==null||yt.addShake(.55)):j.resultKind==="split_spare"||j.resultKind==="spare"?(ut.spare(),(Ht=i.current)==null||Ht.spawnStrikeBurst(),(on=i.current)==null||on.triggerBunnyJump(1.7),(J=i.current)==null||J.addShake(.3)):(j.resultKind==="gutter"||j.resultKind==="miss")&&ut.sad();const Ve=(we==null?void 0:we.serverReaction)??eS(q.players,j.playerIndex,j.resultKind,j.knocked,gt);if(Ve&&q.players[Ve.who]){const hn=q.players[Ve.who];b(hn.avatar,hn.color,Ve.text)}q.phase="sweep",q.sweepTimer=0,q.sweepDelay=zt?1.55:.9,N()},V=()=>{var we,De;const q=T.current;if(q.mode==="online"){if(q.pendingOnlineState){const gt=q.pendingOnlineState;q.pendingOnlineState=null,q.phase="aim",U(gt)}else q.phase="aim",q.pins=ps(q.standingMask),q.ball=Ki(q.aimX);q.replay=null,N();return}const j=q.pendingOutcome;if(q.pendingOutcome=null,q.replay=null,!j){q.phase="aim",N();return}if(j.gameOver){q.screen="over",c("over"),q.overRecorded=!0,q.newRecord=S0(q.players),ut.over(),(we=i.current)==null||we.spawnConfetti(105,!0),N();return}q.cur=j.nextCur,q.standingMask=j.nextStandingMask,q.currentIsSplit=j.nextIsSplit,q.aimX=((De=q.players[q.cur])==null?void 0:De.aimX)??0,q.ball=Ki(q.aimX),q.pins=ps(q.standingMask),q.phase="aim",q.aiTimer=0,N()},k=q=>{const j=T.current;if(j.screen!=="playing"||j.phase!=="aim")return;const we=Math.floor(Math.random()*2e9)+1,De=my(q,j.standingMask,j.cur,we,j.currentIsSplit),gt=fy(j.players,j.cur,j.standingMask,De.knocked,De.standingAfterMask,j.currentIsSplit,De.resultKind==="gutter");j.pendingOutcome=gt,j.players[j.cur].aimX=q.x,I(De,gt.streakCount)},$=q=>{var we;ut.unlock(),ut.click();const j=T.current;j.mode="local",j.players=q.map(v0),j.cur=0,j.standingMask=_i,j.currentIsSplit=!1,j.aimX=0,j.ball=Ki(0),j.pins=ps(_i),j.drag=null,j.replay=null,j.pendingOutcome=null,j.pendingOnlineState=null,j.phase="aim",j.banner=null,j.reaction=null,j.aiTimer=0,j.showHint=!0,j.overRecorded=!1,j.newRecord=!1,j.screen="playing",c("playing"),(we=i.current)==null||we.resetCamera(),N()},ie=()=>{const q=T.current;if(q.screen!=="playing"||q.phase!=="aim")return!1;const j=q.players[q.cur];return!j||j.isAi?!1:q.mode==="online"?j.id===q.myPlayerId:!0},se=()=>{var j;const q=T.current;ut.rumbleStop(),q.mode==="online"&&o.current&&(o.current.leaveRoom(),m(null),_(null),q.myPlayerId=null),q.screen="menu",q.mode="local",q.phase="aim",q.drag=null,q.replay=null,q.pendingOutcome=null,q.pendingOnlineState=null,q.banner=null,q.reaction=null,q.pins=ps(_i),q.ball=Ki(0),(j=i.current)==null||j.resetCamera(),c("menu"),N()};Ft.useEffect(()=>{const q=new Ky;return o.current=q,q.setListeners({onConnChange:j=>d(j),onRoomJoined:(j,we,De)=>{T.current.myPlayerId=we,_(we),E(null),U(De)},onRoomState:j=>{U(j)},onAimUpdate:(j,we)=>{var gt;const De=T.current;De.mode!=="online"||De.phase!=="aim"||j===De.cur&&((gt=De.players[De.cur])==null?void 0:gt.id)!==De.myPlayerId&&(De.aimX=we,De.ball=Ki(we))},onThrowBroadcast:(j,we,De)=>{T.current.mode==="online"&&I(j,we,De)},onReaction:j=>{var we;j.emoji==="🔔"?ut.playBell(.32):j.emoji==="💨"?ut.fartPffft():j.emoji==="📯"?ut.partyHorn():j.emoji==="🤡"?ut.honk():j.emoji==="🐰"?(ut.boing(),(we=i.current)==null||we.triggerBunnyJump(1.4)):j.emoji==="🤪"&&ut.playSkide(),b(j.avatar,j.color,`${j.emoji} ${j.text}`.trim(),j.playerName)},onError:j=>{E(j)}}),w&&(q.connect(),T.current.screen="online_lobby",c("online_lobby")),()=>{q.disconnect()}},[w]),Ft.useEffect(()=>{const q=s.current,j=e.current,we=t.current;if(!q||!j||!we)return;const De=new KA(j,we);i.current=De;const gt=()=>{const rt=q.getBoundingClientRect();De.resize(rt.width||window.innerWidth,rt.height||window.innerHeight)};gt();let mt=0,zt=performance.now(),Ve=!1;const ct=rt=>{if(Ve)return;const he=Math.min(.05,(rt-zt)/1e3);zt=rt;const ye=T.current;if(ye.banner&&(ye.banner.t+=he,ye.banner.t>=ye.banner.duration&&(ye.banner=null)),ye.reaction&&(ye.reaction.remaining-=he,ye.reaction.remaining<=0&&(ye.reaction=null,N())),ye.mode==="local"&&ye.screen==="playing"&&ye.phase==="aim"){const ne=ye.players[ye.cur];if(ne!=null&&ne.isAi){if(ye.aiTimer+=he,ye.aiTimer>.5){const Se=Yt(Math.sin(ye.aiTimer*3.1)*.16,-.35,.35);ye.aimX+=(Se-ye.aimX)*Math.min(1,4*he),ye.ball=Ki(ye.aimX)}if(ye.aiTimer>1.75){ye.aiTimer=0;const Se=fv(Math.floor(Math.random()*2e9)+1),ge=gy(ye.standingMask,ne.aiLevel??"normal",Se);ge.bumpers=ye.kidsMode,ye.aimX=ge.x,k(ge)}}}let je=!1;if(ye.phase==="replay"&&ye.replay){const ne=ye.replay,Se=ne.strikeImpactTime;let ge=1;for(ne.resultKind==="strike"&&Se!==null&&ye.replayTime>=Se-.05&&ye.replayTime<=Se+.42&&(ge=.38,je=!0),ye.replayTime+=he*ge;ye.replayEventIdx<ne.events.length&&ne.events[ye.replayEventIdx].t<=ye.replayTime;){const Ae=ne.events[ye.replayEventIdx++];Ae.kind==="clack"?(ut.clack(Ae.power),De.spawnImpact(Ae.x,Ae.z,Ae.power),De.addShake(Math.min(.28,Ae.power*.25))):Ae.kind==="topple"?(ut.playBell(.3),ye.saidSkide||(ye.saidSkide=!0,ut.playSkide())):Ae.kind==="thud"?(ut.thud(),De.spawnImpact(Ae.x,Ae.z,.45)):Ae.kind==="gutter"?ut.gutter():Ae.kind==="boing"?(ut.boing(),De.spawnRainbowBoing(Ae.x,Ae.z),De.triggerBumperFlash(Ae.x<0?-1:1),De.triggerBunnyJump(.9)):Ae.kind==="clink"&&ut.clink(Ae.power)}const Ie=BA(ne,ye.replayTime);ye.ball=Ie.ball,ye.pins=Ie.pins,ye.ball.gone?ut.rumbleSet(0):ye.ball.gut?ut.rumbleSet(.55):ut.rumbleSet(Yt(ne.input.power/10,.35,1)),ye.replayTime>=ne.duration&&H()}else if(ye.phase==="sweep"){const ne=ye.sweepTimer;ye.sweepTimer+=he,ne<ye.sweepDelay&&ye.sweepTimer>=ye.sweepDelay&&ut.sweep(),ye.sweepTimer>=ye.sweepDelay+.92&&V()}const Xe=ye.players[ye.cur]??ye.players[0],F=Xe?Math.max(1,Math.min(3,(Xe.frames[Xe.frame]||[]).length+1)):1,C=ye.phase==="sweep"&&ye.sweepTimer>=ye.sweepDelay?Yt((ye.sweepTimer-ye.sweepDelay)/.9,0,1):0;De.render({mode:ye.screen==="menu"||ye.screen==="local_setup"||ye.screen==="online_lobby"?"menu":ye.screen==="over"?"over":ye.phase==="sweep"?"sweep":ye.phase==="replay"?"replay":"aim",activePlayerName:(Xe==null?void 0:Xe.name)??"Bo",activePlayerAvatar:(Xe==null?void 0:Xe.avatar)??"bo",activePlayerColor:(Xe==null?void 0:Xe.color)??"#3aa0ff",activeIsAi:!!(Xe!=null&&Xe.isAi),activeFrame:(Xe==null?void 0:Xe.frame)??0,activeRoll:F,aimX:ye.aimX,canInteract:ie(),ball:ye.ball,pins:ye.pins,drag:ye.drag,sweepProgress:C,banner:ye.banner,slowMoActive:je,kidsMode:ye.kidsMode},he),mt=requestAnimationFrame(ct)};mt=requestAnimationFrame(ct);const tt=rt=>{const he=j.getBoundingClientRect();return{x:rt.clientX-he.left,y:rt.clientY-he.top}},Lt=rt=>{const he=T.current;if(he.aimX=rt,he.ball=Ki(rt),he.players[he.cur]&&(he.players[he.cur].aimX=rt),he.mode==="online"&&o.current){const ye=performance.now();ye-he.lastAimSent>60&&(he.lastAimSent=ye,o.current.send({type:"aim_update",aimX:rt}))}},wt=rt=>{if(ut.unlock(),!ie())return;rt.cancelable&&rt.preventDefault();const he=tt(rt),ye=Yt(De.laneXFromScreen(he.x),-.54,.54),je=De.isInPositionZone(he.y)?"position":"aim";T.current.drag={mode:je,sx:he.x,sy:he.y,pts:[{x:he.x,y:he.y,t:performance.now()}]},Lt(ye);try{j.setPointerCapture(rt.pointerId)}catch{}},yt=rt=>{const he=T.current.drag;if(!he)return;const ye=tt(rt),je=performance.now();he.pts.push({x:ye.x,y:ye.y,t:je}),he.pts.length>40&&he.pts.shift(),he.mode==="position"&&(ye.y-he.sy<-34?(he.mode="aim",he.sx=ye.x,he.sy=ye.y,he.pts=[{x:ye.x,y:ye.y,t:je}]):Lt(Yt(De.laneXFromScreen(ye.x),-.54,.54)))},Ht=rt=>{var C;const he=T.current,ye=he.drag;if(!ye||(he.drag=null,ut.unlock(),!ie()))return;const je=tt(rt);if(ye.pts.push({x:je.x,y:je.y,t:performance.now()}),ye.mode==="position")return;const Xe=kA(ye,he.aimX);if(!Xe){M("👆","Swipe opad for at kaste!",1.1);return}const F={...Xe,bumpers:he.kidsMode};he.mode==="online"?((C=o.current)==null||C.send({type:"throw_ball",input:F}),he.showHint=!1):k(F)},on=()=>{T.current.drag=null},J=rt=>{var ye;if(!ie())return;const he=T.current;if(rt.code==="ArrowLeft")Lt(Yt(he.aimX-.05,-.54,.54));else if(rt.code==="ArrowRight")Lt(Yt(he.aimX+.05,-.54,.54));else if(rt.code==="Space"||rt.code==="ArrowUp"){rt.preventDefault();const je={x:he.aimX,ang:-he.aimX*.055,power:8.8,spin:0,bumpers:he.kidsMode};he.mode==="online"?(ye=o.current)==null||ye.send({type:"throw_ball",input:je}):k(je)}},hn=()=>ut.unlock(),Vt=["touchstart","pointerdown","click"];return Vt.forEach(rt=>window.addEventListener(rt,hn,{passive:!0,capture:!0})),j.addEventListener("pointerdown",wt,{passive:!1}),j.addEventListener("pointermove",yt,{passive:!1}),j.addEventListener("pointerup",Ht),j.addEventListener("pointercancel",on),window.addEventListener("keydown",J),window.addEventListener("resize",gt),()=>{Ve=!0,cancelAnimationFrame(mt),Vt.forEach(rt=>window.removeEventListener(rt,hn,{capture:!0})),j.removeEventListener("pointerdown",wt),j.removeEventListener("pointermove",yt),j.removeEventListener("pointerup",Ht),j.removeEventListener("pointercancel",on),window.removeEventListener("keydown",J),window.removeEventListener("resize",gt),De.dispose(),ut.rumbleStop()}},[]);const O=T.current,z=O.mode==="online",Y=!!(z&&g&&O.hostId===g),W=a==="playing"&&O.phase==="aim"&&!((Re=O.players[O.cur])!=null&&Re.isAi)&&(!z||((xe=O.players[O.cur])==null?void 0:xe.id)===g),B=()=>{var q;ut.unlock(),ut.click(),E(null),(q=o.current)==null||q.connect(),T.current.screen="online_lobby",c("online_lobby")},te=()=>{const q=!y;S(q),ut.setSfxEnabled(q)},Le=()=>{var j;ut.unlock();const q=!A;D(q),T.current.kidsMode=q;try{localStorage.setItem(g_,q?"1":"0")}catch{}q?(ut.bunnyHop(),(j=i.current)==null||j.triggerBunnyJump(1.6),M("🐰 BØRNE-SJOV!","Kaniner, regnbue & bander er TIL!",1.5)):ut.click()},re=q=>{var j;ut.unlock(),q==="fart"?ut.fartPffft():q==="horn"?ut.partyHorn():q==="honk"?ut.honk():q==="boing"&&(ut.boing(),(j=i.current)==null||j.triggerBunnyJump(1.2))},_e=()=>{ut.testSound(),S(!0)},Ee=()=>{var q;ut.unlock(),ut.click(),z?(q=o.current)==null||q.send({type:"rematch"}):$(O.players.map(j=>({id:j.id,name:j.name,avatar:j.avatar,color:j.color,isAi:j.isAi,aiLevel:j.aiLevel})))};return Q.jsxs("div",{ref:s,className:"app-root",children:[Q.jsx("canvas",{ref:e,className:"game-canvas"}),Q.jsx("canvas",{ref:t,className:"game-canvas",style:{pointerEvents:"none"}}),z&&a==="playing"&&f!=="connected"&&Q.jsx("div",{className:"conn-pill",children:f==="connecting"?"Forbinder igen...":"Offline – prøver igen"}),(a==="playing"||a==="over")&&Q.jsx(Qy,{players:O.players,cur:O.cur,roomCode:z?h==null?void 0:h.code:null,isMyTurn:z&&W,isOver:a==="over"}),a==="playing"&&O.showHint&&W&&Q.jsx("div",{className:"hint-pill",children:"👆 Swipe opad · træk nederst for at flytte"}),a==="playing"&&z&&!W&&Q.jsx("div",{className:"spectator-bar","aria-label":"Hurtige reaktioner",children:ZA.map(q=>Q.jsxs("button",{type:"button",className:"react-btn",onClick:()=>{var j;ut.unlock(),(j=o.current)==null||j.send({type:"send_reaction",emoji:q.emoji,text:q.text})},children:[q.emoji," ",q.text]},q.text))}),O.reaction&&a!=="menu"&&Q.jsxs("div",{className:"reaction-toast",children:[Q.jsxs("div",{className:"reaction-bubble",children:[O.reaction.name?Q.jsx("div",{style:{fontSize:11,color:"#c8102e",fontWeight:900},children:O.reaction.name}):null,O.reaction.text]}),Q.jsx(Ss,{avatar:O.reaction.avatar,size:58,active:!0,color:O.reaction.color})]}),Q.jsx(yy,{showMenuBtn:a!=="menu",sfxOn:y,kidsMode:A,onToggleSfx:te,onToggleKidsMode:Le,onPlayFunny:re,onTestSound:_e,onMenu:se}),a==="menu"&&Q.jsx(Ty,{kidsMode:A,onToggleKidsMode:Le,onQuickPlay:()=>$(av),onOpenOnline:B,onOpenLocalSetup:()=>{ut.unlock(),ut.click(),T.current.screen="local_setup",c("local_setup")},onTestSound:_e}),a==="local_setup"&&Q.jsx(Ey,{onStart:q=>$(q),onCancel:()=>{T.current.screen="menu",c("menu")}}),a==="online_lobby"&&Q.jsx(Zy,{initialCode:w,connState:f,room:h,playerId:g,error:v,onCreateRoom:(q,j)=>{var we;ut.unlock(),E(null),(we=o.current)==null||we.send({type:"create_room",name:q,avatar:j})},onJoinRoom:(q,j,we)=>{var De;ut.unlock(),E(null),(De=o.current)==null||De.send({type:"join_room",code:q,name:j,avatar:we})},onUpdateProfile:(q,j)=>{var we;(we=o.current)==null||we.send({type:"update_profile",name:q,avatar:j})},onAddAi:q=>{var j;(j=o.current)==null||j.send({type:"add_ai",level:q})},onRemovePlayer:q=>{var j;(j=o.current)==null||j.send({type:"remove_player",playerId:q})},onStartGame:()=>{var q;ut.unlock(),(q=o.current)==null||q.send({type:"start_game"})},onLeave:()=>{var q;(q=o.current)==null||q.leaveRoom(),m(null),_(null),E(null),T.current.myPlayerId=null},onBack:se}),a==="over"&&Q.jsx(Sy,{players:O.players,isOnline:z,isHost:Y,newRecord:O.newRecord,onRematch:Ee,onMenu:se})]})}oy.createRoot(document.getElementById("root")).render(Q.jsx(Ft.StrictMode,{children:Q.jsx(QA,{})}));
